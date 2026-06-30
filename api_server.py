"""
api_server.py — REST API for Diagnostic Assessment Agent
=========================================================
Production-ready FastAPI server with:
  - API key authentication (X-API-Key header)
  - Per-IP rate limiting (configurable via env)
  - Env-driven CORS origins
  - Request body size limit (default 1 MB)
  - Startup-time config validation
  - Per-student locking via Storage thread-safety
  - Proper HTTP status codes for LLM provider errors
  - /health endpoint is PUBLIC — no auth required (monitoring tools)

Install:
  pip install fastapi uvicorn python-dotenv openai anthropic pydantic

Run:
  uvicorn api_server:app --host 0.0.0.0 --port 8000

Environment variables (.env):
  OPENAI_API_KEY=sk-...
  ANTHROPIC_API_KEY=sk-ant-...
  MODE=prod               # demo = all GPT-4o | prod = GPT-4o + Claude
  DATA_DIR=./data         # where KG + state files are stored
  API_KEYS=secret1,secret2
  ALLOW_NO_AUTH=false     # set true only for local dev
  CORS_ORIGINS=https://your-courses-site.com,http://localhost:3000
  RATE_LIMIT_PER_MINUTE=60
  MAX_BODY_BYTES=1048576  # 1 MB default

Endpoints:
  GET  /health                       → health check (NO auth required)
  POST /api/assessment/topics        → list topics for a track
  POST /api/assessment/start         → start session, get first action
  POST /api/assessment/next          → get next question
  POST /api/assessment/submit        → submit answer
  POST /api/assessment/roadmap       → generate roadmap
  GET  /api/assessment/state/{id}    → load existing session
  POST /api/assessment/probe         → run opening probe
  POST /api/assessment/probe/submit  → submit probe answer
  POST /api/quiz/start               → start self-quiz
  POST /api/quiz/submit              → submit quiz answer
  POST /api/chat/ask                 → Q&A chat
"""

import os
import time
import logging
import threading
from collections import defaultdict
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Optional

from dotenv import load_dotenv
load_dotenv(Path(__file__).parent / ".env")

from fastapi import FastAPI, HTTPException, Depends, Request, Header
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import Response, FileResponse
from pydantic import BaseModel

from llm_client import LLMClient, LLMResponseError, LLMProviderError, LLMConfigError, SessionCostLimitExceeded
from storage import Storage
from assessment_runner import AssessmentRunner
from quiz_engine import QuizRunner
from explain_chat import ExplainChat
from mentor_logic_final import MentorAgent, QAState, MentorMode

# ── Logging ───────────────────────────────────────────────────
logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
log = logging.getLogger(__name__)

# ── Config from env ───────────────────────────────────────────
_RAW_API_KEYS         = os.getenv("API_KEYS", "")
API_KEYS: set[str]    = {k.strip() for k in _RAW_API_KEYS.split(",") if k.strip()}
ALLOW_NO_AUTH         = os.getenv("ALLOW_NO_AUTH", "false").lower() in ("1", "true", "yes")

_RAW_CORS             = os.getenv("CORS_ORIGINS", "http://localhost:3000")
CORS_ORIGINS          = [o.strip() for o in _RAW_CORS.split(",") if o.strip()]
# In local dev (ALLOW_NO_AUTH=true), allow all origins so ui.html works from any source
if ALLOW_NO_AUTH:
    CORS_ORIGINS = ["*"]

RATE_LIMIT_PER_MINUTE = int(os.getenv("RATE_LIMIT_PER_MINUTE", "60"))
MAX_BODY_BYTES        = int(os.getenv("MAX_BODY_BYTES", str(1024 * 1024)))
BACKEND_URL           = os.getenv("BACKEND_URL", "http://localhost:3000")


# ── Startup validation ────────────────────────────────────────

def _validate_startup_config() -> None:
    """Fail fast at startup if critical config is missing."""
    errors = []

    if not os.getenv("OPENAI_API_KEY"):
        errors.append("OPENAI_API_KEY is not set")
    if not os.getenv("ANTHROPIC_API_KEY"):
        errors.append("ANTHROPIC_API_KEY is not set")
    if not API_KEYS and not ALLOW_NO_AUTH:
        errors.append(
            "API_KEYS is empty and ALLOW_NO_AUTH is not set. "
            "Set API_KEYS=<secret> or ALLOW_NO_AUTH=true for local dev."
        )

    if errors:
        for err in errors:
            log.error(f"Startup config error: {err}")
        raise RuntimeError(
            "Server misconfigured. Fix the following before starting:\n"
            + "\n".join(f"  - {e}" for e in errors)
        )


