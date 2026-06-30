/**
 * EduPlat Platform Backend
 * Express + JSON file store (no native compilation needed)
 * Routes: /auth, /dashboard, /courses, /gamification
 */
require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const morgan  = require('morgan');
const jwt     = require('jsonwebtoken');
const bcrypt  = require('bcryptjs');
const fs      = require('fs');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET  = process.env.JWT_SECRET || 'dev-secret-change-me';
const JWT_EXPIRES = process.env.JWT_EXPIRES_IN || '7d';
const DB_FILE     = process.env.DB_FILE || path.join(__dirname, '..', 'eduplat_data.json');

/* ── JSON store ─────────────────────────────────────────────────────────── */
const EMPTY_STORE = { users: [], courses: [], enrollments: [], badges: [] };

function loadStore() {
  if (fs.existsSync(DB_FILE)) {
    try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch (e) {}
  }
  return JSON.parse(JSON.stringify(EMPTY_STORE));
}

function saveStore(store) {
  fs.writeFileSync(DB_FILE, JSON.stringify(store, null, 2));
}

function uid() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }

// Seed on first run
let store = loadStore();

if (store.users.length === 0) {
  const hash = bcrypt.hashSync('demo1234', 10);
  store.users.push({
    id: 'demo-user-1', fullName: 'Demo Student', email: 'demo@eduplat.io',
    password: hash, role: 'student', avatarUrl: null,
    xp: 1240, level: 5, streak: 7,
    createdAt: new Date().toISOString(),
  });
}

if (store.courses.length === 0) {
  store.courses = [
    { id: 'c1', title: 'Machine Learning Fundamentals', description: 'From linear regression to deep learning',
      thumbnailUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
      instructor: 'Dr. Ahmed Karimi', duration: '12 weeks', rating: 4.8, students: 3420,
      tags: ['ML','Python','AI'] },
    { id: 'c2', title: 'Full-Stack Web Development', description: 'React, Node.js, and PostgreSQL',
      thumbnailUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=400',
      instructor: 'Sara Hassan', duration: '10 weeks', rating: 4.6, students: 2180,
      tags: ['React','Node','CSS'] },
    { id: 'c3', title: 'Data Science with Python', description: 'Pandas, NumPy, and data visualization',
      thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
      instructor: 'Dr. Maya Patel', duration: '8 weeks', rating: 4.7, students: 1950,
      tags: ['Python','Pandas','Stats'] },
    { id: 'c4', title: 'Cloud Computing Essentials', description: 'AWS, Docker, and Kubernetes',
      thumbnailUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400',
      instructor: 'Omar Al-Rashid', duration: '6 weeks', rating: 4.5, students: 1340,
      tags: ['AWS','Docker','Cloud'] },
  ];
  store.enrollments = [
    { userId: 'demo-user-1', courseId: 'c1', progress: 65, enrolledAt: new Date().toISOString() },
    { userId: 'demo-user-1', courseId: 'c2', progress: 30, enrolledAt: new Date().toISOString() },
  ];
  store.badges = [
    { id: uid(), userId: 'demo-user-1', badgeKey: 'first_login',  earnedAt: new Date().toISOString() },
    { id: uid(), userId: 'demo-user-1', badgeKey: 'first_course', earnedAt: new Date().toISOString() },
  ];
}

saveStore(store);

/* ── Middleware ─────────────────────────────────────────────────────────── */
const origins = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173').split(',');
app.use(cors({ origin: origins, credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

/* ── Auth middleware ────────────────────────────────────────────────────── */
function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer '))
    return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(header.slice(7), JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Token invalid or expired' });
  }
}

/* ── AUTH ───────────────────────────────────────────────────────────────── */
app.post('/auth/login', (req, res) => {
  store = loadStore();
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
  const user = store.users.find(u => u.email === email);
  if (!user || !bcrypt.compareSync(password, user.password))
    return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES });
  const { password: _, ...safeUser } = user;
  res.json({ token, user: safeUser });
});

