#!/usr/bin/env python3
"""
Demo CLI — Diagnostic Assessment Agent
=======================================
Usage:
  python demo.py --track "Machine Learning" --student "ahmed" --mode demo

Walks through:
  1. Topic selection
  2. Opening probe per topic
  3. Main assessment loop (manual input)
  4. Roadmap display
  5. Optional self-quiz
  6. Optional Q&A chat
"""

import sys
import os
import argparse
import json
import textwrap
from pathlib import Path

# Load .env before any imports that read env vars
from dotenv import load_dotenv
load_dotenv(Path(__file__).parent / ".env")

# Set DATA_DIR before imports
os.environ.setdefault("DATA_DIR", str(Path(__file__).parent / "data"))

from llm_client import LLMClient, LLMResponseError, LLMProviderError, LLMConfigError
from storage import Storage
from assessment_runner import AssessmentRunner
from quiz_engine import QuizRunner
from explain_chat import ExplainChat, MAX_CHAT_TURNS

# ── Display helpers ────────────────────────────────────────────

SEP  = "─" * 60
SEP2 = "═" * 60

def print_header(title: str):
    print(f"\n{SEP2}")
    print(f"  {title}")
    print(f"{SEP2}")

def print_section(title: str):
    print(f"\n{SEP}")
    print(f"  {title}")
    print(SEP)

def print_question(q: dict):
    selected      = q.get("selected_question", {})
    question_text = selected.get("question", q.get("question", ""))
    options       = selected.get("options", {})
    ig_score      = q.get("ig_score", 0)

    print(f"\n{'─'*60}")
    print(f"  Question [{q.get('question_type','').upper()}]")
    if ig_score > 0:
        print(f"  Information Gain: {ig_score:.4f}")
    print(f"{'─'*60}")
    print()
    for line in textwrap.wrap(question_text, width=58):
        print(f"  {line}")
    print()
    if options:
        for opt, text in options.items():
            print(f"  {opt}) {text}")
    print()

def print_brain_analysis(brain: dict):
    print_section("Brain Analysis")
    for item in brain.get("concept_analysis", []):
        quality  = item.get("logic_quality", "?").upper()
        correct  = "✓" if item.get("correct") else "✗"
        concept  = item.get("concept_id", "?")
        evidence = item.get("evidence", "")
        print(f"  {correct} [{quality}] {concept}")
        if evidence:
            print(f"     Evidence: {evidence[:80]}")
        if item.get("misconception_text"):
            print(f"     ⚠ Misconception: {item['misconception_text']}")

    directive = brain.get("next_question_directive", {})
    if directive.get("target_gap"):
        print(f"\n  Next target: {directive['target_gap']}")
        print(f"  Approach:    {directive.get('angle', '?')}")

def print_belief_update(state, topic_id: str):
    topic = state.topics.get(topic_id)
    if not topic:
        return
    print_section("Belief Updates")
    for cid, c in topic.concepts.items():
        bar_len = int(c.P * 20)
        bar     = "█" * bar_len + "░" * (20 - bar_len)
        status  = "✓" if c.P > 0.85 else "✗" if c.P < 0.15 else "?"
        conf    = f"conf={c.confidence:.2f}"
        print(f"  {status} [{bar}] {c.P:.3f} {conf:12} {c.name}")

