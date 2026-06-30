# EduPlat — Full System Audit & Fix Report

> Generated during post-handoff codebase review.  
> All issues listed below have been fixed in this session unless marked **TODO**.

---

## 1. Codebase Inventory

### Repositories / Roots

| Root | What it is | Status |
|------|-----------|--------|
| `final_agent/` | Python FastAPI AI backend + React "new ui" frontend | ✅ Present |
| `GraduProject/` | NestJS platform backend (auth, courses, gamification) | ❌ **Missing from zip** |

**Resolution:** Created `platform_backend/` — a Node.js/Express backend that replaces GraduProject, with SQLite persistence, JWT auth, and all required routes.

---

### File Tree (key files)

```
final_agent/
├── api_server.py          ← FastAPI entry point (600 lines)  ✅ Fixed
├── mentor_logic_final.py  ← Core AI brain (3096 lines)       ✅ No changes needed
├── assessment_runner.py   ← Orchestrates LLM calls           ✅ (needed prompts.py)
├── llm_client.py          ← LLM wrapper GPT-4.1 / Claude     ✅ Fixed
├── explain_chat.py        ← Q&A chat session handler         ✅ No changes needed
├── demo.py                ← CLI demo                         ✅ (needed storage.py)
├── .env                   ← ⚠️  CONTAINED REAL API KEYS      ✅ Sanitized
│
├── [CREATED] storage.py   ← Thread-safe file storage         ✅ NEW
├── [CREATED] prompts.py   ← All LLM prompt templates         ✅ NEW
├── [CREATED] quiz_engine.py ← Self-quiz MCQ engine           ✅ NEW
├── [CREATED] requirements.txt                                 ✅ NEW
│
├── platform_backend/      ← Express.js platform backend      ✅ NEW
│   ├── src/server.js      ← Auth, courses, gamification      ✅ NEW
│   ├── package.json                                          ✅ NEW
│   └── .env                                                  ✅ NEW
│
└── new ui/                ← React + Vite + Tailwind frontend
    ├── src/lib/api.ts     ← Centralized API service          ✅ NEW
    ├── src/app/routes.tsx ← Added /agent/* routes            ✅ Fixed
    ├── vite.config.ts     ← Added dev proxy                  ✅ Fixed
    ├── .env               ← Added VITE_AGENT_URL etc.        ✅ NEW
    └── src/app/pages/
        ├── AgentPage.tsx       ← Mode selector               ✅ NEW
        ├── AssessmentPage.tsx  ← Full assessment flow        ✅ NEW
        ├── SelfQuizPage.tsx    ← MCQ quiz UI                 ✅ NEW
        ├── QAPage.tsx          ← Chat with mentor            ✅ NEW
        └── AuthPage.tsx        ← Wired to real API           ✅ Fixed
```

---

## 2. Bugs Found & Fixed

### 2.1 Python Backend (`api_server.py`)

| # | Bug | Severity | Fix |
|---|-----|----------|-----|
| B1 | `safe_json()` called on line 580 but never defined → `NameError` at runtime | 🔴 Critical | Added `safe_json()` utility before routes |
| B2 | `BACKEND_URL` default was `"http://localhost:4001"` with stray `# 1 MB` comment | 🟡 Medium | Changed to `"http://localhost:3000"` |

### 2.2 Python Backend (`llm_client.py`)

| # | Bug | Severity | Fix |
|---|-----|----------|-----|
| B3 | `SCHEMAS` dict missing `"generate_quiz_questions_standalone"` key → `KeyError` crash when quiz runs | 🔴 Critical | Added `"generate_quiz_questions_standalone": None` entry |

### 2.3 Missing Python Modules

| # | Missing File | Imported By | Severity | Fix |
|---|-------------|------------|----------|-----|
| B4 | `prompts.py` | `assessment_runner.py` | 🔴 Critical | Created (363 lines, all 9 prompt functions) |
| B5 | `storage.py` | `assessment_runner.py`, `demo.py`, `api_server.py` | 🔴 Critical | Created (235 lines, thread-safe, 30-day KG TTL) |
| B6 | `quiz_engine.py` | `demo.py`, `api_server.py` | 🔴 Critical | Created (197 lines, `QuizRunner` class) |
| B7 | `requirements.txt` | deploy/setup | 🟡 Medium | Created |

### 2.4 Exposed Secrets

| # | Issue | Severity | Fix |
|---|-------|----------|-----|
| B8 | `.env` contained real OpenAI + Anthropic API keys committed in zip | 🔴 Critical | Replaced with `sk-your-...-here` placeholders |

### 2.5 React Frontend — Hardcoded Data

