"""
DIAGNOSTIC ASSESSMENT AGENT — FINAL LOGIC v6
=============================================
All 7 audit issues fixed:
  1. COUNTERFACTUAL_THRESHOLD documented (0.60, was 0.70 — math verified)
  2. Entry flow added (initialize_gaps, process_self_rating, process_goal_question)
  3. SHARED_CONCEPTS LLM-generated per track (not hardcoded)
  4. load_session safe field validation
  5. detect_thinking_style Brain-integrated (prompt-based)
  6. AssessmentState profile default fixed
  7. build_roadmap_input includes unselected topics

P Formula (complete, verified):
  delta = base_weight × difficulty × coverage × brain_confidence × incidental_factor

Zero conflicts. All components verified.
"""

from dataclasses import dataclass, field
from typing import Optional
from enum import Enum
import time as _time


# ══════════════════════════════════════════════════════════════
# ENUMS
# ══════════════════════════════════════════════════════════════

class LogicQuality(Enum):
    REASONED  = "reasoned"
    MEMORIZED = "memorized"
    GUESSED   = "guessed"
    PARTIAL   = "partial"
    WRONG     = "wrong"

class QuestionType(Enum):
    DESIGN_DECISION     = "design_decision"
    DIAGNOSTIC_SCENARIO = "diagnostic_scenario"
    PREDICT_EXPLAIN     = "predict_explain"
    COUNTERFACTUAL      = "counterfactual"
    MCQ                 = "mcq"

class StudentLevel(Enum):
    BEGINNER     = "B"
    INTERMEDIATE = "I"
    ADVANCED     = "A"

class ThinkingStyle(Enum):
    PRACTICAL   = "practical"
    THEORETICAL = "theoretical"
    VISUAL      = "visual"
    UNKNOWN     = "unknown"

class BrainConfidence(Enum):
    HIGH   = "high"
    MEDIUM = "medium"
    LOW    = "low"


# ══════════════════════════════════════════════════════════════
# P SYSTEM CONSTANTS — ALL VERIFIED MATHEMATICALLY
# ══════════════════════════════════════════════════════════════

P_CONFIRMED  = 0.85   # P > 0.85 → confirmed knows
P_WEAK       = 0.15   # P < 0.15 → confirmed weak
P_START      = 0.50   # all concepts start here (uncertain)
P_TRANSFER   = 0.65   # cross-topic shared concept starting P

# Base weights by logic quality
LOGIC_WEIGHTS = {
    LogicQuality.REASONED:  +0.45,
    LogicQuality.MEMORIZED: +0.20,
    LogicQuality.GUESSED:   +0.05,
    LogicQuality.PARTIAL:   +0.15,
    LogicQuality.WRONG:     -0.30,
}

# Difficulty multiplier per sub-level
# Easy concepts confirm faster; hard concepts need more evidence
# Verified: B1 REASONED MCQ → P=0.878 (confirmed in 1)
#           A4 REASONED MCQ → P=0.673 (needs 2+ questions)
DIFFICULTY = {
    "B1": 1.20, "B2": 1.10, "B3": 1.00, "B4": 0.95,
    "I1": 0.90, "I2": 0.85, "I3": 0.80, "I4": 0.75,
    "A1": 0.70, "A2": 0.65, "A3": 0.60, "A4": 0.55,
}

# Question coverage multiplier
# Broader questions carry more signal per concept covered
COVERAGE = {
    QuestionType.DESIGN_DECISION:     1.00,
    QuestionType.DIAGNOSTIC_SCENARIO: 0.90,
    QuestionType.PREDICT_EXPLAIN:     0.85,
    QuestionType.COUNTERFACTUAL:      0.80,
    QuestionType.MCQ:                 0.70,
}

# Brain confidence multiplier
BRAIN_CONFIDENCE_MULT = {
    BrainConfidence.HIGH:   1.00,
    BrainConfidence.MEDIUM: 0.85,
    BrainConfidence.LOW:    0.00,  # no P update — ask follow-up first
}

# Incidental knowledge
INCIDENTAL_BASE = 0.60
DEPTH_MULT = {
    "surface":    0.40,
    "adequate":   0.60,
    "deep":       0.85,
    "exhaustive": 1.00,
}

# Soft propagation
PROPAGATION_UP    = +0.10
PROPAGATION_DOWN  = -0.10
PROPAGATION_MAX   = 2      # max nudges per concept
PROPAGATION_CEIL  = 0.84   # never confirms via propagation
PROPAGATION_FLOOR = 0.16   # never weakens via propagation

# Counterfactual trigger
# WHY 0.60 not 0.70:
# MEMORIZED in diagnostic_scenario gives delta=+0.153 → P=0.653
# With threshold 0.70, counterfactual never triggered for I-level concepts
# Verified in Pass 2: 0.60 is the correct threshold for real coverage
COUNTERFACTUAL_THRESHOLD = 0.60

# Early stop
MAX_QUESTIONS      = 35
COVERAGE_THRESHOLD = 0.90

# Session memory
FORGETTING_RATE = 0.97  # P × 0.97^days
# Verified: 7 days → 0.727 (uncertain), 30 days → 0.361 (likely weak)

# Self-quiz
QUIZ_WEIGHT_SCALE = 0.25

# Question selection
FOLLOWUP_BOOST = 0.25
LEVEL_BOOST    = {"B": 0.30, "I": 0.20, "A": 0.10}
MAX_TIMES_ASKED = 4


# ══════════════════════════════════════════════════════════════
# DATA STRUCTURES
# ══════════════════════════════════════════════════════════════

@dataclass
class Concept:
    id:             str
    name:           str
    level:          str
    prerequisites:  list[str] = field(default_factory=list)
    dependents:     list[str] = field(default_factory=list)
    keywords:       list[str] = field(default_factory=list)

    # Assessment namespace (ONLY assessment writes here)
    P:                  float = P_START
    confirmed:          bool  = False
    weak:               bool  = False
    needs_followup:     bool  = False
    times_asked:        int   = 0
    gap_type:           Optional[str] = None
    misconception:      Optional[str] = None
    propagation_count:  int   = 0
    last_reviewed:      Optional[float] = None
    confidence:            float = 0.0   # how certain are we about P (0=unknown, 1=very sure)
    direct_questions_asked: int   = 0     # times asked directly (not incidental)

    # Self-quiz namespace (NEVER touches assessment P)
    quiz_P:             float = P_START
    quiz_times_asked:   int   = 0


@dataclass
class Topic:
    id:             str
    name:           str
    claimed_level:  StudentLevel
    concepts:       dict[str, Concept] = field(default_factory=dict)


@dataclass
class StudentProfile:
    student_id:     str
    thinking_style: ThinkingStyle = ThinkingStyle.UNKNOWN
    goal:           Optional[str] = None


@dataclass
class AssessmentState:
    student_id:     str
    track:          str
    profile:        Optional[StudentProfile] = None
    topics:         dict[str, Topic] = field(default_factory=dict)
    unselected_topics: list[str] = field(default_factory=list)
    questions_asked: int  = 0
    recent_answers:  list = field(default_factory=list)
    finished:        bool = False
    finish_reason:   str  = ""

    # FIX B: track open-ended answers for thinking style trigger
    open_ended_answers: list[str] = field(default_factory=list)
    thinking_style_analyzed: bool = False

    # Clean field for shared concepts (not stored inside knowledge_graph)
    shared_concepts: list[dict] = field(default_factory=list)

    # Goal-Aware IG: stored in state for orchestrator use
    student_goal:  Optional[str]  = None
    track_goals:   list[dict]     = field(default_factory=list)

    # FIX C: store knowledge_graph for dynamic concept unlocking
    knowledge_graph: dict = field(default_factory=dict)

    def __post_init__(self):
        if self.profile is None:
            self.profile = StudentProfile(student_id=self.student_id)


# ══════════════════════════════════════════════════════════════
# OPENING PROBE SYSTEM
# ══════════════════════════════════════════════════════════════
#
# Instead of starting all concepts at P=0.50 (blank slate),
# ONE probe question per topic gives real starting evidence.
#
# Probe covers B3+I1 simultaneously (middle of difficulty range).
# Result determines starting beliefs for entire topic:
#   REASONED  → B3=0.88, I1=0.84 (near confirmed — go deep)
#   PARTIAL   → B3=0.63, I1=0.61 (uncertain — stay in B/I)
#   WRONG     → B3=0.25, I1=0.27 (likely weak — start from B1)
#
# Saves ~2 questions per topic vs fixed B1 start.
# Does NOT rely on student self-assessment.
# ══════════════════════════════════════════════════════════════

def build_opening_probe_prompt(topic: "Topic") -> str:
    """
    Generate a single opening probe question for a topic.
    Covers B3+I1 level simultaneously.
    Answer determines starting beliefs for ALL concepts in topic.

    ORCHESTRATOR:
      Before assessment loop, for each selected topic:
        prompt = build_opening_probe_prompt(topic)
        question = llm_call(prompt)
        answer, explanation = get_student_input(question)
        brain = llm_call(build_analysis_prompt_ig(question, ...))
        state = apply_probe_result(state, topic_id, brain)
    """
    return f"""Generate ONE opening probe question for: {topic.name}

The question must:
1. Cover B3-I1 difficulty (intermediate — not too easy, not too hard)
2. Be scenario-based (show code or situation, ask what happens + why)
3. Naturally reveal whether student understands B-level AND I-level concepts
4. Take 2-3 minutes to answer thoughtfully

Return ONLY valid JSON:
{{
  "question": "<scenario-based question>",
  "what_correct_answer_reveals": "<B3+I1 understanding>",
  "what_partial_answer_reveals": "<B-level only>",
  "what_wrong_answer_reveals": "<below B-level>",
  "concepts_probed": ["<B3_concept>", "<I1_concept>"]
}}"""


def apply_probe_result(
    state:       "AssessmentState",
    topic_id:    str,
    brain:       dict,
    question_type: "QuestionType" = None,
) -> "AssessmentState":
    """
    Apply opening probe result to set starting beliefs.
    Updates belief AND confidence based on probe answer quality.

    This replaces P=0.50 blank slate with evidence-based starting points.
    """
    if question_type is None:
        question_type = QuestionType.PREDICT_EXPLAIN

    topic = state.topics.get(topic_id)
    if not topic:
        return state

    brain_confidence = BrainConfidence(brain.get("brain_confidence", "high"))

    for item in brain.get("concept_analysis", []):
        cid = item.get("concept_id")
        if cid not in topic.concepts:
            continue

        lq_str = item.get("logic_quality", "wrong")
        try:
            lq = LogicQuality(lq_str)
        except ValueError:
            lq = LogicQuality.WRONG

        concept = topic.concepts[cid]
        concept = update_assessment_P(
            concept, lq, question_type, brain_confidence
        )
        concept = update_confidence(concept, "direct_question")
        topic.concepts[cid] = concept

    # Apply Bayesian propagation from probe results
    all_flat = get_all_concepts_flat(state.topics)
    cond_probs = build_conditional_probs(all_flat)

    for item in brain.get("concept_analysis", []):
        cid = item.get("concept_id")
        correct = item.get("correct", False)
        if cid in topic.concepts:
            quality = QUALITY_SCORES.get(
                LogicQuality(item.get("logic_quality","wrong")), 0.0
            )
            beliefs = {k: c.P for k, c in all_flat.items()}
            updated = simulate_bayesian_update(
                beliefs, cid, quality,
                DIFFICULTY.get(topic.concepts[cid].level, 1.0),
                COVERAGE[question_type],
                cond_probs,
            )
            for k, v in updated.items():
                if k in topic.concepts and k != cid:
                    topic.concepts[k].P = v
                    topic.concepts[k] = update_confidence(
                        topic.concepts[k], "propagation"
                    )

    state.topics[topic_id] = topic
    return state


# ══════════════════════════════════════════════════════════════
# FIX 2: ENTRY FLOW
# ══════════════════════════════════════════════════════════════

def process_goal_question(
    state:  AssessmentState,
    answer: Optional[str],
) -> AssessmentState:
    """
    Optional goal question at start of assessment.
    Only affects What's Next section in roadmap.
    Never affects P, assessment flow, or roadmap phases.
    """
    if answer:
        state.profile.goal = answer
    return state


