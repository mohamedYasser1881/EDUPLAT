"""
quiz_engine.py — Self-Quiz Engine
==================================
Standalone MCQ quiz. Completely isolated from assessment state.
quiz_P is NEVER touched by assessment P.
Max 30 questions per session.
"""

import logging
from typing import Optional

from llm_client import LLMClient, LLMResponseError, LLMProviderError
from mentor_logic_final import Topic, build_quiz_summary, update_quiz_P

log = logging.getLogger(__name__)

MAX_QUIZ_QUESTIONS = 30


class QuizRunner:
    """
    Generates and runs self-quiz sessions.
    quiz_P namespace is completely isolated from assessment P.
    """

    def __init__(self, llm: LLMClient):
        self.llm = llm

    # ── Free-text topic quiz (standalone) ──────────────────────

    def start_quiz(
        self,
        topic_name:  str,
        n_questions: int = 5,
    ) -> dict:
        """
        Generate a quiz for any topic (free text, no assessment session needed).
        Returns session dict with questions.
        """
        n = max(1, min(int(n_questions), MAX_QUIZ_QUESTIONS))
        log.info(f"Starting standalone quiz | topic={topic_name} n={n}")

        questions = self.llm.generate_quiz_questions_standalone(topic_name, n=n)

        if not questions:
            raise LLMResponseError("start_quiz", "", "No questions generated")

        return {
            "topic":            topic_name,
            "total_questions":  len(questions),
            "current_index":    0,
            "score":            0,
            "correct_count":    0,
            "questions":        questions,
            "answers":          [],
            "finished":         False,
        }

    def submit_answer(
        self,
        quiz_session:    dict,
        selected_answer: str,
    ) -> dict:
        """
        Record student answer and advance to next question.
        Returns updated session dict.
        """
        idx       = quiz_session.get("current_index", 0)
        questions = quiz_session.get("questions", [])

        if idx >= len(questions):
            quiz_session["finished"] = True
            return quiz_session

        question       = questions[idx]
        correct_answer = question.get("correct_answer", "A")
        is_correct     = selected_answer.upper() == correct_answer.upper()

        quiz_session["answers"].append({
            "question_index":  idx,
            "selected":        selected_answer.upper(),
            "correct_answer":  correct_answer,
            "correct":         is_correct,
            "explanation":     question.get("explanation", ""),
        })

        if is_correct:
            quiz_session["correct_count"] = quiz_session.get("correct_count", 0) + 1

        quiz_session["current_index"] = idx + 1
        quiz_session["finished"]      = (idx + 1) >= len(questions)

        if quiz_session["finished"]:
            total = len(questions)
            quiz_session["score"] = round(
                quiz_session["correct_count"] / total * 100
            ) if total else 0
            quiz_session["summary"] = self._build_summary(quiz_session)

        return quiz_session

    def _build_summary(self, session: dict) -> dict:
        answers   = session.get("answers", [])
        questions = session.get("questions", [])
        total     = len(questions)
        correct   = session.get("correct_count", 0)

        strong, weak, not_tested = [], [], []
        for i, q in enumerate(questions):
            cname = q.get("concept_name", q.get("concept_id", f"Question {i+1}"))
            ans   = next((a for a in answers if a["question_index"] == i), None)
            if ans is None:
                not_tested.append(cname)
            elif ans["correct"]:
                strong.append(cname)
            else:
                weak.append(cname)

        return {
            "score":       correct,
            "total":       total,
            "percentage":  round(correct / total * 100) if total else 0,
            "strong":      strong,
            "weak":        weak,
            "not_tested":  not_tested,
            "recommendation": (
                "Great work! Try the next level."  if correct / total >= 0.8
                else "Review weak concepts."       if weak
                else "Keep practicing!"
            ) if total else "No questions attempted.",
        }

    # ── Assessment-linked quiz (uses Topic object) ─────────────

    def start_quiz_from_topic(
        self,
        topic: Topic,
        n_questions: int = 5,
    ) -> dict:
        """
        Generate quiz targeting weak concepts from an assessment topic.
        Still uses isolated quiz_P namespace.
        """
        n = max(1, min(int(n_questions), MAX_QUIZ_QUESTIONS))
        weak = [
            {"id": c.id, "name": c.name}
            for c in topic.concepts.values()
            if c.P < 0.50 or c.weak
        ]

        if not weak:
            # No weak concepts — quiz on all concepts
            weak = [{"id": c.id, "name": c.name} for c in topic.concepts.values()]

        log.info(f"Starting topic quiz | topic={topic.name} weak={len(weak)} n={n}")
        questions = self.llm.generate_quiz_questions(topic.name, weak, n)

        return {
            "topic":           topic.name,
            "total_questions": len(questions),
            "current_index":   0,
            "correct_count":   0,
            "questions":       questions,
            "answers":         [],
            "finished":        False,
        }

    def submit_quiz_answer(
        self,
        session:       dict,
        concept_id:    str,
        correct:       bool,
        topic:         Optional[Topic] = None,
    ) -> dict:
        """
        Record answer and update quiz_P on concept (not assessment P).
        """
        if topic and concept_id in topic.concepts:
            topic.concepts[concept_id] = update_quiz_P(
                topic.concepts[concept_id], correct
            )

        idx       = session.get("current_index", 0)
        questions = session.get("questions", [])

        if idx < len(questions):
            session["answers"].append({"concept_id": concept_id, "correct": correct})
            if correct:
                session["correct_count"] = session.get("correct_count", 0) + 1
            session["current_index"] = idx + 1
            session["finished"]      = (idx + 1) >= len(questions)

        return session

    def get_summary(self, topic: Topic) -> dict:
        """Return quiz summary for a topic (uses quiz_P namespace)."""
        return build_quiz_summary(topic)
