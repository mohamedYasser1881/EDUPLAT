"""
Storage Layer for Diagnostic Assessment Agent
==============================================
Backend-agnostic interface — JSON files under ./data/ for now.
Swapping to PostgreSQL requires zero changes to calling code.

Handles full round-trip serialization of AssessmentState with:
  - Enum members (stored as .value, restored via Enum(value))
  - Nested dataclasses (Topic, Concept, StudentProfile)
  - Optional fields, lists, dicts
  - 30-day TTL for Knowledge Graph cache
  - Atomic writes (write-to-temp then rename) to prevent corruption
  - Thread-safe per-student locking
  - Path traversal protection
"""

import os
import re
import json
import time
import logging
import threading
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional, Any

log = logging.getLogger(__name__)

KG_TTL_SECONDS = 30 * 24 * 3600   # 30 days
DATA_DIR        = Path(os.getenv("DATA_DIR", "./data"))

# Thread-safe per-key locks
_LOCK_MAP: dict[str, threading.Lock] = {}
_LOCK_MAP_MUTEX = threading.Lock()


def _get_lock(key: str) -> threading.Lock:
    """Return a per-key lock, creating it if needed."""
    with _LOCK_MAP_MUTEX:
        if key not in _LOCK_MAP:
            _LOCK_MAP[key] = threading.Lock()
        return _LOCK_MAP[key]


def _sanitize(name: str) -> str:
    """
    Sanitize a track name or student_id for safe use as a filename.
    Strips path separators and traversal sequences, lowercases, replaces
    whitespace/special chars with underscores. Raises ValueError if empty.
    """
    safe = name.strip().lower()
    safe = re.sub(r"[^\w\s\-]", "", safe)
    safe = re.sub(r"[\s/\\]+", "_", safe)
    safe = safe.strip("._-")
    safe = re.sub(r"\.{2,}", "", safe)

    if not safe:
        raise ValueError(f"Invalid name after sanitization: {name!r}")
    return safe


def _atomic_write(path: Path, payload: dict) -> None:
    """
    Write JSON atomically: write to a sibling tmp file, then replace.
    Uses os.replace() instead of Path.rename() — works on Windows when
    the destination file already exists (rename() raises WinError 183).
    """
    import os as _os
    tmp_path = path.with_suffix(".tmp")
    try:
        tmp_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding='utf-8')
        _os.replace(str(tmp_path), str(path))
    except Exception:
        if tmp_path.exists():
            try:
                tmp_path.unlink()
            except OSError:
                pass
        raise


