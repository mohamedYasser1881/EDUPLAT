import { BookOpen, Clock, TrendingUp, Award, Target, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function DashboardPage() {
  const stats = [
    { label: 'Enrolled Courses', value: '8', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Hours Learned', value: '124', icon: Clock, color: 'text-green-500', bg: 'bg-green-500/10' },
    { label: 'Completed', value: '5', icon: CheckCircle, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { label: 'Certificates', value: '3', icon: Award, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  ];

  const recentCourses = [
    {
      title: 'Complete Web Development Bootcamp',
      progress: 65,
      nextLesson: 'Advanced JavaScript Concepts',
      timeLeft: '2h 15m',
    },
    {
      title: 'Advanced Graphic Design Masterclass',
      progress: 40,
      nextLesson: 'Color Theory in Practice',
      timeLeft: '3h 30m',
    },
    {
      title: 'Mobile App Development',
      progress: 20,
      nextLesson: 'React Native Components',
      timeLeft: '4h 45m',
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome back, Student!</h1>
          <p className="text-muted-foreground">Track your learning progress and continue where you left off</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.bg}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Continue Learning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-2xl border border-border shadow-sm p-6 mb-8"
        >
          <h2 className="text-2xl font-bold mb-6">Continue Learning</h2>
          <div className="space-y-4">
            {recentCourses.map((course, index) => (
              <div
                key={index}
                className="p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-bold mb-2">{course.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Next: {course.nextLesson}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 max-w-md">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span>Progress</span>
                          <span className="font-semibold">{course.progress}%</span>
                        </div>
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground whitespace-nowrap">
                        {course.timeLeft} left
                      </div>
                    </div>
                  </div>
                  <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold whitespace-nowrap">
                    Continue
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Learning Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <div className="bg-card rounded-2xl border border-border shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-xl font-bold">Weekly Goal</h2>
            </div>
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span>8 / 12 hours completed</span>
                <span className="font-semibold">67%</span>
              </div>
              <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" style={{ width: '67%' }} />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Keep it up! You're doing great this week.</p>
          </div>

          <div className="bg-card rounded-2xl border border-border shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-secondary/10 rounded-xl">
                <TrendingUp className="w-6 h-6 text-secondary" />
              </div>
              <h2 className="text-xl font-bold">Learning Streak</h2>
            </div>
            <div className="text-4xl font-bold mb-2">7 Days 🔥</div>
            <p className="text-sm text-muted-foreground">You're on a roll! Don't break your streak.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
