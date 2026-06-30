"""
prompts.py — Prompt builder functions for all LLM calls
========================================================
Single source of truth for every prompt template.
No logic here — just string building.
"""

import json
from typing import Optional



def kg_prompt_version() -> str:
    """Returns a version string for the KG prompt, used for cache invalidation."""
    return "1.0"

# ── Knowledge Graph ────────────────────────────────────────────────────────────

def kg_prompt(track: str) -> str:
    return f"""Generate a structured knowledge graph for the "{track}" CS learning track.

Return ONLY valid JSON matching this exact schema:
{{
  "track": "{track}",
  "topics": {{
    "topic_id": {{
      "id": "topic_id",
      "name": "Human Readable Name",
      "concepts": [
        {{
          "id": "concept_id",
          "name": "Concept Name",
          "level": "B1|B2|B3|B4|I1|I2|I3|I4|A1|A2|A3|A4",
          "prerequisites": ["concept_id"],
          "dependents": ["concept_id"],
          "keywords": ["keyword1", "keyword2"]
        }}
      ]
    }}
  }}
}}

Rules:
- 3–6 topics per track
- 8–15 concepts per topic ordered by level (B1→A4)
- Levels: B=Beginner B1-B4, I=Intermediate I1-I4, A=Advanced A1-A4
- prerequisites and dependents must reference EXISTING concept ids in the SAME topic
- Return ONLY the JSON object — no markdown, no explanation"""


# ── Track Goals ────────────────────────────────────────────────────────────────

def goals_prompt(track: str, topics: list[str]) -> str:
    topics_str = "\n".join(f"  - {t}" for t in topics)
    return f"""For the "{track}" learning track with topics:
{topics_str}

Identify 4-6 career goals a student might have.

Return ONLY valid JSON:
{{
  "goals": [
    {{
      "id": "snake_case_id",
      "label": "Human Readable Label",
      "description": "one sentence",
      "high_priority_concepts": ["concept_name"],
      "low_priority_concepts": ["concept_name"]
    }}
  ]
}}"""


# ── Shared Concepts ────────────────────────────────────────────────────────────

def shared_concepts_prompt(track: str, topics: list[str]) -> str:
    topics_str = "\n".join(f"  - {t}" for t in topics)
    return f"""Identify shared foundational concepts across topics in the "{track}" track:
{topics_str}

Return ONLY valid JSON:
{{
  "shared_concepts": [
    {{
      "concept_name": "concept that appears in multiple topics",
      "appears_in": ["topic1", "topic2"],
      "transfer_strength": 0.65
    }}
  ]
}}

Only include genuinely cross-topic concepts. Do not include topic-specific details."""


# ── Opening Probe ──────────────────────────────────────────────────────────────

def probe_prompt(topic_name: str) -> str:
    return f"""Generate ONE opening probe question for: {topic_name}

The question must cover B3-I1 difficulty (intermediate scenario-based).

Return ONLY valid JSON:
{{
  "question": "scenario-based question text",
  "what_correct_answer_reveals": "B3+I1 understanding",
  "what_partial_answer_reveals": "B-level only",
  "what_wrong_answer_reveals": "below B-level",
  "concepts_probed": ["B3_concept_name", "I1_concept_name"]
}}"""


# ── Question Candidates ────────────────────────────────────────────────────────