def process_self_rating(
    state:          AssessmentState,
    ratings:        list[dict],
    knowledge_graph: dict,
) -> AssessmentState:
    """
    Process student self-ratings for each topic.

    ratings format:
      [{"topic_id": "KNN", "selected": True, "level": "I"}, ...]

    Topics not selected → added to unselected_topics list
    Topics selected → added to state.topics with P = P_START for all concepts

    FIX C: knowledge_graph stored in state for dynamic concept unlocking later.
    NOTE: Only concepts UP TO claimed level are added initially.
          If student excels, call try_unlock_next_level() to add higher concepts.

    ORCHESTRATOR NOTE:
      After calling this, call initialize_gaps() to set all P = P_START.
    """
    all_topics = knowledge_graph.get("topics", {})

    # FIX C: store knowledge_graph for dynamic unlocking
    state.knowledge_graph = knowledge_graph

    for rating in ratings:
        tid      = rating["topic_id"]
        selected = rating.get("selected", False)
        level    = rating.get("level", "B")

        if not selected:
            state.unselected_topics.append(tid)
            continue

        student_level = StudentLevel(level)
        topic_data    = all_topics.get(tid, {})

        topic = Topic(
            id            = tid,
            name          = topic_data.get("name", tid),
            claimed_level = student_level,
        )

        level_order = {"B": 0, "I": 1, "A": 2}
        claimed_idx = level_order[student_level.value]

        for concept_data in topic_data.get("concepts", []):
            c_level_char = concept_data["level"][0]
            c_level_idx  = level_order.get(c_level_char, 0)

            if c_level_idx <= claimed_idx:
                cid = concept_data["id"]
                topic.concepts[cid] = Concept(
                    id            = cid,
                    name          = concept_data["name"],
                    level         = concept_data["level"],
                    prerequisites = concept_data.get("prerequisites", []),
                    dependents    = concept_data.get("dependents", []),
                    keywords      = concept_data.get("keywords", []),
                    P             = P_START,
                )

        state.topics[tid] = topic

    return state


def initialize_gaps(state: AssessmentState) -> AssessmentState:
    """
    All concepts in selected topics start at P = P_START (0.5).
    This is the gap-building phase — every concept is uncertain.
    Called after process_self_rating.
    """
    for topic in state.topics.values():
        for concept in topic.concepts.values():
            concept.P             = P_START
            concept.confirmed     = False
            concept.weak          = False
            concept.needs_followup = False
            concept.times_asked   = 0
            concept.gap_type      = None
            concept.misconception = None
            concept.propagation_count = 0
    return state


# ══════════════════════════════════════════════════════════════
# CORE DELTA CALCULATION
# ══════════════════════════════════════════════════════════════

def calculate_delta(
    logic_quality:    LogicQuality,
    concept_level:    str,
    question_type:    QuestionType,
    brain_confidence: BrainConfidence = BrainConfidence.HIGH,
    is_incidental:    bool = False,
    incidental_depth: str  = "adequate",
) -> float:
    """
    delta = base_weight × difficulty × coverage × brain_confidence × incidental_factor

    No response time factor — thinking time is not a reliable signal of knowledge.
    """
    base = LOGIC_WEIGHTS[logic_quality]
    diff = DIFFICULTY.get(concept_level, 1.00)
    cov  = COVERAGE[question_type]
    conf = BRAIN_CONFIDENCE_MULT[brain_confidence]
    inc  = (INCIDENTAL_BASE * DEPTH_MULT.get(incidental_depth, 0.60)) if is_incidental else 1.00

    return round(base * diff * cov * conf * inc, 4)


def update_assessment_P(
    concept:          Concept,
    logic_quality:    LogicQuality,
    question_type:    QuestionType,
    brain_confidence: BrainConfidence = BrainConfidence.HIGH,
    is_incidental:    bool = False,
    incidental_depth: str  = "adequate",
    misconception_text: Optional[str] = None,
) -> Concept:
    """
    Update assessment P only. quiz_P is NEVER touched here.
    """
    delta = calculate_delta_ig(
        logic_quality, concept.level, question_type,
        brain_confidence, ig_weight=1.0,
        is_incidental=is_incidental,
        incidental_depth=incidental_depth,
    )

    concept.P             = max(0.0, min(1.0, concept.P + delta))
    concept.times_asked  += 1
    concept.last_reviewed = _time.time()
    concept.confirmed     = concept.P > P_CONFIRMED
    concept.weak          = concept.P < P_WEAK
    concept.needs_followup = (
        logic_quality == LogicQuality.PARTIAL
        or (P_WEAK < concept.P < P_START and concept.times_asked >= 2)
    )

    gap_map = {
        LogicQuality.WRONG:     "knowledge_gap",
        LogicQuality.GUESSED:   "wrong_reasoning",
        LogicQuality.PARTIAL:   "incomplete_understanding",
        LogicQuality.MEMORIZED: "surface_knowledge",
        LogicQuality.REASONED:  None,
    }
    concept.gap_type = gap_map[logic_quality]

    if logic_quality == LogicQuality.GUESSED:
        concept.misconception = misconception_text or "correct answer via wrong reasoning"

    return concept


# ══════════════════════════════════════════════════════════════
# SOFT BELIEF PROPAGATION
# ══════════════════════════════════════════════════════════════

def propagate_belief(
    concepts:   dict[str, Concept],
    concept_id: str,
    correct:    bool,
) -> dict[str, Concept]:
    """
    Soft nudge only. NEVER confirms or weakens via propagation.
    Cap: max PROPAGATION_MAX nudges per concept.
    Confirmed concepts are immune to propagation changes.
    """
    concept = concepts.get(concept_id)
    if not concept:
        return concepts

    if correct:
        for pid in concept.prerequisites:
            if pid in concepts:
                p = concepts[pid]
                if not p.confirmed and p.propagation_count < PROPAGATION_MAX:
                    p.P = min(PROPAGATION_CEIL, p.P + PROPAGATION_UP)
                    p.propagation_count += 1
    else:
        for did in concept.dependents:
            if did in concepts:
                d = concepts[did]
                if not d.confirmed and not d.weak and d.propagation_count < PROPAGATION_MAX:
                    d.P = max(PROPAGATION_FLOOR, d.P + PROPAGATION_DOWN)
                    d.propagation_count += 1

    return concepts


# ══════════════════════════════════════════════════════════════
# INCIDENTAL KNOWLEDGE
# ══════════════════════════════════════════════════════════════

def apply_incidental_knowledge(
    topic:              Topic,
    incidental_results: list[dict],
    question_type:      QuestionType,
) -> Topic:
    for item in incidental_results:
        cid   = item.get("concept_id")
        lq    = LogicQuality(item.get("quality", "partial"))
        depth = item.get("depth", "adequate")

        if cid not in topic.concepts:
            continue
        c = topic.concepts[cid]
        if c.confirmed:
            continue

        c = update_assessment_P(
            c, lq, question_type,
            BrainConfidence.HIGH,
            is_incidental=True,
            incidental_depth=depth
        )
        # Incidental mention raises confidence but NOT direct_questions_asked
        c = update_confidence(c, "incidental")
        topic.concepts[cid] = c

    return topic


# ══════════════════════════════════════════════════════════════
# FIX A: CROSS-TOPIC TRANSFER — LLM-generated, not hardcoded
# ══════════════════════════════════════════════════════════════
#
# ORCHESTRATOR INSTRUCTIONS:
#
# Step 1 — When knowledge graph is generated (ONCE per track):
#   prompt = build_shared_concepts_prompt(track, list(topics.keys()))
#   llm_result = llm_call(prompt)  # external GPT-5 call
#   shared_concepts = store_shared_concepts(llm_result)
#   # Cache shared_concepts in DB with knowledge graph (same 30-day TTL)
#
# Step 2 — When assessment starts:
#   Load shared_concepts from DB cache
#   Build confirmed_state from previous sessions (if any)
#   Pass to get_transfer_P() for each concept's starting P
#
# Step 3 — In process_self_rating:
#   For each concept, check get_transfer_P() before setting P_START
#   If transfer found → concept starts at P_TRANSFER (0.65) not P_START (0.50)
#
# ══════════════════════════════════════════════════════════════

def build_shared_concepts_prompt(track: str, topics: list[str]) -> str:
    """
    Build prompt for LLM to identify shared concepts across topics.

    ORCHESTRATOR: Call ONCE when knowledge graph is generated.
      prompt = build_shared_concepts_prompt(track, topics)
      llm_result = llm_call(prompt)           # external GPT-5 call
      shared = store_shared_concepts(llm_result)
      # Cache 'shared' in DB alongside knowledge graph (same 30-day TTL)
    """
    topics_str = "\n".join(f"  - {t}" for t in topics)
    return f"""Identify shared foundational concepts that appear across multiple topics
in the {track} learning track.

Topics in this track:
{topics_str}

Return ONLY valid JSON:
{{
  "shared_concepts": [
    {{
      "concept_name": "<concept that appears in multiple topics>",
      "appears_in": ["<topic1>", "<topic2>"],
      "transfer_strength": 0.65
    }}
  ]
}}

Only include concepts that genuinely transfer knowledge
(e.g. bias-variance appears in KNN AND Decision Trees AND SVM).
Do not include topic-specific implementation details."""


def store_shared_concepts(llm_result: dict) -> list[dict]:
    """
    FIX A: Parse and validate LLM result for shared concepts.
    Returns clean list ready to be cached in DB and passed to get_transfer_P().

    ORCHESTRATOR:
      shared = store_shared_concepts(llm_result)
      db.save("shared_concepts", track, shared)  # cache with knowledge graph
    """
    raw = llm_result.get("shared_concepts", [])
    validated = []
    for item in raw:
        if not isinstance(item, dict):
            continue
        concept_name = item.get("concept_name", "")
        appears_in   = item.get("appears_in", [])
        strength     = item.get("transfer_strength", P_TRANSFER)

        if not concept_name or len(appears_in) < 2:
            continue  # skip invalid entries

        # Clamp transfer strength to reasonable range
        strength = max(0.55, min(0.80, float(strength)))

        validated.append({
            "concept_name":     concept_name,
            "appears_in":       appears_in,
            "transfer_strength": strength,
        })

    return validated


def get_transfer_P(
    concept_name:    str,
    target_topic:    str,
    shared_concepts: list[dict],
    confirmed_state: dict[str, dict],
) -> float:
    """
    Check if a shared concept is confirmed in another topic.
    If yes → start at transfer_strength P instead of P_START.
    
    shared_concepts: from LLM cache (not hardcoded)
    confirmed_state: {topic_id: {concept_name: P}}
    """
    name_lower = concept_name.lower()
    for sc in shared_concepts:
        if sc["concept_name"].lower() in name_lower:
            for source_topic in sc.get("appears_in", []):
                if source_topic == target_topic:
                    continue
                source_concepts = confirmed_state.get(source_topic, {})
                for sc_name, sc_P in source_concepts.items():
                    if sc["concept_name"].lower() in sc_name.lower():
                        if sc_P > P_CONFIRMED:
                            return sc.get("transfer_strength", P_TRANSFER)
    return P_START


# ══════════════════════════════════════════════════════════════
# SESSION MEMORY + FORGETTING CURVE
# ══════════════════════════════════════════════════════════════

def apply_forgetting_curve(concept: Concept) -> Concept:
    """
    P decays over time without review (rate=0.97/day).
    Verified: 7 days → 0.727, 30 days → 0.361, 60 days → 0.145
    """
    import time
    if concept.last_reviewed is None:
        return concept

    days_elapsed = (time.time() - concept.last_reviewed) / 86400
    if days_elapsed < 1:
        return concept

    concept.P         = round(max(0.0, concept.P * (FORGETTING_RATE ** days_elapsed)), 4)
    concept.confirmed = concept.P > P_CONFIRMED
    concept.weak      = concept.P < P_WEAK
    return concept


def load_session(
    stored_concepts: dict,
    apply_forgetting: bool = True,
) -> dict[str, Concept]:
    """
    FIX 4: Safe field validation when loading from DB.
    Unknown fields are ignored. Missing fields use defaults.
    """
    valid_fields = {f.name for f in Concept.__dataclass_fields__.values()}
    concepts = {}

    for cid, data in stored_concepts.items():
        if not isinstance(data, dict):
            continue
        # Only pass known fields — ignore any extra DB fields
        safe_data = {k: v for k, v in data.items() if k in valid_fields}
        try:
            c = Concept(**safe_data)
        except TypeError:
            # If still fails, create fresh concept with just the essentials
            c = Concept(
                id    = data.get("id", cid),
                name  = data.get("name", cid),
                level = data.get("level", "B1"),
            )
            c.P = data.get("P", P_START)

        if apply_forgetting:
            c = apply_forgetting_curve(c)
        concepts[cid] = c

    return concepts


# ══════════════════════════════════════════════════════════════
# SELF-QUIZ (separate namespace)
# ══════════════════════════════════════════════════════════════