def print_roadmap(roadmap_result: dict):
    print_header("PERSONALIZED LEARNING ROADMAP")
    roadmap = roadmap_result.get("roadmap", {})
    print(f"\n  {roadmap.get('headline', '')}")

    conf = roadmap_result.get("session_confidence", {})
    print(f"\n  Reliability: {conf.get('overall_confidence', 0)*100:.0f}% — {conf.get('recommendation', '')}")

    strengths = roadmap.get("confirmed_strengths", [])
    if strengths:
        print(f"\n  ✓ Strengths: {', '.join(strengths)}")

    phases = roadmap.get("phases", [])
    if phases:
        print(f"\n  Learning Phases:")
        for phase in phases:
            priority_icon = {"critical": "🔴", "high": "🟡", "medium": "🟢", "low": "⚪"}.get(
                phase.get("priority", "medium"), "•"
            )
            print(f"\n  {priority_icon} Phase {phase.get('order','-')}: {phase.get('concept','?')} [{phase.get('topic','?')}]")
            if phase.get("wrong_belief"):
                print(f"     ✗ Wrong belief: {phase['wrong_belief']}")
                print(f"     ✓ Correct:      {phase.get('correct_model', '')}")
                print(f"     → First step:   {phase.get('first_step', '')}")
            elif phase.get("specific_action"):
                print(f"     → {phase['specific_action']}")
            if phase.get("course") and phase["course"] != "No course available":
                print(f"     📚 Course: {phase['course']}")

    whats_next = roadmap.get("whats_next", [])
    if whats_next:
        print(f"\n  What's Next: {', '.join(whats_next)}")

    cost = roadmap_result.get("cost_summary", {})
    print(f"\n  Assessment cost: ${cost.get('total_cost_usd', 0):.4f} ({cost.get('total_calls', 0)} LLM calls)")

def get_input(prompt: str, allow_empty: bool = False) -> str:
    while True:
        try:
            val = input(prompt).strip()
            if val or allow_empty:
                return val
            print("  Please enter a response.")
        except (EOFError, KeyboardInterrupt):
            print("\n\nInterrupted. Exiting.")
            sys.exit(0)


