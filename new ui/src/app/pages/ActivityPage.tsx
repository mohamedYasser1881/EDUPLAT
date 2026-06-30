import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Activity,
  BookOpen,
  Heart,
  Bookmark,
  MessageSquare,
  Users,
  Calendar,
  Award,
  CheckCircle,
  PlayCircle,
  TrendingUp,
  Filter,
  Clock,
  Star,
  ThumbsUp,
  UserPlus,
  Share2,
  Download,
  Eye,
  Send,
  Edit,
  FileText,
  Video,
  BookMarked,
  Trophy,
  Zap,
  Target
} from 'lucide-react';
import { Link } from 'react-router';

type ActivityType = 
  | 'all'
  | 'enrollment'
  | 'post'
  | 'like'
  | 'save'
  | 'comment'
  | 'completion'
  | 'achievement'
  | 'join-group'
  | 'event-register';

type TimeFilter = 'all' | 'today' | 'week' | 'month';

interface ActivityItem {
  id: number;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: string;
  date: Date;
  relatedTo?: {
    type: 'course' | 'post' | 'group' | 'event';
    title: string;
    link?: string;
  };
  metadata?: {
    courseName?: string;
    postTitle?: string;
    groupName?: string;
    eventTitle?: string;
    author?: string;
  };
}