class Storage:
    """
    Persistent storage for the assessment agent.
    Public interface is backend-agnostic.

    Thread-safety: per-student_id and per-track locks prevent concurrent
    read-modify-write races when multiple requests share the same key.
    """

    def __init__(self, data_dir: Optional[Path] = None):
        self.data_dir = Path(data_dir) if data_dir else DATA_DIR
        self.data_dir.mkdir(parents=True, exist_ok=True)
        (self.data_dir / "kg").mkdir(exist_ok=True)
        (self.data_dir / "states").mkdir(exist_ok=True)
        log.info(f"Storage initialized at {self.data_dir}")

    # ── Knowledge Graph ───────────────────────────────────────

    def save_knowledge_graph(
        self,
        track:   str,
        kg:      dict,
        goals:   list,
        shared:  list,
    ) -> None:
        """Save KG + goals + shared concepts with timestamp."""
        from prompts import kg_prompt_version          # ← أضيف
        path = self._kg_path(track)
        lock = _get_lock(f"kg:{track}")
        payload = {
            "saved_at":        time.time(),
            "track":           track,
            "knowledge_graph": kg,
            "goals":           goals,
            "shared_concepts": shared,
            "prompt_version":  kg_prompt_version(),   # ← أضيف
        }
        with lock:
            _atomic_write(path, payload)
        log.info(f"KG saved for track='{track}' → {path}")

    def load_knowledge_graph(self, track: str) -> Optional[dict]:
        """
        Load KG if it exists and is within 30-day TTL.
        Returns None if missing, expired, or corrupt.
        """
        path = self._kg_path(track)
        lock = _get_lock(f"kg:{track}")

        with lock:
            if not path.exists():
                log.info(f"KG not found for track='{track}'")
                return None

            try:
                payload = json.loads(path.read_text())
            except (json.JSONDecodeError, OSError) as e:
                log.warning(f"KG file corrupt for track='{track}': {e}. Treating as missing.")
                return None

        saved_at = payload.get("saved_at", 0)
        age      = time.time() - saved_at

        from prompts import kg_prompt_version as _kgv
        if payload.get("prompt_version") != _kgv():
            log.info(f"KG prompt version mismatch for track='{track}' — regenerating")
            return None
        if age > KG_TTL_SECONDS:
            log.info(f"KG expired for track='{track}' (age={age/86400:.1f} days)")
            return None

        log.info(f"KG loaded for track='{track}' (age={age/86400:.1f} days)")
        return {
            "knowledge_graph": payload["knowledge_graph"],
            "goals":           payload.get("goals", []),
            "shared_concepts": payload.get("shared_concepts", []),
        }

    # ── Assessment State ──────────────────────────────────────

    def save_state(self, student_id: str, state: Any) -> None:
        """Serialize and save AssessmentState atomically."""
        path    = self._state_path(student_id)
        lock    = _get_lock(f"state:{student_id}")
        payload = _serialize_state(state)
        with lock:
            _atomic_write(path, payload)
        log.info(f"State saved for student='{student_id}' → {path}")

    def load_state(self, student_id: str) -> Optional[Any]:
        """
        Load and deserialize AssessmentState.
        Returns None if not found or file is corrupt.
        """
        path = self._state_path(student_id)
        lock = _get_lock(f"state:{student_id}")

        with lock:
            if not path.exists():
                log.info(f"State not found for student='{student_id}'")
                return None

            try:
                payload = json.loads(path.read_text())
            except (json.JSONDecodeError, OSError) as e:
                log.warning(f"State file corrupt for student='{student_id}': {e}. Returning None.")
                return None

        state = _deserialize_state(payload)
        log.info(f"State loaded for student='{student_id}'")
        return state

    # ── Private helpers ───────────────────────────────────────

    def _kg_path(self, track: str) -> Path:
        safe = _sanitize(track)
        return self.data_dir / "kg" / f"{safe}.json"

    def _state_path(self, student_id: str) -> Path:
        safe = _sanitize(student_id)
        return self.data_dir / "states" / f"{safe}.json"


# ── Serialization ─────────────────────────────────────────────

def _serialize_state(state) -> dict:
    """
    Explicit serialization of AssessmentState and all nested objects.
    Handles Enums, dataclasses, Optional fields.
    """
    from mentor_logic_final import (
        AssessmentState, StudentProfile, Topic, Concept,
        ThinkingStyle, StudentLevel, LogicQuality,
    )

    def serialize_concept(c: Concept) -> dict:
        return {
            "id":                     c.id,
            "name":                   c.name,
            "level":                  c.level,
            "prerequisites":          list(c.prerequisites),
            "dependents":             list(c.dependents),
            "keywords":               list(c.keywords),
            "P":                      c.P,
            "confirmed":              c.confirmed,
            "weak":                   c.weak,
            "needs_followup":         c.needs_followup,
            "times_asked":            c.times_asked,
            "gap_type":               c.gap_type,
            "misconception":          c.misconception,
            "propagation_count":      c.propagation_count,
            "last_reviewed":          c.last_reviewed,
            "confidence":             c.confidence,
            "direct_questions_asked": c.direct_questions_asked,
            "quiz_P":                 c.quiz_P,
            "quiz_times_asked":       c.quiz_times_asked,
        }

    def serialize_topic(t: Topic) -> dict:
        return {
            "id":            t.id,
            "name":          t.name,
            "claimed_level": t.claimed_level.value,
            "concepts":      {cid: serialize_concept(c) for cid, c in t.concepts.items()},
        }

    def serialize_profile(p: StudentProfile) -> dict:
        return {
            "student_id":     p.student_id,
            "thinking_style": p.thinking_style.value,
            "goal":           p.goal,
        }

    return {
        "student_id":              state.student_id,
        "track":                   state.track,
        "profile":                 serialize_profile(state.profile) if state.profile else None,
        "topics":                  {tid: serialize_topic(t) for tid, t in state.topics.items()},
        "unselected_topics":       list(state.unselected_topics),
        "questions_asked":         state.questions_asked,
        "recent_answers":          list(state.recent_answers),
        "finished":                state.finished,
        "finish_reason":           state.finish_reason,
        "open_ended_answers":      list(state.open_ended_answers),
        "thinking_style_analyzed": state.thinking_style_analyzed,
        "shared_concepts":         list(state.shared_concepts),
        "knowledge_graph":         state.knowledge_graph,
        "student_goal":            state.student_goal,
        "track_goals":             list(state.track_goals),
        "last_directive":          getattr(state, "_last_directive", None),
        "serialized_at":           time.time(),
    }