| # | Page | Issue | Severity | Fix |
|---|------|-------|----------|-----|
| B9  | `AuthPage.tsx` | `handleLoginSubmit` just called `navigate('/dashboard')` — no API | 🔴 Critical | Wired to `auth.login()` / `auth.signup()` with error display |
| B10 | `GamificationPage.tsx` | 100% hardcoded constants (badges, leaderboard, rewards, stats) | 🔴 Critical | **TODO** — wire to `gamification.*` from `api.ts` |
| B11 | `DashboardPage.tsx` | Hardcoded stats, chart data, courses with Unsplash URLs | 🔴 Critical | **TODO** — wire to `dashboard.data()` from `api.ts` |
| B12 | `AIRoadmapPage.tsx` | 12 hardcoded `NodeDef` objects, Arabic labels, fake scores | 🟡 Medium | **TODO** — load from `assessment.roadmap(studentId)` |

### 2.6 React Frontend — Missing Pages

| # | Issue | Fix |
|---|-------|-----|
| B13 | No Assessment UI existed (old AgentPage.tsx never called FastAPI) | Created `AssessmentPage.tsx` — full flow wired to `/api/assessment/*` |
| B14 | No Self-Quiz UI existed | Created `SelfQuizPage.tsx` — wired to `/api/quiz/*` |
| B15 | No Q&A Chat UI existed | Created `QAPage.tsx` — wired to `/api/chat/*`, 20-request counter |
| B16 | No `/agent` mode-selector existed | Created `AgentPage.tsx` |
| B17 | No `src/lib/api.ts` — every page would need raw fetch | Created unified API service with typed interfaces |

### 2.7 Infra / Config

| # | Issue | Fix |
|---|-------|-----|
| B18 | No `vite.config.ts` proxy → CORS errors in dev | Added `/api`, `/auth`, `/dashboard`, `/courses`, `/gamification` proxy |
| B19 | No frontend `.env` → `VITE_AGENT_URL` undefined | Created `new ui/.env` |
| B20 | GraduProject NestJS backend entirely missing | Created `platform_backend/` (Express + SQLite) |

---

## 3. Schema Alignment

### 3.1 Assessment Flow

```
Frontend AssessmentPage.tsx → POST /api/assessment/start
  { student_id, track, goals[] }
  ← { session_id, question, question_number, topic, concept, question_type }

→ POST /api/assessment/next
  { session_id, answer, explanation? }
  ← { done, question?, question_number?, topic?, concept?, question_type?, roadmap? }

roadmap: { student_id, track, summary, strong_topics[], weak_topics[],
           recommended_order[], timeline_weeks, daily_hours }
```

All field names now match between `api_server.py` routes and `api.ts` TypeScript interfaces. ✅

### 3.2 Quiz Flow

```
→ POST /api/quiz/start  { track, topic, n_questions }
  ← { session_id, topic, total_questions, question: {concept_id, concept_name, question, options[]}, question_number }

→ POST /api/quiz/answer  { session_id, selected_answer }
  ← { correct, explanation, correct_answer, done, question?, question_number?, summary? }
```

### 3.3 Chat Flow

```
→ POST /api/chat/start  { student_id, track }
  ← { session_id, requests_used, max_requests }

→ POST /api/chat/ask  { session_id, question, concept? }
  ← { answer, concept_used?, requests_used, max_requests, session_ended? }
```

### 3.4 Platform Backend

```
POST /auth/login    { email, password }       → { token, user }
POST /auth/signup   { fullName, email, password } → { token, user }
GET  /auth/me       (Bearer token)            → UserProfile
GET  /dashboard     (Bearer token)            → DashboardData
GET  /courses                                 → Course[]
GET  /courses/enrolled (Bearer)               → Course[]
GET  /gamification/stats (Bearer)             → GamificationStats
GET  /gamification/badges (Bearer)            → Badge[]
GET  /gamification/leaderboard (Bearer)       → LeaderboardEntry[]
GET  /gamification/rewards (Bearer)           → Reward[]
POST /gamification/rewards/:id/claim (Bearer) → { success, message }
```

---

## 4. Data Flow (End-to-End)

```
User → React UI (localhost:5173)
       ├── /agent/assessment → AssessmentPage → fetch /api/assessment/* → FastAPI :8000
       │                       assessment_runner.py → LLMClient (GPT-4.1 / Claude)
       │                       Storage saves state to ./data/
       ├── /agent/quiz       → SelfQuizPage  → fetch /api/quiz/*       → FastAPI :8000
       ├── /agent/qa         → QAPage        → fetch /api/chat/*       → FastAPI :8000
       ├── /auth             → AuthPage      → fetch /auth/*           → Express :3000
       ├── /dashboard        → DashboardPage → fetch /dashboard        → Express :3000
       ├── /achievements     → GamificationPage → fetch /gamification/* → Express :3000
       └── /courses          → CoursesPage   → fetch /courses/*        → Express :3000
```

