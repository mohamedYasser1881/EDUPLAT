# Integration Guide — Diagnostic Assessment Agent
## كيفية ربط الـ Assessment بموقع الكورسات

---

## 1. Setup سريع

```bash
# Install dependencies
pip install fastapi uvicorn python-dotenv openai anthropic pydantic

# Setup .env
cp .env.example .env
# → Edit .env: add OPENAI_API_KEY and ANTHROPIC_API_KEY

# Run the API server
uvicorn api_server:app --host 0.0.0.0 --port 8000
```

---

## 2. User Flow (الـ Flow الكامل)

```
Student opens assessment page
         ↓
GET /api/assessment/topics      → show topics + levels selector
         ↓
Student selects topics + self-rating (B/I/A)
         ↓
POST /api/assessment/start      → session initialized
         ↓
[Optional] POST /api/assessment/probe      → calibration question per topic
           POST /api/assessment/probe/submit
         ↓
LOOP:
  POST /api/assessment/next     → get next question
  [show question to student]
  POST /api/assessment/submit   → submit answer
  [check action in response]
  if action == "build_roadmap" → break
         ↓
POST /api/assessment/roadmap    → generate + display roadmap
         ↓
[Optional] POST /api/quiz/start → practice weak concepts
[Optional] POST /api/chat/ask   → Q&A chat about concepts
```

---

## 3. Example: JavaScript / React Integration

```javascript
const API_BASE = "https://your-api-server.com";

// Step 1: Load topics for track selection
async function loadTopics(track) {
  const res = await fetch(`${API_BASE}/api/assessment/topics`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ track }),
  });
  return res.json();
  // Returns: { track, topics: {id: {name, concept_count}}, goals: [...] }
}

// Step 2: Start assessment
async function startAssessment(studentId, track, selectedTopics, goal, topicLevels) {
  const res = await fetch(`${API_BASE}/api/assessment/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      student_id:      studentId,
      track:           track,
      selected_topics: selectedTopics,      // ["supervised", "neural_nets"]
      goal:            goal,                 // "ml_engineer" or null
      topic_levels:    topicLevels,          // {"supervised": "I", "neural_nets": "B"}
    }),
  });
  return res.json();
  // Returns: { state: {...}, action: {...} }
}

// Step 3: Get next question
async function getNextQuestion(studentId) {
  const res = await fetch(`${API_BASE}/api/assessment/next`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ student_id: studentId }),
  });
  return res.json();
  // Returns: { action: "ask_question"|"build_roadmap", selected_question: {...}, ... }
}

// Step 4: Submit answer
async function submitAnswer(studentId, answer, explanation, question) {
  const res = await fetch(`${API_BASE}/api/assessment/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      student_id:  studentId,
      answer:      answer,       // "A", "B", "C", or "D"
      explanation: explanation,
      question:    question,     // the full question dict from /next
    }),
  });
  return res.json();
  // Returns: { state, action, brain_analysis }
}

// Step 5: Generate roadmap
async function getRoadmap(studentId) {
  const res = await fetch(`${API_BASE}/api/assessment/roadmap`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ student_id: studentId }),
  });
  return res.json();
  // Returns: { roadmap: {headline, phases, strengths}, session_confidence, cost_summary }
}

// Full assessment loop
async function runAssessment(studentId, track, selectedTopics, topicLevels, goal) {
  // Start
  await startAssessment(studentId, track, selectedTopics, goal, topicLevels);

  // Assessment loop
  while (true) {
    const question = await getNextQuestion(studentId);

    if (question.action === "build_roadmap") break;
    if (question.action !== "ask_question") break;

    // Show question to student — wait for their answer
    const { answer, explanation } = await showQuestionToStudent(question);

    const result = await submitAnswer(studentId, answer, explanation, question);

    if (result.action.action === "build_roadmap") break;
  }

  // Generate roadmap
  return await getRoadmap(studentId);
}
```

---

## 4. API Endpoints Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET    | `/health` | Health check |
| POST   | `/api/assessment/topics` | Get topics for track (no session) |
| POST   | `/api/assessment/start` | Start session |
| GET    | `/api/assessment/state/{id}` | Resume existing session |
| POST   | `/api/assessment/probe` | Get calibration probe |
| POST   | `/api/assessment/probe/submit` | Submit probe answer |
| POST   | `/api/assessment/next` | Get next question |
| POST   | `/api/assessment/submit` | Submit answer |
| POST   | `/api/assessment/roadmap` | Generate roadmap |
| POST   | `/api/quiz/start` | Start self-quiz |
| POST   | `/api/quiz/submit` | Submit quiz answer |
| POST   | `/api/chat/ask` | Q&A chat |

---

## 5. Production Deployment

### Docker
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY . .
RUN pip install fastapi uvicorn python-dotenv openai anthropic pydantic
ENV DATA_DIR=/data
VOLUME ["/data"]
CMD ["uvicorn", "api_server:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Environment Variables
```env
OPENAI_API_KEY=sk-...          # Required
ANTHROPIC_API_KEY=sk-ant-...   # Required for MODE=prod
MODE=prod                        # demo (all GPT-4o) | prod (GPT-4o + Claude)
DATA_DIR=/data                   # Persistent volume for KG + state files
```

### Nginx reverse proxy
```nginx
location /api/assessment/ {
    proxy_pass http://localhost:8000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
}
```

---

## 6. Cost Estimates

| Mode    | Per Session (full assessment) | KG Generation (cached) |
|---------|-------------------------------|------------------------|
| demo    | ~$0.03 – $0.08 (all GPT-4o)  | ~$0.02 once, then free |
| prod    | ~$0.06 – $0.15 (GPT-4o + Claude) | ~$0.02 once, then free |

KG is cached per-track for 30 days — only generated once.

---

## 7. Fixes Applied (Changelog)

| # | Bug | Fix |
|---|-----|-----|
| 1 | `level: 'B'` hardcoded in ratings — all students start as Beginner regardless of selection | Per-topic `topic_levels` dict passed to `start()` |
| 2 | `runner.start()` called twice in `demo.py` — double KG generation | New `_load_or_generate_kg()` helper for UI display; `start()` called once |
| 3 | `student_goal=None` + `track_goals=None` → undefined behavior in `select_optimal_question_full` | Already had fallback; added explicit `None` checks in tests to confirm |
| 4 | `CLAUDE_HIGH_MODEL = "claude-opus-4-5"` — invalid model name | Fixed to `"claude-opus-4-6"` |
