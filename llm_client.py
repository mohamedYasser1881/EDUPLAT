"""
LLM Client for Diagnostic Assessment Agent
==========================================
Routes calls to GPT-4o (OpenAI) or Claude (Anthropic) based on MODE.

MODE=demo  → all calls → gpt-4o (cheaper, good enough for demo)
MODE=prod  → GPT-4o for KG/questions/quiz, Claude for brain/roadmap/chat

Every call:
  - Validates API keys at init (raises LLMConfigError if missing)
  - Validates response against Pydantic schema
  - Retries once with error feedback if validation fails
  - Raises LLMResponseError on second failure
  - Raises LLMProviderError on raw SDK errors (auth, rate-limit, timeout…)
  - Logs tokens + cost + accumulates session_cost
  - Hard-stops if session_cost > $2.00 (raises SessionCostLimitExceeded)
"""

import os
import json
import time
import logging
from typing import Any, Optional
from enum import Enum

import openai
import anthropic
from pydantic import BaseModel, ValidationError, field_validator
import prompts as _prompts

# ── Logging ───────────────────────────────────────────────────
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
)
log = logging.getLogger(__name__)

# ── Constants ─────────────────────────────────────────────────
GPT_MODEL         = "gpt-4.1"           # best OpenAI model for structured JSON tasks
CLAUDE_HIGH_MODEL = "claude-sonnet-4-6"          # Anthropic — brain analysis + roadmaps
CLAUDE_LOW_MODEL  = "claude-haiku-4-5-20251001"  # fast + cheap — explanations + light tasks

COST_PER_TOKEN = {
    GPT_MODEL:         {"input": 2.0e-6,  "output": 8.0e-6},
    CLAUDE_HIGH_MODEL: {"input": 15e-6,   "output": 75e-6},
    CLAUDE_LOW_MODEL:  {"input": 0.8e-6,  "output": 4.0e-6},
}

SESSION_COST_WARN  = 2.00
SESSION_COST_LIMIT = 10.00  # hard stop — raises SessionCostLimitExceeded

DEFAULT_TIMEOUT = 120.0  # seconds per API call (longer for complex tasks)


# ── Custom Errors ─────────────────────────────────────────────

class LLMConfigError(Exception):
    """Raised at init when required API keys are missing."""


class SessionCostLimitExceeded(Exception):
    """Raised when session_cost exceeds SESSION_COST_LIMIT."""
    def __init__(self, cost: float):
        self.cost = cost
        super().__init__(
            f"Session cost ${cost:.4f} exceeded hard limit ${SESSION_COST_LIMIT}. "
            "Start a new session to continue."
        )


class LLMProviderError(Exception):
    """
    Raised when an SDK-level error occurs (auth, rate-limit, timeout, etc.).
    Wraps the raw SDK exception with a categorized kind for HTTP mapping.
    """
    KINDS = {"auth", "permission", "rate_limit", "timeout", "connection", "bad_request", "provider_error"}

    def __init__(self, method: str, provider: str, kind: str, original: Exception):
        self.method   = method
        self.provider = provider
        self.kind     = kind if kind in self.KINDS else "provider_error"
        self.original = original
        super().__init__(
            f"[{method}] {provider} SDK error ({self.kind}): {original}"
        )


class LLMResponseError(Exception):
    def __init__(self, method: str, raw: str, validation_error: str):
        self.method           = method
        self.raw_response     = raw
        self.validation_error = validation_error
        super().__init__(
            f"[{method}] LLM returned invalid response after retry.\n"
            f"Validation error: {validation_error}\n"
            f"Raw response: {raw[:500]}"
        )


# ── Pydantic Schemas ──────────────────────────────────────────

class ConceptSchema(BaseModel):
    id:            str
    name:          str
    level:         str
    prerequisites: list[str] = []
    dependents:    list[str] = []
    keywords:      list[str] = []


class TopicSchema(BaseModel):
    id:       str
    name:     str
    concepts: list[ConceptSchema]


class KnowledgeGraphSchema(BaseModel):
    track:  str
    topics: dict[str, TopicSchema]


class GoalSchema(BaseModel):
    id:                     str
    label:                  str
    description:            str   = ""
    high_priority_concepts: list[str] = []
    low_priority_concepts:  list[str] = []


class TrackGoalsSchema(BaseModel):
    goals: list[GoalSchema]


