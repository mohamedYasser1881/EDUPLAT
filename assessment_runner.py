"""
Assessment Runner
=================
Wires LLMClient + Storage + AssessmentOrchestrator.
Follows the Orchestrator Flow from SYSTEM_DOCUMENTATION.md exactly.

Flow:
  start() → run_probe() [optional] → next_question() → submit() → get_roadmap()
"""

import logging
from typing import Optional

import prompts as _prompts
from mentor_logic_final import (
    AssessmentOrchestrator,
    QuestionType,
    select_optimal_question_full,
    build_dependency_graph,
    build_conditional_probs,
    get_all_concepts_flat,
    build_question_gen_prompt_ig,
    build_analysis_prompt_ig,
    build_roadmap_prompt,
    build_shared_concepts_prompt,
    build_track_goals_prompt,
    build_opening_probe_prompt,
    apply_probe_result,
    store_shared_concepts,
    ThinkingStyle,
    Topic,
    StudentLevel,
)
from llm_client import LLMClient, LLMResponseError, LLMProviderError
from storage import Storage

log = logging.getLogger(__name__)


class AssessmentRunner:
    """
    High-level runner that coordinates:
      LLMClient    → all LLM calls
      Storage      → state persistence
      Orchestrator → pure logic (imported, untouched)
    """

    def __init__(self, llm: LLMClient, storage: Storage):
        self.llm          = llm
        self.storage      = storage
        self.orchestrator = AssessmentOrchestrator()

    # ── KG helper (public, callable from demo before start()) ──

    def _load_or_generate_kg(self, track: str) -> dict:
        """
        Load KG from cache or generate via LLM.
        Returns {"knowledge_graph": ..., "goals": ..., "shared_concepts": ...}
        Used by demo.py to display topics BEFORE calling start().
        """
        cached = self.storage.load_knowledge_graph(track)
        if cached:
            log.info("KG loaded from cache")
            return cached

        log.info("Generating new KG via LLM...")
        kg          = self.llm.generate_knowledge_graph(track)
        topic_names = list(kg.get("topics", {}).keys())

        try:
            track_goals = self.llm.generate_track_goals(track, topic_names)
        except (LLMResponseError, LLMProviderError) as e:
            log.warning(f"track_goals generation failed: {e}. Using empty list.")
            track_goals = []

        try:
            raw_shared      = self.llm.generate_shared_concepts(track, topic_names)
            shared_concepts = store_shared_concepts({"shared_concepts": raw_shared})
        except (LLMResponseError, LLMProviderError) as e:
            log.warning(f"shared_concepts generation failed: {e}. Using empty list.")
            shared_concepts = []

        self.storage.save_knowledge_graph(track, kg, track_goals, shared_concepts)
        return {"knowledge_graph": kg, "goals": track_goals, "shared_concepts": shared_concepts}

    # ── 1. Start Session ──────────────────────────────────────

    def start(
        self,
        student_id:      str,
        track:           str,
        selected_topics: list[str],
        goal:            Optional[str] = None,
        topic_levels:    Optional[dict] = None,
    ) -> dict:
        """
        Initialize assessment session.

        1. Load or generate Knowledge Graph (uses cache if available)
        2. Build ratings with correct per-topic level from topic_levels
        3. Build state via Orchestrator.start()
        4. Persist state
        5. Return first action

        topic_levels: {"topic_id": "B"|"I"|"A"} — per-topic self-rating.
                      Defaults to "I" if not provided — includes B+I concepts
                      so the probe + adaptive system can calibrate level automatically.
        """
        log.info(f"Starting assessment | student={student_id} track={track} goal={goal}")

        kg_data         = self._load_or_generate_kg(track)
        kg              = kg_data["knowledge_graph"]
        track_goals     = kg_data.get("goals", [])
        shared_concepts = kg_data.get("shared_concepts", [])

        all_topic_ids = list(kg.get("topics", {}).keys())
        # Always include ALL concepts (level="A").
        # Levels are ignored — the Bayesian engine calibrates itself.
        ratings = [
            {
                "topic_id": tid,
                "selected": tid in selected_topics,
                "level":    "A",
            }
            for tid in all_topic_ids
        ]

        state, action = self.orchestrator.start(
            student_id      = student_id,
            track           = track,
            knowledge_graph = kg,
            ratings         = ratings,
            goal            = goal,
            shared_concepts = shared_concepts,
        )

        state.student_goal = goal
        state.track_goals  = track_goals

        self.storage.save_state(student_id, state)

        return {"state": state, "action": action}

    # ── 2. Opening Probe ──────────────────────────────────────

    def run_probe(self, state, topic_id: str) -> dict:
        """
        Run one opening probe question for a topic.
        Calibrates starting beliefs before main assessment loop.

        Returns dict with probe question for display.
        Caller must call submit_probe() with student's answer.
        """
        topic = state.topics.get(topic_id)
        if not topic:
            log.warning(f"Topic {topic_id} not in state — skipping probe")
            return {"skipped": True, "topic_id": topic_id}

        log.info(f"Running opening probe for topic={topic_id}")
        probe = self.llm.generate_opening_probe(topic.name)

        return {
            "type":       "opening_probe",
            "topic_id":   topic_id,
            "question":   probe["question"],
            "probe_data": probe,
        }

    def submit_probe(
        self,
        state,
        topic_id:    str,
        answer:      str,
        explanation: str,
        probe_data:  dict,
    ):
        """Apply probe result to state beliefs."""
        topic = state.topics.get(topic_id)
        if not topic:
            return state

        concepts = list(topic.concepts.values())[:3]
        prompt   = build_analysis_prompt_ig(
            question            = probe_data.get("question", ""),
            target_concepts     = concepts,
            student_answer      = answer,
            student_explanation = explanation,
            thinking_style      = state.profile.thinking_style,
        )

        try:
            brain = self.llm.analyze_answer(prompt)
            state = apply_probe_result(state, topic_id, brain)
            self.storage.save_state(state.student_id, state)
            log.info(f"Probe applied for topic={topic_id}")
        except (LLMResponseError, LLMProviderError) as e:
            log.warning(f"Probe analysis failed: {e}. Continuing with P=0.50.")

        return state

    # ── 3. Next Question ──────────────────────────────────────

    def next_question(self, state) -> dict:
        """
        Select optimal next question using full IG pipeline:
          1. Get next action from Orchestrator (which concepts + type)
          2. Generate 3 candidate questions via LLM
          3. Select MAX IG candidate via select_optimal_question_full()
          4. Return selected question

        Returns action dict (may be "build_roadmap" if done).
        """
        action = self.orchestrator._next_action(state)

        if action["action"] != "ask_question":
            return action

        topic_id = action["topic_id"]
        topic    = state.topics.get(topic_id)
        if not topic:
            return action

        concept_ids     = [c["id"] for c in action["concepts"]]
        target_concepts = [
            topic.concepts[cid]
            for cid in concept_ids
            if cid in topic.concepts
        ]

        try:
            q_type = QuestionType(action["question_type"])
        except ValueError:
            q_type = QuestionType.DIAGNOSTIC_SCENARIO

        directive = getattr(state, "_last_directive", None)

        prompt = _prompts.question_candidates_prompt(
            topic_name         = topic.name,
            concepts           = [
                {"id": c.id, "name": c.name, "level": c.level, "P": round(c.P, 3)}
                for c in target_concepts
            ],
            question_type      = q_type.value,
            thinking_style     = state.profile.thinking_style.value,
            previous_questions = [r.get("question", "") for r in state.recent_answers[-5:]],
            directive          = directive,
        )

        try:
            candidates = self.llm.generate_question_candidates(prompt, q_type.value)
        except (LLMResponseError, LLMProviderError) as e:
            log.error(f"Question generation failed: {e}")
            return {**action, "error": str(e)}

        all_concepts_flat = get_all_concepts_flat(state.topics)
        cond_probs        = build_conditional_probs(all_concepts_flat)

        for c in candidates:
            if "question_type" not in c:
                c["question_type"] = action["question_type"]
            if "concepts_covered" not in c:
                c["concepts_covered"] = concept_ids

        best = select_optimal_question_full(
            candidate_questions = candidates,
            all_concepts        = all_concepts_flat,
            conditional_probs   = cond_probs,
            student_goal        = state.student_goal,
            track_goals         = state.track_goals,
            questions_asked     = state.questions_asked,
            max_questions       = 35,
        )

        return {
            **action,
            "selected_question": best,
            "all_candidates":    candidates,
            "ig_score":          best.get("final_score", 0),
        }

    # ── 4. Submit Answer ──────────────────────────────────────

    def submit(
        self,
        state,
        answer:      str,
        explanation: str,
        question:    dict,
    ) -> dict:
        """
        Process student answer through full pipeline:
          1. Build Brain analysis prompt
          2. Analyze via LLM
          3. Submit to Orchestrator
          4. Handle thinking style trigger if needed
          5. Persist state
          6. Return (state, next_action)
        """
        topic_id = question.get("topic_id", "")
        topic    = state.topics.get(topic_id)

        if not topic:
            log.warning(f"Topic {topic_id} not found — cannot process answer")
            return {"state": state, "action": self.orchestrator._next_action(state)}

        selected_q  = question.get("selected_question", {})
        concept_ids = selected_q.get("concepts_covered", question.get("concepts", []))

        # FIX: safe check — avoids crash when concept_ids contains None or is empty
        if concept_ids and isinstance(concept_ids[0], dict):
            concept_ids = [c["id"] for c in concept_ids]

        target_concepts = [
            topic.concepts[cid]
            for cid in concept_ids
            if cid in topic.concepts
        ]

        try:
            q_type = QuestionType(question.get("question_type", "diagnostic_scenario"))
        except ValueError:
            q_type = QuestionType.DIAGNOSTIC_SCENARIO

        prompt = _prompts.brain_analysis_prompt(
            question            = selected_q.get("question", question.get("question", "")),
            concepts            = [
                {"id": c.id, "name": c.name, "level": c.level}
                for c in target_concepts
            ],
            student_answer      = answer,
            student_explanation = explanation,
            thinking_style      = state.profile.thinking_style.value,
        )

        try:
            brain = self.llm.analyze_answer(prompt)
        except (LLMResponseError, LLMProviderError) as e:
            log.error(f"Answer analysis failed: {e}")
            brain = {
                "concept_analysis":        [],
                "incidental_knowledge":    [],
                "brain_confidence":        "low",
                "next_question_directive": {},
            }

        state._last_brain_analysis = brain

        state, action = self.orchestrator.submit_answer(
            state          = state,
            topic_id       = topic_id,
            answer         = answer,
            explanation    = explanation,
            brain_analysis = brain,
            question_type  = q_type,
        )

        if action["action"] == "analyze_thinking_style":
            try:
                style_result = self.llm.analyze_thinking_style(action["prompt"])
                state, action = self.orchestrator.submit_thinking_style(
                    state, style_result
                )
                log.info(f"Thinking style detected: {style_result.get('thinking_style')}")
            except (LLMResponseError, LLMProviderError) as e:
                log.warning(f"Thinking style analysis failed: {e}")
                state, action = self.orchestrator.submit_thinking_style(
                    state, {"thinking_style": "unknown"}
                )

        self.storage.save_state(state.student_id, state)

        return {"state": state, "action": action}

    # ── 5. Get Roadmap ────────────────────────────────────────

    def get_roadmap(self, state, available_courses: list = None) -> dict:
        """
        Generate personalized roadmap:
          1. Build roadmap input from state
          2. Inject available courses from backend (passed in from api_server)
          3. Generate roadmap via Claude
          4. Finalize via Orchestrator
          5. Persist final state
          6. Return complete result
        """
        from mentor_logic_final import build_roadmap_input, get_session_confidence

        roadmap_input = build_roadmap_input(state, state.knowledge_graph)

        # Inject available courses so LLM can recommend real courses from the platform
        if available_courses:
            roadmap_input["available_courses"] = [
                {"id": c.get("id"), "title": c.get("title", c.get("name", "")), "track": c.get("track", "")}
                for c in available_courses
            ]
        else:
            roadmap_input["available_courses"] = []

        prompt        = _prompts.roadmap_prompt(roadmap_input)

        try:
            roadmap_llm = self.llm.generate_roadmap(prompt)
        except (LLMResponseError, LLMProviderError) as e:
            log.error(f"Roadmap generation failed: {e}")
            roadmap_llm = {
                "headline":           "Assessment complete. Roadmap generation failed — please retry.",
                "phases":             [],
                "confirmed_strengths": [],
                "critical_path":      [],
                "whats_next":         [],
            }

        state, final_action = self.orchestrator.finalize(state, roadmap_llm)
        self.storage.save_state(state.student_id, state)

        session_conf = get_session_confidence(state)
        cost_summary = self.llm.get_cost_summary()

        return {
            **final_action,
            "session_confidence": session_conf,
            "cost_summary":       cost_summary,
        }

    # ── Convenience: Full Loop ────────────────────────────────

    def run_full_assessment(
        self,
        student_id:      str,
        track:           str,
        selected_topics: list[str],
        goal:            Optional[str],
        answer_fn,
        use_probes:      bool = True,
    ) -> dict:
        """
        Run complete assessment end-to-end.
        answer_fn is called for each question (human input or test stub).
        Returns final roadmap result.
        """
        result = self.start(student_id, track, selected_topics, goal)
        state  = result["state"]

        if use_probes:
            for topic_id in selected_topics:
                if topic_id in state.topics:
                    probe = self.run_probe(state, topic_id)
                    if not probe.get("skipped"):
                        answer, expl = answer_fn(probe)
                        state = self.submit_probe(
                            state, topic_id, answer, expl, probe["probe_data"]
                        )

        max_iter = 50
        for _ in range(max_iter):
            question = self.next_question(state)

            if question["action"] in ("build_roadmap", "complete"):
                break
            if question["action"] != "ask_question":
                break

            answer, expl = answer_fn(question)
            result       = self.submit(state, answer, expl, question)
            state        = result["state"]

            if result["action"]["action"] in ("build_roadmap", "complete"):
                break

        return self.get_roadmap(state)