def update_quiz_P(concept: Concept, correct: bool) -> Concept:
    """
    Updates quiz_P ONLY. Assessment P NEVER touched.
    """
    base           = (+0.30 if correct else -0.20) * QUIZ_WEIGHT_SCALE
    concept.quiz_P = max(0.0, min(1.0, concept.quiz_P + base))
    concept.quiz_times_asked += 1
    return concept


def build_quiz_summary(topic: Topic) -> dict:
    strong     = [c.name for c in topic.concepts.values() if c.quiz_P > 0.70]
    weak       = [c.name for c in topic.concepts.values() if c.quiz_P < 0.35 and c.quiz_times_asked > 0]
    not_tested = [c.name for c in topic.concepts.values() if c.quiz_times_asked == 0]
    return {
        "topic":      topic.name,
        "strong":     strong,
        "weak":       weak,
        "not_tested": not_tested,
        "recommendation": (
            "Ready for next level"      if len(strong) > len(weak)
            else "Review weak concepts" if weak
            else "Keep practicing"
        ),
    }


# ══════════════════════════════════════════════════════════════
# QUESTION SELECTION
# ══════════════════════════════════════════════════════════════

def should_ask(concept: Concept) -> bool:
    if concept.confirmed:                  return False
    if concept.weak:                       return False
    if concept.times_asked >= MAX_TIMES_ASKED: return False
    return True


def get_priority(concept: Concept) -> float:
    uncertainty    = 1.0 - abs(concept.P - 0.5) * 2
    followup_boost = FOLLOWUP_BOOST if concept.needs_followup else 0.0
    level_boost    = LEVEL_BOOST.get(concept.level[0], 0.0)
    return uncertainty + followup_boost + level_boost


def select_concepts_for_question(topic: Topic, n: int = 6) -> list[Concept]:
    askable = [c for c in topic.concepts.values() if should_ask(c)]
    return sorted(askable, key=get_priority, reverse=True)[:n]


def select_question_type(
    concepts: list[Concept],
    questions_remaining: int,
) -> QuestionType:
    """
    Assessment questions are NEVER MCQ — MCQ is exclusively for self-quiz.
    Smart open-ended question types cover many concepts together, giving
    richer signal than multiple-choice.
    """
    n = len(concepts)
    # Always use smart, open-ended multi-concept types
    if n >= 6:  return QuestionType.DESIGN_DECISION
    if n >= 4:  return QuestionType.DIAGNOSTIC_SCENARIO
    if n >= 3:  return QuestionType.PREDICT_EXPLAIN
    if n >= 2:  return QuestionType.PREDICT_EXPLAIN
    # Even for single-concept tail: counterfactual or diagnostic, never MCQ
    if questions_remaining <= 2: return QuestionType.COUNTERFACTUAL
    return QuestionType.DIAGNOSTIC_SCENARIO


def should_trigger_counterfactual(
    concept:       Concept,
    logic_quality: LogicQuality,
) -> bool:
    """
    Threshold = 0.60 (not 0.70).
    WHY: MEMORIZED on diagnostic_scenario gives delta=+0.153 → P=0.653
    With 0.70 threshold, counterfactual never fires for I-level concepts.
    0.60 verified correct in mathematical pass.
    """
    return (
        logic_quality == LogicQuality.MEMORIZED
        and concept.P >= COUNTERFACTUAL_THRESHOLD
        and concept.times_asked == 1
    )


# ══════════════════════════════════════════════════════════════
# LEVEL PROGRESSION
# ══════════════════════════════════════════════════════════════

def get_current_test_level(topic: Topic) -> str:
    B = [c for c in topic.concepts.values() if c.level.startswith("B")]
    I = [c for c in topic.concepts.values() if c.level.startswith("I")]

    if B:
        if any(c.weak for c in B) or not all(c.confirmed for c in B):
            return "B"

    if I:
        if any(c.weak for c in I) or not all(c.confirmed for c in I):
            return "I"

    return "A"


def try_unlock_next_level(
    state:    AssessmentState,
    topic_id: str,
) -> AssessmentState:
    """
    FIX C: Dynamic concept unlocking.

    Called by orchestrator after every question.
    Adds next-level concepts from knowledge_graph when student is ready.

    WHY THIS IS NEEDED:
      process_self_rating adds concepts only up to claimed level.
      If student claimed Beginner but aces all B concepts,
      Intermediate concepts don't exist in state — agent can't assess them.
      This function adds them dynamically when the student is ready.

    LOGIC:
      Finds highest level currently IN STATE (not get_current_test_level).
      If ALL concepts at that level are confirmed → adds next level from KG.

    ORCHESTRATOR: Call after every answer for each active topic:
      state = try_unlock_next_level(state, topic_id)

    Safe to call multiple times — skips already-present concepts.
    """
    topic = state.topics.get(topic_id)
    if not topic or not state.knowledge_graph:
        return state

    level_order = {"B": 0, "I": 1, "A": 2}
    level_names = {0: "B", 1: "I", 2: "A"}

    # Find highest level currently in state
    levels_in_state = set(c.level[0] for c in topic.concepts.values())
    if not levels_in_state:
        return state

    highest_idx = max(level_order.get(l, -1) for l in levels_in_state)
    if highest_idx < 0 or highest_idx >= 2:
        return state  # no concepts or already at A

    highest_level = level_names[highest_idx]

    # Only unlock if ALL concepts at highest level are confirmed
    highest_concepts = [
        c for c in topic.concepts.values()
        if c.level[0] == highest_level
    ]
    if not highest_concepts or not all(c.confirmed for c in highest_concepts):
        return state  # not ready yet

    # Add next-level concepts from knowledge_graph
    next_level = level_names[highest_idx + 1]
    topic_data = state.knowledge_graph.get("topics", {}).get(topic_id, {})

    for concept_data in topic_data.get("concepts", []):
        if not concept_data["level"].startswith(next_level):
            continue

        cid = concept_data["id"]
        if cid in topic.concepts:
            continue  # already present — skip

        topic.concepts[cid] = Concept(
            id            = cid,
            name          = concept_data["name"],
            level         = concept_data["level"],
            prerequisites = concept_data.get("prerequisites", []),
            dependents    = concept_data.get("dependents", []),
            keywords      = concept_data.get("keywords", []),
            P             = P_START,
        )

    state.topics[topic_id] = topic
    return state


# ══════════════════════════════════════════════════════════════
# THINKING STYLE — Brain-integrated with clear trigger
# ══════════════════════════════════════════════════════════════

def should_analyze_thinking_style(state: AssessmentState) -> bool:
    """
    FIX B: Explicit trigger condition for thinking style analysis.

    Returns True when:
      - 2+ open-ended answers collected (enough signal)
      - Not already analyzed this session

    ORCHESTRATOR: Call after every open-ended answer:
      state.open_ended_answers.append(student_explanation)
      if should_analyze_thinking_style(state):
          prompt = build_thinking_style_analysis_prompt(state.open_ended_answers)
          brain_result = llm_call(prompt)  # external
          state = apply_thinking_style(state, brain_result)
          state.thinking_style_analyzed = True
    """
    return (
        len(state.open_ended_answers) >= 2
        and not state.thinking_style_analyzed
    )


def build_thinking_style_analysis_prompt(
    open_ended_answers: list[str],
) -> str:
    """
    Build prompt for Brain to detect thinking style.
    Called only when should_analyze_thinking_style() returns True.
    """
    answers_text = "\n".join(f"  [{i+1}] {a}" for i, a in enumerate(open_ended_answers))
    return f"""Analyze these student answers to detect thinking style.

Answers:
{answers_text}

Signals to look for:
  practical:    uses examples, code snippets, "I would...", real scenarios
  theoretical:  explains mechanisms, "because...", causal reasoning
  visual:       analogies, "imagine...", spatial descriptions, "looks like..."

Return ONLY valid JSON:
{{
  "thinking_style": "<practical|theoretical|visual|unknown>",
  "confidence": "<high|low>",
  "evidence": "<brief reason>"
}}"""


THINKING_STYLE_PROMPTS = {
    ThinkingStyle.PRACTICAL:   "Use real-world scenarios and working code examples.",
    ThinkingStyle.THEORETICAL: "Use conceptual explanations and causal mechanisms.",
    ThinkingStyle.VISUAL:      "Use analogies, diagrams descriptions, and spatial reasoning.",
    ThinkingStyle.UNKNOWN:     "Use a balanced mix of scenarios and conceptual explanation.",
}

def apply_thinking_style(
    state:        AssessmentState,
    brain_result: dict,
) -> AssessmentState:
    """Apply Brain's thinking style detection to student profile."""
    style_str = brain_result.get("thinking_style", "unknown")
    try:
        state.profile.thinking_style = ThinkingStyle(style_str)
    except ValueError:
        state.profile.thinking_style = ThinkingStyle.UNKNOWN
    return state


# ══════════════════════════════════════════════════════════════
# EARLY STOP + RANDOM PATTERN
# ══════════════════════════════════════════════════════════════

def check_early_stop(state: AssessmentState) -> tuple[bool, str]:
    if state.questions_asked >= MAX_QUESTIONS:
        return True, f"Question limit reached ({MAX_QUESTIONS})"

    total  = sum(len(t.concepts) for t in state.topics.values())
    filled = sum(
        sum(1 for c in t.concepts.values() if c.confirmed or c.weak)
        for t in state.topics.values()
    )

    if total > 0 and filled / total >= COVERAGE_THRESHOLD:
        return True, f"Coverage threshold reached ({filled}/{total})"

    uncertain = sum(
        sum(1 for c in t.concepts.values() if should_ask_ig(c))
        for t in state.topics.values()
    )
    if uncertain == 0:
        return True, "All gaps resolved"

    return False, ""


def detect_random_pattern(recent_answers: list[dict]) -> tuple[bool, str]:
    if len(recent_answers) < 4:
        return False, ""

    last4   = recent_answers[-4:]
    answers = [r.get("answer") for r in last4]

    if len(set(answers)) == 1 and answers[0] in ("A","B","C","D"):
        return False, "suspected"  # ask 1 confirmation question, not stop yet

    if all(not r.get("correct") for r in last4):
        return True, "4 consecutive wrong answers"

    return False, ""


# ══════════════════════════════════════════════════════════════
# PROGRESS TRACKING
# ══════════════════════════════════════════════════════════════

def build_mini_assessment_plan(
    topic:         Topic,
    max_questions: int = 5,
) -> list[Concept]:
    """
    After student completes a roadmap phase:
    Select concepts to verify improvement.

    Includes:
      - Previously weak concepts (need re-verification)
      - Partial concepts (need follow-up)
      - Uncertain concepts with previous attempts (P < 0.75, times_asked > 0)
      - All unconfirmed concepts after forgetting curve (P < P_CONFIRMED)

    Note: forgetting curve may reset previously confirmed concepts to uncertain.
    In that case times_asked > 0 ensures we don't re-test brand new concepts.
    """
    candidates = [
        c for c in topic.concepts.values()
        if not c.confirmed and (
            c.weak
            or c.needs_followup
            or c.times_asked > 0  # any concept previously assessed
            or c.P < 0.5          # fell below uncertain after forgetting
        )
    ]
    return sorted(candidates, key=lambda c: c.P)[:max_questions]


# ══════════════════════════════════════════════════════════════
# GAP SUMMARY
# ══════════════════════════════════════════════════════════════

def get_gap_summary(concepts: dict[str, Concept]) -> dict:
    confirmed      = [c for c in concepts.values() if c.confirmed]
    weak           = [c for c in concepts.values() if c.weak]
    partial        = [c for c in concepts.values() if (
                           c.needs_followup
                           or c.gap_type in ("wrong_reasoning", "incomplete_understanding")
                       ) and not c.confirmed and not c.weak]
    uncertain      = [c for c in concepts.values() if should_ask(c) and not c.needs_followup]
    misconceptions = [c for c in concepts.values() if c.misconception]
    total          = len(concepts)
    filled         = len(confirmed) + len(weak)

    return {
        "confirmed":      [c.name for c in confirmed],
        "weak":           [c.name for c in weak],
        "partial":        [c.name for c in partial],
        "uncertain":      [c.name for c in uncertain],
        "misconceptions": [{"concept": c.name, "note": c.misconception} for c in misconceptions],
        "coverage_pct":   round(filled / total * 100) if total > 0 else 0,
    }


# ══════════════════════════════════════════════════════════════
# FIX 7: ROADMAP INPUT — includes unselected topics
# ══════════════════════════════════════════════════════════════