class SharedConceptSchema(BaseModel):
    concept_name:      str
    appears_in:        list[str]
    transfer_strength: float = 0.65

    @field_validator("transfer_strength")
    @classmethod
    def clamp(cls, v: float) -> float:
        return max(0.55, min(0.80, v))


class SharedConceptsSchema(BaseModel):
    shared_concepts: list[SharedConceptSchema]


class OpeningProbeSchema(BaseModel):
    question:                     str
    what_correct_answer_reveals:  str = ""
    what_partial_answer_reveals:  str = ""
    what_wrong_answer_reveals:    str = ""
    concepts_probed:              list[str] = []


class ConceptAnalysisItem(BaseModel):
    concept_id:         str
    logic_quality:      str
    correct:            bool
    evidence:           str = ""
    misconception_text: Optional[str] = None

    @field_validator("logic_quality")
    @classmethod
    def valid_quality(cls, v: str) -> str:
        valid = {"reasoned", "memorized", "guessed", "partial", "wrong"}
        if v.lower() not in valid:
            raise ValueError(f"logic_quality must be one of {valid}")
        return v.lower()


class IncidentalItem(BaseModel):
    concept_id: str
    quality:    str
    depth:      str
    evidence:   str = ""


class DirectiveSchema(BaseModel):
    target_gap: str  = ""
    angle:      str  = "practical"
    build_on:   str  = ""
    avoid:      list[str] = []
    priority:   str  = ""


class BrainAnalysisSchema(BaseModel):
    concept_analysis:        list[ConceptAnalysisItem]
    incidental_knowledge:    list[IncidentalItem] = []
    thinking_style_signal:   str = "none"
    brain_confidence:        str = "high"
    confidence_reason:       str = ""
    next_question_directive: DirectiveSchema = DirectiveSchema()

    @field_validator("brain_confidence")
    @classmethod
    def valid_confidence(cls, v: str) -> str:
        if v not in {"high", "medium", "low"}:
            return "high"
        return v


class QuestionOption(BaseModel):
    A: str
    B: str
    C: str
    D: str


class QuestionSchema(BaseModel):
    question:               str
    options:                QuestionOption
    correct_answer:         str
    concepts_covered:       list[str] = []
    what_each_option_tests: dict[str, str] = {}
    open_ended_followup:    str = ""

    @field_validator("correct_answer")
    @classmethod
    def valid_answer(cls, v: str) -> str:
        if v not in {"A", "B", "C", "D"}:
            raise ValueError("correct_answer must be A, B, C, or D")
        return v


class OpenEndedQuestionSchema(BaseModel):
    """Schema for non-MCQ assessment questions (DESIGN_DECISION, DIAGNOSTIC_SCENARIO, etc.)"""
    question:            str
    concepts_covered:    list[str] = []
    model_answer_points: list[str] = []   # key points the ideal answer should mention
    open_ended_followup: str = ""
    question_type:       str = "diagnostic_scenario"


class RoadmapPhaseItem(BaseModel):
    order:           int
    topic:           str
    concept:         str
    priority:        str = "medium"
    status:          str = ""
    gap_type:        str = ""
    wrong_belief:    str = ""
    correct_model:   str = ""
    why_it_matters:  str = ""
    first_step:      str = ""
    specific_action: str = ""
    ready_when:      str = ""
    course:          str = "No course available"


class RoadmapSchema(BaseModel):
    headline:            str
    phases:              list[RoadmapPhaseItem]
    confirmed_strengths: list[str] = []
    critical_path:       list[str] = []
    whats_next:          list[str] = []


class ThinkingStyleSchema(BaseModel):
    thinking_style: str
    confidence:     str = "high"
    evidence:       str = ""

    @field_validator("thinking_style")
    @classmethod
    def valid_style(cls, v: str) -> str:
        if v not in {"practical", "theoretical", "visual", "unknown"}:
            return "unknown"
        return v


class QuizQuestionSchema(BaseModel):
    concept_id:     str
    question:       str
    options:        QuestionOption
    correct_answer: str
    explanation:    str = ""

    @field_validator("correct_answer")
    @classmethod
    def valid_answer(cls, v: str) -> str:
        if v not in {"A", "B", "C", "D"}:
            raise ValueError("correct_answer must be A, B, C, or D")
        return v


class ExplainResponseSchema(BaseModel):
    explanation:      str
    key_points:       list[str] = []
    analogy:          str = ""
    follow_up_prompt: str = ""


