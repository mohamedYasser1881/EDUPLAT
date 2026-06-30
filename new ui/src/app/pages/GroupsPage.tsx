import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  Search,
  Filter,
  Plus,
  TrendingUp,
  Star,
  Lock,
  Globe,
  MessageSquare,
  Calendar,
  Award,
  Crown,
  CheckCircle2,
  UserPlus,
  MoreHorizontal,
  Hash,
  Activity,
  Target,
  Zap,
  Heart,
  BookOpen,
  Code,
  Palette,
  BarChart3,
  Briefcase,
  Rocket,
  Coffee,
  Music,
  Camera,
  Gamepad2,
  X
} from 'lucide-react';
import { Link } from 'react-router';

type GroupCategory = 'all' | 'development' | 'design' | 'data-science' | 'business' | 'marketing' | 'creative' | 'lifestyle';
type GroupPrivacy = 'all' | 'public' | 'private';
type GroupFilter = 'recommended' | 'popular' | 'new' | 'my-groups';

interface Group {
  id: number;
  name: string;
  description: string;
  category: GroupCategory;
  icon: string;
  coverColor: string;
  members: number;
  posts: number;
  isPrivate: boolean;
  isVerified: boolean;
  isMember?: boolean;
  isPopular?: boolean;
  isNew?: boolean;
  tags: string[];
  admin: {
    name: string;
    avatar: string;
  };
  recentActivity: string;
  weeklyActivity: number;
}