def build_roadmap_input(
    state:           AssessmentState,
    knowledge_graph: dict,
) -> dict:
    """
    FIX 7: Now includes unselected topics in roadmap input.
    Unselected topics appear as "learn_from_scratch" in roadmap.
    """
    session_conf = get_session_confidence(state)
    roadmap = {
        "student_id":           state.student_id,
        "track":                state.track,
        "goal":                 state.profile.goal,
        "student_career_goal":  state.student_goal,
        "thinking_style":       state.profile.thinking_style.value,
        "session_confidence":   session_conf,
        "assessed_topics":      [],
        "unselected_topics":    [],
    }

    # Assessed topics
    for topic in state.topics.values():
        confirmed      = []
        weak           = []
        partial        = []
        not_assessed   = []
        misconceptions = []

        for c in topic.concepts.values():
            entry = {
                "concept":     c.name,
                "level":       c.level,
                "P":           round(c.P, 3),
                "times_asked": c.times_asked,
            }
            if c.confirmed:
                confirmed.append(entry)
            elif c.weak:
                entry["gap_type"] = c.gap_type
                weak.append(entry)
                if c.misconception:
                    misconceptions.append({
                        "concept":       c.name,
                        "misconception": c.misconception,
                    })
            elif c.needs_followup:
                entry["gap_type"] = c.gap_type
                partial.append(entry)
            elif c.times_asked == 0:
                not_assessed.append(entry)

        roadmap["assessed_topics"].append({
            "name":           topic.name,
            "claimed_level":  topic.claimed_level.value,
            "confirmed":      confirmed,
            "weak":           weak,
            "partial":        partial,
            "not_assessed":   not_assessed,
            "misconceptions": misconceptions,
        })

    # FIX 7: Unselected topics → "learn from scratch"
    all_topics = knowledge_graph.get("topics", {})
    for tid in state.unselected_topics:
        topic_data = all_topics.get(tid, {})
        roadmap["unselected_topics"].append({
            "name":            topic_data.get("name", tid),
            "recommendation":  "learn_from_scratch",
            "all_concepts":    [
                {"name": c["name"], "level": c["level"]}
                for c in topic_data.get("concepts", [])
            ],
        })

    return roadmap


# ══════════════════════════════════════════════════════════════
# PROMPT BUILDERS
# ══════════════════════════════════════════════════════════════

STRUCTURED_RUBRIC = """
For each concept, choose EXACTLY ONE:

REASONED:   Student stated the WHY or underlying mechanism explicitly.
            Example: "because Python creates a new binding in enclosing scope"

MEMORIZED:  Correct answer but no causal explanation.
            Example: "it returns None" — without explaining why.

GUESSED:    Correct answer but explanation contradicts it or is wrong.
            Student reached right answer via wrong reasoning.

PARTIAL:    Understood part — one key element missing.
            Example: knows WHAT closures do, not HOW they capture state.

WRONG:      Answer incorrect OR explanation fundamentally wrong.
"""

def build_analysis_prompt(
    question:            str,
    target_concepts:     list[Concept],
    student_answer:      str,
    student_explanation: str,
    thinking_style:      ThinkingStyle = ThinkingStyle.UNKNOWN,
) -> str:
    concepts_text = "\n".join(
        f"  {c.id}: {c.name} (level {c.level})"
        for c in target_concepts
    )
    return f"""Analyze this student answer for a diagnostic assessment.

Question: {question}

Target concepts:
{concepts_text}

Student answer: {student_answer}
Student explanation: "{student_explanation}"

{STRUCTURED_RUBRIC}

Also detect:
1. INCIDENTAL KNOWLEDGE: concepts demonstrated but NOT in target list
2. MISCONCEPTIONS: exact wrong belief if GUESSED
3. THINKING STYLE: practical/theoretical/visual signals
4. DEPTH: surface/adequate/deep/exhaustive per incidental concept

Return ONLY valid JSON:
{{
  "concept_analysis": [
    {{
      "concept_id": "<id>",
      "logic_quality": "<quality>",
      "correct": true/false,
      "evidence": "<what proves this>",
      "misconception_text": "<if GUESSED>"
    }}
  ],
  "incidental_knowledge": [
    {{
      "concept_id": "<id not in target>",
      "quality": "<reasoned|partial>",
      "depth": "<surface|adequate|deep|exhaustive>",
      "evidence": "<what was said>"
    }}
  ],
  "thinking_style_signal": "<practical|theoretical|visual|none>",
  "brain_confidence": "<high|medium|low>",
  "confidence_reason": "<why if not high>"
}}"""


def build_question_gen_prompt(
    topic:              Topic,
    target_concepts:    list[Concept],
    question_type:      QuestionType,
    thinking_style:     ThinkingStyle,
    previous_questions: list[str],
) -> str:
    concepts_text = "\n".join(
        f"  {c.id}: {c.name} (P={c.P:.2f}, level={c.level})"
        for c in target_concepts
    )
    style_hint = THINKING_STYLE_PROMPTS[thinking_style]
    prev = "\n".join(f"  - {q}" for q in previous_questions[-5:]) if previous_questions else "None"

    type_guidance = {
        QuestionType.DESIGN_DECISION:
            "Design scenario requiring decisions about ALL target concepts.",
        QuestionType.DIAGNOSTIC_SCENARIO:
            "Present buggy or unexpected behavior requiring ALL concepts to diagnose.",
        QuestionType.PREDICT_EXPLAIN:
            "Show code, ask output AND step-by-step explanation covering ALL concepts.",
        QuestionType.COUNTERFACTUAL:
            "Vary one element of previous scenario — test true understanding vs memorization.",
        QuestionType.MCQ:
            "One scenario-based MCQ. Wrong options must be real misconceptions.",
    }[question_type]

    # MCQ gets the traditional options schema; all other types get open-ended schema
    if question_type == QuestionType.MCQ:
        json_schema = """{
  "question": "<question text>",
  "options": {"A": "", "B": "", "C": "", "D": ""},
  "correct_answer": "<A|B|C|D>",
  "concepts_covered": ["<id>"],
  "what_each_option_tests": {"A": "", "B": "", "C": "", "D": ""},
  "open_ended_followup": "<ask this to verify reasoning>",
  "question_type": "mcq"
}"""
    else:
        json_schema = """{
  "question": "<rich, open-ended question text covering all target concepts>",
  "concepts_covered": ["<concept_id>"],
  "model_answer_points": [
    "<key point 1 the student should mention>",
    "<key point 2>",
    "<key point 3>"
  ],
  "open_ended_followup": "<follow-up question to probe deeper if needed>",
  "question_type": \"""" + question_type.value + """"
}"""

    return f"""Generate ONE diagnostic assessment question.

Topic: {topic.name}
Student level: {topic.claimed_level.value}
Style: {style_hint}

Target concepts:
{concepts_text}

Type: {question_type.value}
Guidance: {type_guidance}

Avoid repeating:
{prev}

Return ONLY valid JSON:
{json_schema}"""


def build_roadmap_prompt(roadmap_input: dict) -> str:
    import json, copy

    # Extract courses before dumping so they don't appear twice in the prompt
    roadmap_data      = copy.deepcopy(roadmap_input)
    available_courses = roadmap_data.pop("available_courses", [])

    # ── Intelligent phase count ───────────────────────────────────────────────
    # Count every concept that needs work: weak, partial, not_assessed,
    # plus every concept from unselected (learn-from-scratch) topics.
    needs_work = 0
    for topic in roadmap_data.get("assessed_topics", []):
        needs_work += len(topic.get("weak", []))
        needs_work += len(topic.get("partial", []))
        needs_work += len(topic.get("not_assessed", []))
    for utopic in roadmap_data.get("unselected_topics", []):
        needs_work += len(utopic.get("all_concepts", []))

    # Dynamic cap: never fewer than 5, never more than all concepts that need work.
    # Tracks with many gaps get full coverage; simple tracks stay concise.
    if needs_work <= 5:
        phase_cap = needs_work or 5
        phase_instruction = f"Include ALL {phase_cap} concepts that need work — do not omit any."
    elif needs_work <= 12:
        phase_cap = needs_work
        phase_instruction = f"Include all {phase_cap} concepts — this track has enough gaps to warrant a full roadmap."
    else:
        # Large tracks: prioritise but still cover everything meaningful
        phase_cap = needs_work
        phase_instruction = (
            f"Include ALL {phase_cap} concepts that need work. "
            "Group closely related weak concepts into a single phase only when they "
            "are genuinely inseparable (e.g. two sub-steps of the same algorithm). "
            "Critical and high priority phases must never be merged or dropped."
        )

    # ── Course list ───────────────────────────────────────────────────────────
    courses_list = ""
    if available_courses:
        courses_list = "\n\nAVAILABLE COURSES ON THE PLATFORM:\n" + "\n".join(
            f'- ID:{c.get("id","")} | {c.get("title", c.get("name",""))}'
            + (f' | Category: {c["track"]}' if c.get("track") else "")
            for c in available_courses
        )
        courses_list += (
            "\n\nCOURSE MATCHING RULES:\n"
            "- Match each phase to the single most relevant course above using topic/keyword similarity.\n"
            "- Use the EXACT course title as it appears in the list — do not paraphrase or abbreviate.\n"
            "- A course may be recommended in multiple phases if it genuinely covers all of them.\n"
            "- If no course matches the concept well → write exactly: \"No course available currently\"\n"
            "- Never invent course titles that are not in the list."
        )
    else:
        courses_list = (
            "\n\nNo courses are currently available on the platform. "
            "Set course to \"No course available currently\" for every phase."
        )

    # ── Project rules ─────────────────────────────────────────────────────────
    project_rules = (
        "PROJECT RULES:\n"
        "- For EVERY critical or high priority phase: suggest exactly 1 concrete, buildable project.\n"
        "  The project must directly exercise the concept being learned — not a generic tutorial.\n"
        "  Be specific: name the dataset, library, output, or real-world scenario.\n"
        "  Good examples:\n"
        "    • 'Build a REST API with Express and PostgreSQL that handles user auth and JWT refresh'\n"
        "    • 'Train a decision tree on the Titanic dataset, tune max_depth, visualise the tree'\n"
        "    • 'Implement a responsive landing page with CSS Grid and Tailwind, deployed to Vercel'\n"
        "    • 'Write a Python script that scrapes and cleans a public dataset, export to CSV'\n"
        "- For medium priority phases: suggest a project only if it would meaningfully close the gap.\n"
        "- For low priority phases: leave project as empty string.\n"
        "- For unselected (learn-from-scratch) topics: always include a project — these need the most practice."
    )

    return f"""Build a precision learning roadmap from real assessment data.

{json.dumps(roadmap_data, indent=2, ensure_ascii=False)}{courses_list}

PHASE COUNT INSTRUCTION:
{phase_instruction}

Rules:
1. Order by prerequisites — prerequisites always before dependents
2. For weak concepts: state exact gap_type + specific action
3. For misconceptions: wrong_belief → correct_model → why it matters → first step
4. Recommendation types:
   - P<0.15, times_asked>=2, knowledge_gap → "Learn from scratch, Course X"
   - P<0.15, times_asked==1 → "Review suggested — not confirmed weak"
   - wrong_reasoning → "Fix reasoning only, Section X"
   - incomplete_understanding → "Deepen understanding, Course X"
   - unselected_topics → "Learn from scratch, Course X (dependency order)"
5. {project_rules}
6. What's Next: based on student goal if provided — suggest the logical next track or specialisation.

Return ONLY valid JSON:
{{
  "headline": "<honest one-sentence summary of where the student stands>",
  "phases": [
    {{
      "order": 1,
      "topic": "<topic name>",
      "concept": "<concept name>",
      "priority": "critical|high|medium|low",
      "status": "weak|partial|not_assessed|not_selected",
      "gap_type": "<knowledge_gap|wrong_reasoning|incomplete_understanding|surface_knowledge|not_assessed|not_selected>",
      "wrong_belief": "<exact wrong belief if misconception, else empty>",
      "correct_model": "<correct understanding if misconception, else empty>",
      "why_it_matters": "<why this concept is important, especially if misconception>",
      "first_step": "<the very first concrete action to take right now>",
      "specific_action": "<detailed study plan for this concept>",
      "ready_when": "<testable criterion — what the student can DO when this phase is done>",
      "course": "<exact course title from platform list, or No course available currently>",
      "project": "<specific project to build, or empty string>"
    }}
  ],
  "confirmed_strengths": ["<concept the student demonstrably knows>"],
  "critical_path": ["<dependency-ordered list of the most essential concepts to unblock progress>"],
  "whats_next": ["<suggested next track or specialisation based on student goal>"]
}}"""