app.post('/auth/signup', (req, res) => {
  store = loadStore();
  const { fullName, email, password } = req.body || {};
  if (!fullName || !email || !password)
    return res.status(400).json({ error: 'All fields required' });
  if (store.users.find(u => u.email === email))
    return res.status(409).json({ error: 'Email already registered' });
  const id   = uid();
  const hash = bcrypt.hashSync(password, 10);
  const newUser = {
    id, fullName, email, password: hash, role: 'student',
    avatarUrl: null, xp: 0, level: 1, streak: 0,
    createdAt: new Date().toISOString(),
  };
  store.users.push(newUser);
  saveStore(store);
  const token = jwt.sign({ id, role: 'student' }, JWT_SECRET, { expiresIn: JWT_EXPIRES });
  const { password: _, ...safeUser } = newUser;
  res.status(201).json({ token, user: safeUser });
});

app.get('/auth/me', requireAuth, (req, res) => {
  store = loadStore();
  const user = store.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const { password: _, ...safeUser } = user;
  res.json(safeUser);
});

/* ── DASHBOARD ──────────────────────────────────────────────────────────── */
app.get('/dashboard', requireAuth, (req, res) => {
  store = loadStore();
  const user     = store.users.find(u => u.id === req.user.id);
  const myEnroll = store.enrollments.filter(e => e.userId === req.user.id);
  const enrolled = myEnroll.map(e => {
    const c = store.courses.find(c => c.id === e.courseId);
    return c ? { ...c, progress: e.progress, enrolled: true } : null;
  }).filter(Boolean);

  const completed = enrolled.filter(c => c.progress >= 100).length;
  const weekDays  = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const weekly    = weekDays.map(d => ({ day: d, minutes: Math.floor(Math.random() * 90 + 20) }));

  res.json({
    enrolledCourses:  enrolled.length,
    completedCourses: completed,
    hoursLearned:     Math.round(enrolled.reduce((a, c) => a + (c.progress / 100) * 10, 0)),
    xp:      user ? user.xp     : 0,
    streak:  user ? user.streak : 0,
    activeCourses: enrolled,
    recentActivity: [
      { id: '1', type: 'lesson', title: 'Completed: Linear Regression',   date: new Date(Date.now() - 86400000).toISOString() },
      { id: '2', type: 'quiz',   title: 'Passed: Neural Networks Quiz',   date: new Date(Date.now() - 172800000).toISOString() },
      { id: '3', type: 'badge',  title: 'Earned: Fast Learner badge',     date: new Date(Date.now() - 259200000).toISOString() },
    ],
    weeklyProgress: weekly,
  });
});

/* ── COURSES ────────────────────────────────────────────────────────────── */
app.get('/courses', (req, res) => {
  store = loadStore();
  res.json(store.courses.map(c => ({ ...c, enrolled: false })));
});

app.get('/courses/enrolled', requireAuth, (req, res) => {
  store = loadStore();
  const myEnroll = store.enrollments.filter(e => e.userId === req.user.id);
  const result = myEnroll.map(e => {
    const c = store.courses.find(c => c.id === e.courseId);
    return c ? { ...c, progress: e.progress, enrolled: true } : null;
  }).filter(Boolean);
  res.json(result);
});

app.get('/courses/:id', (req, res) => {
  store = loadStore();
  const c = store.courses.find(c => c.id === req.params.id);
  if (!c) return res.status(404).json({ error: 'Course not found' });
  res.json(c);
});