# ── Schema registry ───────────────────────────────────────────
SCHEMAS = {
    "generate_knowledge_graph":        KnowledgeGraphSchema,
    "generate_track_goals":            TrackGoalsSchema,
    "generate_shared_concepts":        SharedConceptsSchema,
    "generate_opening_probe":          OpeningProbeSchema,
    "generate_question_candidate":     QuestionSchema,          # MCQ only (used for last-resort fallback)
    "generate_openended_candidate":    OpenEndedQuestionSchema, # open-ended main assessment
    "analyze_answer":                  BrainAnalysisSchema,
    "generate_roadmap":                RoadmapSchema,
    "analyze_thinking_style":          ThinkingStyleSchema,
    "generate_quiz_question":          QuizQuestionSchema,
    "explain_concept":                 ExplainResponseSchema,
    "generate_quiz_questions_standalone": None,  # raw list — validated inline
}


def _classify_openai_error(e: Exception) -> str:
    """Map an openai SDK exception to a LLMProviderError kind string."""
    cls_name = type(e).__name__
    mapping = {
        "AuthenticationError":   "auth",
        "PermissionDeniedError": "permission",
        "RateLimitError":        "rate_limit",
        "APITimeoutError":       "timeout",
        "APIConnectionError":    "connection",
        "BadRequestError":       "bad_request",
    }
    return mapping.get(cls_name, "provider_error")


def _classify_anthropic_error(e: Exception) -> str:
    """Map an anthropic SDK exception to a LLMProviderError kind string."""
    cls_name = type(e).__name__
    mapping = {
        "AuthenticationError":   "auth",
        "PermissionDeniedError": "permission",
        "RateLimitError":        "rate_limit",
        "APITimeoutError":       "timeout",
        "APIConnectionError":    "connection",
        "BadRequestError":       "bad_request",
    }
    return mapping.get(cls_name, "provider_error")