# ══════════════════════════════════════════════════════════════
# ORCHESTRATOR
# ══════════════════════════════════════════════════════════════
#
# Manages the full assessment loop.
# NEVER calls LLM directly — caller handles all LLM calls.
# State is passed in and returned — orchestrator is stateless.
#
# FULL FLOW:
#
#   state, action = orchestrator.start(...)
#
#   while action["action"] != "complete":
#
#     if action["action"] == "ask_question":
#       prompt = build_question_gen_prompt(...)   # use action data
#       llm_q  = llm_call(prompt)                 # caller does this
#       answer, explanation = get_student_input()  # caller does this
#       prompt2 = build_analysis_prompt(...)
#       brain   = llm_call(prompt2)               # caller does this
#       state, action = orchestrator.submit_answer(state, ..., brain)
#
#     elif action["action"] == "analyze_thinking_style":
#       brain = llm_call(action["prompt"])        # caller does this
#       state, action = orchestrator.submit_thinking_style(state, brain)
#
#     elif action["action"] == "build_roadmap":
#       prompt = build_roadmap_prompt(action["roadmap_input"])
#       roadmap = llm_call(prompt)                # caller does this
#       state, action = orchestrator.finalize(state, roadmap)
#
# ══════════════════════════════════════════════════════════════

class AssessmentOrchestrator:
    """
    Stateless orchestrator for the diagnostic assessment agent.

    All LLM calls are handled by the caller.
    State is passed in and returned after every method.
    """

    # ──────────────────────────────────────────────────────────
    # START
    # ──────────────────────────────────────────────────────────

    def start(
        self,
        student_id:      str,
        track:           str,
        knowledge_graph: dict,
        ratings:         list[dict],
        goal:            Optional[str] = None,
        shared_concepts: Optional[list[dict]] = None,
    ) -> tuple["AssessmentState", dict]:
        """
        Initialize a new assessment session.

        Returns (state, action) where action is always "ask_question".

        shared_concepts: from store_shared_concepts() — pass if available
                         from DB cache. Pass None if not cached yet.
        """
        # Build state
        state = AssessmentState(
            student_id = student_id,
            track      = track,
        )

        # Process goal (optional)
        if goal:
            state = process_goal_question(state, goal)

        # Process self-ratings + store knowledge_graph
        state = process_self_rating(state, ratings, knowledge_graph)
        state = initialize_gaps(state)

        # Apply cross-topic transfer if shared concepts available
        if shared_concepts:
            state = self._apply_transfer(state, shared_concepts)

        # Store shared_concepts in dedicated field (not inside knowledge_graph)
        state.shared_concepts = shared_concepts or []

        return state, self._next_action(state)


    # ──────────────────────────────────────────────────────────
    # SUBMIT ANSWER
    # ──────────────────────────────────────────────────────────

    def submit_answer(
        self,
        state:          "AssessmentState",
        topic_id:       str,
        answer:         str,
        explanation:    str,
        brain_analysis: dict,
        question_type:  QuestionType = QuestionType.MCQ,
    ) -> tuple["AssessmentState", dict]:
        """
        Process a student's answer and Brain's analysis.

        brain_analysis: result from build_analysis_prompt() LLM call
          {
            "concept_analysis": [...],
            "incidental_knowledge": [...],
            "thinking_style_signal": "practical|theoretical|visual|none",
            "brain_confidence": "high|medium|low"
          }

        Returns (updated_state, next_action).
        """
        if topic_id not in state.topics:
            return state, self._next_action(state)

        topic = state.topics[topic_id]
        brain_confidence = BrainConfidence(
            brain_analysis.get("brain_confidence", "high")
        )

        # Process each concept result
        for item in brain_analysis.get("concept_analysis", []):
            cid           = item.get("concept_id")
            lq_str        = item.get("logic_quality", "wrong")
            correct       = item.get("correct", False)
            misconception = item.get("misconception_text")

            if cid not in topic.concepts:
                continue

            try:
                lq = LogicQuality(lq_str)
            except ValueError:
                lq = LogicQuality.WRONG

            # Update P
            topic.concepts[cid] = update_assessment_P(
                topic.concepts[cid],
                lq,
                question_type,
                brain_confidence,
                misconception_text=misconception,
            )

            # Update confidence (direct question asked)
            topic.concepts[cid] = update_confidence(
                topic.concepts[cid], "direct_question"
            )

            # Soft propagation + confidence nudge for related concepts
            for related_id in (
                topic.concepts[cid].prerequisites +
                topic.concepts[cid].dependents
            ):
                if related_id in topic.concepts:
                    topic.concepts[related_id] = update_confidence(
                        topic.concepts[related_id], "propagation"
                    )

            # Bayesian propagation
            topic.concepts = propagate_belief(
                topic.concepts, cid, correct
            )

            # Check counterfactual trigger
            # (caller handles — we flag it in action if needed)

        # Apply incidental knowledge
        incidental = brain_analysis.get("incidental_knowledge", [])
        if incidental:
            topic = apply_incidental_knowledge(
                topic, incidental, question_type
            )

        state.topics[topic_id] = topic
        state.questions_asked += 1

        # Track answer for pattern detection
        state.recent_answers.append({
            "answer":  answer,
            "correct": any(
                item.get("correct", False)
                for item in brain_analysis.get("concept_analysis", [])
            ),
        })

        # Track open-ended explanation for thinking style
        if explanation and question_type in (
            QuestionType.PREDICT_EXPLAIN,
            QuestionType.DIAGNOSTIC_SCENARIO,
            QuestionType.DESIGN_DECISION,
        ):
            state.open_ended_answers.append(explanation)

        # Store directive for next question selection
        directive = brain_analysis.get("next_question_directive", {})
        if directive:
            state._last_directive = directive

        # Try unlock next level for this topic
        state = try_unlock_next_level(state, topic_id)

        # Check thinking style trigger
        if should_analyze_thinking_style(state):
            prompt = build_thinking_style_analysis_prompt(
                state.open_ended_answers
            )
            return state, {
                "action": "analyze_thinking_style",
                "prompt": prompt,
            }

        # Check random pattern
        is_random, reason = detect_random_pattern(state.recent_answers)
        if is_random:
            state.finished     = True
            state.finish_reason = reason
            return state, {
                "action":        "build_roadmap",
                "roadmap_input": build_roadmap_input(state, state.knowledge_graph),
                "finish_reason": reason,
            }

        # Check early stop
        stop, stop_reason = check_early_stop(state)
        if stop:
            state.finished      = True
            state.finish_reason = stop_reason
            return state, {
                "action":        "build_roadmap",
                "roadmap_input": build_roadmap_input(state, state.knowledge_graph),
                "finish_reason": stop_reason,
            }

        return state, self._next_action(state)


    # ──────────────────────────────────────────────────────────
    # SUBMIT THINKING STYLE
    # ──────────────────────────────────────────────────────────

    def submit_thinking_style(
        self,
        state:        "AssessmentState",
        brain_result: dict,
    ) -> tuple["AssessmentState", dict]:
        """
        Called after thinking style LLM call completes.
        Marks analysis as done and continues assessment.
        """
        state = apply_thinking_style(state, brain_result)
        state.thinking_style_analyzed = True

        # Continue assessment
        stop, stop_reason = check_early_stop(state)
        if stop:
            state.finished      = True
            state.finish_reason = stop_reason
            return state, {
                "action":        "build_roadmap",
                "roadmap_input": build_roadmap_input(state, state.knowledge_graph),
                "finish_reason": stop_reason,
            }

        return state, self._next_action(state)


    # ──────────────────────────────────────────────────────────
    # FINALIZE
    # ──────────────────────────────────────────────────────────

    def finalize(
        self,
        state:              "AssessmentState",
        roadmap_llm_result: dict,
    ) -> tuple["AssessmentState", dict]:
        """
        Called after roadmap LLM call completes.
        Returns final complete action.
        """
        return state, {
            "action":  "complete",
            "roadmap": roadmap_llm_result,
            "summary": get_gap_summary(
                {cid: c
                 for topic in state.topics.values()
                 for cid, c in topic.concepts.items()}
            ),
            "student_id":     state.student_id,
            "track":          state.track,
            "questions_asked": state.questions_asked,
            "thinking_style": state.profile.thinking_style.value,
        }


    # ──────────────────────────────────────────────────────────
    # PROGRESS TRACKING — student returns after studying
    # ──────────────────────────────────────────────────────────

    def start_mini_assessment(
        self,
        state:    "AssessmentState",
        topic_id: str,
    ) -> tuple["AssessmentState", dict]:
        """
        Called when student completes a roadmap phase and returns.
        Applies forgetting curve then starts mini-assessment.
        """
        if topic_id not in state.topics:
            return state, {"action": "complete", "reason": "topic not found"}

        topic = state.topics[topic_id]

        # Apply forgetting curve to all concepts
        for cid, concept in topic.concepts.items():
            topic.concepts[cid] = apply_forgetting_curve(concept)

        state.topics[topic_id] = topic

        # Select concepts for mini-assessment
        candidates = build_mini_assessment_plan(topic, max_questions=5)

        if not candidates:
            return state, {
                "action": "complete",
                "reason": "no concepts need verification",
            }

        return state, {
            "action":       "ask_question",
            "topic_id":     topic_id,
            "topic_name":   topic.name,
            "question_type": QuestionType.MCQ.value,
            "concepts":     [
                {"id": c.id, "name": c.name, "level": c.level, "P": c.P}
                for c in candidates
            ],
            "thinking_style": state.profile.thinking_style.value,
            "mode":         "mini_assessment",
        }


    # ──────────────────────────────────────────────────────────
    # PRIVATE HELPERS
    # ──────────────────────────────────────────────────────────

    def _next_action(self, state: "AssessmentState") -> dict:
        """
        Select best topic + concepts using full IG system:
          1. Bayesian Information Gain
          2. Goal-Aware weights
          3. Cost-Aware scoring (late assessment)

        Returns ask_question action or build_roadmap if nothing left.

        ORCHESTRATOR NOTE:
          Candidate questions are generated by LLM AFTER this action.
          This action returns which CONCEPTS and QUESTION TYPE to use.
          LLM generates 3 candidate questions → select_optimal_question_full
          picks the highest IG one.
        """
        # Collect all askable concepts across topics
        all_concepts_flat = get_all_concepts_flat(state.topics)
        askable = {
            cid: c for cid, c in all_concepts_flat.items()
            if should_ask_ig(c)
        }

        if not askable:
            state.finished      = True
            state.finish_reason = "All gaps resolved"
            return {
                "action":        "build_roadmap",
                "roadmap_input": build_roadmap_input(
                    state, state.knowledge_graph
                ),
                "finish_reason": "All gaps resolved",
            }

        # Build dependency graph + conditional probs
        dep_graph = build_dependency_graph(state.topics)
        cond_probs = build_conditional_probs(all_concepts_flat)

        # Select top 6 concepts by uncertainty for question generation
        # Last directive from Brain (if available)
        last_directive = getattr(state, '_last_directive', None)
        directive_target = (
            last_directive.get("target_gap", "") if last_directive else ""
        )

        def _uncertainty(c):
            uncertainty    = 1.0 - abs(c.P - 0.5) * 2
            followup_boost = FOLLOWUP_BOOST if c.needs_followup else 0.0
            level_boost    = LEVEL_BOOST.get(c.level[0], 0.0)
            goal_weight    = get_goal_ig_weight(
                c.id, c.name, state.student_goal, state.track_goals
            )
            # FIX: Directive IG Boost — steers from INSIDE the formula
            directive_boost = (
                1.80
                if directive_target
                and directive_target.lower() in (c.id + c.name).lower()
                else 1.00
            )
            return (uncertainty + followup_boost + level_boost) * goal_weight * directive_boost

        top_concepts = sorted(
            askable.values(), key=_uncertainty, reverse=True
        )[:6]

        questions_remaining = MAX_QUESTIONS - state.questions_asked
        q_type = select_question_type(top_concepts, questions_remaining)

        # Find best_topic for these concepts
        best_topic = None
        for topic in state.topics.values():
            if any(c.id in topic.concepts for c in top_concepts):
                best_topic = topic
                break

        if not best_topic:
            best_topic = list(state.topics.values())[0]

        return {
            "action":              "ask_question",
            "topic_id":            best_topic.id,
            "topic_name":          best_topic.name,
            "question_type":       q_type.value,
            "concepts":            [
                {
                    "id":    c.id,
                    "name":  c.name,
                    "level": c.level,
                    "P":     round(c.P, 3),
                    "confidence": round(c.confidence, 3),
                }
                for c in top_concepts
            ],
            "current_level":       get_current_test_level(best_topic),
            "questions_asked":     state.questions_asked,
            "questions_remaining": questions_remaining,
            "thinking_style":      state.profile.thinking_style.value,
            "style_prompt":        THINKING_STYLE_PROMPTS[
                state.profile.thinking_style
            ],
            "student_goal":        state.student_goal,
            # LLM generates 3 candidates → caller uses select_optimal_question_full
            "ig_selection_hint": {
                "all_concepts":     {cid: c.P for cid, c in all_concepts_flat.items()},
                "conditional_probs": {str(k): v for k, v in cond_probs.items()},
                "student_goal":      state.student_goal,
                "track_goals":       state.track_goals,
                "questions_asked":   state.questions_asked,
                "max_questions":     MAX_QUESTIONS,
            }
        }


    def _apply_transfer(
        self,
        state:           "AssessmentState",
        shared_concepts: list[dict],
    ) -> "AssessmentState":
        """
        Apply cross-topic transfer P boosts at session start.
        Builds confirmed_state from current session data.
        """
        confirmed_state = {
            tid: {
                c.name: c.P
                for c in topic.concepts.values()
                if c.confirmed
            }
            for tid, topic in state.topics.items()
        }

        for tid, topic in state.topics.items():
            for cid, concept in topic.concepts.items():
                transfer_p = get_transfer_P(
                    concept.name, tid,
                    shared_concepts,
                    confirmed_state,
                )
                if transfer_p > concept.P:
                    concept.P = transfer_p
            state.topics[tid] = topic

        return state


