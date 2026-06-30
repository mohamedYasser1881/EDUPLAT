"""
Explain Chat — Q&A Session for Concept Explanation
====================================================
Hard cap: MAX_CHAT_TURNS = 8
Cost tracked via unified LLMClient.session_cost counter.
"""

import logging
from typing import Optional

from llm_client import LLMClient, LLMResponseError, LLMProviderError

log = logging.getLogger(__name__)

MAX_CHAT_TURNS = 8


class ExplainChat:
    """
    Concept explanation chat session.
    Calibrates depth to student's actual belief score.
    Hard cap of MAX_CHAT_TURNS per session.
    """

    def __init__(self, llm: LLMClient):
        self.llm = llm

    def start_session(
        self,
        concept_id:      str,
        student_context: dict,
    ) -> dict:
        """
        Start a new explanation session.

        student_context must include:
          - "concept_name": str
          - "belief": float (P value from AssessmentState)
          - "gap_type": str | None
          - "misconception": str | None

        Returns session_dict.
        """
        belief       = student_context.get("belief", 0.5)
        concept_name = student_context.get("concept_name", concept_id)

        log.info(
            f"ExplainChat started | concept={concept_id} "
            f"belief={belief:.2f} gap={student_context.get('gap_type')}"
        )

        gap_context = ""
        if student_context.get("misconception"):
            gap_context = (
                f"\nIMPORTANT: Student has a known misconception: "
                f'"{student_context["misconception"]}". '
                f"Address and correct this explicitly."
            )
        elif student_context.get("gap_type") == "wrong_reasoning":
            gap_context = (
                "\nStudent reached correct answers via wrong reasoning. "
                "Focus on WHY, not just WHAT."
            )
        elif student_context.get("gap_type") == "surface_knowledge":
            gap_context = (
                "\nStudent has surface knowledge only. "
                "Push for deeper mechanistic understanding."
            )

        return {
            "concept_id":   concept_id,
            "concept_name": concept_name,
            "belief":       belief,
            "gap_context":  gap_context,
            "history":      [],
            "turns_used":   0,
        }

    def ask(self, session_dict: dict, student_question: str) -> dict:
        """
        Ask a question in the explanation session.

        Returns:
          - Normal: {"explanation": str, "key_points": list, ...}
          - At limit: {"error": "session_limit_reached"}
        """
        if session_dict["turns_used"] >= MAX_CHAT_TURNS:
            log.info(
                f"Session limit reached | concept={session_dict['concept_id']} "
                f"turns={session_dict['turns_used']}"
            )
            return {"error": "session_limit_reached"}

        full_question = student_question
        if session_dict["turns_used"] == 0 and session_dict.get("gap_context"):
            full_question = student_question + "\n\n[System context]" + session_dict["gap_context"]

        try:
            response = self.llm.explain_concept(
                concept_name         = session_dict["concept_name"],
                student_question     = full_question,
                conversation_history = session_dict["history"],
                student_level        = session_dict["belief"],
            )
        except (LLMResponseError, LLMProviderError) as e:
            log.error(f"explain_concept failed: {e}")
            return {
                "error":       "llm_error",
                "explanation": "Unable to generate explanation. Please try again.",
            }

        session_dict["history"].append({
            "role":    "user",
            "content": student_question,
        })
        session_dict["history"].append({
            "role":    "assistant",
            "content": response.get("explanation", ""),
        })
        session_dict["turns_used"] += 1

        log.info(
            f"ExplainChat turn {session_dict['turns_used']}/{MAX_CHAT_TURNS} | "
            f"concept={session_dict['concept_id']}"
        )

        return {
            **response,
            "turns_used":      session_dict["turns_used"],
            "turns_remaining": MAX_CHAT_TURNS - session_dict["turns_used"],
        }