# ── Rate limiter ──────────────────────────────────────────────

class _RateLimiter:
    """Simple in-memory sliding-window rate limiter per IP."""

    def __init__(self, limit: int):
        self.limit   = limit          # 0 = disabled
        self._counts: dict[str, list] = defaultdict(list)
        self._lock   = threading.Lock()

    def check(self, ip: str) -> bool:
        """Return True if request is allowed, False if rate-limited."""
        if self.limit == 0:
            return True
        now    = time.time()
        window = 60.0
        with self._lock:
            timestamps = [t for t in self._counts[ip] if now - t < window]
            if len(timestamps) >= self.limit:
                return False
            timestamps.append(now)
            self._counts[ip] = timestamps
        return True


_rate_limiter = _RateLimiter(RATE_LIMIT_PER_MINUTE)


# ── Middleware ────────────────────────────────────────────────

class BodySizeLimitMiddleware(BaseHTTPMiddleware):
    """Reject requests whose body exceeds MAX_BODY_BYTES."""

    async def dispatch(self, request: Request, call_next):
        content_length = request.headers.get("content-length")
        if content_length and int(content_length) > MAX_BODY_BYTES:
            return Response(
                content=f"Request body too large (max {MAX_BODY_BYTES} bytes)",
                status_code=413,
            )
        return await call_next(request)


# ── Lifespan ──────────────────────────────────────────────────

@asynccontextmanager
async def lifespan(app: FastAPI):
    _validate_startup_config()
    log.info("Startup config OK")

    global _llm, _storage, _runner
    _llm     = LLMClient()
    _storage = Storage()
    _runner  = AssessmentRunner(_llm, _storage)
    log.info("Singletons initialised")

    yield

    log.info("Shutting down")


# ── App setup ─────────────────────────────────────────────────
app = FastAPI(
    title       = "Diagnostic Assessment Agent API",
    description = "AI-powered student assessment and personalised roadmap generator",
    version     = "1.1.0",
    lifespan    = lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins     = CORS_ORIGINS,
    allow_credentials = True,
    allow_methods     = ["*"],
    allow_headers     = ["*"],
)
app.add_middleware(BodySizeLimitMiddleware)


# ── Singletons (populated in lifespan) ───────────────────────
_llm:     Optional[LLMClient]        = None
_storage: Optional[Storage]          = None
_runner:  Optional[AssessmentRunner] = None


# ── Auth dependency ───────────────────────────────────────────

def require_auth(x_api_key: Optional[str] = Header(default=None)):
    """Validate X-API-Key header unless ALLOW_NO_AUTH=true."""
    if ALLOW_NO_AUTH:
        return
    if not x_api_key or x_api_key not in API_KEYS:
        raise HTTPException(status_code=401, detail="Invalid or missing API key")


# ── Rate-limit dependency ─────────────────────────────────────

def check_rate_limit(request: Request):
    ip = request.client.host if request.client else "unknown"
    if not _rate_limiter.check(ip):
        raise HTTPException(
            status_code=429,
            detail=f"Rate limit exceeded ({RATE_LIMIT_PER_MINUTE} req/min). Retry later.",
        )


# ── Shared dependency bundle (auth + rate) ────────────────────

def _common_deps(
    request: Request,
    _auth   = Depends(require_auth),
    _rate   = Depends(check_rate_limit),
):
    return None


# ── Dependency: singletons ────────────────────────────────────

def get_runner() -> AssessmentRunner:
    return _runner

def get_quiz_runner() -> QuizRunner:
    """Per-request QuizRunner with its own LLMClient (isolated session_cost)."""
    return QuizRunner(LLMClient())

def get_chat() -> ExplainChat:
    """Per-request ExplainChat with its own LLMClient (isolated session_cost)."""
    return ExplainChat(LLMClient())


# ── LLM error → HTTP status ───────────────────────────────────