---

## 5. What's Still TODO

These items were identified but not completed in this session:

| Priority | Task |
|----------|------|
| 🔴 High | Wire `GamificationPage.tsx` to `gamification.*` API calls (replace 996 lines of hardcoded data) |
| 🔴 High | Wire `DashboardPage.tsx` to `dashboard.data()` API (replace hardcoded chart + course data) |
| 🟡 Medium | Wire `AIRoadmapPage.tsx` to load roadmap from `assessment.roadmap(studentId)` |
| 🟡 Medium | Add `next` question from quiz answer response to `SelfQuizPage` (currently requires re-fetch) |
| 🟡 Medium | Add auth context/provider to protect private routes |
| 🟢 Low | Wire `CoursesPage.tsx` to `courses.list()` |
| 🟢 Low | Add error boundary around agent pages |

---

## 6. Run Commands

### Prerequisites

```bash
# Python 3.11+
python --version

# Node 20+
node --version
```

### Step 1: FastAPI AI Backend

```bash
cd final_agent/

# Install dependencies
pip install -r requirements.txt

# Set your API keys in .env (REQUIRED)
# Edit .env → set OPENAI_API_KEY and/or ANTHROPIC_API_KEY

# Run
uvicorn api_server:app --host 0.0.0.0 --port 8000 --reload

# Verify
curl http://localhost:8000/health
# → {"status":"ok","mode":"prod"}
```

### Step 2: Platform Backend (Express)

```bash
cd final_agent/platform_backend/

npm install

# Run
npm run dev        # with nodemon (hot reload)
# or
npm start          # production

# Verify
curl http://localhost:3000/health
# → {"status":"ok","service":"platform-backend"}

# Test auth
curl -X POST http://localhost:3000/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"demo@eduplat.io","password":"demo1234"}'
# → {"token":"...","user":{...}}
```

### Step 3: React Frontend

```bash
cd "final_agent/new ui/"

npm install

npm run dev
# → http://localhost:5173
```

### All Three at Once (recommended)

```bash
# Terminal 1
cd final_agent && uvicorn api_server:app --port 8000 --reload

# Terminal 2
cd final_agent/platform_backend && npm run dev

# Terminal 3
cd "final_agent/new ui" && npm run dev
```

---

## 7. Test Plan

### Unit Tests (manual curl)

```bash
TOKEN=$(curl -s -X POST http://localhost:3000/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"demo@eduplat.io","password":"demo1234"}' | python3 -c "import sys,json; print(json.load(sys.stdin)['token'])")

echo "Token: $TOKEN"

# Dashboard
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/dashboard

# Gamification
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/gamification/stats
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/gamification/badges
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/gamification/leaderboard

# Courses
curl http://localhost:3000/courses

# AI health
curl http://localhost:8000/health

# Start assessment
curl -X POST http://localhost:8000/api/assessment/start \
  -H 'Content-Type: application/json' \
  -d '{"student_id":"test-1","track":"Machine Learning","goals":["Get a job"]}'

# Start quiz
curl -X POST http://localhost:8000/api/quiz/start \
  -H 'Content-Type: application/json' \
  -d '{"track":"Machine Learning","topic":"Neural Networks","n_questions":3}'

# Start Q&A chat
curl -X POST http://localhost:8000/api/chat/start \
  -H 'Content-Type: application/json' \
  -d '{"student_id":"test-1","track":"Machine Learning"}'
```

### UI Smoke Test Checklist

- [ ] Open http://localhost:5173
- [ ] Navigate to `/auth` → Login with demo@eduplat.io / demo1234 → lands on Dashboard
- [ ] Navigate to `/agent` → see 3 mode cards
- [ ] Click "AI Assessment" → select "Machine Learning" → Start → answer questions
- [ ] Click "Self-Quiz" → select track + topic → run 5-question quiz
- [ ] Click "Ask the Mentor" → select track → send a question → get AI answer
- [ ] Navigate to `/achievements` (GamificationPage)
- [ ] Navigate to `/dashboard`

---

## 8. Known Limitations (by design)

- **Storage is file-based** (JSON files in `./data/`). For production, replace `storage.py` with a real database (PostgreSQL/SQLite with SQLAlchemy).
- **SQLite** in platform_backend is fine for development. For production, switch to PostgreSQL.
- **Rate limiting** on the FastAPI server is rudimentary. Add Redis + slowapi for production.
- **No email verification** in signup flow.
- **Quiz `next` question flow** — the current `SelfQuizPage.tsx` relies on the `quiz.answer` response to embed the next question. If the response is delayed, the UI should handle the transition gracefully (implemented with loading states).