# ── Main Demo ──────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(description="Diagnostic Assessment Agent Demo")
    parser.add_argument("--track",    required=True, help="CS track (e.g. 'Machine Learning')")
    parser.add_argument("--student",  required=True, help="Student ID")
    parser.add_argument("--mode",     default="demo", choices=["demo", "prod"], help="LLM mode")
    parser.add_argument("--no-probe", action="store_true", help="Skip opening probes")
    args = parser.parse_args()

    os.environ["MODE"] = args.mode

    # Init
    try:
        llm = LLMClient()
    except LLMConfigError as e:
        print(f"\n❌  Configuration error: {e}")
        print("   Set your API keys in a .env file (see .env.example) and retry.")
        sys.exit(1)

    storage = Storage()
    runner  = AssessmentRunner(llm, storage)
    quiz_r  = QuizRunner(llm)
    chat    = ExplainChat(llm)

    print_header(f"DIAGNOSTIC ASSESSMENT AGENT — {args.track.upper()}")
    print(f"  Student: {args.student}")
    print(f"  Mode:    {args.mode}")

    # ── Step 1: Load KG + topic selection ─────────────────────
    print_section("Step 1: Loading Knowledge Graph...")
    try:
        kg_cache = runner._load_or_generate_kg(args.track)
    except (LLMProviderError, LLMResponseError) as e:
        print(f"  ✗ Failed to load Knowledge Graph: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"  ✗ Unexpected error: {e}")
        sys.exit(1)

    kg         = kg_cache["knowledge_graph"]
    goals_list = kg_cache.get("goals", [])
    topic_ids  = list(kg.get("topics", {}).keys())

    print_section("Available Topics")
    for i, tid in enumerate(topic_ids, 1):
        t_data = kg["topics"].get(tid, {})
        print(f"  [{i}] {t_data.get('name', tid)}")

    print("\n  Enter topic numbers to assess (e.g. 1,2,3) or 'all':")
    selection = get_input("  > ")

    if selection.lower() == "all":
        selected = topic_ids
    else:
        try:
            indices  = [int(x.strip()) - 1 for x in selection.split(",")]
            selected = [topic_ids[i] for i in indices if 0 <= i < len(topic_ids)]
        except (ValueError, IndexError):
            selected = topic_ids[:2]
            print(f"  Invalid selection, using first 2 topics.")

    if not selected:
        print("  No valid selection — using all topics.")
        selected = topic_ids

    # Per-topic self-rating (B / I / A)
    print_section("Self-Rating (your current level per topic)")
    print("  B = Beginner  |  I = Intermediate  |  A = Advanced")
    topic_levels: dict = {}
    for tid in selected:
        t_name = kg["topics"].get(tid, {}).get("name", tid)
        while True:
            lvl = get_input(f"  {t_name} [B/I/A]: ").upper().strip()
            if lvl in ("B", "I", "A"):
                topic_levels[tid] = lvl
                break
            print("  Please enter B, I, or A.")

    # Career goal
    print_section("Career Goal (optional)")
    student_goal = None
    if goals_list:
        for i, g in enumerate(goals_list, 1):
            print(f"  [{i}] {g.get('label', '?')} — {g.get('description', '')}")
        print("  [0] Skip / no specific goal")
        goal_input = get_input("  Select goal: ", allow_empty=True)
        try:
            gi           = int(goal_input)
            student_goal = goals_list[gi - 1]["id"] if 1 <= gi <= len(goals_list) else None
        except (ValueError, IndexError):
            student_goal = None

    # Single start call with all information
    print_section("Initializing Assessment...")
    try:
        result = runner.start(
            args.student, args.track, selected,
            student_goal, topic_levels=topic_levels,
        )
        state  = result["state"]
        action = result["action"]
    except (LLMProviderError, LLMResponseError) as e:
        print(f"  ✗ Failed: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"  ✗ Unexpected error: {e}")
        sys.exit(1)

    print(f"  ✓ {len(selected)} topics selected | goal={student_goal}")

    # ── Step 2: Opening Probes ────────────────────────────────
    if not args.no_probe:
        for tid in selected[:3]:  # max 3 probes
            if tid not in state.topics:
                continue
            topic = state.topics[tid]
            print_section(f"Opening Probe: {topic.name}")
            print("  (One calibration question to set starting level)")
            print()

            try:
                probe = runner.run_probe(state, tid)
            except (LLMProviderError, LLMResponseError) as e:
                print(f"  Probe failed: {e}. Skipping.")
                continue
            except Exception as e:
                print(f"  Probe failed: {e}. Skipping.")
                continue

            if probe.get("skipped"):
                continue

            print(f"  {probe['question']}")
            print()
            answer      = get_input("  Your answer: ")
            explanation = get_input("  Explain your thinking: ")

            state = runner.submit_probe(state, tid, answer, explanation, probe["probe_data"])
            print_belief_update(state, tid)

    # ── Step 3: Main Assessment Loop ──────────────────────────
    print_header("MAIN ASSESSMENT")
    print("  Answer each question. Type 'quit' to stop early.")

    question_count = 0
    while True:
        try:
            question = runner.next_question(state)
        except (LLMProviderError, LLMResponseError) as e:
            print(f"  ✗ Error getting next question: {e}")
            break
        except Exception as e:
            print(f"  ✗ Error: {e}")
            break

        if question["action"] == "build_roadmap":
            print(f"\n  Assessment complete! ({state.questions_asked} questions asked)")
            print(f"  Reason: {question.get('finish_reason', 'Coverage reached')}")
            break

        if question["action"] != "ask_question":
            break

        question_count += 1
        print_question(question)

        answer = get_input(f"  Q{question_count} Answer (A/B/C/D): ").upper()
        if answer == "QUIT":
            break
        if answer not in "ABCD":
            answer = "A"

        explanation = get_input("  Explain your reasoning: ", allow_empty=True)
        if not explanation:
            explanation = f"Selected {answer}"

        try:
            result = runner.submit(state, answer, explanation, question)
            state  = result["state"]
            action = result["action"]
        except (LLMProviderError, LLMResponseError) as e:
            print(f"  ✗ Submit failed: {e}")
            continue
        except Exception as e:
            print(f"  ✗ Submit failed: {e}")
            continue

        brain_display = getattr(state, "_last_brain_analysis", {})
        print_brain_analysis(brain_display)
        print_belief_update(state, question.get("topic_id", ""))

        if action["action"] in ("build_roadmap", "complete"):
            break

    # ── Step 4: Roadmap ───────────────────────────────────────
    print_header("Generating Your Roadmap...")
    try:
        roadmap_result = runner.get_roadmap(state)
        print_roadmap(roadmap_result)
    except (LLMProviderError, LLMResponseError) as e:
        print(f"  ✗ Roadmap generation failed: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"  ✗ Roadmap generation failed: {e}")
        sys.exit(1)

    # ── Step 5: Optional Self-Quiz ────────────────────────────
    print_section("Self-Quiz (optional)")
    do_quiz = get_input("  Would you like to practice weak concepts? (y/n): ", allow_empty=True)

    if do_quiz.lower() == "y":
        for tid, topic in state.topics.items():
            summary = quiz_r.get_summary(topic)
            if not summary.get("weak"):
                continue

            print_section(f"Quiz: {topic.name}")
            print(f"  Weak concepts: {', '.join(summary['weak'][:3])}")

            try:
                quiz_session = quiz_r.start_quiz(topic, n_questions=3)
            except (LLMProviderError, LLMResponseError) as e:
                print(f"  Quiz generation failed: {e}")
                continue
            except Exception as e:
                print(f"  Quiz generation failed: {e}")
                continue

            for i, q in enumerate(quiz_session["questions"], 1):
                print(f"\n  Q{i}: {q.get('question', '')}")
                opts = q.get("options", {})
                for opt, text in opts.items():
                    print(f"      {opt}) {text}")

                ans     = get_input("  Answer: ").upper()
                correct = ans == q.get("correct_answer", "A")
                quiz_session = quiz_r.submit_quiz_answer(
                    quiz_session, q.get("concept_id", ""), correct, topic
                )
                print(f"  {'✓ Correct!' if correct else '✗ Incorrect.'}")
                if q.get("explanation"):
                    print(f"  {q['explanation']}")

            final_summary = quiz_r.get_summary(topic)
            print(f"\n  Quiz complete! Recommendation: {final_summary.get('recommendation', '')}")

    # ── Step 6: Optional Q&A Chat ─────────────────────────────
    print_section("Q&A Chat (optional)")
    do_chat = get_input("  Want to discuss any concept? (y/n): ", allow_empty=True)

    if do_chat.lower() == "y":
        all_concepts = []
        for tid, topic in state.topics.items():
            for cid, c in topic.concepts.items():
                if 0.20 < c.P < 0.80:
                    all_concepts.append((c.P, cid, c.name, tid, c))
        all_concepts.sort()

        if not all_concepts:
            print("  No uncertain concepts to discuss.")
        else:
            _, cid, cname, tid, concept = all_concepts[0]
            print(f"\n  Discussing: {cname} (belief={concept.P:.2f})")

            chat_session = chat.start_session(cid, {
                "concept_name": cname,
                "belief":       concept.P,
                "gap_type":     concept.gap_type,
                "misconception": concept.misconception,
            })

            print(f"  ({MAX_CHAT_TURNS} turns available. Type 'done' to exit.)")

            while chat_session["turns_used"] < MAX_CHAT_TURNS:
                q = get_input(
                    f"\n  [{chat_session['turns_used']}/{MAX_CHAT_TURNS}] Your question: ",
                    allow_empty=True,
                )
                if not q or q.lower() in ("done", "exit", "quit"):
                    break

                try:
                    resp = chat.ask(chat_session, q)
                except (LLMProviderError, LLMResponseError) as e:
                    print(f"  Error: {e}")
                    break
                except Exception as e:
                    print(f"  Error: {e}")
                    break

                if resp.get("error") == "session_limit_reached":
                    print(f"\n  Session limit reached ({MAX_CHAT_TURNS} turns). Start new session.")
                    break

                print(f"\n  {resp.get('explanation', '')}")
                if resp.get("key_points"):
                    print(f"\n  Key points:")
                    for kp in resp["key_points"]:
                        print(f"    • {kp}")
                if resp.get("follow_up_prompt"):
                    print(f"\n  Consider: {resp['follow_up_prompt']}")
                print(f"\n  ({resp.get('turns_remaining', 0)} turns remaining)")

    # ── Final summary ──────────────────────────────────────────
    print_header("SESSION COMPLETE")
    cost = llm.get_cost_summary()
    print(f"  Total questions: {state.questions_asked}")
    print(f"  Total LLM calls: {cost['total_calls']}")
    print(f"  Total cost:      ${cost['total_cost_usd']:.4f}")
    print(f"\n  State saved for student: {args.student}")
    print(f"  Run again to resume or retry.\n")


if __name__ == "__main__":
    main()
