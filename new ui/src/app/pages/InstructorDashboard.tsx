import {
  BookOpen, Users, DollarSign, Star, TrendingUp,
  Eye, MessageSquare, Clock, Award, Edit, Trash2,
  Plus, Search, Filter, MoreVertical, Download,
  BarChart3, PieChart as PieChartIcon, Activity,
  Calendar, Bell, ArrowRight, PlayCircle, CheckCircle,
  FileText, Video, Image as ImageIcon, Settings, Gift,
  Archive, ArchiveRestore, ClipboardCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function InstructorDashboard() {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [courseStates, setCourseStates] = useState<Record<number, { isArchived?: boolean }>>({});

  // Main Stats
  const stats = [
    { label: 'Total Students', value: '12,543', change: '+1,234', trend: 'up', icon: Users, color: 'from-purple-600 to-purple-400', bgColor: 'bg-purple-500/10' },
    { label: 'Active Courses', value: '18', change: '+3', trend: 'up', icon: BookOpen, color: 'from-amber-600 to-amber-400', bgColor: 'bg-amber-500/10' },
    { label: 'Total Revenue', value: '$45,231', change: '+$5,420', trend: 'up', icon: DollarSign, color: 'from-green-600 to-green-400', bgColor: 'bg-green-500/10' },
    { label: 'Avg Rating', value: '4.8', change: '+0.2', trend: 'up', icon: Star, color: 'from-blue-600 to-blue-400', bgColor: 'bg-blue-500/10' },
  ];

  // Revenue Data
  const revenueData = [
    { month: 'Jan', revenue: 3200, students: 450 },
    { month: 'Feb', revenue: 3800, students: 520 },
    { month: 'Mar', revenue: 4200, students: 580 },
    { month: 'Apr', revenue: 4500, students: 620 },
    { month: 'May', revenue: 5100, students: 710 },
    { month: 'Jun', revenue: 5800, students: 820 },
  ];

  // Course Performance Data
  const coursePerformance = [
    { name: 'Web Dev', students: 3420, revenue: 12500 },
    { name: 'Design', students: 2890, revenue: 9800 },
    { name: 'Data Sci', students: 2150, revenue: 8200 },
    { name: 'Marketing', students: 1890, revenue: 6500 },
    { name: 'Business', students: 2193, revenue: 7231 },
  ];

  // Category Distribution
  const categoryData = [
    { name: 'Development', value: 40, color: '#7C3AED' },
    { name: 'Design', value: 25, color: '#F59E0B' },
    { name: 'Business', value: 20, color: '#10B981' },
    { name: 'Marketing', value: 15, color: '#3B82F6' },
  ];

  // Instructor Courses
  const courses = [
    {
      id: 1,
      title: 'Complete Web Development Bootcamp 2024',
      image: 'https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2dyYW1taW5nfGVufDF8fHx8MTc3MjE3MDU0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Development',
      students: 3420,
      rating: 4.9,
      reviews: 892,
      revenue: '$12,500',
      status: 'published',
      lastUpdated: '2 days ago',
      lessons: 45,
      duration: '42h',
    },
    {
      id: 2,
      title: 'Advanced Graphic Design Masterclass',
      image: 'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwY3JlYXRpdmV8ZW58MXx8fHwxNzcyMjE1NDE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Design',
      students: 2890,
      rating: 4.8,
      reviews: 654,
      revenue: '$9,800',
      status: 'published',
      lastUpdated: '5 days ago',
      lessons: 32,
      duration: '28h',
    },
    {
      id: 3,
      title: 'Data Science & Machine Learning',
      image: 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMGFuYWx5dGljc3xlbnwxfHx8fDE3NzIyMTg3Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Data Science',
      students: 2150,
      rating: 4.7,
      reviews: 423,
      revenue: '$8,200',
      status: 'published',
      lastUpdated: '1 week ago',
      lessons: 58,
      duration: '56h',
    },
    {
      id: 4,
      title: 'Digital Marketing Strategy 2024',
      image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nfGVufDF8fHx8MTc3MjIxODczOXww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Marketing',
      students: 1890,
      rating: 4.6,
      reviews: 312,
      revenue: '$6,500',
      status: 'draft',
      lastUpdated: '3 days ago',
      lessons: 24,
      duration: '18h',
    },
  ];

  // Recent Activities
  const recentActivities = [
    { type: 'enrollment', message: '125 new students enrolled this week', time: '2 hours ago', icon: Users, color: 'text-green-500' },
    { type: 'review', message: 'New 5-star review on "Web Development"', time: '5 hours ago', icon: Star, color: 'text-amber-500' },
    { type: 'question', message: '8 new questions in Q&A section', time: '1 day ago', icon: MessageSquare, color: 'text-blue-500' },
    { type: 'milestone', message: 'Reached 10,000 students milestone!', time: '2 days ago', icon: Award, color: 'text-purple-500' },
  ];

  // Recent Reviews
  const recentReviews = [
    { student: 'John Doe', course: 'Web Development Bootcamp', rating: 5, comment: 'Amazing course! Learned so much.', time: '3 hours ago' },
    { student: 'Sarah Smith', course: 'Graphic Design', rating: 5, comment: 'Best design course I\'ve ever taken!', time: '1 day ago' },
    { student: 'Mike Johnson', course: 'Data Science', rating: 4, comment: 'Great content, very comprehensive.', time: '2 days ago' },
  ];

  const handleArchiveCourse = (courseId: number) => {
    setCourseStates(prev => ({
      ...prev,
      [courseId]: {
        ...prev[courseId],
        isArchived: !prev[courseId]?.isArchived
      }
    }));
  };

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = selectedTab === 'all' || course.status === selectedTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple-50/30 dark:via-purple-950/20 to-background pb-12">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-purple-600/10 to-amber-600/10 dark:from-purple-500/20 dark:to-amber-500/20 rounded-full mb-3 border border-purple-300/20 dark:border-purple-500/20">
                <Activity className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span className="text-xs font-semibold text-purple-700 dark:text-purple-300">Instructor Dashboard</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Welcome back, <span className="bg-gradient-to-r from-purple-600 via-amber-500 to-purple-600 bg-clip-text text-transparent">Instructor</span>! 👨‍🏫
              </h1>
              <p className="text-muted-foreground">Manage your courses and track your teaching performance</p>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={() => navigate('/instructor/create-course')}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-semibold"
              >
                <Plus className="w-5 h-5" />
                Create Course
              </button>
              <button
                onClick={() => navigate('/instructor/create-track')}
                className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-500 dark:to-blue-500 text-white rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-semibold"
              >
                <BookOpen className="w-5 h-5" />
                Create Track
              </button>
              <button
                onClick={() => navigate('/instructor/coupons')}
                className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 dark:from-amber-500 dark:to-orange-500 text-white rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-semibold"
              >
                <Gift className="w-5 h-5" />
                Coupons
              </button>
              <button
                onClick={() => navigate('/instructor/review-submissions')}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 text-white rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-semibold relative"
              >
                <ClipboardCheck className="w-5 h-5" />
                Assignments & Quizzes
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">12</span>
              </button>
              <button
                onClick={() => navigate('/instructor/messages')}
                className="px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 dark:from-green-500 dark:to-teal-500 text-white rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-semibold relative"
              >
                <MessageSquare className="w-5 h-5" />
                Messages
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
              </button>
              <button className="p-3 bg-card hover:bg-muted rounded-xl border border-border transition-all relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">8</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-card rounded-2xl p-6 border border-border shadow-lg hover:shadow-2xl transition-all relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
              
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl ${stat.bgColor} group-hover:scale-110 transition-transform`}>
                    <stat.icon className={`w-6 h-6 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-600 dark:text-green-400">
                    <TrendingUp className="w-3 h-3" />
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

        {/* Charts Section */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Revenue Chart - Takes 2 columns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-card rounded-2xl border border-border shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-br from-purple-600/10 to-amber-600/10 rounded-xl">
                <BarChart3 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="text-xl font-bold">Revenue & Student Growth</h2>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="instructorColorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="instructorColorStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
                <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#7C3AED" strokeWidth={2} fillOpacity={1} fill="url(#instructorColorRevenue)" />
                <Area type="monotone" dataKey="students" stroke="#F59E0B" strokeWidth={2} fillOpacity={1} fill="url(#instructorColorStudents)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Category Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-card rounded-2xl border border-border shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-br from-purple-600/10 to-amber-600/10 rounded-xl">
                <PieChartIcon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="text-xl font-bold">Categories</h2>
            </div>

            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="mt-4 space-y-2">
              {categoryData.map((cat) => (
                <div key={cat.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                    <span>{cat.name}</span>
                  </div>
                  <span className="font-bold">{cat.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* My Courses Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-card rounded-2xl border border-border shadow-lg p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-purple-600/10 to-amber-600/10 rounded-xl">
                <BookOpen className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="text-2xl font-bold">My Courses</h2>
            </div>

            {/* Search & Filter */}
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 border-b border-border">
            {['all', 'published', 'draft'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`px-4 py-2 font-semibold text-sm transition-all border-b-2 ${
                  selectedTab === tab
                    ? 'border-purple-600 text-purple-600 dark:text-purple-400'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Courses List */}
          <div className="space-y-4">
            {filteredCourses.map((course, index) => {
              const isArchived = courseStates[course.id]?.isArchived || false;

              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className={`group bg-gradient-to-br from-muted/50 to-muted/30 hover:from-purple-50/50 hover:to-amber-50/50 dark:hover:from-purple-950/30 dark:hover:to-amber-950/30 rounded-xl p-4 transition-all border border-transparent hover:border-purple-200 dark:hover:border-purple-800 ${
                    isArchived ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex gap-4">
                    {/* Course Image */}
                    <div className="relative w-32 h-32 rounded-xl overflow-hidden flex-shrink-0 group-hover:shadow-lg transition-shadow">
                      <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute top-2 right-2 flex gap-1">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                          course.status === 'published'
                            ? 'bg-green-500 text-white'
                            : 'bg-amber-500 text-white'
                        }`}>
                          {course.status}
                        </span>
                        {isArchived && (
                          <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-gray-500 text-white">
                            Archived
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Course Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1">
                          <h3 className="font-bold text-lg mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                            {course.title}
                          </h3>
                          <p className="text-xs text-muted-foreground mb-2">{course.category}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              <span>{course.students.toLocaleString()} students</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                              <span>{course.rating} ({course.reviews} reviews)</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <PlayCircle className="w-3 h-3" />
                              <span>{course.lessons} lessons</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{course.duration}</span>
                            </div>
                          </div>
                        </div>

                        {/* Actions Menu */}
                        <div className="flex items-center gap-2">
                          <button className="p-2 hover:bg-muted rounded-lg transition-all">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Bottom Row - Revenue & Actions */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-green-600" />
                            <span className="font-bold text-green-600">{course.revenue}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">Updated {course.lastUpdated}</span>
                        </div>

                        <div className="flex gap-2">
                          <button className="px-4 py-1.5 bg-muted hover:bg-muted/80 rounded-lg text-sm font-semibold transition-all flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            View
                          </button>
                          <button
                            onClick={() => navigate('/instructor/edit-course', { state: { course } })}
                            className="px-4 py-1.5 bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white rounded-lg hover:shadow-lg transition-all text-sm font-semibold flex items-center gap-1"
                          >
                            <Edit className="w-4 h-4" />
                            Edit
                          </button>
                          <button
                            onClick={() => handleArchiveCourse(course.id)}
                            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-1 ${
                              isArchived
                                ? 'bg-blue-500/10 hover:bg-blue-500/20 text-blue-600'
                                : 'bg-gray-500/10 hover:bg-gray-500/20 text-gray-600'
                            }`}
                          >
                            {isArchived ? (
                              <>
                                <ArchiveRestore className="w-4 h-4" />
                                Unarchive
                              </>
                            ) : (
                              <>
                                <Archive className="w-4 h-4" />
                                Archive
                              </>
                            )}
                          </button>
                          <button className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-600 rounded-lg transition-all">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom Section */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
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
                  key={`${activity.type}-${index}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className="flex gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                >
                  <div className={`p-2 rounded-lg bg-muted flex-shrink-0 ${activity.color}`}>
                    <activity.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold mb-1">{activity.message}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recent Reviews */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-card rounded-2xl border border-border shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-br from-purple-600/10 to-amber-600/10 rounded-xl">
                <Star className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="text-xl font-bold">Recent Reviews</h2>
            </div>

            <div className="space-y-4">
              {recentReviews.map((review, index) => (
                <motion.div
                  key={`${review.student}-${review.course}-${index}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.0 + index * 0.1 }}
                  className="p-3 bg-gradient-to-br from-muted/50 to-muted/30 rounded-xl"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-sm">{review.student}</p>
                      <p className="text-xs text-muted-foreground">{review.course}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">"{review.comment}"</p>
                  <p className="text-xs text-muted-foreground">{review.time}</p>
                </motion.div>
              ))}
            </div>

            <button className="w-full mt-4 px-4 py-2 bg-muted hover:bg-muted/80 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2">
              View All Reviews <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}