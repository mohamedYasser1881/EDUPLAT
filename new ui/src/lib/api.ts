/**
 * EduPlat Unified API Service
 *
 * All requests use RELATIVE paths so they go through the Vite dev proxy:
 *   /api/*           → FastAPI :8000  (vite.config.ts proxy)
 *   /auth|/dashboard|/courses|/gamification → Express :3000
 *
 * This avoids CORS entirely during development.
 */

const AGENT_URL   = '';   // relative → Vite proxies /api/* to FastAPI :8000
const BACKEND_URL = '';   // relative → Vite proxies /auth|/dashboard|/courses|/gamification to Express :3000

/* ─────────────────────── core fetch helper ─────────────────────────────── */
async function request<T>(base: string, path: string, opts: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('eduplat_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(opts.headers as Record<string, string> | undefined),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${base}${path}`, { ...opts, headers });
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}
const agent   = <T>(path: string, opts?: RequestInit) => request<T>(AGENT_URL, path, opts);
const backend = <T>(path: string, opts?: RequestInit) => request<T>(BACKEND_URL, path, opts);

/* ═══════════════════════════════════════════════════════════════════════════
   AUTH  (platform backend)
══════════════════════════════════════════════════════════════════════════════ */
export interface UserProfile {
  id: string; fullName: string; email: string;
  role: 'student' | 'instructor' | 'admin';
  avatarUrl?: string; xp: number; level: number;
}
export interface AuthResponse { token: string; user: UserProfile; }

export const auth = {
  login: (email: string, password: string) =>
    backend<AuthResponse>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  signup: (fullName: string, email: string, password: string) =>
    backend<AuthResponse>('/auth/signup', { method: 'POST', body: JSON.stringify({ fullName, email, password }) }),
  me: () => backend<UserProfile>('/auth/me'),
  logout: () => { localStorage.removeItem('eduplat_token'); localStorage.removeItem('eduplat_user'); },
};

/* ═══════════════════════════════════════════════════════════════════════════
   GAMIFICATION  (platform backend)
══════════════════════════════════════════════════════════════════════════════ */
export interface Badge {
  id: string; name: string; description: string; icon: string;
  category: string; rarity: 'common' | 'rare' | 'epic' | 'legendary';
  earned: boolean; earnedAt?: string; progress?: number; requirement?: number; xpReward: number;
}
export interface LeaderboardEntry {
  rank: number; userId: string; name: string; avatarUrl?: string;
  xp: number; level: number; badges: number; streak: number; isCurrentUser?: boolean;
}
export interface Reward {
  id: string; title: string; description: string; cost: number; category: string; available: boolean;
}
export interface GamificationStats {
  xp: number; level: number; xpToNextLevel: number; streak: number;
  totalBadges: number; completedCourses: number; rank: number;
}
export const gamification = {
  stats:       () => backend<GamificationStats>('/gamification/stats'),
  badges:      () => backend<Badge[]>('/gamification/badges'),
  leaderboard: (period: 'weekly'|'monthly'|'all-time' = 'weekly') =>
    backend<LeaderboardEntry[]>(`/gamification/leaderboard?period=${period}`),
  rewards:     () => backend<Reward[]>('/gamification/rewards'),
  claimReward: (id: string) =>
    backend<{ success: boolean; message: string }>(`/gamification/rewards/${id}/claim`, { method: 'POST' }),
};

/* ═══════════════════════════════════════════════════════════════════════════
   DASHBOARD  (platform backend)
══════════════════════════════════════════════════════════════════════════════ */
export interface Course {
  id: string; title: string; description: string; thumbnailUrl: string;
  instructor: string; progress: number; duration: string; students: number;
  rating: number; tags: string[]; enrolled: boolean;
}
export interface DashboardData {
  enrolledCourses: number; completedCourses: number; hoursLearned: number;
  xp: number; streak: number; activeCourses: Course[];
  recentActivity: { id: string; type: string; title: string; date: string }[];
  weeklyProgress: { day: string; minutes: number }[];
}
export const dashboard = { data: () => backend<DashboardData>('/dashboard') };
export const courses   = {
  list:     () => backend<Course[]>('/courses'),
  enrolled: () => backend<Course[]>('/courses/enrolled'),
  details:  (id: string) => backend<Course>(`/courses/${id}`),
};

/* ═══════════════════════════════════════════════════════════════════════════
   AI AGENT — ASSESSMENT  (FastAPI)
══════════════════════════════════════════════════════════════════════════════ */
export interface AssessmentStartResponse {
  session_id: string; question: string; question_number: number;
  topic: string; concept: string; question_type: string;
}
export interface AssessmentNextResponse {
  done: boolean; question?: string; question_number?: number;
  topic?: string; concept?: string; question_type?: string; roadmap?: RoadmapData;
}
export interface RoadmapData {
  student_id: string; track: string; summary: string;
  strong_topics: string[]; weak_topics: string[];
  recommended_order: string[]; timeline_weeks: number; daily_hours: number;
}
export interface TopicsResponse {
  track: string;
  topics: Record<string, { id: string; name: string; concept_count: number; levels_available: string[] }>;
  goals: string[];
}

export const assessment = {
  topics: (track: string, goals?: string[]) =>
    agent<TopicsResponse>('/api/assessment/topics', {
      method: 'POST', body: JSON.stringify({ track, goals }),
    }),
  start: (student_id: string, track: string, selected_topics?: string[], goals?: string[]) =>
    agent<AssessmentStartResponse>('/api/assessment/start', {
      method: 'POST', body: JSON.stringify({ student_id, track, selected_topics, goals }),
    }),
  next: (session_id: string, answer: string, explanation?: string) =>
    agent<AssessmentNextResponse>('/api/assessment/next', {
      method: 'POST', body: JSON.stringify({ session_id, answer, explanation }),
    }),
  abandon: (session_id: string) =>
    agent<{ message: string }>('/api/assessment/abandon', {
      method: 'POST', body: JSON.stringify({ session_id }),
    }),
  roadmap: (student_id: string) => agent<RoadmapData>(`/api/assessment/roadmap/${student_id}`),
};

/* ═══════════════════════════════════════════════════════════════════════════
   AI AGENT — QUIZ  (FastAPI)
══════════════════════════════════════════════════════════════════════════════ */
export interface QuizQuestion {
  concept_id: string; concept_name: string; question: string; options: string[];
}
export interface QuizStartResponse {
  session_id: string; topic: string; total_questions: number;
  question: QuizQuestion; question_number: number;
}
export interface QuizAnswerResponse {
  correct: boolean; explanation: string; correct_answer: string; done: boolean;
  question?: QuizQuestion; question_number?: number; summary?: QuizSummary;
}
export interface QuizSummary {
  topic: string; total_questions: number; correct: number; score_pct: number;
  weak_concepts: string[]; strong_concepts: string[];
}
export const quiz = {
  start: (track: string, topic: string, n_questions = 5) =>
    agent<QuizStartResponse>('/api/quiz/start', {
      method: 'POST', body: JSON.stringify({ track, topic, n_questions }),
    }),
  answer: (session_id: string, selected_answer: string) =>
    agent<QuizAnswerResponse>('/api/quiz/answer', {
      method: 'POST', body: JSON.stringify({ session_id, selected_answer }),
    }),
};

/* ═══════════════════════════════════════════════════════════════════════════
   AI AGENT — Q&A CHAT  (FastAPI)
══════════════════════════════════════════════════════════════════════════════ */
export interface ChatStartResponse {
  session_id: string; requests_used: number; max_requests: number;
}
export interface ChatAskResponse {
  answer: string; concept_used?: string;
  requests_used: number; max_requests: number; session_ended?: boolean;
}
export const chat = {
  start: (student_id: string, track: string) =>
    agent<ChatStartResponse>('/api/chat/start', {
      method: 'POST', body: JSON.stringify({ student_id, track }),
    }),
  // Uses the stateful session route (session_id-based, not concept_id-based)
  ask: (session_id: string, question: string, concept?: string) =>
    agent<ChatAskResponse>('/api/chat/session/ask', {
      method: 'POST', body: JSON.stringify({ session_id, question, concept }),
    }),
};

export const agentHealth = () => agent<{ status: string; mode: string }>('/health');