def _deserialize_state(data: dict):
    """
    Explicit deserialization back to AssessmentState.
    Restores Enums from their string values.
    """
    from mentor_logic_final import (
        AssessmentState, StudentProfile, Topic, Concept,
        ThinkingStyle, StudentLevel, LogicQuality,
    )

    def deserialize_concept(d: dict) -> Concept:
        c = Concept(
            id            = d["id"],
            name          = d["name"],
            level         = d["level"],
            prerequisites = d.get("prerequisites", []),
            dependents    = d.get("dependents", []),
            keywords      = d.get("keywords", []),
        )
        c.P                      = d.get("P", 0.5)
        c.confirmed              = d.get("confirmed", False)
        c.weak                   = d.get("weak", False)
        c.needs_followup         = d.get("needs_followup", False)
        c.times_asked            = d.get("times_asked", 0)
        c.gap_type               = d.get("gap_type")
        c.misconception          = d.get("misconception")
        c.propagation_count      = d.get("propagation_count", 0)
        c.last_reviewed          = d.get("last_reviewed")
        c.confidence             = d.get("confidence", 0.0)
        c.direct_questions_asked = d.get("direct_questions_asked", 0)
        c.quiz_P                 = d.get("quiz_P", 0.5)
        c.quiz_times_asked       = d.get("quiz_times_asked", 0)
        return c

    def deserialize_topic(d: dict) -> Topic:
        try:
            claimed = StudentLevel(d["claimed_level"])
        except (ValueError, KeyError):
            claimed = StudentLevel.BEGINNER

        concepts = {
            cid: deserialize_concept(cd)
            for cid, cd in d.get("concepts", {}).items()
        }
        return Topic(
            id            = d["id"],
            name          = d["name"],
            claimed_level = claimed,
            concepts      = concepts,
        )

    def deserialize_profile(d: dict) -> StudentProfile:
        if d is None:
            return StudentProfile(student_id="")
        try:
            style = ThinkingStyle(d.get("thinking_style", "unknown"))
        except ValueError:
            style = ThinkingStyle.UNKNOWN
        return StudentProfile(
            student_id     = d.get("student_id", ""),
            thinking_style = style,
            goal           = d.get("goal"),
        )

    state = AssessmentState(
        student_id = data["student_id"],
        track      = data["track"],
    )

    if data.get("profile"):
        state.profile = deserialize_profile(data["profile"])

    state.topics                  = {tid: deserialize_topic(td) for tid, td in data.get("topics", {}).items()}
    state.unselected_topics       = data.get("unselected_topics", [])
    state.questions_asked         = data.get("questions_asked", 0)
    state.recent_answers          = data.get("recent_answers", [])
    state.finished                = data.get("finished", False)
    state.finish_reason           = data.get("finish_reason", "")
    state.open_ended_answers      = data.get("open_ended_answers", [])
    state.thinking_style_analyzed = data.get("thinking_style_analyzed", False)
    state.shared_concepts         = data.get("shared_concepts", [])
    state.knowledge_graph         = data.get("knowledge_graph", {})
    state.student_goal            = data.get("student_goal")
    state.track_goals             = data.get("track_goals", [])

    directive = data.get("last_directive")
    if directive:
        state._last_directive = directive

    return state