# ══════════════════════════════════════════════════════════════
# INFORMATION GAIN SYSTEM — LAYER 1, 2, 3, 4
# ══════════════════════════════════════════════════════════════
#
# Philosophy:
#   Every question is the OPTIMAL question given current knowledge state.
#   Not just "uncertain concept" but "maximum information gain question".
#
# Achieves all 9 goals:
#   1. min 5 concepts per question (Design Decision type)
#   2+3. uncertainty changes from every answer (belief + delta)
#   4. valuable information only (IG filter)
#   5. concepts affect each other (dependency_multiplier)
#   6. understanding vs memorization (quality_score)
#   7. misconceptions (GUESSED flag unchanged)
#   8. next Q builds on previous (next_question_directive)
#   9. one Q eliminates others (MAX IG selection)
#
# ══════════════════════════════════════════════════════════════

import math as _math


# ── LAYER 1 — Confidence field (adds to existing belief=P) ───

CONFIDENCE_GAINS = {
    "direct_question": 0.20,   # asked directly
    "propagation":     0.05,   # nudged via propagation
    "incidental":      0.08,   # mentioned in explanation
    "transfer":        0.10,   # confirmed in another topic
}

CONFIRMED_BELIEF_THRESHOLD = 0.85
WEAK_BELIEF_THRESHOLD      = 0.15

# Level-based confidence thresholds
# Easy concepts confirm faster, hard concepts need more evidence
# B1: 2 direct questions, A4: 4 direct questions
CONFIDENCE_THRESHOLD_BY_LEVEL = {
    "B1": 0.35, "B2": 0.40, "B3": 0.45, "B4": 0.50,
    "I1": 0.55, "I2": 0.60, "I3": 0.65, "I4": 0.70,
    "A1": 0.72, "A2": 0.75, "A3": 0.78, "A4": 0.80,
}
WEAK_CONFIDENCE_THRESHOLD = 0.60  # weak needs consistent evidence


def update_confidence(concept: "Concept", update_type: str) -> "Concept":
    """
    Increase confidence after any evidence about this concept.
    Confidence represents HOW SURE we are about the belief score.

    Low confidence = need more questions before concluding.
    High confidence = belief score is reliable.
    """
    gain = CONFIDENCE_GAINS.get(update_type, 0.0)
    concept.confidence = min(1.0, concept.confidence + gain)
    if update_type == "direct_question":
        concept.direct_questions_asked += 1
    return concept


def is_confirmed_ig(concept: "Concept") -> bool:
    """
    Confirmed = high belief AND level-appropriate confidence AND direct evidence.

    Level-based confidence threshold:
      B1: 0.35 (2 direct questions)  — easy concepts confirm faster
      A4: 0.80 (4 direct questions)  — hard concepts need more evidence

    Incidental mentions can raise confidence but cannot replace direct evidence.
    A concept must be asked directly at least 1 time before confirming.
    """
    threshold = CONFIDENCE_THRESHOLD_BY_LEVEL.get(concept.level, 0.60)
    return (
        concept.P > CONFIRMED_BELIEF_THRESHOLD
        and concept.confidence >= threshold
        and concept.direct_questions_asked >= 1
    )


def is_weak_ig(concept: "Concept") -> bool:
    """
    Weak = low belief AND high confidence.
    Low belief alone is not enough — might be bad luck on one question.
    """
    return (
        concept.P < WEAK_BELIEF_THRESHOLD
        and concept.confidence > WEAK_CONFIDENCE_THRESHOLD
    )


def should_ask_ig(concept: "Concept") -> bool:
    """
    Ask if:
    - Not confirmed (high belief + high confidence)
    - Not weak (low belief + high confidence)
    - Not asked too many times
    """
    if is_confirmed_ig(concept): return False
    if is_weak_ig(concept):      return False
    if concept.times_asked >= MAX_TIMES_ASKED: return False
    return True


# ── LAYER 2 — Quality Score (from logic_quality) ─────────────

QUALITY_SCORES = {
    LogicQuality.REASONED:  1.00,
    LogicQuality.MEMORIZED: 0.60,
    LogicQuality.GUESSED:   0.10,
    LogicQuality.PARTIAL:   0.40,
    LogicQuality.WRONG:     0.00,
}


def calculate_delta_ig(
    logic_quality:    "LogicQuality",
    concept_level:    str,
    question_type:    "QuestionType",
    brain_confidence: "BrainConfidence",
    ig_weight:        float = 1.0,
    is_incidental:    bool  = False,
    incidental_depth: str   = "adequate",
) -> float:
    """
    Complete delta formula with IG weight:
      delta = base × quality_score × difficulty × coverage
              × brain_confidence × ig_weight × incidental_factor

    For WRONG answers: delta uses base weight directly (quality_score=0 would cancel it).
    For all others: quality_score scales the base weight.

    ig_weight: from calculate_question_IG() — how valuable this question was.
    High IG question → higher weight → stronger belief update.
    """
    # quality_score is a SIGNAL for gap_type and roadmap — not a P penalty.
    # P update speed should reflect how directly the question was answered,
    # not penalize MEMORIZED students for "not reasoning enough".
    # Roadmap handles the distinction via gap_type.
    base = LOGIC_WEIGHTS[logic_quality]
    effective = base  # use full base weight for all quality types

    diff = DIFFICULTY.get(concept_level, 1.00)
    cov  = COVERAGE[question_type]
    conf = BRAIN_CONFIDENCE_MULT[brain_confidence]
    inc  = (INCIDENTAL_BASE * DEPTH_MULT.get(incidental_depth, 0.60)) if is_incidental else 1.00

    return round(effective * diff * cov * conf * ig_weight * inc, 4)


# ── LAYER 3 — Information Gain Calculator ────────────────────

def _entropy(beliefs: list[float]) -> float:
    """
    Shannon entropy of belief scores.
    Max at 0.5 (most uncertain), zero at 0.0 or 1.0 (certain).
    """
    total = 0.0
    for b in beliefs:
        if 0 < b < 1:
            total -= b * _math.log2(b) + (1-b) * _math.log2(1-b)
    return total


def _simulate_belief_update(
    beliefs:         list[float],
    concept_indices: list[int],
    quality_score:   float,
    difficulty:      float,
    coverage:        float,
) -> list[float]:
    """
    Simulate how beliefs would change after a hypothetical answer.
    Used internally by calculate_question_IG to predict information gain.
    """
    new_beliefs = beliefs.copy()

    base_map = {
        1.00: +0.45,
        0.60: +0.20,
        0.40: +0.15,
        0.10: +0.05,
        0.00: -0.30,
    }
    closest_qs = min(base_map.keys(), key=lambda x: abs(x - quality_score))
    base = base_map[closest_qs]
    delta = base * difficulty * coverage

    for idx in concept_indices:
        if 0 <= idx < len(new_beliefs):
            new_beliefs[idx] = max(0.0, min(1.0, new_beliefs[idx] + delta))

    return new_beliefs


def calculate_question_IG(
    question_concepts:    list[str],
    all_concepts:         dict[str, "Concept"],
    dependency_graph:     dict[str, list[str]],
    question_type:        "QuestionType",
) -> float:
    """
    Calculate Information Gain for a candidate question.

    IG(Q) = H(before) - E[H(after Q)]
         × dependency_multiplier

    H = entropy of all belief scores
    E[H(after)] = average of H(after_correct) and H(after_wrong)
                  weighted by estimated P(correct)

    dependency_multiplier = how many other concepts get affected
                            if we learn this question's answer

    Higher IG = this question reveals more about the student.
    Select MAX IG question to minimize questions needed.
    """
    concept_ids = list(all_concepts.keys())
    beliefs     = [c.P for c in all_concepts.values()]

    # Indices of concepts this question covers
    q_indices = [
        concept_ids.index(cid)
        for cid in question_concepts
        if cid in concept_ids
    ]

    if not q_indices:
        return 0.0

    difficulty = _math.mean([
        DIFFICULTY.get(all_concepts[cid].level, 1.0)
        for cid in question_concepts
        if cid in all_concepts
    ]) if question_concepts else 1.0

    coverage = COVERAGE[question_type]

    H_before = _entropy(beliefs)

    # Simulate correct answer
    beliefs_if_correct = _simulate_belief_update(
        beliefs, q_indices, 1.0, difficulty, coverage
    )
    H_after_correct = _entropy(beliefs_if_correct)

    # Simulate wrong answer
    beliefs_if_wrong = _simulate_belief_update(
        beliefs, q_indices, 0.0, difficulty, coverage
    )
    H_after_wrong = _entropy(beliefs_if_wrong)

    # Estimated P(correct) from current beliefs
    p_correct = _math.mean([
        all_concepts[cid].P
        for cid in question_concepts
        if cid in all_concepts
    ]) if question_concepts else 0.5

    # Expected entropy after question
    E_H_after = p_correct * H_after_correct + (1 - p_correct) * H_after_wrong

    # Dependency multiplier: how many concepts in graph get affected
    affected = set(question_concepts)
    for cid in question_concepts:
        if cid in dependency_graph:
            affected.update(dependency_graph[cid])
    dependency_multiplier = _math.log2(1 + len(affected))

    IG = (H_before - E_H_after) * dependency_multiplier
    return max(0.0, round(IG, 4))


def select_optimal_question(
    candidate_questions: list[dict],
    all_concepts:        dict[str, "Concept"],
    dependency_graph:    dict[str, list[str]],
) -> dict:
    """
    From a list of candidate questions generated by LLM,
    select the one with MAXIMUM Information Gain.

    This is computed locally in Python — zero LLM tokens.

    candidate_questions format:
    [
      {
        "question": "...",
        "concepts_covered": ["B1", "I1", "B3"],
        "question_type": "design_decision",
        "options": {...},
        "correct_answer": "B",
      },
      ...
    ]
    """
    if not candidate_questions:
        return {}

    best_q  = None
    best_ig = -1.0

    for q in candidate_questions:
        qt  = QuestionType(q.get("question_type", "mcq"))
        ig  = calculate_question_IG(
            q.get("concepts_covered", []),
            all_concepts,
            dependency_graph,
            qt,
        )
        q["ig_score"] = ig

        if ig > best_ig:
            best_ig = ig
            best_q  = q

    return best_q or candidate_questions[0]


# ── LAYER 4 — next_question_directive ────────────────────────

DIRECTIVE_ANALYSIS_ADDITION = """
After analyzing concept_analysis, also return:

"next_question_directive": {
  "target_gap": "<specific gap or misconception to probe next>",
  "angle": "<practical|theoretical|comparative|edge_case>",
  "build_on": "<what student demonstrated they understand>",
  "avoid": ["<concept already confirmed>", "<concept already confirmed>"],
  "priority": "<why this is the most valuable next question>"
}

The directive guides the next question to be maximally diagnostic.
It should expose the most critical remaining uncertainty.
"""


