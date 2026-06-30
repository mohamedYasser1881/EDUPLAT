import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare,
  Heart,
  Share2,
  Users,
  TrendingUp,
  Award,
  Search,
  Plus,
  Filter,
  MoreHorizontal,
  Bookmark,
  Send,
  Image as ImageIcon,
  Video,
  Link as LinkIcon,
  Smile,
  X,
  UserPlus,
  Calendar,
  MapPin,
  Clock,
  Crown,
  Flame,
  Star,
  ChevronDown,
  Bell,
  Settings,
  MessageCircle,
  ThumbsUp,
  Eye,
  CheckCircle2,
  Edit,
  Trash2,
  Copy,
  Flag,
  PinIcon,
  BellOff
} from 'lucide-react';
import { Link } from 'react-router';

type PostType = 'all' | 'discussion' | 'question' | 'announcement' | 'poll';
type FilterType = 'trending' | 'recent' | 'top' | 'unanswered';

interface Post {
  id: number;
  author: {
    name: string;
    avatar: string;
    role: string;
    isVerified: boolean;
  };
  type: PostType;
  title: string;
  content: string;
  category: string;
  likes: number;
  replies: number;
  views: number;
  timeAgo: string;
  tags: string[];
  isLiked?: boolean;
  isSaved?: boolean;
  hasImage?: boolean;
  isPinned?: boolean;
}

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  attendees: number;
  type: 'workshop' | 'webinar' | 'meetup';
}

interface Group {
  id: number;
  name: string;
  members: number;
  icon: string;
  category: string;
  isMember?: boolean;
  isPopular?: boolean;
}

