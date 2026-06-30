import { 
  BookOpen, Clock, TrendingUp, Award, Target, CheckCircle, 
  Calendar, Activity, Zap, Trophy, Star, ArrowRight,
  PlayCircle, Brain, Flame, ChevronRight, Users, Bell,
  BarChart3, PieChart, TrendingDown, Download, Share2,
  Bookmark, Eye, MessageSquare, ThumbsUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { dashboard, courses as coursesApi, type DashboardData, type Course } from '../../lib/api';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart as RechartsPie, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function DashboardPage() {
  const [selectedTimeRange, setSelectedTimeRange] = useState('week');
  const navigate = useNavigate();

  // ── API state ──────────────────────────────────────────────────────────────
  const [dashData, setDashData] = useState<DashboardData | null>(null);
  const [apiLoading, setApiLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    setApiLoading(true);
    dashboard.data()
      .then(d => { setDashData(d); setApiError(''); })
      .catch(e => setApiError(e.message || 'Could not load dashboard data'))
      .finally(() => setApiLoading(false));
  }, []);

  // ── Derived stats from API (fallback to zeros while loading) ───────────────
  const mainStats = [
    { label: 'Enrolled Courses', value: String(dashData?.enrolledCourses ?? '—'), change: '', trend: 'up', icon: BookOpen, color: 'from-purple-600 to-purple-400', bgColor: 'bg-purple-500/10' },
    { label: 'Hours Learned',    value: String(dashData?.hoursLearned   ?? '—'), change: '', trend: 'up', icon: Clock,     color: 'from-amber-600 to-amber-400',  bgColor: 'bg-amber-500/10'  },
    { label: 'Completed',        value: String(dashData?.completedCourses ?? '—'), change: '', trend: 'up', icon: CheckCircle, color: 'from-green-600 to-green-400', bgColor: 'bg-green-500/10' },
    { label: 'XP Earned',        value: String(dashData?.xp             ?? '—'), change: '', trend: 'up', icon: Award,     color: 'from-blue-600 to-blue-400',    bgColor: 'bg-blue-500/10'   },
  ];

  // ── Learning Progress Data from API ───────────────────────────────────────
  const learningData = dashData?.weeklyProgress
    ? dashData.weeklyProgress.map(d => ({ name: d.day, hours: +(d.minutes / 60).toFixed(1), target: 3 }))
    : [
        { name: 'Mon', hours: 0, target: 3 }, { name: 'Tue', hours: 0, target: 3 },
        { name: 'Wed', hours: 0, target: 3 }, { name: 'Thu', hours: 0, target: 3 },
        { name: 'Fri', hours: 0, target: 3 }, { name: 'Sat', hours: 0, target: 3 },
        { name: 'Sun', hours: 0, target: 3 },
      ];

  // Performance Data
  const performanceData = [
    { subject: 'Web Dev', score: 92 },
    { subject: 'Design', score: 88 },
    { subject: 'Data Sci', score: 85 },
    { subject: 'Marketing', score: 78 },
    { subject: 'Business', score: 82 },
  ];

  // Course Categories Distribution
  const categoriesData = [
    { name: 'Development', value: 40, color: '#7C3AED' },
    { name: 'Design', value: 25, color: '#F59E0B' },
    { name: 'Business', value: 20, color: '#10B981' },
    { name: 'Marketing', value: 15, color: '#3B82F6' },
  ];

  // Continue Learning Courses — from API
  const activeCourses = (dashData?.activeCourses ?? []).map((c: Course) => ({
    id: c.id,
    title: c.title,
    instructor: c.instructor,
    image: c.thumbnailUrl || 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
    progress: c.progress,
    nextLesson: 'Continue learning',
    timeLeft: c.duration,
    totalLessons: 100,
    completedLessons: c.progress,
    lastAccessed: 'Recently',
  }));

  // Recent Activities — from API
  const ACTIVITY_ICONS: Record<string, { icon: typeof CheckCircle; color: string }> = {
    lesson:      { icon: CheckCircle, color: 'text-green-500' },
    quiz:        { icon: Award,       color: 'text-amber-500' },
    badge:       { icon: Trophy,      color: 'text-purple-500' },
    enrollment:  { icon: PlayCircle,  color: 'text-blue-500'  },
  };
  const recentActivities = (dashData?.recentActivity ?? []).map(a => {
    const meta = ACTIVITY_ICONS[a.type] ?? { icon: Activity, color: 'text-muted-foreground' };
    return { type: a.type, title: a.title, course: '', time: new Date(a.date).toLocaleDateString(), icon: meta.icon, color: meta.color };
  });

  // Upcoming Events
  const upcomingEvents = [
    { title: 'Live Workshop: React Hooks', date: 'Mar 12, 2026', time: '3:00 PM', type: 'workshop', color: 'bg-purple-500' },
    { title: 'Assignment Due: Design Project', date: 'Mar 14, 2026', time: '11:59 PM', type: 'deadline', color: 'bg-red-500' },
    { title: 'Weekly Quiz: JavaScript', date: 'Mar 15, 2026', time: '2:00 PM', type: 'quiz', color: 'bg-amber-500' },
  ];

  // Achievements/Badges Preview
  const achievements = [
    { name: 'Fast Learner', icon: Zap, earned: true, color: 'from-yellow-500 to-amber-600' },
    { name: 'Consistent', icon: Flame, earned: true, color: 'from-orange-500 to-red-600' },
    { name: 'Expert', icon: Brain, earned: true, color: 'from-purple-500 to-pink-600' },
    { name: 'Champion', icon: Trophy, earned: false, color: 'from-gray-400 to-gray-500' },
  ];

  // Recommended Courses
  const recommendedCourses = [
    {
      title: 'Advanced React Patterns',
      instructor: 'Alex Martinez',
      image: 'https://images.unsplash.com/photo-1633250391894-397930e3f5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NzIxNTg5MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.9,
      students: 12500,
      price: '$89.99',
    },
    {
      title: 'UI/UX Design Principles',
      instructor: 'Jessica Lee',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMHV4JTIwZGVzaWdufGVufDF8fHx8MTc3MjIxODczOXww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.8,
      students: 9800,
      price: '$79.99',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple-50/30 dark:via-purple-950/20 to-background pb-12">
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-purple-600/10 to-amber-600/10 dark:from-purple-500/20 dark:to-amber-500/20 rounded-full mb-3 border border-purple-300/20 dark:border-purple-500/20">
                <Activity className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span className="text-xs font-semibold text-purple-700 dark:text-purple-300">Your Dashboard</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Welcome back, <span className="bg-gradient-to-r from-purple-600 via-amber-500 to-purple-600 bg-clip-text text-transparent">Ahmed</span>! 👋
              </h1>
              <p className="text-muted-foreground">Track your learning journey and achieve your goals</p>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-3">
              <button 
                onClick={() => navigate('/courses')}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-semibold"
              >
                <BookOpen className="w-4 h-4" />
                Browse Courses
              </button>
              <button 
                onClick={() => navigate('/activity')}
                className="px-4 py-2 bg-card hover:bg-muted rounded-xl border border-border transition-all flex items-center gap-2 font-semibold"
              >
                <Activity className="w-4 h-4" />
                Activity
              </button>
              <button className="p-2 bg-card hover:bg-muted rounded-xl border border-border transition-all relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {mainStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-card rounded-2xl p-6 border border-border shadow-lg hover:shadow-2xl transition-all relative overflow-hidden"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
              
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl ${stat.bgColor} group-hover:scale-110 transition-transform`}>
                    <stat.icon className={`w-6 h-6 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                    stat.trend === 'up' ? 'bg-green-500/10 text-green-600 dark:text-green-400' : 'bg-red-500/10 text-red-600 dark:text-red-400'
                  }`}>
                    {stat.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {stat.change}
                  </div>
                </div>
                <div className={`text-3xl font-bold mb-1 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Continue Learning - Takes 2 columns */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-card rounded-2xl border border-border shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-purple-600/10 to-amber-600/10 rounded-xl">
                  <PlayCircle className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <h2 className="text-2xl font-bold">Continue Learning</h2>
              </div>
              <button 
                onClick={() => navigate('/courses')}
                className="text-sm text-purple-600 dark:text-purple-400 hover:underline font-semibold flex items-center gap-1"
              >
                View All <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {activeCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="group bg-gradient-to-br from-muted/50 to-muted/30 hover:from-purple-50/50 hover:to-amber-50/50 dark:hover:from-purple-950/30 dark:hover:to-amber-950/30 rounded-xl p-4 transition-all border border-transparent hover:border-purple-200 dark:hover:border-purple-800"
                >
                  <div className="flex gap-4">
                    {/* Course Image */}
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 group-hover:shadow-lg transition-shadow">
                      <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-2 left-2 right-2">
                        <div className="text-[10px] text-white font-bold">
                          {course.completedLessons}/{course.totalLessons} lessons
                        </div>
                      </div>
                    </div>

                    {/* Course Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-base mb-1 truncate group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-2">by {course.instructor}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                        <Clock className="w-3 h-3" />
                        <span>Last accessed {course.lastAccessed}</span>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="text-muted-foreground font-medium">Progress</span>
                          <span className="font-bold text-purple-600 dark:text-purple-400">{course.progress}%</span>
                        </div>
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${course.progress}%` }}
                            transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                            className="h-full bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 rounded-full relative"
                          >
                            <div className="absolute inset-0 bg-white/20 animate-pulse" />
                          </motion.div>
                        </div>
                      </div>

                      {/* Next Lesson & Action */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-muted-foreground">Next: <span className="font-semibold text-foreground truncate">{course.nextLesson}</span></p>
                        </div>
                        <button
                          onClick={() => navigate('/course-details', {
                            state: {
                              course: {
                                id: course.id,
                                title: course.title,
                                instructor: course.instructor,
                                image: course.image,
                                rating: 4.8,
                                students: 12000,
                                duration: '40 hours',
                                price: '$89.99',
                                category: 'Development'
                              }
                            }
                          })}
                          className="px-4 py-1.5 bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white rounded-lg hover:shadow-lg transition-all text-sm font-semibold whitespace-nowrap flex items-center gap-1"
                        >
                          Continue <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Sidebar - Stats & Info */}
          <div className="space-y-6">
            {/* Learning Streak */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-orange-500 to-red-600 dark:from-orange-600 dark:to-red-700 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12" />
              
              <div className="relative">
                <div className="flex items-center gap-2 mb-3">
                  <Flame className="w-6 h-6" />
                  <h3 className="text-lg font-bold">Learning Streak</h3>
                </div>
                <div className="text-5xl font-bold mb-2">14 🔥</div>
                <p className="text-sm text-white/90 mb-4">Days in a row! Keep it up!</p>
                <div className="flex gap-1">
                  {[...Array(7)].map((_, i) => (
                    <div key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                      i < 5 ? 'bg-white/20' : 'bg-white/10'
                    }`}>
                      {i < 5 ? '✓' : ''}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Weekly Goal */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-card rounded-2xl border border-border shadow-lg p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-gradient-to-br from-purple-600/10 to-amber-600/10 rounded-xl">
                  <Target className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-lg font-bold">Weekly Goal</h3>
              </div>
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">26 / 30 hours</span>
                  <span className="font-bold text-purple-600 dark:text-purple-400">87%</span>
                </div>
                <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '87%' }}
                    transition={{ duration: 1, delay: 0.7 }}
                    className="h-full bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 rounded-full"
                  />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">Just 4 more hours to reach your goal! 💪</p>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-card rounded-2xl border border-border shadow-lg p-6"
            >
              <h3 className="text-lg font-bold mb-4">This Week</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-purple-600" />
                    <span className="text-sm">Lessons Completed</span>
                  </div>
                  <span className="font-bold">23</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-amber-600" />
                    <span className="text-sm">Quizzes Passed</span>
                  </div>
                  <span className="font-bold">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-600" />
                    <span className="text-sm">Assignments Done</span>
                  </div>
                  <span className="font-bold">5</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Learning Hours Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-card rounded-2xl border border-border shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-purple-600/10 to-amber-600/10 rounded-xl">
                  <BarChart3 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <h2 className="text-xl font-bold">Learning Activity</h2>
              </div>
              <div className="flex gap-2">
                {['week', 'month'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setSelectedTimeRange(range)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                      selectedTimeRange === range
                        ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    {range.charAt(0).toUpperCase() + range.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={learningData}>
                <defs>
                  <linearGradient id="colorHoursGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="hours" 
                  stroke="#7C3AED" 
                  strokeWidth={2} 
                  fillOpacity={1} 
                  fill="url(#colorHoursGradient)" 
                />
                <Line 
                  type="monotone" 
                  dataKey="target" 
                  stroke="#F59E0B" 
                  strokeDasharray="5 5" 
                  strokeWidth={2} 
                  dot={false} 
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Performance Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-card rounded-2xl border border-border shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-br from-purple-600/10 to-amber-600/10 rounded-xl">
                <PieChart className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="text-xl font-bold">Performance by Subject</h2>
            </div>

            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
                <XAxis dataKey="subject" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                />
                <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                  {performanceData.map((entry, index) => (
                    <Cell key={`cell-${entry.subject}-${index}`} fill={index % 2 === 0 ? '#7C3AED' : '#F59E0B'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Activities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="bg-card rounded-2xl border border-border shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-br from-purple-600/10 to-amber-600/10 rounded-xl">
                <Activity className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="text-xl font-bold">Recent Activities</h2>
            </div>

            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1 + index * 0.1 }}
                  className="flex gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                >
                  <div className={`p-2 rounded-lg bg-muted flex-shrink-0 ${activity.color}`}>
                    <activity.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold mb-1 truncate">{activity.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{activity.course}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Events */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="bg-card rounded-2xl border border-border shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-br from-purple-600/10 to-amber-600/10 rounded-xl">
                <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="text-xl font-bold">Upcoming Events</h2>
            </div>

            <div className="space-y-3">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  className="flex gap-3 p-3 bg-gradient-to-br from-muted/50 to-muted/30 rounded-xl hover:from-purple-50/50 hover:to-amber-50/50 dark:hover:from-purple-950/30 dark:hover:to-amber-950/30 transition-all"
                >
                  <div className={`w-1 rounded-full ${event.color}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold mb-1 truncate">{event.title}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>{event.date} • {event.time}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <button className="w-full mt-4 px-4 py-2 bg-muted hover:bg-muted/80 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4" />
              View Full Calendar
            </button>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="bg-card rounded-2xl border border-border shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-purple-600/10 to-amber-600/10 rounded-xl">
                  <Trophy className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <h2 className="text-xl font-bold">Achievements</h2>
              </div>
              <button 
                onClick={() => navigate('/gamification')}
                className="text-xs text-purple-600 dark:text-purple-400 hover:underline font-semibold"
              >
                View All
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.3 + index * 0.1 }}
                  className={`p-4 rounded-xl text-center ${
                    achievement.earned 
                      ? 'bg-gradient-to-br from-purple-50 to-amber-50 dark:from-purple-950/30 dark:to-amber-950/30 border border-purple-200 dark:border-purple-800' 
                      : 'bg-muted/50 opacity-60'
                  }`}
                >
                  <div className={`w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-to-br ${achievement.color} flex items-center justify-center ${
                    achievement.earned ? 'shadow-lg' : 'grayscale'
                  }`}>
                    <achievement.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-xs font-bold">{achievement.name}</p>
                </motion.div>
              ))}
            </div>

            <button 
              onClick={() => navigate('/gamification')}
              className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white rounded-xl hover:shadow-lg transition-all text-sm font-semibold flex items-center justify-center gap-2"
            >
              <Award className="w-4 h-4" />
              Unlock More
            </button>
          </motion.div>
        </div>

        {/* Recommended Courses Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mt-8 bg-card rounded-2xl border border-border shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-purple-600/10 to-amber-600/10 rounded-xl">
                <Star className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="text-2xl font-bold">Recommended for You</h2>
            </div>
            <button 
              onClick={() => navigate('/courses')}
              className="text-sm text-purple-600 dark:text-purple-400 hover:underline font-semibold flex items-center gap-1"
            >
              Explore All <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {recommendedCourses.map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + index * 0.1 }}
                className="group bg-gradient-to-br from-muted/50 to-muted/30 hover:from-purple-50/50 hover:to-amber-50/50 dark:hover:from-purple-950/30 dark:hover:to-amber-950/30 rounded-xl overflow-hidden transition-all border border-transparent hover:border-purple-200 dark:hover:border-purple-800"
              >
                <div className="relative h-40 overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="flex items-center gap-2 text-white text-xs">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="font-bold">{course.rating}</span>
                      <span>•</span>
                      <Users className="w-3 h-3" />
                      <span>{(course.students / 1000).toFixed(1)}K students</span>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{course.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">by {course.instructor}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent">{course.price}</span>
                    <button
                      onClick={() => navigate('/course-details', {
                        state: {
                          course: {
                            id: index + 10,
                            title: course.title,
                            instructor: course.instructor,
                            image: course.image,
                            rating: course.rating,
                            students: course.students,
                            duration: '35 hours',
                            price: course.price,
                            category: 'Development'
                          }
                        }
                      })}
                      className="px-4 py-2 bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white rounded-lg hover:shadow-lg transition-all text-sm font-semibold"
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}