def question_candidates_prompt(
    topic_name:         str,
    concepts:           list[dict],
    question_type:      str,
    thinking_style:     str,
    previous_questions: list[str],
    directive:          Optional[dict] = None,
) -> str:
    concepts_text = "\n".join(
        f"  {c['id']}: {c['name']} (level={c['level']}, P={c.get('P', 0.5):.2f})"
        for c in concepts
    )
    prev = "\n".join(f"  - {q}" for q in previous_questions[-5:]) or "  None"

    style_map = {
        "practical":   "Use real-world scenarios and working code examples.",
        "theoretical": "Use conceptual explanations and causal mechanisms.",
        "visual":      "Use analogies, diagram descriptions, and spatial reasoning.",
        "unknown":     "Use a balanced mix of scenarios and conceptual explanation.",
    }
    style_hint = style_map.get(thinking_style, style_map["unknown"])

    type_guidance = {
        "design_decision":     "Design scenario requiring decisions about ALL target concepts.",
        "diagnostic_scenario": "Present buggy or unexpected behavior requiring ALL concepts to diagnose.",
        "predict_explain":     "Show code, ask output AND step-by-step explanation covering ALL concepts.",
        "counterfactual":      "Vary one element of previous scenario — test true understanding vs memorization.",
    }.get(question_type, "Design scenario covering all target concepts.")

    directive_block = ""
    if directive and directive.get("target_gap"):
        directive_block = f"""
DIRECTIVE — focus this question on:
  Target gap:  {directive.get('target_gap')}
  Angle:       {directive.get('angle', 'practical')}
  Build on:    {directive.get('build_on', 'nothing specific')}
  Avoid:       {', '.join(directive.get('avoid', []))}
"""

    return f"""Generate ONE diagnostic assessment question.

Topic: {topic_name}
Thinking style: {style_hint}

Target concepts:
{concepts_text}

Question type: {question_type}
Guidance: {type_guidance}
{directive_block}
Previously asked (avoid repetition):
{prev}

IMPORTANT: Assessment questions are NEVER MCQ. Use open-ended format only.

Return ONLY valid JSON:
{{
  "question": "rich, open-ended question text covering all target concepts",
  "concepts_covered": ["concept_id"],
  "model_answer_points": ["key point 1", "key point 2", "key point 3"],
  "open_ended_followup": "follow-up question to probe deeper",
  "question_type": "{question_type}"
}}"""


# ── Brain Analysis ─────────────────────────────────────────────────────────────

def brain_analysis_prompt(
    question:            str,
    concepts:            list[dict],
    student_answer:      str,
    student_explanation: str,
    thinking_style:      str = "unknown",
) -> str:
    concepts_text = "\n".join(
        f"  {c['id']}: {c['name']} (level {c['level']})"
        for c in concepts
    )
    return f"""Analyze this student answer for a diagnostic assessment.

Question: {question}

Target concepts:
{concepts_text}

Student answer: {student_answer}
Student explanation: "{student_explanation}"

RUBRIC — choose EXACTLY ONE per concept:
  REASONED:  Student stated the WHY or mechanism explicitly.
  MEMORIZED: Correct answer but no causal explanation.
  GUESSED:   Correct answer but explanation contradicts it or is wrong.
  PARTIAL:   Understood part — one key element missing.
  WRONG:     Answer incorrect OR explanation fundamentally wrong.

Return ONLY valid JSON:
{{
  "concept_analysis": [
    {{
      "concept_id": "id",
      "logic_quality": "reasoned|memorized|guessed|partial|wrong",
      "correct": true,
      "evidence": "what proves this",
      "misconception_text": "if guessed — the wrong belief"
    }}
  ],
  "incidental_knowledge": [
    {{
      "concept_id": "id not in target list",
      "quality": "reasoned|partial",
      "depth": "surface|adequate|deep|exhaustive",
      "evidence": "what was said"
    }}
  ],
  "thinking_style_signal": "practical|theoretical|visual|none",
  "brain_confidence": "high|medium|low",
  "confidence_reason": "why if not high",
  "next_question_directive": {{
    "target_gap": "most critical remaining gap",
    "angle": "practical|theoretical|comparative|edge_case",
    "build_on": "what student clearly understands",
    "avoid": ["already confirmed concept ids"],
    "priority": "why this is the optimal next question"
  }}
}}"""


# ── Roadmap ────────────────────────────────────────────────────────────────────