export function CommunityPage() {
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('trending');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [openPostMenu, setOpenPostMenu] = useState<number | null>(null);

  const posts: Post[] = [
    {
      id: 1,
      author: {
        name: 'Sarah Johnson',
        avatar: 'SJ',
        role: 'Expert Instructor',
        isVerified: true,
      },
      type: 'discussion',
      title: 'Best practices for React hooks in 2026?',
      content: 'What are the current best practices for using React hooks? I want to make sure I\'m following the latest standards and patterns. Looking for advice from experienced developers!',
      category: 'Development',
      likes: 124,
      replies: 42,
      views: 1250,
      timeAgo: '2 hours ago',
      tags: ['React', 'JavaScript', 'Hooks', 'Best Practices'],
      isLiked: true,
      isSaved: false,
      isPinned: true,
    },
    {
      id: 2,
      author: {
        name: 'Michael Chen',
        avatar: 'MC',
        role: 'UI/UX Designer',
        isVerified: true,
      },
      type: 'question',
      title: 'Color theory tips for beginners',
      content: 'As a beginner in design, I\'m struggling with color combinations. Any tips on mastering color theory? What resources would you recommend?',
      category: 'Design',
      likes: 85,
      replies: 28,
      views: 890,
      timeAgo: '4 hours ago',
      tags: ['Design', 'Color Theory', 'Beginner'],
      isLiked: false,
      isSaved: true,
      hasImage: true,
    },
    {
      id: 3,
      author: {
        name: 'Emily Davis',
        avatar: 'ED',
        role: 'Data Scientist',
        isVerified: false,
      },
      type: 'discussion',
      title: 'Machine Learning project ideas for portfolio',
      content: 'Looking for interesting ML project ideas to build my portfolio. What projects did you work on that helped you land your first job?',
      category: 'Data Science',
      likes: 156,
      replies: 67,
      views: 2340,
      timeAgo: '6 hours ago',
      tags: ['ML', 'Projects', 'Portfolio', 'Career'],
      isLiked: false,
      isSaved: false,
    },
    {
      id: 4,
      author: {
        name: 'James Wilson',
        avatar: 'JW',
        role: 'Marketing Expert',
        isVerified: true,
      },
      type: 'announcement',
      title: 'SEO strategies that actually work in 2026',
      content: 'With all the AI changes, what SEO strategies are still effective today? I\'ve compiled a list of techniques that worked for my clients.',
      category: 'Marketing',
      likes: 98,
      replies: 34,
      views: 1560,
      timeAgo: '8 hours ago',
      tags: ['SEO', 'Marketing', 'Strategy', 'AI'],
      isLiked: true,
      isSaved: true,
      isPinned: false,
    },
    {
      id: 5,
      author: {
        name: 'Lisa Anderson',
        avatar: 'LA',
        role: 'Full Stack Developer',
        isVerified: true,
      },
      type: 'question',
      title: 'Best backend framework for 2026?',
      content: 'Planning to start a new project. What backend framework would you recommend and why? Node.js, Django, or something else?',
      category: 'Development',
      likes: 72,
      replies: 45,
      views: 980,
      timeAgo: '10 hours ago',
      tags: ['Backend', 'Frameworks', 'Node.js', 'Django'],
      isLiked: false,
      isSaved: false,
    },
  ];

  const events: Event[] = [
    {
      id: 1,
      title: 'Advanced React Patterns Workshop',
      date: 'March 15, 2026',
      time: '2:00 PM EST',
      attendees: 234,
      type: 'workshop',
    },
    {
      id: 2,
      title: 'AI in Education Webinar',
      date: 'March 18, 2026',
      time: '4:00 PM EST',
      attendees: 567,
      type: 'webinar',
    },
    {
      id: 3,
      title: 'Design Systems Meetup',
      date: 'March 20, 2026',
      time: '6:00 PM EST',
      attendees: 123,
      type: 'meetup',
    },
  ];

  const groups: Group[] = [
    { id: 1, name: 'React Developers', members: 3450, icon: '⚛️', category: 'Development', isMember: true, isPopular: true },
    { id: 2, name: 'UI/UX Designers', members: 2890, icon: '🎨', category: 'Design', isMember: false, isPopular: true },
    { id: 3, name: 'Data Scientists', members: 2340, icon: '📊', category: 'Data Science', isMember: true, isPopular: false },
    { id: 4, name: 'Product Managers', members: 1890, icon: '📱', category: 'Business', isMember: false, isPopular: false },
    { id: 5, name: 'Marketing Pros', members: 1560, icon: '📈', category: 'Marketing', isMember: true, isPopular: true },
  ];

  const leaderboard = [
    { rank: 1, name: 'Alex Thompson', points: 2450, avatar: 'AT', badge: '🏆' },
    { rank: 2, name: 'Maria Garcia', points: 2380, avatar: 'MG', badge: '🥈' },
    { rank: 3, name: 'David Lee', points: 2210, avatar: 'DL', badge: '🥉' },
    { rank: 4, name: 'Sophie Brown', points: 2100, avatar: 'SB', badge: '⭐' },
    { rank: 5, name: 'John Smith', points: 1980, avatar: 'JS', badge: '⭐' },
  ];

  const categories = [
    { id: 'all', name: 'All Topics', count: 2847, icon: '🌐' },
    { id: 'development', name: 'Development', count: 1234, icon: '💻' },
    { id: 'design', name: 'Design', count: 890, icon: '🎨' },
    { id: 'data-science', name: 'Data Science', count: 456, icon: '📊' },
    { id: 'marketing', name: 'Marketing', count: 267, icon: '📈' },
  ];

  const handleCreatePost = () => {
    console.log('Creating post:', { title: newPostTitle, content: newPostContent });
    setShowCreatePost(false);
    setNewPostContent('');
    setNewPostTitle('');
  };

  const handleLikePost = (postId: number) => {
    console.log('Liked post:', postId);
  };

  const handleSavePost = (postId: number) => {
    console.log('Saved post:', postId);
  };

  const myGroups = groups.filter((g) => g.isMember);
  const popularGroups = groups.filter((g) => g.isPopular).slice(0, 3);

  // Filter posts based on search query, category, and filter
  const filteredPosts = posts.filter((post) => {
    // Category filter
    if (selectedCategory !== 'all' && post.category !== selectedCategory) {
      return false;
    }

    // Search filter - search in title, content, tags, and author name
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesTitle = post.title.toLowerCase().includes(query);
      const matchesContent = post.content.toLowerCase().includes(query);
      const matchesTags = post.tags.some(tag => tag.toLowerCase().includes(query));
      const matchesAuthor = post.author.name.toLowerCase().includes(query);
      const matchesCategory = post.category.toLowerCase().includes(query);
      
      if (!matchesTitle && !matchesContent && !matchesTags && !matchesAuthor && !matchesCategory) {
        return false;
      }
    }

    return true;
  });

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
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full mb-4">
              <Users className="w-5 h-5" />
              <span className="text-sm font-semibold">12,547 Active Members</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Welcome to Our Community
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8">
              Connect, share knowledge, and grow together with learners from around the world
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-300" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search discussions, questions, or topics..."
                  className="w-full pl-12 pr-4 py-4 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md text-foreground rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-2xl"
                />
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/20 backdrop-blur-md p-4 rounded-xl text-center"
            >
              <div className="text-3xl font-bold mb-1">2.8K</div>
              <div className="text-sm text-white/80">Discussions</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/20 backdrop-blur-md p-4 rounded-xl text-center"
            >
              <div className="text-3xl font-bold mb-1">890</div>
              <div className="text-sm text-white/80">Today's Posts</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/20 backdrop-blur-md p-4 rounded-xl text-center"
            >
              <div className="text-3xl font-bold mb-1">45K</div>
              <div className="text-sm text-white/80">Answers</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/20 backdrop-blur-md p-4 rounded-xl text-center"
            >
              <div className="text-3xl font-bold mb-1">98%</div>
              <div className="text-sm text-white/80">Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Categories & Groups */}
          <div className="lg:col-span-3 space-y-6">
            {/* Categories */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5 text-purple-600" />
                Categories
              </h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                        : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{category.icon}</span>
                      <span className="font-medium text-sm">{category.name}</span>
                    </div>
                    <span className="text-xs opacity-80">{category.count}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Groups */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  Groups
                </h3>
                <Link to="/groups" className="text-sm text-purple-600 hover:underline">
                  View All
                </Link>
              </div>
              <div className="space-y-3">
                {myGroups.slice(0, 4).map((group) => (
                  <button
                    key={group.id}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors text-left"
                  >
                    <span className="text-2xl">{group.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm truncate">{group.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {group.members.toLocaleString()} members
                      </div>
                    </div>
                    <UserPlus className="w-4 h-4 text-purple-600 flex-shrink-0" />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Upcoming Events */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  Events
                </h3>
                <Link to="/events" className="text-sm text-purple-600 hover:underline">
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {events.map((event) => (
                  <div
                    key={event.id}
                    className="p-3 bg-gradient-to-r from-purple-50 to-amber-50 dark:from-purple-900/20 dark:to-amber-900/20 rounded-xl border border-purple-200 dark:border-purple-800"
                  >
                    <div className="flex items-start gap-2 mb-2">
                      <div className={`p-1.5 rounded-lg ${
                        event.type === 'workshop' ? 'bg-purple-600' :
                        event.type === 'webinar' ? 'bg-amber-600' : 'bg-green-600'
                      }`}>
                        <Calendar className="w-3 h-3 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm mb-1 truncate">{event.title}</h4>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                          <Clock className="w-3 h-3" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Users className="w-3 h-3" />
                          <span>{event.attendees} attending</span>
                        </div>
                      </div>
                    </div>
                    <button className="w-full px-3 py-1.5 bg-purple-600 text-white rounded-lg text-xs font-semibold hover:bg-purple-700 transition-colors">
                      Register Now
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Center - Feed */}
          <div className="lg:col-span-6 space-y-6">
            {/* Filter Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-border rounded-2xl p-4 shadow-lg"
            >
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedFilter('trending')}
                    className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                      selectedFilter === 'trending'
                        ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                        : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                    }`}
                  >
                    <Flame className="w-4 h-4 inline mr-1" />
                    Trending
                  </button>
                  <button
                    onClick={() => setSelectedFilter('recent')}
                    className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                      selectedFilter === 'recent'
                        ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                        : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                    }`}
                  >
                    <Clock className="w-4 h-4 inline mr-1" />
                    Recent
                  </button>
                  <button
                    onClick={() => setSelectedFilter('top')}
                    className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                      selectedFilter === 'top'
                        ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                        : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                    }`}
                  >
                    <Star className="w-4 h-4 inline mr-1" />
                    Top
                  </button>
                  <button
                    onClick={() => setSelectedFilter('unanswered')}
                    className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                      selectedFilter === 'unanswered'
                        ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                        : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 inline mr-1" />
                    Unanswered
                  </button>
                </div>
                <button
                  onClick={() => setShowCreatePost(true)}
                  className="px-6 py-2 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Create Post
                </button>
              </div>
            </motion.div>

            {/* Create Post Modal */}
            <AnimatePresence>
              {showCreatePost && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                  onClick={() => setShowCreatePost(false)}
                >
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-card border border-border rounded-2xl p-6 max-w-2xl w-full shadow-2xl"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-bold">Create New Post</h3>
                      <button
                        onClick={() => setShowCreatePost(false)}
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <input
                          type="text"
                          value={newPostTitle}
                          onChange={(e) => setNewPostTitle(e.target.value)}
                          placeholder="Post title..."
                          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 font-semibold"
                        />
                      </div>
                      <div>
                        <textarea
                          value={newPostContent}
                          onChange={(e) => setNewPostContent(e.target.value)}
                          placeholder="Share your thoughts, questions, or ideas..."
                          rows={6}
                          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                        />
                      </div>

                      {/* Post Type & Category */}
                      <div className="grid grid-cols-2 gap-4">
                        <select className="px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500">
                          <option>Discussion</option>
                          <option>Question</option>
                          <option>Announcement</option>
                          <option>Poll</option>
                        </select>
                        <select className="px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500">
                          <option>Select Category</option>
                          <option>Development</option>
                          <option>Design</option>
                          <option>Data Science</option>
                          <option>Marketing</option>
                        </select>
                      </div>

                      {/* Media Options */}
                      <div className="flex items-center gap-2">
                        <button className="p-3 bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-xl transition-colors">
                          <ImageIcon className="w-5 h-5 text-purple-600" />
                        </button>
                        <button className="p-3 bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-xl transition-colors">
                          <Video className="w-5 h-5 text-purple-600" />
                        </button>
                        <button className="p-3 bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-xl transition-colors">
                          <LinkIcon className="w-5 h-5 text-purple-600" />
                        </button>
                        <button className="p-3 bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-xl transition-colors">
                          <Smile className="w-5 h-5 text-purple-600" />
                        </button>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-3 pt-4">
                        <button
                          onClick={handleCreatePost}
                          className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                        >
                          <Send className="w-5 h-5" />
                          Publish Post
                        </button>
                        <button
                          onClick={() => setShowCreatePost(false)}
                          className="px-6 py-3 bg-muted hover:bg-muted/80 rounded-xl font-semibold transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Posts Feed */}
            <div className="space-y-4">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-card border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all ${
                    post.isPinned ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-900/10' : 'border-border'
                  }`}
                >
                  {/* Pinned Badge */}
                  {post.isPinned && (
                    <div className="flex items-center gap-2 mb-4 text-amber-600 dark:text-amber-400">
                      <Crown className="w-4 h-4 fill-current" />
                      <span className="text-sm font-semibold">Pinned Post</span>
                    </div>
                  )}

                  {/* Author Info */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      {post.author.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold">{post.author.name}</span>
                        {post.author.isVerified && (
                          <CheckCircle2 className="w-4 h-4 text-blue-500 fill-current" />
                        )}
                        <span className="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded text-xs font-semibold">
                          {post.author.role}
                        </span>
                        <span className="text-sm text-muted-foreground">• {post.timeAgo}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg text-xs font-semibold">
                          {post.category}
                        </span>
                        <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${
                          post.type === 'question' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' :
                          post.type === 'announcement' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' :
                          'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                        }`}>
                          {post.type}
                        </span>
                      </div>
                    </div>
                    <div className="relative">
                      <button
                        onClick={(e) => { e.stopPropagation(); setOpenPostMenu(openPostMenu === post.id ? null : post.id); }}
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                      >
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                      <AnimatePresence>
                        {openPostMenu === post.id && (
                          <>
                            <div className="fixed inset-0 z-10" onClick={() => setOpenPostMenu(null)} />
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95, y: -8 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95, y: -8 }}
                              transition={{ duration: 0.15 }}
                              className="absolute right-0 top-10 z-20 w-52 bg-background border border-border rounded-xl shadow-xl overflow-hidden"
                            >
                              <button
                                onClick={() => { setOpenPostMenu(null); }}
                                className="flex items-center gap-3 w-full px-4 py-3 text-sm hover:bg-muted transition-colors text-left"
                              >
                                <Edit className="w-4 h-4 text-muted-foreground" />
                                <span>Edit Post</span>
                              </button>
                              <button
                                onClick={() => { setOpenPostMenu(null); }}
                                className="flex items-center gap-3 w-full px-4 py-3 text-sm hover:bg-muted transition-colors text-left"
                              >
                                <PinIcon className="w-4 h-4 text-muted-foreground" />
                                <span>{post.isPinned ? 'Unpin Post' : 'Pin Post'}</span>
                              </button>
                              <button
                                onClick={() => { setOpenPostMenu(null); }}
                                className="flex items-center gap-3 w-full px-4 py-3 text-sm hover:bg-muted transition-colors text-left"
                              >
                                <Copy className="w-4 h-4 text-muted-foreground" />
                                <span>Copy Link</span>
                              </button>
                              <button
                                onClick={() => { setOpenPostMenu(null); }}
                                className="flex items-center gap-3 w-full px-4 py-3 text-sm hover:bg-muted transition-colors text-left"
                              >
                                <BellOff className="w-4 h-4 text-muted-foreground" />
                                <span>Mute Notifications</span>
                              </button>
                              <div className="border-t border-border" />
                              <button
                                onClick={() => { setOpenPostMenu(null); }}
                                className="flex items-center gap-3 w-full px-4 py-3 text-sm hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 transition-colors text-left"
                              >
                                <Flag className="w-4 h-4" />
                                <span>Report Post</span>
                              </button>
                              <button
                                onClick={() => { setOpenPostMenu(null); }}
                                className="flex items-center gap-3 w-full px-4 py-3 text-sm hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 transition-colors text-left"
                              >
                                <Trash2 className="w-4 h-4" />
                                <span>Delete Post</span>
                              </button>
                            </motion.div>
                          </>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Content */}
                  <Link to={`/community/post/${post.id}`} className="block mb-4 group">
                    <h3 className="font-bold text-xl mb-2 group-hover:text-purple-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground line-clamp-2">{post.content}</p>
                  </Link>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <button
                        key={tag}
                        className="px-3 py-1 bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-lg text-sm font-medium transition-colors"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>

                  {/* Stats & Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-6">
                      <button
                        onClick={() => handleLikePost(post.id)}
                        className={`flex items-center gap-2 transition-all hover:scale-110 ${
                          post.isLiked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
                        }`}
                      >
                        <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                        <span className="font-semibold">{post.likes}</span>
                      </button>
                      <Link
                        to={`/community/post/${post.id}`}
                        className="flex items-center gap-2 text-muted-foreground hover:text-purple-600 transition-all hover:scale-110"
                      >
                        <MessageSquare className="w-5 h-5" />
                        <span className="font-semibold">{post.replies}</span>
                      </Link>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Eye className="w-5 h-5" />
                        <span className="font-semibold">{post.views}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleSavePost(post.id)}
                        className={`p-2 rounded-lg transition-all hover:scale-110 ${
                          post.isSaved
                            ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600'
                            : 'hover:bg-muted'
                        }`}
                      >
                        <Bookmark className={`w-5 h-5 ${post.isSaved ? 'fill-current' : ''}`} />
                      </button>
                      <button className="p-2 hover:bg-muted rounded-lg transition-all hover:scale-110">
                        <Share2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Empty State */}
            {filteredPosts.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-card border border-border rounded-2xl p-12 shadow-lg text-center"
              >
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold mb-2">No Posts Found</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  {searchQuery ? (
                    <>
                      No posts match your search for <span className="font-semibold text-purple-600">\"{searchQuery}\"</span>. Try different keywords or browse all posts.
                    </>
                  ) : (
                    "There are no posts in this category yet. Be the first to start a discussion!"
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
                    onClick={() => setShowCreatePost(true)}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    Create Post
                  </button>
                </div>
              </motion.div>
            )}

            {/* Load More */}
            {filteredPosts.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all">
                  Load More Posts
                </button>
              </motion.div>
            )}
          </div>

          {/* Right Sidebar - Leaderboard & Trending */}
          <div className="lg:col-span-3 space-y-6">
            {/* Leaderboard */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-lg"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-600" />
                  Leaderboard
                </h3>
                <Link to="/achievements" className="text-sm text-purple-600 hover:underline">
                  View All
                </Link>
              </div>

              <div className="space-y-4">
                {leaderboard.map((user) => (
                  <motion.div
                    key={user.rank}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center gap-3 p-3 bg-gradient-to-r from-purple-50 to-amber-50 dark:from-purple-900/20 dark:to-amber-900/20 rounded-xl border border-purple-200 dark:border-purple-800"
                  >
                    <div className="text-2xl">{user.badge}</div>
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                      {user.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold truncate">{user.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {user.points.toLocaleString()} points
                      </div>
                    </div>
                    <div className="text-lg font-bold text-purple-600">#{user.rank}</div>
                  </motion.div>
                ))}
              </div>

              <Link
                to="/achievements"
                className="block mt-4 px-4 py-2 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold text-center hover:shadow-lg transition-all"
              >
                View Full Leaderboard
              </Link>
            </motion.div>

            {/* Trending Topics */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Flame className="w-5 h-5 text-red-500" />
                Trending Topics
              </h3>
              <div className="space-y-3">
                {[
                  { tag: 'React', posts: 234, trend: '+12%' },
                  { tag: 'AI & ML', posts: 189, trend: '+25%' },
                  { tag: 'Design Systems', posts: 156, trend: '+8%' },
                  { tag: 'Web3', posts: 143, trend: '+18%' },
                  { tag: 'Node.js', posts: 128, trend: '+5%' },
                ].map((topic, index) => (
                  <button
                    key={topic.tag}
                    className="w-full flex items-center justify-between p-3 bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-xl transition-all group"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-purple-600">#{index + 1}</span>
                      <div className="text-left">
                        <div className="font-semibold group-hover:text-purple-600 transition-colors">
                          {topic.tag}
                        </div>
                        <div className="text-xs text-muted-foreground">{topic.posts} posts</div>
                      </div>
                    </div>
                    <div className="text-green-500 font-semibold text-sm">{topic.trend}</div>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Popular Tags */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-lg font-bold mb-4">Popular Tags</h3>
              <div className="flex flex-wrap gap-2">
                {['React', 'JavaScript', 'Python', 'Design', 'ML', 'CSS', 'Node.js', 'UI/UX', 'TypeScript', 'Vue'].map((tag) => (
                  <button
                    key={tag}
                    className="px-3 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors text-sm font-medium"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}