export function ActivityPage() {
  const [selectedType, setSelectedType] = useState<ActivityType>('all');
  const [selectedTime, setSelectedTime] = useState<TimeFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const activities: ActivityItem[] = [
    // Enrollments
    {
      id: 1,
      type: 'enrollment',
      title: 'Enrolled in a new course',
      description: 'Complete Web Development Bootcamp 2024',
      timestamp: '2 hours ago',
      date: new Date('2026-03-12T10:30:00'),
      relatedTo: { type: 'course', title: 'Complete Web Development Bootcamp 2024', link: '/courses/1' },
      metadata: { courseName: 'Complete Web Development Bootcamp 2024' }
    },
    {
      id: 2,
      type: 'enrollment',
      title: 'Enrolled in a new course',
      description: 'Advanced Graphic Design Masterclass',
      timestamp: '1 day ago',
      date: new Date('2026-03-11T14:20:00'),
      relatedTo: { type: 'course', title: 'Advanced Graphic Design Masterclass', link: '/courses/2' },
      metadata: { courseName: 'Advanced Graphic Design Masterclass' }
    },
    {
      id: 3,
      type: 'enrollment',
      title: 'Enrolled in a new course',
      description: 'Data Science & Machine Learning',
      timestamp: '3 days ago',
      date: new Date('2026-03-09T09:15:00'),
      relatedTo: { type: 'course', title: 'Data Science & Machine Learning', link: '/courses/3' },
      metadata: { courseName: 'Data Science & Machine Learning' }
    },
    
    // Posts
    {
      id: 4,
      type: 'post',
      title: 'Created a new post',
      description: 'Best practices for React hooks in 2026?',
      timestamp: '5 hours ago',
      date: new Date('2026-03-12T07:00:00'),
      relatedTo: { type: 'post', title: 'Best practices for React hooks in 2026?', link: '/community/post/1' },
      metadata: { postTitle: 'Best practices for React hooks in 2026?' }
    },
    {
      id: 5,
      type: 'post',
      title: 'Created a new post',
      description: 'Looking for study partners for Machine Learning',
      timestamp: '2 days ago',
      date: new Date('2026-03-10T16:45:00'),
      relatedTo: { type: 'post', title: 'Looking for study partners for Machine Learning', link: '/community/post/5' },
      metadata: { postTitle: 'Looking for study partners for Machine Learning' }
    },
    
    // Likes
    {
      id: 6,
      type: 'like',
      title: 'Liked a post',
      description: '"Color theory tips for beginners" by Michael Chen',
      timestamp: '3 hours ago',
      date: new Date('2026-03-12T09:00:00'),
      relatedTo: { type: 'post', title: 'Color theory tips for beginners', link: '/community/post/2' },
      metadata: { postTitle: 'Color theory tips for beginners', author: 'Michael Chen' }
    },
    {
      id: 7,
      type: 'like',
      title: 'Liked a post',
      description: '"SEO strategies that actually work" by James Wilson',
      timestamp: '6 hours ago',
      date: new Date('2026-03-12T06:00:00'),
      relatedTo: { type: 'post', title: 'SEO strategies that actually work', link: '/community/post/4' },
      metadata: { postTitle: 'SEO strategies that actually work', author: 'James Wilson' }
    },
    {
      id: 8,
      type: 'like',
      title: 'Liked a post',
      description: '"Machine Learning project ideas" by Emily Davis',
      timestamp: '1 day ago',
      date: new Date('2026-03-11T11:30:00'),
      relatedTo: { type: 'post', title: 'Machine Learning project ideas', link: '/community/post/3' },
      metadata: { postTitle: 'Machine Learning project ideas', author: 'Emily Davis' }
    },
    
    // Saves
    {
      id: 9,
      type: 'save',
      title: 'Saved a post',
      description: '"Advanced CSS Animations Tutorial" by Sarah Johnson',
      timestamp: '4 hours ago',
      date: new Date('2026-03-12T08:00:00'),
      relatedTo: { type: 'post', title: 'Advanced CSS Animations Tutorial', link: '/community/post/6' },
      metadata: { postTitle: 'Advanced CSS Animations Tutorial', author: 'Sarah Johnson' }
    },
    {
      id: 10,
      type: 'save',
      title: 'Saved a post',
      description: '"Python Data Structures Explained" by Dr. Emily Davis',
      timestamp: '1 day ago',
      date: new Date('2026-03-11T13:20:00'),
      relatedTo: { type: 'post', title: 'Python Data Structures Explained', link: '/community/post/7' },
      metadata: { postTitle: 'Python Data Structures Explained', author: 'Dr. Emily Davis' }
    },
    
    // Comments
    {
      id: 11,
      type: 'comment',
      title: 'Commented on a post',
      description: 'Replied to "Best backend framework for 2026?"',
      timestamp: '5 hours ago',
      date: new Date('2026-03-12T07:15:00'),
      relatedTo: { type: 'post', title: 'Best backend framework for 2026?', link: '/community/post/5' },
      metadata: { postTitle: 'Best backend framework for 2026?' }
    },
    {
      id: 12,
      type: 'comment',
      title: 'Commented on a post',
      description: 'Replied to "How to improve UI/UX design skills?"',
      timestamp: '2 days ago',
      date: new Date('2026-03-10T15:40:00'),
      relatedTo: { type: 'post', title: 'How to improve UI/UX design skills?', link: '/community/post/8' },
      metadata: { postTitle: 'How to improve UI/UX design skills?' }
    },
    
    // Completions
    {
      id: 13,
      type: 'completion',
      title: 'Completed a lesson',
      description: 'Finished "Advanced JavaScript Concepts" lesson',
      timestamp: '3 hours ago',
      date: new Date('2026-03-12T09:30:00'),
      relatedTo: { type: 'course', title: 'Complete Web Development Bootcamp 2024', link: '/courses/1' },
      metadata: { courseName: 'Complete Web Development Bootcamp 2024' }
    },
    {
      id: 14,
      type: 'completion',
      title: 'Completed a lesson',
      description: 'Finished "Color Theory in Practice" lesson',
      timestamp: '1 day ago',
      date: new Date('2026-03-11T10:00:00'),
      relatedTo: { type: 'course', title: 'Advanced Graphic Design Masterclass', link: '/courses/2' },
      metadata: { courseName: 'Advanced Graphic Design Masterclass' }
    },
    
    // Achievements
    {
      id: 15,
      type: 'achievement',
      title: 'Earned a new badge',
      description: 'Unlocked "Quick Learner" achievement',
      timestamp: '6 hours ago',
      date: new Date('2026-03-12T06:30:00'),
      metadata: {}
    },
    {
      id: 16,
      type: 'achievement',
      title: 'Earned a new badge',
      description: 'Unlocked "Consistent Learner" achievement',
      timestamp: '4 days ago',
      date: new Date('2026-03-08T12:00:00'),
      metadata: {}
    },
    
    // Group Joins
    {
      id: 17,
      type: 'join-group',
      title: 'Joined a group',
      description: 'Became a member of "React Developers Elite"',
      timestamp: '7 hours ago',
      date: new Date('2026-03-12T05:00:00'),
      relatedTo: { type: 'group', title: 'React Developers Elite', link: '/groups/1' },
      metadata: { groupName: 'React Developers Elite' }
    },
    {
      id: 18,
      type: 'join-group',
      title: 'Joined a group',
      description: 'Became a member of "UI/UX Designers Hub"',
      timestamp: '2 days ago',
      date: new Date('2026-03-10T14:30:00'),
      relatedTo: { type: 'group', title: 'UI/UX Designers Hub', link: '/groups/2' },
      metadata: { groupName: 'UI/UX Designers Hub' }
    },
    
    // Event Registrations
    {
      id: 19,
      type: 'event-register',
      title: 'Registered for an event',
      description: 'Signed up for "Advanced React Patterns Workshop"',
      timestamp: '4 hours ago',
      date: new Date('2026-03-12T08:15:00'),
      relatedTo: { type: 'event', title: 'Advanced React Patterns Workshop', link: '/events/1' },
      metadata: { eventTitle: 'Advanced React Patterns Workshop' }
    },
    {
      id: 20,
      type: 'event-register',
      title: 'Registered for an event',
      description: 'Signed up for "AI in Education Webinar"',
      timestamp: '3 days ago',
      date: new Date('2026-03-09T11:00:00'),
      relatedTo: { type: 'event', title: 'AI in Education Webinar', link: '/events/2' },
      metadata: { eventTitle: 'AI in Education Webinar' }
    },
  ];

  const activityTypes = [
    { id: 'all', label: 'All Activities', icon: Activity, color: 'from-purple-600 to-purple-400', count: activities.length },
    { id: 'enrollment', label: 'Enrollments', icon: BookOpen, color: 'from-blue-600 to-blue-400', count: activities.filter(a => a.type === 'enrollment').length },
    { id: 'post', label: 'Posts', icon: MessageSquare, color: 'from-green-600 to-green-400', count: activities.filter(a => a.type === 'post').length },
    { id: 'like', label: 'Likes', icon: Heart, color: 'from-red-600 to-red-400', count: activities.filter(a => a.type === 'like').length },
    { id: 'save', label: 'Saved', icon: Bookmark, color: 'from-amber-600 to-amber-400', count: activities.filter(a => a.type === 'save').length },
    { id: 'comment', label: 'Comments', icon: Send, color: 'from-purple-600 to-pink-400', count: activities.filter(a => a.type === 'comment').length },
    { id: 'completion', label: 'Completions', icon: CheckCircle, color: 'from-green-600 to-emerald-400', count: activities.filter(a => a.type === 'completion').length },
    { id: 'achievement', label: 'Achievements', icon: Trophy, color: 'from-yellow-600 to-amber-400', count: activities.filter(a => a.type === 'achievement').length },
    { id: 'join-group', label: 'Groups', icon: Users, color: 'from-indigo-600 to-indigo-400', count: activities.filter(a => a.type === 'join-group').length },
    { id: 'event-register', label: 'Events', icon: Calendar, color: 'from-teal-600 to-teal-400', count: activities.filter(a => a.type === 'event-register').length },
  ];

  const timeFilters = [
    { id: 'all', label: 'All Time' },
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
  ];

  // Filter activities
  const filteredActivities = activities.filter((activity) => {
    // Type filter
    if (selectedType !== 'all' && activity.type !== selectedType) return false;

    // Time filter
    if (selectedTime !== 'all') {
      const now = new Date();
      const activityDate = activity.date;
      
      if (selectedTime === 'today') {
        if (activityDate.toDateString() !== now.toDateString()) return false;
      } else if (selectedTime === 'week') {
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        if (activityDate < weekAgo) return false;
      } else if (selectedTime === 'month') {
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        if (activityDate < monthAgo) return false;
      }
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesTitle = activity.title.toLowerCase().includes(query);
      const matchesDescription = activity.description.toLowerCase().includes(query);
      const matchesRelated = activity.relatedTo?.title.toLowerCase().includes(query);
      
      if (!matchesTitle && !matchesDescription && !matchesRelated) return false;
    }

    return true;
  });

  const getActivityIcon = (type: ActivityType) => {
    switch (type) {
      case 'enrollment': return BookOpen;
      case 'post': return MessageSquare;
      case 'like': return Heart;
      case 'save': return Bookmark;
      case 'comment': return Send;
      case 'completion': return CheckCircle;
      case 'achievement': return Trophy;
      case 'join-group': return Users;
      case 'event-register': return Calendar;
      default: return Activity;
    }
  };

  const getActivityColor = (type: ActivityType) => {
    switch (type) {
      case 'enrollment': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/30';
      case 'post': return 'text-green-600 bg-green-100 dark:bg-green-900/30';
      case 'like': return 'text-red-600 bg-red-100 dark:bg-red-900/30';
      case 'save': return 'text-amber-600 bg-amber-100 dark:bg-amber-900/30';
      case 'comment': return 'text-purple-600 bg-purple-100 dark:bg-purple-900/30';
      case 'completion': return 'text-green-600 bg-green-100 dark:bg-green-900/30';
      case 'achievement': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30';
      case 'join-group': return 'text-indigo-600 bg-indigo-100 dark:bg-indigo-900/30';
      case 'event-register': return 'text-teal-600 bg-teal-100 dark:bg-teal-900/30';
      default: return 'text-purple-600 bg-purple-100 dark:bg-purple-900/30';
    }
  };

  const getViewButtonText = (type: ActivityType) => {
    switch (type) {
      case 'enrollment': return 'View Course';
      case 'post': return 'View Post';
      case 'like': return 'View Post';
      case 'save': return 'View Saved Post';
      case 'comment': return 'View Post';
      case 'completion': return 'View Course';
      case 'achievement': return 'View Achievement';
      case 'join-group': return 'View Group';
      case 'event-register': return 'View Event';
      default: return 'View Details';
    }
  };

  const getViewButtonIcon = (type: ActivityType) => {
    switch (type) {
      case 'enrollment': return BookOpen;
      case 'post': return MessageSquare;
      case 'like': return MessageSquare;
      case 'save': return MessageSquare;
      case 'comment': return MessageSquare;
      case 'completion': return BookOpen;
      case 'achievement': return Trophy;
      case 'join-group': return Users;
      case 'event-register': return Calendar;
      default: return Eye;
    }
  };

  const getViewButtonLink = (activity: ActivityItem) => {
    // If there's a related item, use its link
    if (activity.relatedTo?.link) {
      return activity.relatedTo.link;
    }
    
    // Otherwise, provide default links based on type
    switch (activity.type) {
      case 'enrollment':
      case 'completion':
        return '/courses';
      case 'post':
      case 'like':
      case 'save':
      case 'comment':
        return '/community';
      case 'achievement':
        return '/achievements';
      case 'join-group':
        return '/groups';
      case 'event-register':
        return '/events';
      default:
        return '#';
    }
  };

  // Stats
  const stats = [
    { label: 'Total Activities', value: activities.length, icon: Activity, color: 'from-purple-600 to-purple-400' },
    { label: 'This Week', value: activities.filter(a => {
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      return a.date >= weekAgo;
    }).length, icon: TrendingUp, color: 'from-green-600 to-green-400' },
    { label: 'Courses Enrolled', value: activities.filter(a => a.type === 'enrollment').length, icon: BookOpen, color: 'from-blue-600 to-blue-400' },
    { label: 'Posts Created', value: activities.filter(a => a.type === 'post').length, icon: MessageSquare, color: 'from-amber-600 to-amber-400' },
    { label: 'Achievements Earned', value: activities.filter(a => a.type === 'achievement').length, icon: Trophy, color: 'from-yellow-600 to-yellow-400' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50/30 dark:from-purple-950/20 via-background to-amber-50/30 dark:to-amber-950/20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-600 via-purple-700 to-amber-600 text-white py-16 px-4 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-0 right-0 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [90, 0, 90],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full mb-4">
              <Activity className="w-5 h-5" />
              <span className="text-sm font-semibold">Your Activity Timeline</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Activity History
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
              Track all your learning activities, achievements, and interactions in one place
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-2xl p-6 border border-border shadow-lg"
            >
              <div className="flex items-start justify-between mb-2">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} bg-opacity-10`}>
                  <stat.icon className={`w-6 h-6 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
                </div>
              </div>
              <div className={`text-3xl font-bold mb-1 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Filters Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-2xl border border-border shadow-lg p-6 mb-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <Filter className="w-5 h-5 text-purple-600" />
            <h2 className="text-xl font-bold">Filter Activities</h2>
          </div>

          {/* Activity Type Filters */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">Activity Type</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {activityTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id as ActivityType)}
                  className={`p-3 rounded-xl transition-all border-2 ${
                    selectedType === type.id
                      ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white border-transparent shadow-lg'
                      : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30 border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <type.icon className="w-4 h-4" />
                    <span className="text-sm font-semibold">{type.label}</span>
                  </div>
                  <div className="text-xs opacity-80">{type.count} items</div>
                </button>
              ))}
            </div>
          </div>

          {/* Time Filters */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">Time Period</h3>
            <div className="flex gap-2 flex-wrap">
              {timeFilters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setSelectedTime(filter.id as TimeFilter)}
                  className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                    selectedTime === filter.id
                      ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                      : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">Search Activities</h3>
            <div className="relative">
              <Activity className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-300" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, description, or course name..."
                className="w-full pl-12 pr-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-purple-600 hover:underline font-semibold"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-bold text-purple-600">{filteredActivities.length}</span> of{' '}
            <span className="font-bold">{activities.length}</span> activities
          </p>
        </div>

        {/* Activities Timeline */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredActivities.map((activity, index) => {
              const Icon = getActivityIcon(activity.type);
              
              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-card border border-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all group"
                >
                  <div className="flex gap-4">
                    {/* Icon */}
                    <div className={`p-3 rounded-xl ${getActivityColor(activity.type)} flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="font-bold text-lg mb-1">{activity.title}</h3>
                          <p className="text-muted-foreground">{activity.description}</p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                            <Clock className="w-4 h-4" />
                            <span>{activity.timestamp}</span>
                          </div>
                        </div>

                        {/* View Button on the Right */}
                        <Link
                          to={getViewButtonLink(activity)}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-amber-600 hover:from-purple-700 hover:to-amber-700 text-white rounded-xl transition-all text-sm font-semibold shadow-md hover:shadow-lg whitespace-nowrap h-fit"
                        >
                          {(() => {
                            const ButtonIcon = getViewButtonIcon(activity.type);
                            return <ButtonIcon className="w-4 h-4" />;
                          })()}
                          <span>{getViewButtonText(activity.type)}</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredActivities.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border rounded-2xl p-12 shadow-lg text-center"
          >
            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Activity className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No Activities Found</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              {searchQuery ? (
                <>
                  No activities match your search for <span className="font-semibold text-purple-600">"{searchQuery}"</span>. Try different keywords or adjust your filters.
                </>
              ) : (
                "No activities found for the selected filters. Try adjusting your filters or explore new content!"
              )}
            </p>
            <div className="flex items-center justify-center gap-3">
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-6 py-3 bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-xl font-semibold transition-all"
                >
                  Clear Search
                </button>
              )}
              <button
                onClick={() => {
                  setSelectedType('all');
                  setSelectedTime('all');
                  setSearchQuery('');
                }}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Reset All Filters
              </button>
            </div>
          </motion.div>
        )}

        {/* Load More */}
        {filteredActivities.length > 0 && filteredActivities.length >= 10 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-8"
          >
            <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all">
              Load More Activities
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}