def roadmap_prompt(roadmap_input: dict) -> str:
    import copy
    data              = copy.deepcopy(roadmap_input)
    available_courses = data.pop("available_courses", [])

    needs_work = 0
    for topic in data.get("assessed_topics", []):
        needs_work += len(topic.get("weak", [])) + len(topic.get("partial", [])) + len(topic.get("not_assessed", []))
    for utopic in data.get("unselected_topics", []):
        needs_work += len(utopic.get("all_concepts", []))

    if needs_work <= 5:
        phase_instruction = f"Include ALL {needs_work or 5} concepts that need work."
    else:
        phase_instruction = f"Include ALL {needs_work} concepts that need work. Group closely related concepts only when genuinely inseparable."

    courses_block = ""
    if available_courses:
        courses_block = "\n\nAVAILABLE COURSES:\n" + "\n".join(
            f'- {c.get("title", c.get("name", ""))} (id:{c.get("id","")})'
            for c in available_courses
        )
        courses_block += "\n\nMatch each phase to the most relevant course. Use exact titles. Write \"No course available currently\" if no match."
    else:
        courses_block = "\n\nNo courses available. Set course to \"No course available currently\" for all phases."

    return f"""Build a precision learning roadmap from real assessment data.

{json.dumps(data, indent=2, ensure_ascii=False)}{courses_block}

PHASE COUNT: {phase_instruction}

Rules:
1. Order by prerequisites — prerequisites always before dependents
2. For weak concepts: state exact gap_type + specific action
3. For misconceptions: wrong_belief → correct_model → first step
4. priorities: critical (P<0.15, times_asked>=2), high (P<0.30), medium (P<0.50), low (not_assessed)
5. Projects: required for critical/high priority phases; optional for medium; empty for low

Return ONLY valid JSON:
{{
  "headline": "honest one-sentence summary of where the student stands",
  "phases": [
    {{
      "order": 1,
      "topic": "topic name",
      "concept": "concept name",
      "priority": "critical|high|medium|low",
      "status": "weak|partial|not_assessed|not_selected",
      "gap_type": "knowledge_gap|wrong_reasoning|incomplete_understanding|surface_knowledge|not_assessed|not_selected",
      "wrong_belief": "exact wrong belief if misconception, else empty string",
      "correct_model": "correct understanding if misconception, else empty string",
      "why_it_matters": "why this concept is important",
      "first_step": "very first concrete action to take right now",
      "specific_action": "detailed study plan for this concept",
      "ready_when": "testable criterion — what the student can DO",
      "course": "exact course title or No course available currently",
      "project": "specific project to build, or empty string"
    }}
  ],
  "confirmed_strengths": ["concept the student demonstrably knows"],
  "critical_path": ["dependency-ordered list of the most essential concepts"],
  "whats_next": ["suggested next track or specialisation based on student goal"]
}}"""


# ── Quiz Question ──────────────────────────────────────────────────────────────

def quiz_question_prompt(topic_name: str, concept_name: str, concept_id: str) -> str:
    return f"""Generate ONE MCQ practice question for: {concept_name} (in {topic_name})

Return ONLY valid JSON:
{{
  "concept_id": "{concept_id}",
  "question": "scenario-based question testing deep understanding of {concept_name}",
  "options": {{
    "A": "plausible option A",
    "B": "plausible option B",
    "C": "plausible option C",
    "D": "plausible option D"
  }},
  "correct_answer": "A|B|C|D",
  "explanation": "why the correct answer is right and why others are wrong"
}}

Rules:
- Wrong options must be real misconceptions, not obviously incorrect
- Question tests understanding, not recall
- Scenario-based preferred"""


# ── Explain / Chat ─────────────────────────────────────────────────────────────

def explain_prompt(
    concept_name:         str,
    student_question:     str,
    conversation_history: list[dict],
    student_level:        float = 0.5,
) -> str:
    level_hint = (
        "advanced" if student_level > 0.75
        else "intermediate" if student_level > 0.40
        else "beginner"
    )
    history_text = ""
    if conversation_history:
        lines = []
        for msg in conversation_history[-6:]:
            role = "Student" if msg["role"] == "user" else "Tutor"
            lines.append(f"{role}: {msg['content'][:200]}")
        history_text = "\n\nConversation so far:\n" + "\n".join(lines)

    return f"""You are a world-class CS tutor explaining "{concept_name}" to a {level_hint} student.
{history_text}

Student question: {student_question}

Explain clearly and concisely at the {level_hint} level.

Return ONLY valid JSON:
{{
  "explanation": "clear, direct explanation (2-4 paragraphs)",
  "key_points": ["point 1", "point 2", "point 3"],
  "analogy": "a helpful analogy (optional, empty string if not useful)",
  "follow_up_prompt": "a question to deepen understanding"
}}"""