/* ── GAMIFICATION ───────────────────────────────────────────────────────── */
const BADGE_CATALOG = [
  { id: 'first_login',    name: 'Welcome!',      description: 'Joined EduPlat',               icon: '🎉', category: 'milestone', rarity: 'common',    xpReward: 50   },
  { id: 'first_course',   name: 'First Steps',   description: 'Enrolled in first course',     icon: '📚', category: 'learning',  rarity: 'common',    xpReward: 100  },
  { id: 'quiz_ace',       name: 'Quiz Ace',      description: 'Scored 100% on a quiz',        icon: '🏆', category: 'quiz',      rarity: 'rare',      xpReward: 250  },
  { id: 'streak_7',       name: 'Week Warrior',  description: '7-day learning streak',        icon: '🔥', category: 'streak',    rarity: 'rare',      xpReward: 300  },
  { id: 'streak_30',      name: 'Month Master',  description: '30-day learning streak',       icon: '⚡', category: 'streak',    rarity: 'epic',      xpReward: 750  },
  { id: 'assessment_done',name: 'Self-Aware',    description: 'Completed AI assessment',      icon: '🧠', category: 'ai',        rarity: 'rare',      xpReward: 200  },
  { id: 'course_complete',name: 'Graduate',      description: 'Completed a full course',      icon: '🎓', category: 'learning',  rarity: 'epic',      xpReward: 500  },
  { id: 'legend',         name: 'Legend',        description: 'Reached level 10',             icon: '👑', category: 'milestone', rarity: 'legendary', xpReward: 1000 },
];

app.get('/gamification/stats', requireAuth, (req, res) => {
  store = loadStore();
  const user   = store.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const rank   = store.users.filter(u => u.xp > user.xp).length + 1;
  const myBadges = store.badges.filter(b => b.userId === req.user.id);
  const myComplete = store.enrollments.filter(e => e.userId === req.user.id && e.progress >= 100).length;
  res.json({
    xp: user.xp, level: user.level,
    xpToNextLevel: user.level * 500,
    streak: user.streak, rank,
    totalBadges:      myBadges.length,
    completedCourses: myComplete,
  });
});

app.get('/gamification/badges', requireAuth, (req, res) => {
  store = loadStore();
  const earned = store.badges.filter(b => b.userId === req.user.id);
  const earnedMap = Object.fromEntries(earned.map(b => [b.badgeKey, b.earnedAt]));
  res.json(BADGE_CATALOG.map(b => ({
    ...b,
    earned:   !!earnedMap[b.id],
    earnedAt: earnedMap[b.id] || null,
  })));
});

app.get('/gamification/leaderboard', requireAuth, (req, res) => {
  store = loadStore();
  const sorted = [...store.users].sort((a, b) => b.xp - a.xp).slice(0, 20);
  res.json(sorted.map((u, i) => ({
    rank: i + 1, userId: u.id, name: u.fullName,
    avatarUrl: u.avatarUrl || null,
    xp: u.xp, level: u.level,
    badges: store.badges.filter(b => b.userId === u.id).length,
    streak: u.streak,
    isCurrentUser: u.id === req.user.id,
  })));
});

app.get('/gamification/rewards', requireAuth, (req, res) => {
  res.json([
    { id: 'r1', title: '1 Month Premium',     description: 'Unlock all premium courses', cost: 500,  category: 'subscription', available: true },
    { id: 'r2', title: 'Certificate Voucher', description: 'Free verified certificate',  cost: 1000, category: 'certificate',  available: true },
    { id: 'r3', title: 'Mentor Session',      description: '1-hour session with mentor', cost: 2000, category: 'mentorship',   available: true },
    { id: 'r4', title: 'Course Discount 50%', description: '50% off any paid course',    cost: 300,  category: 'discount',     available: true },
  ]);
});

app.post('/gamification/rewards/:id/claim', requireAuth, (req, res) => {
  store = loadStore();
  const COSTS = { r1: 500, r2: 1000, r3: 2000, r4: 300 };
  const cost  = COSTS[req.params.id];
  if (!cost) return res.status(404).json({ error: 'Reward not found' });
  const user = store.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  if (user.xp < cost) return res.status(400).json({ error: `Not enough XP. Need ${cost}, have ${user.xp}.` });
  user.xp -= cost;
  saveStore(store);
  res.json({ success: true, message: 'Reward claimed! Check your email for details.' });
});

/* ── Health ─────────────────────────────────────────────────────────────── */
app.get('/health', (_, res) => res.json({ status: 'ok', service: 'platform-backend' }));

/* ── Start ──────────────────────────────────────────────────────────────── */
app.listen(PORT, () => console.log(`✅  Platform backend running on http://localhost:${PORT}`));