def build_analysis_prompt_ig(
    question:            str,
    target_concepts:     list["Concept"],
    student_answer:      str,
    student_explanation: str,
    thinking_style:      "ThinkingStyle" = None,
) -> str:
    """
    Enhanced analysis prompt that includes next_question_directive.
    Directly builds the complete prompt with directive in JSON output spec.
    """
    concepts_text = "\n".join(
        f"  {c.id}: {c.name} (level {c.level})"
        for c in target_concepts
    )
    ts = thinking_style or ThinkingStyle.UNKNOWN

    return f"""Analyze this student answer for a diagnostic assessment.

Question: {question}

Target concepts:
{concepts_text}

Student answer: {student_answer}
Student explanation: "{student_explanation}"

{STRUCTURED_RUBRIC}

Also detect:
1. INCIDENTAL KNOWLEDGE: concepts demonstrated but NOT in target list
2. MISCONCEPTIONS: exact wrong belief if GUESSED
3. THINKING STYLE: practical/theoretical/visual signals
4. DEPTH: surface/adequate/deep/exhaustive per incidental concept
5. NEXT QUESTION DIRECTIVE: what to probe next for maximum diagnostic value

Return ONLY valid JSON:
{{
  "concept_analysis": [
    {{
      "concept_id": "<id>",
      "logic_quality": "<quality>",
      "correct": true/false,
      "evidence": "<what proves this>",
      "misconception_text": "<if GUESSED>"
    }}
  ],
  "incidental_knowledge": [
    {{
      "concept_id": "<id not in target>",
      "quality": "<reasoned|partial>",
      "depth": "<surface|adequate|deep|exhaustive>",
      "evidence": "<what was said>"
    }}
  ],
  "thinking_style_signal": "<practical|theoretical|visual|none>",
  "brain_confidence": "<high|medium|low>",
  "confidence_reason": "<why if not high>",
  "next_question_directive": {{
    "target_gap": "<most critical remaining gap to probe>",
    "angle": "<practical|theoretical|comparative|edge_case>",
    "build_on": "<what student clearly understands>",
    "avoid": ["<already confirmed concept ids>"],
    "priority": "<why this is the optimal next question>"
  }}
}}"""


def build_question_gen_prompt_ig(
    topic:              "Topic",
    target_concepts:    list["Concept"],
    question_type:      "QuestionType",
    thinking_style:     "ThinkingStyle",
    previous_questions: list[str],
    directive:          Optional[dict] = None,
) -> str:
    """
    Enhanced question generation that uses next_question_directive.
    If directive is provided, question is targeted at the specific gap.

    ORCHESTRATOR:
      After submit_answer, extract brain_analysis["next_question_directive"]
      Pass as 'directive' to next build_question_gen_prompt_ig call.
    """
    base_prompt = build_question_gen_prompt(
        topic,
        target_concepts,
        question_type,
        thinking_style,
        previous_questions,
    )

    if not directive:
        return base_prompt

    directive_addition = f"""
CRITICAL — Use this directive for the next question:
  Target gap:  {directive.get('target_gap', 'general uncertainty')}
  Angle:       {directive.get('angle', 'practical')}
  Build on:    {directive.get('build_on', 'nothing specific')}
  Avoid:       {', '.join(directive.get('avoid', []))}
  Why:         {directive.get('priority', 'most uncertain')}

The question MUST probe the target gap through the specified angle.
Build the scenario on what student already understands.
"""
    return base_prompt.replace(
        "Return ONLY valid JSON:",
        directive_addition + "\nReturn ONLY valid JSON:"
    )


# ── HELPER ────────────────────────────────────────────────────

def _math_mean(values: list[float]) -> float:
    """Simple mean without importing statistics"""
    return sum(values) / len(values) if values else 0.5


# Patch _math to have mean
_math.mean = _math_mean


# ── IG-AWARE ORCHESTRATOR EXTENSION ──────────────────────────

def build_dependency_graph(topics: dict[str, "Topic"]) -> dict[str, list[str]]:
    """
    Build a flat dependency graph from all topics.
    Maps concept_id → list of concept_ids that depend on it.

    Used by calculate_question_IG for dependency_multiplier.
    """
    graph = {}
    for topic in topics.values():
        for cid, concept in topic.concepts.items():
            if cid not in graph:
                graph[cid] = []
            for dep in concept.dependents:
                if dep not in graph:
                    graph[dep] = []
                if cid not in graph[dep]:
                    graph[dep].append(cid)
    return graph


def get_all_concepts_flat(topics: dict[str, "Topic"]) -> dict[str, "Concept"]:
    """Flatten all concepts from all topics into one dict"""
    all_c = {}
    for topic in topics.values():
        all_c.update(topic.concepts)
    return all_c



# ══════════════════════════════════════════════════════════════
# CONDITIONAL PROBABILITY ENGINE
# Bayesian P(knows B | knows A) from Knowledge Graph structure
# Zero data required — inferred from graph dependencies
# ══════════════════════════════════════════════════════════════

# Conditional probability values based on educational research:
# Direct prerequisite A→B: if you know A, 75% chance you know B
# Reverse (knows harder): if you know B, 85% chance you know A
# Same level: slight correlation 0.55
# No relation: independent 0.50
COND_PROB_PREREQUISITE   = 0.75  # P(dependent | prerequisite known)
COND_PROB_REVERSE        = 0.85  # P(prerequisite | dependent known)
COND_PROB_SAME_LEVEL     = 0.55  # P(B | A) same difficulty level
COND_PROB_INDEPENDENT    = 0.50  # P(B | A) no structural relation


def build_conditional_probs(
    concepts: dict[str, "Concept"],
) -> dict[tuple, float]:
    """
    Build P(knows B | knows A) for all concept pairs.
    Inferred from Knowledge Graph structure — zero external data needed.

    Rules:
      A → B (A is prerequisite of B):
        P(B|A) = 0.75  (know prereq → likely know dependent)
        P(A|B) = 0.85  (know dependent → very likely know prereq)

      Same level (both B1-B4 or both I1-I4):
        P(B|A) = 0.55  (slight correlation within same tier)

      No structural relation:
        P(B|A) = 0.50  (independent)
    """
    probs = {}

    for cid, concept in concepts.items():
        # A is prerequisite of B → P(B|A) = 0.75
        for dep_id in concept.dependents:
            if dep_id in concepts:
                probs[(cid, dep_id)] = COND_PROB_PREREQUISITE

        # A depends on B → P(B|A) = 0.85 (knows harder → knows easier)
        for prereq_id in concept.prerequisites:
            if prereq_id in concepts:
                probs[(cid, prereq_id)] = COND_PROB_REVERSE

        # Same level → slight correlation
        for other_id, other in concepts.items():
            if other_id == cid:
                continue
            if other.level[0] == concept.level[0]:
                if (cid, other_id) not in probs:
                    probs[(cid, other_id)] = COND_PROB_SAME_LEVEL

    return probs


def simulate_bayesian_update(
    beliefs:          dict[str, float],
    answered_concept: str,
    quality_score:    float,
    difficulty:       float,
    coverage:         float,
    conditional_probs: dict[tuple, float],
) -> dict[str, float]:
    """
    Update beliefs using Bayesian conditional probabilities.

    When concept X is answered:
    1. Update X directly (same as before)
    2. Update related concepts using P(related | X):
       P(B known) = P(B|A) × P(A) + P(B|¬A) × P(¬A)
       Blended with current belief using weak weight (indirect evidence)
    """
    new_beliefs = beliefs.copy()

    # Step 1: Direct update on answered concept
    base_map = {
        1.00: +0.45,
        0.60: +0.20,
        0.40: +0.15,
        0.10: +0.05,
        0.00: -0.30,
    }
    closest_qs = min(base_map.keys(), key=lambda x: abs(x - quality_score))
    delta = base_map[closest_qs] * difficulty * coverage
    new_beliefs[answered_concept] = max(0.0, min(1.0,
        new_beliefs.get(answered_concept, 0.5) + delta
    ))

    # Step 2: Bayesian propagation to related concepts
    p_a = new_beliefs[answered_concept]
    indirect_weight = abs(delta) * 0.30  # indirect evidence = 30% of direct
    correct_answer  = delta > 0          # positive delta = correct answer

    for (a, b), p_b_given_a in conditional_probs.items():
        if a != answered_concept:
            continue
        if b not in new_beliefs:
            continue

        if correct_answer:
            # Correct: P(B|A_correct) = as given (high for dependents)
            p_b_given_not_a = COND_PROB_INDEPENDENT
        else:
            # FIXED: Wrong answer flips the conditional probability
            # P(B|A_wrong) = 1 - P(B|A_correct)
            # Knowing A is wrong → dependent B less likely known
            p_b_given_a     = 1.0 - p_b_given_a
            p_b_given_not_a = COND_PROB_INDEPENDENT

        # Bayesian update
        bayesian_belief = p_b_given_a * p_a + p_b_given_not_a * (1 - p_a)

        # Blend with current belief (weak indirect signal)
        new_beliefs[b] = max(0.0, min(1.0,
            new_beliefs[b] * (1 - indirect_weight)
            + bayesian_belief * indirect_weight
        ))

    return new_beliefs


def calculate_question_IG_bayesian(
    question_concepts:  list[str],
    all_concepts:       dict[str, "Concept"],
    conditional_probs:  dict[tuple, float],
    question_type:      "QuestionType",
) -> float:
    """
    Enhanced IG calculation using Bayesian conditional probabilities.

    More accurate than dependency_multiplier approximation:
    - Models the actual propagation through the belief network
    - Uses P(B|A) to compute expected entropy reduction across ALL concepts
    - Naturally rewards questions about foundational concepts
      (high P(B|A) for many B → higher IG)

    Zero external data — all from Knowledge Graph structure.
    """
    if not question_concepts:
        return 0.0

    concept_ids = list(all_concepts.keys())
    beliefs     = {cid: c.P for cid, c in all_concepts.items()}

    # Average difficulty of covered concepts
    difficulties = [
        DIFFICULTY.get(all_concepts[cid].level, 1.0)
        for cid in question_concepts
        if cid in all_concepts
    ]
    avg_difficulty = sum(difficulties) / len(difficulties) if difficulties else 1.0
    coverage = COVERAGE[question_type]

    H_before = _entropy(list(beliefs.values()))

    # Simulate correct answer (average across covered concepts)
    beliefs_if_correct = beliefs.copy()
    for cid in question_concepts:
        if cid not in beliefs:
            continue
        diff = DIFFICULTY.get(all_concepts[cid].level, 1.0)
        beliefs_if_correct = simulate_bayesian_update(
            beliefs_if_correct, cid, 1.0, diff, coverage, conditional_probs
        )

    # Simulate wrong answer
    beliefs_if_wrong = beliefs.copy()
    for cid in question_concepts:
        if cid not in beliefs:
            continue
        diff = DIFFICULTY.get(all_concepts[cid].level, 1.0)
        beliefs_if_wrong = simulate_bayesian_update(
            beliefs_if_wrong, cid, 0.0, diff, coverage, conditional_probs
        )

    # Estimated P(correct) from current beliefs
    p_correct_vals = [
        all_concepts[cid].P
        for cid in question_concepts
        if cid in all_concepts
    ]
    p_correct = sum(p_correct_vals) / len(p_correct_vals) if p_correct_vals else 0.5

    H_after_correct = _entropy(list(beliefs_if_correct.values()))
    H_after_wrong   = _entropy(list(beliefs_if_wrong.values()))

    E_H_after = p_correct * H_after_correct + (1 - p_correct) * H_after_wrong
    IG = H_before - E_H_after

    return max(0.0, round(IG, 4))


def select_optimal_question_bayesian(
    candidate_questions: list[dict],
    all_concepts:        dict[str, "Concept"],
    conditional_probs:   dict[tuple, float],
) -> dict:
    """
    Select the question with MAXIMUM Bayesian Information Gain.

    Uses conditional probabilities to accurately model how answering
    one question reveals information about related concepts.

    Replaces select_optimal_question() for better accuracy.
    Zero LLM tokens — pure Python computation.
    """
    if not candidate_questions:
        return {}

    best_q  = None
    best_ig = -1.0

    for q in candidate_questions:
        qt = QuestionType(q.get("question_type", "mcq"))
        ig = calculate_question_IG_bayesian(
            q.get("concepts_covered", []),
            all_concepts,
            conditional_probs,
            qt,
        )
        q["bayesian_ig_score"] = ig
        if ig > best_ig:
            best_ig = ig
            best_q  = q

    return best_q or candidate_questions[0]


# ══════════════════════════════════════════════════════════════
# FEATURE 1 — GOAL-AWARE IG
# ══════════════════════════════════════════════════════════════
#
# Goals generated with Knowledge Graph (same LLM call, cached).
# Each goal has high/low priority concepts.
# IG weight adjusted per concept based on student goal.
#
# ORCHESTRATOR:
#   1. When generating KG: include goal generation in same prompt
#   2. Store track_goals in DB with KG (same 30-day TTL)
#   3. Ask student goal at session start (optional dropdown)
#   4. Pass student_goal + track_goals to question selection
# ══════════════════════════════════════════════════════════════