def _llm_provider_http(e: LLMProviderError) -> HTTPException:
    """Map LLMProviderError kinds to appropriate HTTP status codes."""
    kind_map = {
        "auth":           (502, "Upstream LLM provider rejected credentials — check server API key configuration."),
        "permission":     (502, "Upstream LLM provider permission denied — check API key scopes."),
        "rate_limit":     (503, "Upstream LLM provider rate limit reached. Retry in a few seconds."),
        "timeout":        (503, "Upstream LLM provider timed out. Retry shortly."),
        "connection":     (503, "Could not connect to LLM provider. Retry shortly."),
        "bad_request":    (502, "Malformed request to LLM provider (server bug — please report)."),
        "provider_error": (502, f"LLM provider error: {e.original}"),
    }
    status, detail = kind_map.get(e.kind, (502, str(e)))
    return HTTPException(status_code=status, detail=detail)


# ══════════════════════════════════════════════════════════════
# REQUEST / RESPONSE MODELS
# ══════════════════════════════════════════════════════════════

class TopicsRequest(BaseModel):
    track: str

class StartRequest(BaseModel):
    student_id:      str
    track:           str
    # Frontend sends `goals` (optional list of goal strings).
    # selected_topics is now optional — if omitted, all topics are selected.
    selected_topics: Optional[list[str]] = None
    goals:           Optional[list[str]] = None   # frontend field
    goal:            Optional[str]       = None
    topic_levels:    Optional[dict]      = None

    @property
    def resolved_goal(self) -> Optional[str]:
        if self.goal:
            return self.goal
        if self.goals:
            return "; ".join(self.goals)
        return None

class NextQuestionRequest(BaseModel):
    # Frontend sends session_id (which equals student_id in our stateful store).
    # Also accept answer/explanation so we can do submit + next in one call.
    student_id:  Optional[str] = None
    session_id:  Optional[str] = None
    answer:      Optional[str] = None
    explanation: Optional[str] = None

    @property
    def resolved_id(self) -> str:
        return self.student_id or self.session_id or ""

class SubmitRequest(BaseModel):
    student_id:  str
    answer:      str
    explanation: str
    question:    dict

class RoadmapRequest(BaseModel):
    student_id: str

class ProbeRequest(BaseModel):
    student_id: str
    topic_id:   str

class ProbeSubmitRequest(BaseModel):
    student_id:  str
    topic_id:    str
    answer:      str
    explanation: str
    probe_data:  dict

class QuizRequest(BaseModel):
    """Standalone quiz — just a topic name (free text) and how many questions."""
    topic_name:  str  = "Machine Learning"   # free text, user types anything
    n_questions: int  = 5
    # frontend also sends track + topic as separate fields — accept both
    track:   Optional[str] = None
    topic:   Optional[str] = None

    def validated_n(self) -> int:
        """Clamp n_questions to [1, 20]."""
        return max(1, min(int(self.n_questions), 20))

    @property
    def resolved_topic(self) -> str:
        """Return whichever topic field is populated."""
        return self.topic or self.topic_name or "Machine Learning"

class QuizAnswerRequest(BaseModel):
    """Submit an answer for the current quiz question."""
    selected_answer: str            # "A", "B", "C", or "D"
    quiz_session:    Optional[dict] = None   # stateless: full session dict
    session_id:      Optional[str]  = None   # stateful: UUID from /api/quiz/start

class ChatRequest(BaseModel):
    student_id:   str
    concept_id:   str
    question:     str
    chat_session: Optional[dict] = None

class ChatStartRequest(BaseModel):
    student_id: str
    track:      str = "General"

class ChatAskRequest(BaseModel):
    session_id: str
    question:   str
    concept:    Optional[str] = None

# ── In-memory session stores (process-local; fine for single-server dev) ──────
import uuid as _uuid
_QUIZ_SESSIONS: dict       = {}  # session_id → full quiz session dict
_CHAT_SESSIONS: dict       = {}  # session_id → { session_dict, student_id, track, used }
_ASSESSMENT_SESSIONS: dict = {}  # student_id → { current_question, question_number }


# ══════════════════════════════════════════════════════════════
# HELPERS
# ══════════════════════════════════════════════════════════════

def _load_state_or_404(runner: AssessmentRunner, student_id: str):
    state = runner.storage.load_state(student_id)
    if state is None:
        raise HTTPException(
            status_code=404,
            detail=f"No session found for student '{student_id}'. Call /start first.",
        )
    return state