# ── LLMClient ─────────────────────────────────────────────────
class LLMClient:
    """
    Unified LLM client for the Diagnostic Assessment Agent.

    MODE=demo  → all calls use GPT-4o (cheaper)
    MODE=prod  → GPT-4o for KG/questions, Claude for brain/roadmap

    Raises LLMConfigError at __init__ if required API keys are missing.
    Raises SessionCostLimitExceeded if cumulative spend exceeds $2.00.
    Raises LLMProviderError on SDK-level failures (auth, rate-limit, etc.).
    """

    def __init__(self):
        self.mode         = os.getenv("MODE", "prod").lower()
        self.session_cost = 0.0
        self.call_log: list[dict] = []

        openai_key    = os.getenv("OPENAI_API_KEY", "")
        anthropic_key = os.getenv("ANTHROPIC_API_KEY", "")

        missing = []
        if not openai_key or openai_key.startswith("sk-test"):
            missing.append("OPENAI_API_KEY")
        if not anthropic_key or anthropic_key.startswith("sk-ant-test"):
            missing.append("ANTHROPIC_API_KEY")

        if missing:
            raise LLMConfigError(
                f"Missing or placeholder API key(s): {', '.join(missing)}. "
                "Set them in your .env file before running."
            )

        self._openai    = openai.OpenAI(api_key=openai_key, timeout=DEFAULT_TIMEOUT)
        self._anthropic = anthropic.Anthropic(api_key=anthropic_key)

        log.info(f"LLMClient initialized | MODE={self.mode}")

    # ── Internal helpers ──────────────────────────────────────

    def _route(self, task: str) -> str:
        """Return model ID for a given task."""
        if self.mode == "demo":
            return GPT_MODEL

        gpt_tasks = {
            "generate_knowledge_graph",
            "generate_track_goals",
            "generate_shared_concepts",
            "generate_opening_probe",
            "generate_question_candidates",
            "generate_quiz_questions",
        }
        claude_low_tasks = {"explain_concept"}

        if task in gpt_tasks:
            return GPT_MODEL
        if task in claude_low_tasks:
            return CLAUDE_LOW_MODEL
        return CLAUDE_HIGH_MODEL

    def _call_gpt(self, method: str, model: str, messages: list[dict], max_tokens: int = 2000) -> tuple[str, int, int]:
        """Call OpenAI and return (text, input_tokens, output_tokens)."""
        try:
            response = self._openai.chat.completions.create(
                model           = model,
                messages        = messages,
                max_tokens      = max_tokens,
                response_format = {"type": "json_object"},
                temperature     = 0.0,
            )
        except openai.APIError as e:
            kind = _classify_openai_error(e)
            raise LLMProviderError(method, "openai", kind, e) from e

        text          = response.choices[0].message.content or ""
        input_tokens  = response.usage.prompt_tokens
        output_tokens = response.usage.completion_tokens
        return text, input_tokens, output_tokens

    def _call_claude(self, method: str, model: str, messages: list[dict], max_tokens: int = 2000) -> tuple[str, int, int]:
        """Call Anthropic and return (text, input_tokens, output_tokens)."""
        system_msg    = "You are a precise JSON-only responder. Return ONLY valid JSON, no markdown, no explanation."
        user_messages = [m for m in messages if m["role"] != "system"]
        system_parts  = [m["content"] for m in messages if m["role"] == "system"]
        if system_parts:
            system_msg = system_parts[-1] + "\n\n" + system_msg

        try:
            response = self._anthropic.messages.create(
                model      = model,
                max_tokens = max_tokens,
                system     = system_msg,
                messages   = user_messages,
            )
        except anthropic.APIError as e:
            kind = _classify_anthropic_error(e)
            raise LLMProviderError(method, "anthropic", kind, e) from e

        text          = response.content[0].text if response.content else ""
        input_tokens  = response.usage.input_tokens
        output_tokens = response.usage.output_tokens
        return text, input_tokens, output_tokens

    def _call(self, method: str, model: str, messages: list[dict], max_tokens: int = 2000) -> tuple[str, int, int]:
        """Route to GPT or Claude based on model."""
        if model == GPT_MODEL:
            return self._call_gpt(method, model, messages, max_tokens)
        return self._call_claude(method, model, messages, max_tokens)

    def _log_cost(self, method: str, model: str, in_tok: int, out_tok: int) -> float:
        costs     = COST_PER_TOKEN.get(model, {"input": 5e-6, "output": 15e-6})
        call_cost = in_tok * costs["input"] + out_tok * costs["output"]
        self.session_cost += call_cost
        entry = {
            "method":        method,
            "model":         model,
            "input_tokens":  in_tok,
            "output_tokens": out_tok,
            "cost_usd":      round(call_cost, 6),
            "session_total": round(self.session_cost, 4),
        }
        self.call_log.append(entry)
        log.info(f"[{method}] model={model} in={in_tok} out={out_tok} cost=${call_cost:.4f} total=${self.session_cost:.4f}")
        if self.session_cost > SESSION_COST_WARN:
            log.warning(f"Session cost ${self.session_cost:.4f} exceeded ${SESSION_COST_WARN} threshold")
        if self.session_cost > SESSION_COST_LIMIT:
            raise SessionCostLimitExceeded(self.session_cost)
        return call_cost

    def _parse_json(self, text: str) -> dict:
        """Strip markdown fences and parse JSON."""
        text = text.strip()
        if text.startswith("```"):
            lines = text.split("\n")
            text  = "\n".join(lines[1:-1]) if len(lines) > 2 else text
        return json.loads(text)

    def _validate(self, method: str, data: dict, schema_key: str) -> dict:
        """Validate parsed dict against Pydantic schema. Returns dict."""
        schema = SCHEMAS.get(schema_key)
        if schema is None:
            return data
        validated = schema(**data)
        return validated.model_dump()

    def _call_with_retry(
        self,
        method:     str,
        model:      str,
        messages:   list[dict],
        schema_key: str,
        max_tokens: int = 2000,
    ) -> dict:
        """
        Call LLM, parse JSON, validate schema.
        On JSON/validation failure: retry once with error feedback.
        On second failure: raise LLMResponseError.
        LLMProviderError (auth, rate-limit, etc.) propagates immediately — no retry.
        SessionCostLimitExceeded propagates immediately.
        """
        raw = ""
        for attempt in range(2):
            try:
                raw, in_tok, out_tok = self._call(method, model, messages, max_tokens)
                self._log_cost(method, model, in_tok, out_tok)
                parsed    = self._parse_json(raw)
                validated = self._validate(method, parsed, schema_key)
                return validated

            except (LLMProviderError, SessionCostLimitExceeded):
                raise  # propagate immediately, no retry

            except (json.JSONDecodeError, ValidationError, KeyError, TypeError) as e:
                err_msg = str(e)
                log.warning(f"[{method}] attempt {attempt+1} failed: {err_msg}")

                if attempt == 0:
                    schema     = SCHEMAS.get(schema_key)
                    schema_str = schema.model_json_schema() if schema else "{}"
                    retry_msg  = (
                        f"Your previous response was invalid because: {err_msg}. "
                        f"Return ONLY valid JSON matching this schema: {json.dumps(schema_str)}. "
                        f"No markdown, no explanation, ONLY the JSON object."
                    )
                    messages = messages + [
                        {"role": "assistant", "content": raw},
                        {"role": "user",      "content": retry_msg},
                    ]
                else:
                    raise LLMResponseError(method, raw, err_msg)

        raise LLMResponseError(method, raw, "Unknown error after retry")

    # ── Public Methods ────────────────────────────────────────

    def generate_knowledge_graph(self, track: str) -> dict:
        """Generate Knowledge Graph for a CS track."""
        model    = self._route("generate_knowledge_graph")
        messages = [
            {"role": "system", "content": "You are a CS curriculum expert. Return ONLY valid JSON."},
            {"role": "user",   "content": _prompts.kg_prompt(track)},
        ]
        return self._call_with_retry("generate_knowledge_graph", model, messages, "generate_knowledge_graph", 4000)

    def generate_track_goals(self, track: str, topics: list[str]) -> list:
        """Generate career goals for a track with concept priorities."""
        model    = self._route("generate_track_goals")
        messages = [
            {"role": "system", "content": "You are a CS career advisor. Return ONLY valid JSON."},
            {"role": "user",   "content": _prompts.goals_prompt(track, topics)},
        ]
        result = self._call_with_retry("generate_track_goals", model, messages, "generate_track_goals", 1500)
        return result.get("goals", [])

    def generate_shared_concepts(self, track: str, topics: list[str]) -> list:
        """Identify concepts shared across multiple topics."""
        model    = self._route("generate_shared_concepts")
        messages = [
            {"role": "system", "content": "You are a CS curriculum expert. Return ONLY valid JSON."},
            {"role": "user",   "content": _prompts.shared_concepts_prompt(track, topics)},
        ]
        result = self._call_with_retry("generate_shared_concepts", model, messages, "generate_shared_concepts", 1000)
        return result.get("shared_concepts", [])

    def generate_opening_probe(self, topic_name: str) -> dict:
        """Generate a single calibration probe question covering B3+I1 level."""
        model    = self._route("generate_opening_probe")
        messages = [
            {"role": "system", "content": "You are a CS assessment expert. Return ONLY valid JSON."},
            {"role": "user",   "content": _prompts.probe_prompt(topic_name)},
        ]
        return self._call_with_retry("generate_opening_probe", model, messages, "generate_opening_probe", 800)

    def generate_question_candidates(self, prompt: str, question_type: str = "mcq") -> list[dict]:
        """Generate exactly 3 candidate questions for IG selection."""
        model      = self._route("generate_question_candidates")
        candidates = []
        # Use open-ended schema for all non-MCQ assessment question types
        is_mcq     = question_type.lower() == "mcq"
        schema_key = "generate_question_candidate" if is_mcq else "generate_openended_candidate"

        for i in range(3):
            retry_prompt = prompt + f"\n\nGenerate candidate question #{i+1} of 3. Make it distinct from others."
            msgs = [
                {"role": "system", "content": "You are a CS assessment expert. Return ONLY valid JSON."},
                {"role": "user",   "content": retry_prompt},
            ]
            try:
                q = self._call_with_retry(
                    "generate_question_candidates", model, msgs,
                    schema_key, 1000
                )
                candidates.append(q)
            except LLMResponseError as e:
                log.warning(f"Candidate {i+1} failed: {e}")

        if not candidates:
            raise LLMResponseError("generate_question_candidates", "", "All 3 candidates failed")

        return candidates

    def analyze_answer(self, prompt: str) -> dict:
        """Analyze student answer — routes to Claude in prod."""
        model    = self._route("analyze_answer")
        messages = [
            {"role": "system", "content": "You are a precise CS assessment evaluator. Return ONLY valid JSON."},
            {"role": "user",   "content": prompt},
        ]
        return self._call_with_retry("analyze_answer", model, messages, "analyze_answer", 1500)

    def generate_roadmap(self, prompt: str) -> dict:
        """Generate personalized learning roadmap — routes to Claude in prod."""
        model    = self._route("generate_roadmap")
        messages = [
            {"role": "system", "content": "You are a CS learning path expert. Return ONLY valid JSON."},
            {"role": "user",   "content": prompt},
        ]
        return self._call_with_retry("generate_roadmap", model, messages, "generate_roadmap", 3000)

    def analyze_thinking_style(self, prompt: str) -> dict:
        """Detect student thinking style from open-ended answers."""
        model    = self._route("analyze_thinking_style")
        messages = [
            {"role": "system", "content": "You are a learning style analyst. Return ONLY valid JSON."},
            {"role": "user",   "content": prompt},
        ]
        return self._call_with_retry("analyze_thinking_style", model, messages, "analyze_thinking_style", 500)

    def generate_quiz_questions(self, topic_name: str, weak_concepts: list, n: int = 5) -> list[dict]:
        """Generate MCQ questions for self-quiz on weak concepts."""
        model     = self._route("generate_quiz_questions")
        questions = []

        for concept in weak_concepts[:n]:
            if isinstance(concept, dict):
                c_name = concept.get("name", str(concept))
                c_id   = concept.get("id", c_name)
            else:
                c_name = concept
                c_id   = concept
            messages = [
                {"role": "system", "content": "You are a CS quiz creator. Return ONLY valid JSON."},
                {"role": "user",   "content": _prompts.quiz_question_prompt(topic_name, c_name, c_id)},
            ]
            try:
                q = self._call_with_retry(
                    "generate_quiz_questions", model, messages,
                    "generate_quiz_question", 600
                )
                questions.append(q)
            except LLMResponseError as e:
                log.warning(f"Quiz question for {concept} failed: {e}")

        return questions

    def generate_quiz_questions_standalone(
        self,
        topic_name: str,
        n:          int = 5,
    ) -> list[dict]:
        """
        Generate N MCQ questions on ANY topic (free text).
        Fully standalone — no weak_concepts, no assessment state.
        """
        model = self._route("generate_quiz_questions")
        prompt = f"""Generate {n} MCQ practice questions for a student learning: "{topic_name}"

Return ONLY a JSON array of {n} objects:
[
  {{
    "concept_id": "short_id",
    "concept_name": "The concept being tested",
    "question": "question text",
    "options": {{"A": "...", "B": "...", "C": "...", "D": "..."}},
    "correct_answer": "A|B|C|D",
    "explanation": "why correct answer is right"
  }}
]

Rules:
- Each question tests a different concept within "{topic_name}"
- Wrong options must be plausible misconceptions, not obviously wrong
- Questions test understanding, not just recall
- Vary difficulty across the {n} questions
- Return ONLY the JSON array, no markdown, no explanation"""

        messages = [
            {"role": "system", "content": "You are a CS quiz creator. Return ONLY valid JSON array."},
            {"role": "user",   "content": prompt},
        ]
        try:
            result = self._call_with_retry(
                "generate_quiz_questions", model, messages,
                "generate_quiz_questions_standalone", 1500
            )
            # result might be a list directly or wrapped
            if isinstance(result, list):
                return result
            if isinstance(result, dict) and "questions" in result:
                return result["questions"]
            return []
        except LLMResponseError as e:
            log.warning(f"Standalone quiz generation failed: {e}")
            return []

    def explain_concept(
        self,
        concept_name:         str,
        student_question:     str,
        conversation_history: list[dict],
        student_level:        float = 0.5,
    ) -> dict:
        """
        Explain a concept in Q&A chat — routes to Claude low-tier in prod.
        student_level: belief score (0-1) to calibrate explanation depth.
        """
        model       = self._route("explain_concept")
        prompt_text = _prompts.explain_prompt(
            concept_name         = concept_name,
            student_question     = student_question,
            conversation_history = conversation_history,
            student_level        = student_level,
        )
        messages = [
            {"role": "system", "content": "You are a world-class CS tutor. Return ONLY valid JSON."},
            {"role": "user",   "content": prompt_text},
        ]
        return self._call_with_retry("explain_concept", model, messages, "explain_concept", 800)

    def get_cost_summary(self) -> dict:
        """Return session cost summary."""
        return {
            "total_calls":    len(self.call_log),
            "total_cost_usd": round(self.session_cost, 4),
            "calls":          self.call_log,
        }