export function GroupsPage() {
  const [selectedCategory, setSelectedCategory] = useState<GroupCategory>('all');
  const [selectedPrivacy, setSelectedPrivacy] = useState<GroupPrivacy>('all');
  const [selectedFilter, setSelectedFilter] = useState<GroupFilter>('recommended');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const groups: Group[] = [
    {
      id: 1,
      name: 'React Developers Elite',
      description: 'Advanced React patterns, performance optimization, and best practices. Join thousands of React developers sharing knowledge and building amazing apps.',
      category: 'development',
      icon: '⚛️',
      coverColor: 'from-blue-500 to-cyan-500',
      members: 3450,
      posts: 1240,
      isPrivate: false,
      isVerified: true,
      isMember: true,
      isPopular: true,
      isNew: false,
      tags: ['React', 'JavaScript', 'Frontend', 'Hooks'],
      admin: { name: 'Sarah Johnson', avatar: 'SJ' },
      recentActivity: '5 new posts today',
      weeklyActivity: 95,
    },
    {
      id: 2,
      name: 'UI/UX Designers Hub',
      description: 'A creative space for designers to share work, get feedback, and discuss the latest design trends and tools.',
      category: 'design',
      icon: '🎨',
      coverColor: 'from-pink-500 to-rose-500',
      members: 2890,
      posts: 980,
      isPrivate: false,
      isVerified: true,
      isMember: false,
      isPopular: true,
      isNew: false,
      tags: ['UI/UX', 'Figma', 'Design Systems', 'Prototyping'],
      admin: { name: 'Emily Davis', avatar: 'ED' },
      recentActivity: '12 new posts today',
      weeklyActivity: 88,
    },
    {
      id: 3,
      name: 'Data Science Masters',
      description: 'Machine learning, data analysis, and AI discussions. Share projects, ask questions, and learn from data science experts.',
      category: 'data-science',
      icon: '📊',
      coverColor: 'from-green-500 to-emerald-500',
      members: 2340,
      posts: 756,
      isPrivate: false,
      isVerified: true,
      isMember: true,
      isPopular: false,
      isNew: false,
      tags: ['ML', 'Python', 'Data Analysis', 'AI'],
      admin: { name: 'David Lee', avatar: 'DL' },
      recentActivity: '8 new posts today',
      weeklyActivity: 78,
    },
    {
      id: 4,
      name: 'Product Management Pro',
      description: 'Product managers unite! Discuss roadmaps, strategy, user research, and everything product management.',
      category: 'business',
      icon: '📱',
      coverColor: 'from-purple-500 to-indigo-500',
      members: 1890,
      posts: 642,
      isPrivate: true,
      isVerified: true,
      isMember: false,
      isPopular: false,
      isNew: false,
      tags: ['Product', 'Strategy', 'Agile', 'Roadmap'],
      admin: { name: 'Lisa Anderson', avatar: 'LA' },
      recentActivity: '3 new posts today',
      weeklyActivity: 72,
    },
    {
      id: 5,
      name: 'Marketing Wizards',
      description: 'Digital marketing strategies, SEO, content marketing, and growth hacking. Let\'s grow together!',
      category: 'marketing',
      icon: '📈',
      coverColor: 'from-amber-500 to-orange-500',
      members: 1560,
      posts: 520,
      isPrivate: false,
      isVerified: false,
      isMember: false,
      isPopular: true,
      isNew: false,
      tags: ['Marketing', 'SEO', 'Growth', 'Content'],
      admin: { name: 'James Wilson', avatar: 'JW' },
      recentActivity: '15 new posts today',
      weeklyActivity: 92,
    },
    {
      id: 6,
      name: 'Full-Stack Engineers',
      description: 'From frontend to backend, databases to deployment. Share full-stack knowledge and solutions.',
      category: 'development',
      icon: '💻',
      coverColor: 'from-indigo-500 to-purple-500',
      members: 2120,
      posts: 890,
      isPrivate: false,
      isVerified: true,
      isMember: true,
      isPopular: false,
      isNew: false,
      tags: ['Full-Stack', 'Node.js', 'Database', 'DevOps'],
      admin: { name: 'Alex Thompson', avatar: 'AT' },
      recentActivity: '6 new posts today',
      weeklyActivity: 80,
    },
    {
      id: 7,
      name: 'Creative Writers Circle',
      description: 'A supportive community for writers of all genres. Share your work, get feedback, and improve your craft.',
      category: 'creative',
      icon: '✍️',
      coverColor: 'from-teal-500 to-cyan-500',
      members: 1340,
      posts: 450,
      isPrivate: false,
      isVerified: false,
      isMember: false,
      isPopular: false,
      isNew: true,
      tags: ['Writing', 'Creative', 'Fiction', 'Blogging'],
      admin: { name: 'Sophie Brown', avatar: 'SB' },
      recentActivity: '4 new posts today',
      weeklyActivity: 68,
    },
    {
      id: 8,
      name: 'Startup Founders Network',
      description: 'Connect with fellow entrepreneurs, share experiences, and get advice on building successful startups.',
      category: 'business',
      icon: '🚀',
      coverColor: 'from-red-500 to-pink-500',
      members: 980,
      posts: 340,
      isPrivate: true,
      isVerified: true,
      isMember: false,
      isPopular: false,
      isNew: true,
      tags: ['Startup', 'Entrepreneurship', 'Funding', 'Growth'],
      admin: { name: 'Michael Chen', avatar: 'MC' },
      recentActivity: '7 new posts today',
      weeklyActivity: 85,
    },
    {
      id: 9,
      name: 'Photography Enthusiasts',
      description: 'Share your photos, learn techniques, and discuss gear. From beginners to professionals.',
      category: 'creative',
      icon: '📷',
      coverColor: 'from-gray-600 to-gray-800',
      members: 1670,
      posts: 780,
      isPrivate: false,
      isVerified: false,
      isMember: true,
      isPopular: false,
      isNew: false,
      tags: ['Photography', 'Camera', 'Editing', 'Portraits'],
      admin: { name: 'Maria Garcia', avatar: 'MG' },
      recentActivity: '10 new posts today',
      weeklyActivity: 76,
    },
    {
      id: 10,
      name: 'Web3 & Blockchain',
      description: 'Explore the future of web with blockchain, crypto, NFTs, and decentralized applications.',
      category: 'development',
      icon: '🔗',
      coverColor: 'from-yellow-500 to-amber-600',
      members: 2540,
      posts: 920,
      isPrivate: false,
      isVerified: true,
      isMember: false,
      isPopular: true,
      isNew: true,
      tags: ['Web3', 'Blockchain', 'Crypto', 'NFT'],
      admin: { name: 'John Smith', avatar: 'JS' },
      recentActivity: '18 new posts today',
      weeklyActivity: 98,
    },
    {
      id: 11,
      name: 'Game Developers Guild',
      description: 'Indie game developers and hobbyists. Share your projects, get feedback, and collaborate.',
      category: 'development',
      icon: '🎮',
      coverColor: 'from-violet-500 to-purple-600',
      members: 1450,
      posts: 560,
      isPrivate: false,
      isVerified: true,
      isMember: false,
      isPopular: false,
      isNew: false,
      tags: ['GameDev', 'Unity', 'Unreal', 'Indie'],
      admin: { name: 'Chris Taylor', avatar: 'CT' },
      recentActivity: '9 new posts today',
      weeklyActivity: 73,
    },
    {
      id: 12,
      name: 'Coffee & Productivity',
      description: 'Discuss productivity tips, time management, and yes - the best coffee to fuel your work!',
      category: 'lifestyle',
      icon: '☕',
      coverColor: 'from-amber-700 to-brown-600',
      members: 1120,
      posts: 380,
      isPrivate: false,
      isVerified: false,
      isMember: true,
      isPopular: false,
      isNew: false,
      tags: ['Productivity', 'Coffee', 'Lifestyle', 'Tips'],
      admin: { name: 'Anna Wilson', avatar: 'AW' },
      recentActivity: '5 new posts today',
      weeklyActivity: 65,
    },
  ];

  const categories = [
    { id: 'all', name: 'All Categories', icon: Globe, count: 12 },
    { id: 'development', name: 'Development', icon: Code, count: 4 },
    { id: 'design', name: 'Design', icon: Palette, count: 1 },
    { id: 'data-science', name: 'Data Science', icon: BarChart3, count: 1 },
    { id: 'business', name: 'Business', icon: Briefcase, count: 2 },
    { id: 'marketing', name: 'Marketing', icon: TrendingUp, count: 1 },
    { id: 'creative', name: 'Creative', icon: Camera, count: 2 },
    { id: 'lifestyle', name: 'Lifestyle', icon: Coffee, count: 1 },
  ];

  const handleJoinGroup = (groupId: number) => {
    console.log('Joining group:', groupId);
  };

  const handleLeaveGroup = (groupId: number) => {
    console.log('Leaving group:', groupId);
  };

  const filteredGroups = groups.filter((group) => {
    if (selectedCategory !== 'all' && group.category !== selectedCategory) return false;
    if (selectedPrivacy === 'public' && group.isPrivate) return false;
    if (selectedPrivacy === 'private' && !group.isPrivate) return false;
    if (selectedFilter === 'my-groups' && !group.isMember) return false;
    
    // Enhanced search - search in name, description, tags, category
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesName = group.name.toLowerCase().includes(query);
      const matchesDescription = group.description.toLowerCase().includes(query);
      const matchesTags = group.tags.some(tag => tag.toLowerCase().includes(query));
      const matchesCategory = group.category.toLowerCase().includes(query);
      
      if (!matchesName && !matchesDescription && !matchesTags && !matchesCategory) {
        return false;
      }
    }
    
    return true;
  });

  const myGroups = groups.filter((g) => g.isMember);
  const popularGroups = groups.filter((g) => g.isPopular).slice(0, 3);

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
              <span className="text-sm font-semibold">Community Groups</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Find Your Community
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8">
              Join groups of like-minded learners, share knowledge, and grow together
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-300" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search groups by name or topic..."
                  className="w-full pl-12 pr-4 py-4 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md text-foreground rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-2xl"
                />
              </div>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/20 backdrop-blur-md p-4 rounded-xl text-center"
            >
              <Users className="w-8 h-8 mx-auto mb-2" />
              <div className="text-3xl font-bold mb-1">250+</div>
              <div className="text-sm text-white/80">Active Groups</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/20 backdrop-blur-md p-4 rounded-xl text-center"
            >
              <MessageSquare className="w-8 h-8 mx-auto mb-2" />
              <div className="text-3xl font-bold mb-1">45K</div>
              <div className="text-sm text-white/80">Discussions</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/20 backdrop-blur-md p-4 rounded-xl text-center"
            >
              <Activity className="w-8 h-8 mx-auto mb-2" />
              <div className="text-3xl font-bold mb-1">890</div>
              <div className="text-sm text-white/80">Daily Posts</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/20 backdrop-blur-md p-4 rounded-xl text-center"
            >
              <Star className="w-8 h-8 mx-auto mb-2" />
              <div className="text-3xl font-bold mb-1">12K</div>
              <div className="text-sm text-white/80">Members</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Filters */}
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
                {categories.map((category) => {
                  const CategoryIcon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id as GroupCategory)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                        selectedCategory === category.id
                          ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                          : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <CategoryIcon className="w-5 h-5" />
                        <span className="font-medium text-sm">{category.name}</span>
                      </div>
                      <span className="text-xs opacity-80">{category.count}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Privacy Filter */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-lg font-bold mb-4">Privacy</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedPrivacy('all')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    selectedPrivacy === 'all'
                      ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                      : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                  }`}
                >
                  <Globe className="w-5 h-5" />
                  <span className="font-medium">All Groups</span>
                </button>
                <button
                  onClick={() => setSelectedPrivacy('public')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    selectedPrivacy === 'public'
                      ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                      : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                  }`}
                >
                  <Globe className="w-5 h-5" />
                  <span className="font-medium">Public</span>
                </button>
                <button
                  onClick={() => setSelectedPrivacy('private')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    selectedPrivacy === 'private'
                      ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                      : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                  }`}
                >
                  <Lock className="w-5 h-5" />
                  <span className="font-medium">Private</span>
                </button>
              </div>
            </motion.div>

            {/* My Groups */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                My Groups ({myGroups.length})
              </h3>
              <div className="space-y-3">
                {myGroups.slice(0, 4).map((group) => (
                  <Link
                    key={group.id}
                    to={`/community/group/${group.id}`}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors"
                  >
                    <div className="text-2xl">{group.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm truncate">{group.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {group.members.toLocaleString()} members
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              {myGroups.length > 4 && (
                <button className="w-full mt-3 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl text-sm font-semibold hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors">
                  View All My Groups
                </button>
              )}
            </motion.div>

            {/* Create Group CTA */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-purple-600 via-purple-700 to-amber-600 text-white rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-lg font-bold mb-2">Create Your Group</h3>
              <p className="text-sm text-white/90 mb-4">
                Build your own community and connect with people who share your interests
              </p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="w-full px-4 py-3 bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Create New Group
              </button>
            </motion.div>
          </div>

          {/* Main Content - Groups List */}
          <div className="lg:col-span-9 space-y-6">
            {/* Filter Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-border rounded-2xl p-4 shadow-lg"
            >
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedFilter('recommended')}
                    className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                      selectedFilter === 'recommended'
                        ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                        : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                    }`}
                  >
                    <Star className="w-4 h-4 inline mr-1" />
                    Recommended
                  </button>
                  <button
                    onClick={() => setSelectedFilter('popular')}
                    className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                      selectedFilter === 'popular'
                        ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                        : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                    }`}
                  >
                    <TrendingUp className="w-4 h-4 inline mr-1" />
                    Popular
                  </button>
                  <button
                    onClick={() => setSelectedFilter('new')}
                    className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                      selectedFilter === 'new'
                        ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                        : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                    }`}
                  >
                    <Zap className="w-4 h-4 inline mr-1" />
                    New
                  </button>
                  <button
                    onClick={() => setSelectedFilter('my-groups')}
                    className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                      selectedFilter === 'my-groups'
                        ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                        : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 inline mr-1" />
                    My Groups
                  </button>
                </div>
                <div className="text-sm text-muted-foreground">
                  {filteredGroups.length} groups found
                </div>
              </div>
            </motion.div>

            {/* Popular Groups Highlight */}
            {selectedFilter === 'recommended' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-purple-600 via-purple-700 to-amber-600 rounded-2xl p-6 text-white shadow-lg"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-6 h-6" />
                  <h2 className="text-2xl font-bold">My Groups</h2>
                </div>
                
                {myGroups.length > 0 ? (
                  <div className="grid md:grid-cols-3 gap-4">
                    {myGroups.slice(0, 3).map((group) => (
                      <Link
                        key={group.id}
                        to={`/groups/${group.id}`}
                        className="bg-white/20 backdrop-blur-md rounded-xl p-4 hover:bg-white/30 transition-all"
                      >
                        <div className="text-3xl mb-2">{group.icon}</div>
                        <h3 className="font-bold mb-1">{group.name}</h3>
                        <div className="text-sm text-white/80 mb-3">
                          {group.members.toLocaleString()} members
                        </div>
                        <div className="w-full px-4 py-2 bg-white/20 text-white rounded-lg font-semibold text-center text-sm">
                          View Group
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">No Groups Yet</h3>
                    <p className="text-white/80 mb-4">
                      Join groups to connect with people who share your interests
                    </p>
                    <p className="text-sm text-white/60">
                      Your groups will appear here once you join them
                    </p>
                  </div>
                )}
              </motion.div>
            )}

            {/* Groups Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredGroups.map((group, index) => (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-card border border-border rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all group"
                >
                  {/* Cover */}
                  <div className={`h-16 bg-gradient-to-r ${group.coverColor} relative`}>
                    {group.isNew && (
                      <div className="absolute top-2 right-2 px-2 py-0.5 bg-green-500 text-white rounded-full text-xs font-bold">
                        New
                      </div>
                    )}
                    {group.isPopular && (
                      <div className="absolute top-2 left-2 px-2 py-0.5 bg-amber-500 text-white rounded-full text-xs font-bold flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        Popular
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    {/* Icon & Privacy */}
                    <div className="flex items-start justify-between mb-2">
                      <div className="text-4xl -mt-10 bg-card p-2 rounded-lg border-2 border-card shadow-md">
                        {group.icon}
                      </div>
                      <div className="flex items-center gap-1.5">
                        {group.isPrivate ? (
                          <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                        ) : (
                          <Globe className="w-3.5 h-3.5 text-muted-foreground" />
                        )}
                        {group.isVerified && (
                          <CheckCircle2 className="w-4 h-4 text-blue-500 fill-current" />
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-base mb-1.5 group-hover:text-purple-600 transition-colors line-clamp-1">
                      {group.name}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-xs mb-3 line-clamp-2">
                      {group.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {group.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded text-xs font-medium"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 mb-3 pb-3 border-b border-border">
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-0.5 text-purple-600 mb-0.5">
                          <Users className="w-3.5 h-3.5" />
                        </div>
                        <div className="font-bold text-xs">{(group.members / 1000).toFixed(1)}k</div>
                        <div className="text-[10px] text-muted-foreground">Members</div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-0.5 text-purple-600 mb-0.5">
                          <MessageSquare className="w-3.5 h-3.5" />
                        </div>
                        <div className="font-bold text-xs">{group.posts}</div>
                        <div className="text-[10px] text-muted-foreground">Posts</div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-0.5 text-purple-600 mb-0.5">
                          <Activity className="w-3.5 h-3.5" />
                        </div>
                        <div className="font-bold text-xs">{group.weeklyActivity}%</div>
                        <div className="text-[10px] text-muted-foreground">Active</div>
                      </div>
                    </div>

                    {/* Admin */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-[10px]">
                        {group.admin.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] text-muted-foreground">Admin</div>
                        <div className="font-semibold text-xs truncate">{group.admin.name}</div>
                      </div>
                    </div>

                    {/* Action Button */}
                    {group.isMember ? (
                      <div className="flex gap-2">
                        <Link
                          to={`/groups/${group.id}`}
                          className="flex-1 px-3 py-2 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-lg font-semibold text-xs hover:shadow-lg transition-all text-center"
                        >
                          View Group
                        </Link>
                        <button
                          onClick={() => handleLeaveGroup(group.id)}
                          className="px-3 py-2 bg-muted hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-all"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleJoinGroup(group.id)}
                        className="w-full px-3 py-2 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-lg font-semibold text-xs hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-1.5"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        Join Group
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Empty State */}
            {filteredGroups.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-card border border-border rounded-2xl p-12 shadow-lg text-center"
              >
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  {searchQuery ? (
                    <Search className="w-8 h-8 text-purple-600" />
                  ) : (
                    <Users className="w-8 h-8 text-purple-600" />
                  )}
                </div>
                <h3 className="text-2xl font-bold mb-2">No Groups Found</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  {searchQuery ? (
                    <>
                      No groups match your search for <span className="font-semibold text-purple-600">\"{searchQuery}\"</span>. Try different keywords or browse all groups.
                    </>
                  ) : (
                    "Try adjusting your filters or search query to find groups"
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
                      setSelectedCategory('all');
                      setSelectedPrivacy('all');
                      setSelectedFilter('recommended');
                      setSearchQuery('');
                    }}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                  >
                    Reset All Filters
                  </button>
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="px-6 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-all flex items-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    Create Group
                  </button>
                </div>
              </motion.div>
            )}

            {/* Load More */}
            {filteredGroups.length > 0 && (
              <div className="text-center pt-8">
                <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all">
                  Load More Groups
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Group Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-border rounded-2xl p-6 max-w-2xl w-full shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Create New Group</h3>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Group Name</label>
                  <input
                    type="text"
                    placeholder="Enter group name..."
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Description</label>
                  <textarea
                    placeholder="Describe your group..."
                    rows={4}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Category</label>
                    <select className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option>Development</option>
                      <option>Design</option>
                      <option>Data Science</option>
                      <option>Business</option>
                      <option>Marketing</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Privacy</label>
                    <select className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option>Public</option>
                      <option>Private</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-4">
                  <button className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                    Create Group
                  </button>
                  <button
                    onClick={() => setShowCreateModal(false)}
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
    </div>
  );
}