def _state_to_dict(state) -> dict:
    topics_summary = {}
    for tid, topic in state.topics.items():
        concepts = {}
        for cid, c in topic.concepts.items():
            concepts[cid] = {
                "name":         c.name,
                "level":        c.level,
                "P":            round(c.P, 3),
                "gap_type":     c.gap_type,
                "misconception": c.misconception,
                "confirmed":    c.P > 0.85,
                "weak":         c.P < 0.15,
            }
        topics_summary[tid] = {
            "name":          topic.name,
            "concepts":      concepts,
            "claimed_level": topic.claimed_level.value if topic.claimed_level else "B",
        }
    return {
        "student_id":        state.student_id,
        "track":             state.track,
        "questions_asked":   state.questions_asked,
        "student_goal":      getattr(state, "student_goal", None),
        "thinking_style":    state.profile.thinking_style.value,
        "topics":            topics_summary,
        "unselected_topics": state.unselected_topics,
    }


# ══════════════════════════════════════════════════════════════
# ENDPOINTS
# ══════════════════════════════════════════════════════════════


def safe_json(obj):
    """Recursively convert non-JSON-serializable objects (dataclasses, enums) to plain types."""
    import dataclasses, enum
    if dataclasses.is_dataclass(obj) and not isinstance(obj, type):
        return safe_json(dataclasses.asdict(obj))
    if isinstance(obj, enum.Enum):
        return obj.value
    if isinstance(obj, dict):
        return {k: safe_json(v) for k, v in obj.items()}
    if isinstance(obj, (list, tuple)):
        return [safe_json(i) for i in obj]
    return obj


# ── /health is intentionally public — no auth, no rate limit ──

def _fmt_options(raw) -> list:
    """Convert options dict {A:...,B:...,C:...,D:...} or list to a plain list."""
    if isinstance(raw, dict):
        return [raw[k] for k in sorted(raw.keys()) if k in ("A","B","C","D")]
    if isinstance(raw, list):
        return raw
    return []

@app.get("/health")
def health_check():
    """
    Health check endpoint. Intentionally bypasses authentication so
    monitoring tools (UptimeRobot, Grafana, load balancers) can reach it.
    """
    return {
        "status":  "ok",
        "mode":    os.getenv("MODE", "demo"),
        "version": "1.1.0",
    }


# ── /ui serves the HTML interface — public, no auth ──────────
@app.get("/ui")
@app.get("/")
def serve_ui():
    """Serve the assessment UI. Open http://localhost:8000 in your browser."""
    ui_path = Path(__file__).parent / "ui.html"
    if not ui_path.exists():
        raise HTTPException(status_code=404, detail="ui.html not found next to api_server.py")
    return FileResponse(ui_path, media_type="text/html")