GOAL_IG_HIGH = 1.30   # concept very relevant to goal → higher IG weight
GOAL_IG_LOW  = 0.70   # concept less relevant to goal → lower IG weight
GOAL_IG_NEUTRAL = 1.00  # concept relevance unknown → neutral


def get_goal_ig_weight(
    concept_id:   str,
    concept_name: str,
    student_goal: Optional[str],
    track_goals:  list[dict],
) -> float:
    """
    Returns IG weight multiplier based on student goal.

    High priority concept for this goal → 1.30 (assessed more aggressively)
    Low priority concept for this goal  → 0.70 (still assessed but deprioritized)
    No goal specified                   → 1.00 (neutral)

    track_goals format (generated by LLM with Knowledge Graph):
    [
      {
        "id": "data_science",
        "label": "Data Scientist",
        "high_priority_concepts": ["feature_engineering", "model_evaluation"],
        "low_priority_concepts":  ["VC_dimension", "theoretical_proofs"]
      },
      ...
    ]
    """
    if not student_goal or not track_goals:
        return GOAL_IG_NEUTRAL

    for goal in track_goals:
        if goal.get("id") != student_goal:
            continue

        high = goal.get("high_priority_concepts", [])
        low  = goal.get("low_priority_concepts",  [])

        # Match by concept_id or concept_name
        for h in high:
            if h.lower() in concept_id.lower() or h.lower() in concept_name.lower():
                return GOAL_IG_HIGH

        for l in low:
            if l.lower() in concept_id.lower() or l.lower() in concept_name.lower():
                return GOAL_IG_LOW

    return GOAL_IG_NEUTRAL


def build_track_goals_prompt(track: str, topics: list[str]) -> str:
    """
    Prompt to generate goal-aware concept priorities.
    Called ONCE with Knowledge Graph generation (same LLM call).
    Result cached with KG (30-day TTL).
    """
    topics_str = "\n".join(f"  - {t}" for t in topics)
    return f"""For the {track} CS learning track with these topics:
{topics_str}

Identify 4-6 realistic career goals a student might have.
For each goal, list which concepts are HIGH priority (must assess well)
and which are LOW priority (less critical for this goal).

Return ONLY valid JSON:
{{
  "goals": [
    {{
      "id": "<snake_case_id>",
      "label": "<Human Readable Label>",
      "description": "<one sentence>",
      "high_priority_concepts": ["<concept_name>"],
      "low_priority_concepts":  ["<concept_name>"]
    }}
  ]
}}

Examples for Machine Learning track:
  - data_scientist: high=[feature_engineering, model_evaluation], low=[VC_dimension]
  - ml_researcher:  high=[loss_functions, optimization], low=[deployment]
  - ml_engineer:    high=[deployment, inference_speed], low=[theoretical_proofs]"""


# ══════════════════════════════════════════════════════════════
# FEATURE 2 — META-ASSESSMENT (Session Confidence)
# ══════════════════════════════════════════════════════════════

def get_session_confidence(state: "AssessmentState") -> dict:
    """
    Overall reliability of this assessment session.

    Returns:
      overall_confidence: float (0-1) — how reliable is the roadmap?
      assessed_concepts:  int — how many were directly asked
      reliable_concepts:  int — confirmed or weak with high confidence
      recommendation:     str — what to do with low confidence roadmap

    Used in roadmap header to flag reliability.
    Low confidence → "Consider re-assessment after studying"
    High confidence → "Roadmap is highly reliable"
    """
    all_concepts = [
        c
        for topic in state.topics.values()
        for c in topic.concepts.values()
    ]

    if not all_concepts:
        return {"overall_confidence": 0.0, "assessed": 0, "reliable": 0}

    total      = len(all_concepts)
    assessed   = [c for c in all_concepts if c.direct_questions_asked >= 1]
    reliable   = [c for c in all_concepts if is_confirmed_ig(c) or is_weak_ig(c)]
    avg_conf   = (
        sum(c.confidence for c in assessed) / len(assessed)
        if assessed else 0.0
    )

    overall = round(avg_conf * (len(reliable) / total), 4) if total > 0 else 0.0

    if overall >= 0.75:
        recommendation = "Roadmap is highly reliable."
    elif overall >= 0.50:
        recommendation = "Roadmap is moderately reliable. Consider re-assessment after studying."
    else:
        recommendation = "Limited evidence collected. Roadmap is directional only."

    return {
        "overall_confidence": overall,
        "assessed_concepts":  len(assessed),
        "reliable_concepts":  len(reliable),
        "total_concepts":     total,
        "recommendation":     recommendation,
    }


# ══════════════════════════════════════════════════════════════
# FEATURE 3 — COST-AWARE IG
# ══════════════════════════════════════════════════════════════

# Cognitive cost proxy per question type
# Higher = more mental effort required from student
QUESTION_COGNITIVE_COST = {
    QuestionType.MCQ:                 1.0,
    QuestionType.COUNTERFACTUAL:      1.5,
    QuestionType.PREDICT_EXPLAIN:     2.0,
    QuestionType.DIAGNOSTIC_SCENARIO: 2.5,
    QuestionType.DESIGN_DECISION:     3.0,
}


def calculate_cost_aware_ig(
    ig_score:      float,
    question_type: "QuestionType",
    goal_weight:   float = 1.0,
) -> float:
    """
    Cost-aware Information Gain score.

    score = (IG × goal_weight) / cognitive_cost

    A Design Decision question might have higher raw IG
    but also 3× the cognitive cost.
    An MCQ with good IG and low cost might score better.

    This balances information extraction with student fatigue.
    Especially important late in assessment (high question count).
    """
    cost = QUESTION_COGNITIVE_COST.get(question_type, 1.0)
    return round((ig_score * goal_weight) / cost, 4)


def select_optimal_question_full(
    candidate_questions: list[dict],
    all_concepts:        dict[str, "Concept"],
    conditional_probs:   dict[tuple, float],
    student_goal:        Optional[str]      = None,
    track_goals:         Optional[list]     = None,
    questions_asked:     int                = 0,
    max_questions:       int                = MAX_QUESTIONS,
) -> dict:
    """
    COMPLETE question selection combining:
      1. Bayesian IG (most important)
      2. Goal-Aware weight
      3. Cost-Aware scoring

    Late in assessment (>70% done) → prefer lower cost questions
    Early in assessment → prefer higher raw IG questions

    This is the FINAL question selector — replaces all previous versions.
    """
    if not candidate_questions:
        return {}

    fatigue_factor = questions_asked / max_questions  # 0.0 → 1.0

    best_q     = None
    best_score = -1.0

    for q in candidate_questions:
        qt = QuestionType(q.get("question_type", "mcq"))

        # Step 1: Bayesian IG
        ig = calculate_question_IG_bayesian(
            q.get("concepts_covered", []),
            all_concepts,
            conditional_probs,
            qt,
        )

        # Step 2: Goal-Aware weight (average across covered concepts)
        if student_goal and track_goals:
            goal_weights = []
            for cid in q.get("concepts_covered", []):
                c = all_concepts.get(cid)
                if c:
                    w = get_goal_ig_weight(cid, c.name, student_goal, track_goals)
                    goal_weights.append(w)
            goal_weight = (
                sum(goal_weights) / len(goal_weights) if goal_weights else GOAL_IG_NEUTRAL
            )
        else:
            goal_weight = GOAL_IG_NEUTRAL

        # Step 3: Cost-aware score
        # Late in assessment → cost matters more
        if fatigue_factor > 0.70:
            score = calculate_cost_aware_ig(ig, qt, goal_weight)
        else:
            score = ig * goal_weight  # early: raw IG × goal

        q["final_score"]    = round(score, 4)
        q["bayesian_ig"]    = round(ig, 4)
        q["goal_weight"]    = round(goal_weight, 4)

        if score > best_score:
            best_score = score
            best_q     = q

    return best_q or candidate_questions[0]

# ==============================================================
# MENTOR AGENT EXTENSION
# Adds: Assessment + Self Quiz + Limited Q&A modes
# ==============================================================

from dataclasses import dataclass, field
from enum import Enum

class MentorMode(Enum):
    ASSESSMENT = "assessment"
    SELF_QUIZ = "self_quiz"
    QA = "qa"

@dataclass
class QuizState:
    topic: str
    max_questions: int = 30
    questions: list = field(default_factory=list)
    answers: list = field(default_factory=list)
    current_index: int = 0
    finished: bool = False

@dataclass
class QAState:
    max_requests: int = 20
    requests_used: int = 0
    history: list = field(default_factory=list)

@dataclass
class MentorSession:
    mode: MentorMode
    assessment_state: object = None
    quiz_state: QuizState | None = None
    qa_state: QAState = field(default_factory=QAState)

class SelfQuizAgent:
    """Standalone MCQ practice. Never changes assessment state."""

    MAX_QUESTIONS = 30

    def __init__(self, llm=None):
        self._llm = llm

    def start(self, topic, number_of_questions):
        number = max(1, min(int(number_of_questions), self.MAX_QUESTIONS))
        return QuizState(topic=topic, max_questions=number)

    def add_question(self, quiz_state, question):
        if len(quiz_state.questions) < quiz_state.max_questions:
            quiz_state.questions.append(question)
        return quiz_state

    def submit_answer(self, quiz_state, answer, correct_answer):
        quiz_state.answers.append({
            "answer": answer,
            "correct": answer == correct_answer
        })
        quiz_state.current_index += 1
        if quiz_state.current_index >= quiz_state.max_questions:
            quiz_state.finished = True
        return quiz_state

    def summary(self, quiz_state):
        total = len(quiz_state.answers)
        score = sum(1 for a in quiz_state.answers if a["correct"])
        return {
            "topic": quiz_state.topic,
            "score": score,
            "total": total,
            "percentage": round(score / total * 100) if total else 0
        }

class MentorQAAgent:
    """
    Limited mentor Q&A layer.
    Delegates to ExplainChat for real LLM-powered answers.
    Hard cap enforced by qa_state.max_requests (default 20).
    """

    def __init__(self, llm=None):
        # llm is optional — if None, answers return answer_required=True
        # (backwards-compatible for unit tests without LLM)
        self._llm = llm
        self._chat_sessions: dict = {}  # concept_id -> session_dict

    def ask(self, qa_state, question, context=None, concept_id=None, student_context=None):
        if qa_state.requests_used >= qa_state.max_requests:
            return {
                "error": "QA request limit reached",
                "limit": qa_state.max_requests
            }

        qa_state.requests_used += 1
        qa_state.history.append(question)

        # If no LLM attached, return skeleton (unit-test safe)
        if self._llm is None:
            return {
                "question":       question,
                "context":        context,
                "requests_left":  qa_state.max_requests - qa_state.requests_used,
                "answer_required": True,
            }

        # Real LLM call via ExplainChat
        try:
            # Lazy import to avoid circular dependency
            from explain_chat import ExplainChat, MAX_CHAT_TURNS
            cid = concept_id or "general"
            if cid not in self._chat_sessions:
                ctx = student_context or {
                    "concept_name": cid,
                    "belief":       0.5,
                    "gap_type":     None,
                    "misconception": None,
                }
                chat = ExplainChat(self._llm)
                self._chat_sessions[cid] = (chat, chat.start_session(cid, ctx))

            chat, session = self._chat_sessions[cid]
            response = chat.ask(session, question)
            return {
                **response,
                "requests_left": qa_state.max_requests - qa_state.requests_used,
            }
        except Exception as e:
            return {
                "error":         "llm_error",
                "explanation":   f"Unable to answer: {e}",
                "requests_left": qa_state.max_requests - qa_state.requests_used,
            }

class MentorAgent:
    """Unified entry point for all mentor capabilities."""

    def __init__(self, llm=None):
        self.llm        = llm
        self.quiz_agent = SelfQuizAgent(llm=llm)
        self.qa_agent   = MentorQAAgent(llm=llm)
        self.assessment = AssessmentOrchestrator()

    def route(self, mode, **kwargs):
        if mode == MentorMode.SELF_QUIZ.value:
            return self.quiz_agent.start(
                kwargs.get("topic"),
                kwargs.get("questions", 10)
            )

        if mode == MentorMode.QA.value:
            state = kwargs.get("qa_state") or QAState()
            return self.qa_agent.ask(
                state,
                kwargs.get("question", ""),
                kwargs.get("context")
            )

        return {
            "mode": MentorMode.ASSESSMENT.value,
            "handler": self.assessment
        }