@app.post("/api/assessment/topics")
def get_topics(
    req:    TopicsRequest,
    runner: AssessmentRunner = Depends(get_runner),
    _=Depends(_common_deps),
):
    try:
        kg_data = runner._load_or_generate_kg(req.track)
    except LLMProviderError as e:
        raise _llm_provider_http(e)
    except LLMResponseError as e:
        raise HTTPException(status_code=503, detail=f"LLM error: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    kg    = kg_data["knowledge_graph"]
    goals = kg_data.get("goals", [])

    topics_out = {}
    for tid, t in kg.get("topics", {}).items():
        topics_out[tid] = {
            "id":               tid,
            "name":             t.get("name", tid),
            "concept_count":    len(t.get("concepts", [])),
            "levels_available": sorted(set(
                c["level"][0] for c in t.get("concepts", [])
            )),
        }

    return {"track": req.track, "topics": topics_out, "goals": goals}


def _action_to_question_response(action: dict, question_number: int) -> dict:
    """Convert an internal action dict to the simplified shape the frontend expects."""
    sel = action.get("selected_question", {})
    concepts = action.get("concepts", [])
    concept_name = (
        sel.get("concept_name")
        or (concepts[0]["name"] if concepts else "")
    )
    question_text = (
        sel.get("question")
        or sel.get("text")
        or action.get("question", "")
    )
    return {
        "done":            False,
        "session_id":      action.get("_student_id", ""),
        "question":        question_text,
        "question_number": question_number,
        "topic":           action.get("topic_name", action.get("topic", "")),
        "concept":         concept_name,
        "question_type":   action.get("question_type", "open_ended"),
    }


@app.post("/api/assessment/start")
def start_assessment(
    req:    StartRequest,
    runner: AssessmentRunner = Depends(get_runner),
    _=Depends(_common_deps),
):
    """
    Start assessment. Frontend sends { student_id, track, goals? }.
    Returns { session_id, question, question_number, topic, concept, question_type }.
    """
    # Resolve selected_topics: use provided list, or fall back to ALL topics in the KG
    selected_topics = req.selected_topics
    if not selected_topics:
        try:
            kg_data = runner._load_or_generate_kg(req.track)
            selected_topics = list(kg_data["knowledge_graph"].get("topics", {}).keys())
        except Exception:
            selected_topics = []   # runner.start() will handle gracefully

    try:
        result = runner.start(
            student_id      = req.student_id,
            track           = req.track,
            selected_topics = selected_topics,
            goal            = req.resolved_goal,
            topic_levels    = req.topic_levels or {},
        )
    except LLMProviderError as e:
        raise _llm_provider_http(e)
    except SessionCostLimitExceeded as e:
        raise HTTPException(status_code=402, detail=str(e))
    except LLMResponseError as e:
        raise HTTPException(status_code=503, detail=f"LLM error: {str(e)}")
    except Exception as e:
        log.exception("start() failed")
        raise HTTPException(status_code=500, detail=str(e))

    state  = result["state"]
    action = result["action"]

    # Generate the first actual question (start() returns the action blueprint, not the text)
    try:
        action = runner.next_question(state)
    except Exception as e:
        log.error(f"First question generation failed: {e}")
        raise HTTPException(status_code=500, detail=f"Question generation failed: {e}")

    # Store current question for the /next endpoint to use when submitting answer
    action["_student_id"] = req.student_id
    _ASSESSMENT_SESSIONS[req.student_id] = {
        "current_question": action,
        "question_number":  1,
    }

    resp = _action_to_question_response(action, 1)
    resp["session_id"] = req.student_id   # session_id = student_id in stateful store
    return resp


@app.get("/api/assessment/state/{student_id}")
def get_state(
    student_id: str,
    runner:     AssessmentRunner = Depends(get_runner),
    _=Depends(_common_deps),
):
    state = _load_state_or_404(runner, student_id)
    return {"state": _state_to_dict(state)}


@app.post("/api/assessment/probe")
def run_probe(
    req:    ProbeRequest,
    runner: AssessmentRunner = Depends(get_runner),
    _=Depends(_common_deps),
):
    state = _load_state_or_404(runner, req.student_id)
    try:
        probe = runner.run_probe(state, req.topic_id)
    except LLMProviderError as e:
        raise _llm_provider_http(e)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    return probe


@app.post("/api/assessment/probe/submit")
def submit_probe(
    req:    ProbeSubmitRequest,
    runner: AssessmentRunner = Depends(get_runner),
    _=Depends(_common_deps),
):
    state = _load_state_or_404(runner, req.student_id)
    try:
        state = runner.submit_probe(
            state, req.topic_id, req.answer, req.explanation, req.probe_data
        )
    except LLMProviderError as e:
        raise _llm_provider_http(e)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    return {"state": _state_to_dict(state)}


@app.post("/api/assessment/next")
def next_question(
    req:    NextQuestionRequest,
    runner: AssessmentRunner = Depends(get_runner),
    _=Depends(_common_deps),
):
    """
    Combined submit-answer + get-next-question endpoint.
    Frontend sends { session_id, answer, explanation }.
    Returns { done, question, question_number, topic, concept, question_type } or { done: true, roadmap }.
    """
    student_id = req.resolved_id
    if not student_id:
        raise HTTPException(status_code=400, detail="session_id is required")

    state = _load_state_or_404(runner, student_id)
    sess  = _ASSESSMENT_SESSIONS.get(student_id, {})
    current_q = sess.get("current_question", {})
    q_number  = sess.get("question_number", 1)

    # Submit the answer if one was provided
    if req.answer:
        try:
            result = runner.submit(
                state       = state,
                answer      = req.answer,
                explanation = req.explanation or "",
                question    = current_q,
            )
        except LLMProviderError as e:
            raise _llm_provider_http(e)
        except SessionCostLimitExceeded as e:
            raise HTTPException(status_code=402, detail=str(e))
        except LLMResponseError as e:
            raise HTTPException(status_code=503, detail=f"LLM error: {str(e)}")
        except Exception as e:
            log.exception("submit() failed")
            raise HTTPException(status_code=500, detail=str(e))

        state  = result["state"]
        action = result["action"]

        # If done → generate roadmap immediately
        if action.get("action") in ("build_roadmap", "complete"):
            try:
                roadmap = runner.get_roadmap(state, available_courses=[])
            except Exception as e:
                log.error(f"Roadmap generation failed: {e}")
                roadmap = {"headline": "Assessment complete!", "topics": []}
            _ASSESSMENT_SESSIONS.pop(student_id, None)
            return {"done": True, "roadmap": safe_json(roadmap)}

        # Otherwise generate the next question
        try:
            action = runner.next_question(state)
        except LLMProviderError as e:
            raise _llm_provider_http(e)
        except SessionCostLimitExceeded as e:
            raise HTTPException(status_code=402, detail=str(e))
        except LLMResponseError as e:
            raise HTTPException(status_code=503, detail=f"LLM error: {str(e)}")
        except Exception as e:
            log.exception("next_question() failed")
            raise HTTPException(status_code=500, detail=str(e))

        q_number += 1
        action["_student_id"] = student_id
        _ASSESSMENT_SESSIONS[student_id] = {
            "current_question": action,
            "question_number":  q_number,
        }
        resp = _action_to_question_response(action, q_number)
        resp["session_id"] = student_id
        return resp

    # No answer provided — just return current stored question (retry / first call)
    if current_q:
        resp = _action_to_question_response(current_q, q_number)
        resp["session_id"] = student_id
        return resp
    raise HTTPException(status_code=400, detail="No current question found. Call /api/assessment/start first.")


@app.post("/api/assessment/submit")
def submit_answer(
    req:    SubmitRequest,
    runner: AssessmentRunner = Depends(get_runner),
    _=Depends(_common_deps),
):
    state = _load_state_or_404(runner, req.student_id)
    try:
        result = runner.submit(
            state       = state,
            answer      = req.answer,
            explanation = req.explanation,
            question    = req.question,
        )
    except LLMProviderError as e:
        raise _llm_provider_http(e)
    except SessionCostLimitExceeded as e:
        raise HTTPException(status_code=402, detail=str(e))
    except LLMResponseError as e:
        raise HTTPException(status_code=503, detail=f"LLM error: {str(e)}")
    except Exception as e:
        log.exception("submit() failed")
        raise HTTPException(status_code=500, detail=str(e))

    return {
        "state":          _state_to_dict(result["state"]),
        "action":         result["action"],
        "brain_analysis": getattr(result["state"], "_last_brain_analysis", {}),
    }


@app.get("/api/assessment/roadmap/{student_id}")
def get_roadmap_get(student_id: str, req: Request):
    """GET alias so the frontend can load the roadmap without re-posting."""
    state = load_session(student_id)
    if not state:
        raise HTTPException(status_code=404, detail="No session found for this student")
    runner = AssessmentOrchestrator()
    try:
        result = runner.get_roadmap(state, available_courses=[])
        return result
    except Exception:
        raise HTTPException(status_code=500, detail="Could not generate roadmap")


@app.post("/api/assessment/roadmap")
def get_roadmap(
    req:    RoadmapRequest,
    runner: AssessmentRunner = Depends(get_runner),
    _=Depends(_common_deps),
):
    state = _load_state_or_404(runner, req.student_id)

    # Fetch available courses from NestJS backend to inject into roadmap
    available_courses = []
    try:
        import urllib.request, json as _json
        with urllib.request.urlopen(f"{BACKEND_URL}/course", timeout=5) as r:
            data = _json.loads(r.read())
            available_courses = data.get("data", [])
    except Exception as e:
        log.warning(f"Could not fetch courses from backend: {e}")

    try:
        result = runner.get_roadmap(state, available_courses=available_courses)
    except LLMProviderError as e:
        raise _llm_provider_http(e)
    except SessionCostLimitExceeded as e:
        raise HTTPException(status_code=402, detail=str(e))
    except (LLMResponseError, Exception) as e:
        log.exception("get_roadmap() failed")
        raise HTTPException(status_code=500, detail=str(e))
    return safe_json(result)


@app.post("/api/quiz/start")
def start_quiz(
    req:         QuizRequest,
    quiz_runner: QuizRunner        = Depends(get_quiz_runner),
    _=Depends(_common_deps),
):
    """
    Standalone quiz — user provides topic/topic_name as free text.
    Returns session_id + first question in the shape the React UI expects.
    """
    try:
        session = quiz_runner.start_quiz(
            topic_name  = req.resolved_topic,
            n_questions = req.validated_n(),
        )
    except LLMProviderError as e:
        raise _llm_provider_http(e)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    # Store session server-side so the client only needs to track a session_id
    sid = str(_uuid.uuid4())
    _QUIZ_SESSIONS[sid] = session

    # Extract first question into the shape QuizStartResponse expects
    first_q = session["questions"][0] if session.get("questions") else {}
    return {
        "session_id":      sid,
        "topic":           session.get("topic", req.resolved_topic),
        "total_questions": session.get("total_questions", 0),
        "question_number": 1,
        "question": {
            "concept_id":   first_q.get("concept_id",   "q1"),
            "concept_name": first_q.get("concept_name", req.resolved_topic),
            "question":     first_q.get("question",     first_q.get("text", "")),
            "options":      _fmt_options(first_q.get("options", {})),
        },
    }


@app.post("/api/quiz/submit")
def submit_quiz_answer(
    req:         QuizAnswerRequest,
    quiz_runner: QuizRunner        = Depends(get_quiz_runner),
    _=Depends(_common_deps),
):
    """
    Legacy stateless submit — accepts full quiz_session dict.
    """
    if req.quiz_session is None:
        raise HTTPException(status_code=400, detail="quiz_session required for this endpoint")
    session = quiz_runner.submit_answer(
        quiz_session    = req.quiz_session,
        selected_answer = req.selected_answer,
    )
    return session


@app.post("/api/quiz/answer")
def quiz_answer(
    req:         QuizAnswerRequest,
    quiz_runner: QuizRunner = Depends(get_quiz_runner),
    _=Depends(_common_deps),
):
    """
    Stateful answer endpoint — frontend sends session_id + selected_answer.
    Returns QuizAnswerResponse shape the React UI expects.
    """
    if not req.session_id or req.session_id not in _QUIZ_SESSIONS:
        raise HTTPException(status_code=404, detail="Quiz session not found. Start a new quiz.")

    session = _QUIZ_SESSIONS[req.session_id]
    session = quiz_runner.submit_answer(
        quiz_session    = session,
        selected_answer = req.selected_answer,
    )
    _QUIZ_SESSIONS[req.session_id] = session  # update store

    idx       = session.get("current_index", 0)
    questions = session.get("questions", [])
    finished  = session.get("finished", False) or idx >= len(questions)

    # Shape the previous question's data for feedback
    prev_idx  = max(0, idx - 1)
    prev_q    = questions[prev_idx] if questions else {}
    answers   = session.get("answers", [])
    last_ans  = answers[-1] if answers else {}

    next_q = None
    if not finished and idx < len(questions):
        nq = questions[idx]
        next_q = {
            "concept_id":   nq.get("concept_id",   f"q{idx+1}"),
            "concept_name": nq.get("concept_name", session.get("topic", "")),
            "question":     nq.get("question",     nq.get("text", "")),
            "options":      _fmt_options(nq.get("options", {})),
        }

    summary = None
    if finished:
        correct = session.get("correct_count", 0)
        total   = session.get("total_questions", len(questions))
        summary = {
            "topic":            session.get("topic", ""),
            "total_questions":  total,
            "correct":          correct,
            "score_pct":        round(correct / total * 100) if total else 0,
            "weak_concepts":    [],
            "strong_concepts":  [],
        }

    return {
        "correct":       last_ans.get("is_correct", False),
        "explanation":   prev_q.get("explanation", ""),
        "correct_answer":prev_q.get("correct_answer", ""),
        "done":          finished,
        "question":      next_q,
        "question":      next_q,
        "question_number": idx + 1 if not finished else None,
        "summary":       summary,
    }


@app.post("/api/assessment/abandon")
def abandon_assessment(_=Depends(_common_deps)):
    """Abandon assessment — session stays on disk for roadmap access."""
    return {"message": "Session abandoned."}


@app.post("/api/chat/start")
def chat_start(
    req:  ChatStartRequest,
    chat: ExplainChat = Depends(get_chat),
    _=Depends(_common_deps),
):
    """Start a Q&A chat session for a topic/track."""
    MAX_QA_REQUESTS = 20
    session = chat.start_session(
        concept_id      = req.track,
        student_context = {"concept_name": req.track, "belief": 0.5},
    )
    sid = str(_uuid.uuid4())
    _CHAT_SESSIONS[sid] = {
        "session":    session,
        "student_id": req.student_id,
        "track":      req.track,
        "used":       0,
        "max":        MAX_QA_REQUESTS,
    }
    return {"session_id": sid, "requests_used": 0, "max_requests": MAX_QA_REQUESTS}


@app.post("/api/chat/session/ask")
def chat_session_ask(
    req:  ChatAskRequest,
    chat: ExplainChat = Depends(get_chat),
    _=Depends(_common_deps),
):
    """Stateful chat ask — frontend sends session_id + question."""
    entry = _CHAT_SESSIONS.get(req.session_id)
    if not entry:
        raise HTTPException(status_code=404, detail="Chat session not found. Start a new session.")

    if entry["used"] >= entry["max"]:
        return {
            "answer":        "You have reached the question limit for this session.",
            "concept_used":  entry.get("track"),
            "requests_used": entry["used"],
            "max_requests":  entry["max"],
            "session_ended": True,
        }

    try:
        resp = chat.ask(entry["session"], req.question)
    except LLMProviderError as e:
        raise _llm_provider_http(e)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    entry["used"] += 1
    _CHAT_SESSIONS[req.session_id] = entry

    return {
        "answer":        resp.get("explanation") or resp.get("answer") or "No response.",
        "concept_used":  entry.get("track"),
        "requests_used": entry["used"],
        "max_requests":  entry["max"],
        "session_ended": entry["used"] >= entry["max"] or resp.get("error") == "session_limit_reached",
    }


@app.post("/api/chat/ask")
def chat_ask(
    req:    ChatRequest,
    chat:   ExplainChat      = Depends(get_chat),
    runner: AssessmentRunner = Depends(get_runner),
    _=Depends(_common_deps),
):
    """Legacy concept-based chat (stateless, returns chat_session for caller to pass back)."""
    belief        = 0.5
    concept_name  = req.concept_id
    gap_type      = None
    misconception = None

    state = runner.storage.load_state(req.student_id)
    if state:
        for tid, topic in state.topics.items():
            if req.concept_id in topic.concepts:
                c             = topic.concepts[req.concept_id]
                belief        = c.P
                concept_name  = c.name
                gap_type      = c.gap_type
                misconception = c.misconception
                break

    if req.chat_session is None:
        session = chat.start_session(req.concept_id, {
            "concept_name":  concept_name,
            "belief":        belief,
            "gap_type":      gap_type,
            "misconception": misconception,
        })
    else:
        session = req.chat_session

    try:
        resp = chat.ask(session, req.question)
    except LLMProviderError as e:
        raise _llm_provider_http(e)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    return {
        "answer":          resp.get("explanation") or resp.get("answer") or "No response.",
        "key_points":      resp.get("key_points", []),
        "analogy":         resp.get("analogy", ""),
        "follow_up":       resp.get("follow_up_prompt", ""),
        "turns_used":      resp.get("turns_used", session.get("turns_used", 1)),
        "turns_remaining": resp.get("turns_remaining", 7),
        "chat_session":    session,
        "error":           resp.get("error"),
    }


@app.get("/api/metrics")
def metrics(_=Depends(_common_deps)):
    """Basic server metrics."""
    return {
        "active_assessment_sessions": len(_ASSESSMENT_SESSIONS),
        "active_quiz_sessions":       len(_QUIZ_SESSIONS),
        "active_chat_sessions":       len(_CHAT_SESSIONS),
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "api_server:app",
        host="0.0.0.0",
        port=int(os.getenv("PORT", 8000)),
        reload=False,
    )
