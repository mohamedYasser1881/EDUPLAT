import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  MessageSquare,
  Settings,
  Bell,
  BellOff,
  Share2,
  MoreHorizontal,
  ChevronLeft,
  Search,
  Filter,
  Send,
  Image as ImageIcon,
  Smile,
  ThumbsUp,
  Heart,
  Bookmark,
  Flag,
  Globe,
  Lock,
  CheckCircle2,
  Crown,
  Star,
  Award,
  Calendar,
  Link as LinkIcon,
  MapPin,
  Activity,
  TrendingUp,
  UserPlus,
  UserMinus,
  Info,
  Hash,
  Video,
  FileText,
  Edit,
  Trash2,
  Pin,
  X,
  Plus,
  Eye,
  MessageCircle,
  AtSign,
  Zap
} from 'lucide-react';
import { Link, useParams } from 'react-router';
import { useChat } from '../contexts/ChatContext';

type TabType = 'posts' | 'members' | 'about' | 'media' | 'events' | 'chat';

interface Post {
  id: number;
  author: {
    name: string;
    avatar: string;
    role: 'admin' | 'moderator' | 'member';
  };
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  isLiked?: boolean;
  isSaved?: boolean;
  isPinned?: boolean;
  images?: string[];
  tags?: string[];
}

interface Member {
  id: number;
  name: string;
  avatar: string;
  role: 'admin' | 'moderator' | 'member';
  joinedDate: string;
  posts: number;
  reputation: number;
  isOnline?: boolean;
  bio?: string;
}

interface ChatMessage {
  id: number;
  sender: {
    name: string;
    avatar: string;
  };
  message: string;
  timestamp: string;
  isRead?: boolean;
}

export function GroupDetailsPage() {
  const { id } = useParams();
  const { openPrivateChat } = useChat();
  const [activeTab, setActiveTab] = useState<TabType>('posts');
  const [isMember, setIsMember] = useState(true);
  const [isNotificationEnabled, setIsNotificationEnabled] = useState(true);
  const [showChatInput, setShowChatInput] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState<number | null>(null);
  const [groupChatMessage, setGroupChatMessage] = useState('');

  // Mock Group Data
  const group = {
    id: Number(id) || 1,
    name: 'React Developers Elite',
    description: 'Advanced React patterns, performance optimization, and best practices. Join thousands of React developers sharing knowledge and building amazing apps together.',
    icon: '⚛️',
    coverColor: 'from-blue-500 to-cyan-500',
    members: 3450,
    posts: 1240,
    activeMembers: 234,
    isPrivate: false,
    isVerified: true,
    category: 'Development',
    created: 'January 2024',
    tags: ['React', 'JavaScript', 'Frontend', 'Web Development'],
    rules: [
      'Be respectful and constructive',
      'No spam or self-promotion',
      'Keep discussions relevant to React',
      'Help others learn and grow',
      'Share knowledge and resources'
    ],
    admin: {
      name: 'Sarah Johnson',
      avatar: 'SJ',
      bio: 'Senior Frontend Engineer @ Tech Corp'
    },
    moderators: [
      { name: 'John Doe', avatar: 'JD' },
      { name: 'Jane Smith', avatar: 'JS' }
    ],
    weeklyActivity: 95,
    location: 'Global',
    website: 'reactdevs.com'
  };

  const posts: Post[] = [
    {
      id: 1,
      author: { name: 'Sarah Johnson', avatar: 'SJ', role: 'admin' },
      content: 'Just released a comprehensive guide on React Server Components! 🚀 Check out the latest patterns and best practices. Would love to hear your thoughts and experiences!',
      timestamp: '2 hours ago',
      likes: 124,
      comments: 28,
      isLiked: true,
      isPinned: true,
      tags: ['Server Components', 'Guide'],
    },
    {
      id: 2,
      author: { name: 'Mike Chen', avatar: 'MC', role: 'moderator' },
      content: 'Quick tip: Use React.memo() wisely! Not every component needs it. Profile first, optimize later. Here\'s a great article on when to use it.',
      timestamp: '5 hours ago',
      likes: 89,
      comments: 15,
      isLiked: false,
      tags: ['Performance', 'Tips'],
    },
    {
      id: 3,
      author: { name: 'Emily Davis', avatar: 'ED', role: 'member' },
      content: 'Anyone working with React 19 beta? I\'m curious about the new use() hook and how it compares to useEffect for data fetching.',
      timestamp: '1 day ago',
      likes: 156,
      comments: 42,
      isLiked: true,
      isSaved: true,
      tags: ['React 19', 'Discussion'],
    },
    {
      id: 4,
      author: { name: 'David Lee', avatar: 'DL', role: 'member' },
      content: 'Built a custom hook for handling complex form state! Sharing the code on GitHub. Feedback welcome! 💪',
      timestamp: '2 days ago',
      likes: 203,
      comments: 56,
      isLiked: false,
      tags: ['Hooks', 'Custom Hooks'],
    },
    {
      id: 5,
      author: { name: 'Lisa Anderson', avatar: 'LA', role: 'member' },
      content: 'Debugging React performance issues? Check out the new React DevTools Profiler features. Game changer! 🔥',
      timestamp: '3 days ago',
      likes: 178,
      comments: 34,
      isLiked: true,
      tags: ['DevTools', 'Performance'],
    }
  ];

  const members: Member[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      avatar: 'SJ',
      role: 'admin',
      joinedDate: 'Jan 2024',
      posts: 245,
      reputation: 2450,
      isOnline: true,
      bio: 'Senior Frontend Engineer @ Tech Corp'
    },
    {
      id: 2,
      name: 'Mike Chen',
      avatar: 'MC',
      role: 'moderator',
      joinedDate: 'Jan 2024',
      posts: 189,
      reputation: 1890,
      isOnline: true,
      bio: 'React enthusiast & OSS contributor'
    },
    {
      id: 3,
      name: 'Emily Davis',
      avatar: 'ED',
      role: 'member',
      joinedDate: 'Feb 2024',
      posts: 156,
      reputation: 1560,
      isOnline: false,
      bio: 'Full-stack developer learning React'
    },
    {
      id: 4,
      name: 'David Lee',
      avatar: 'DL',
      role: 'member',
      joinedDate: 'Feb 2024',
      posts: 134,
      reputation: 1340,
      isOnline: true,
      bio: 'Building cool stuff with React & TypeScript'
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      avatar: 'LA',
      role: 'member',
      joinedDate: 'Mar 2024',
      posts: 98,
      reputation: 980,
      isOnline: false,
      bio: 'UI/UX Designer who codes'
    },
    {
      id: 6,
      name: 'Alex Thompson',
      avatar: 'AT',
      role: 'member',
      joinedDate: 'Mar 2024',
      posts: 67,
      reputation: 670,
      isOnline: true,
      bio: 'React Native developer'
    }
  ];

  // Group Chat Messages
  const groupChatMessages: ChatMessage[] = [
    {
      id: 1,
      sender: { name: 'Sarah Johnson', avatar: 'SJ' },
      message: 'Hey everyone! Welcome to our group chat. Feel free to ask questions and share your React knowledge! 🚀',
      timestamp: '10:30 AM',
    },
    {
      id: 2,
      sender: { name: 'Mike Chen', avatar: 'MC' },
      message: 'Thanks Sarah! Excited to be part of this community. Does anyone have experience with React Server Components?',
      timestamp: '10:35 AM',
    },
    {
      id: 3,
      sender: { name: 'Emily Davis', avatar: 'ED' },
      message: 'I\'ve been working with them for a few months now. They\'re really powerful once you understand the rendering patterns!',
      timestamp: '10:38 AM',
    },
    {
      id: 4,
      sender: { name: 'David Lee', avatar: 'DL' },
      message: 'Quick question: What\'s the best state management solution for a large React app in 2024?',
      timestamp: '11:15 AM',
    },
    {
      id: 5,
      sender: { name: 'Lisa Anderson', avatar: 'LA' },
      message: 'I\'d recommend Zustand for most cases. It\'s lightweight and has great TypeScript support!',
      timestamp: '11:20 AM',
    },
    {
      id: 6,
      sender: { name: 'Alex Thompson', avatar: 'AT' },
      message: 'Has anyone tried the new React DevTools Profiler? The performance insights are amazing! 🔥',
      timestamp: '11:45 AM',
    },
    {
      id: 7,
      sender: { name: 'Sarah Johnson', avatar: 'SJ' },
      message: 'Yes! I just wrote a blog post about it. Will share the link in the posts section.',
      timestamp: '12:00 PM',
    },
    {
      id: 8,
      sender: { name: 'Mike Chen', avatar: 'MC' },
      message: 'Don\'t forget to join our weekly code review sessions every Friday at 3 PM! 📅',
      timestamp: '12:30 PM',
    },
    {
      id: 9,
      sender: { name: 'Emily Davis', avatar: 'ED' },
      message: 'I\'m working on a custom hook for form validation. Anyone interested in collaborating?',
      timestamp: '1:15 PM',
    },
    {
      id: 10,
      sender: { name: 'David Lee', avatar: 'DL' },
      message: 'Count me in! I love building reusable hooks. Let\'s connect!',
      timestamp: '1:20 PM',
    }
  ];

  const handleJoinLeave = () => {
    setIsMember(!isMember);
  };

  const handleLikePost = (postId: number) => {
    console.log('Liked post:', postId);
  };

  const handleSavePost = (postId: number) => {
    console.log('Saved post:', postId);
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return <span className="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded text-xs font-bold flex items-center gap-1"><Crown className="w-3 h-3" />Admin</span>;
      case 'moderator':
        return <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded text-xs font-bold flex items-center gap-1"><Star className="w-3 h-3" />Mod</span>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50/30 dark:from-purple-950/20 via-background to-amber-50/30 dark:to-amber-950/20">
      {/* Header */}
      <div className={`bg-gradient-to-r ${group.coverColor} text-white`}>
        {/* Cover */}
        <div className="relative h-48 overflow-hidden">
          <div className="absolute inset-0 bg-black/20" />
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"
          />
          
          {/* Back Button */}
          <Link
            to="/groups"
            className="absolute top-4 left-4 px-4 py-2 bg-black/30 backdrop-blur-md rounded-lg hover:bg-black/40 transition-all flex items-center gap-2"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Groups
          </Link>

          {/* Actions */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              onClick={() => setIsNotificationEnabled(!isNotificationEnabled)}
              className="p-2 bg-black/30 backdrop-blur-md rounded-lg hover:bg-black/40 transition-all"
            >
              {isNotificationEnabled ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setShowShareModal(true)}
              className="p-2 bg-black/30 backdrop-blur-md rounded-lg hover:bg-black/40 transition-all"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button className="p-2 bg-black/30 backdrop-blur-md rounded-lg hover:bg-black/40 transition-all">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Group Info */}
        <div className="max-w-7xl mx-auto px-4 pb-6">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-4 -mt-16">
            {/* Icon */}
            <div className="text-6xl bg-card p-4 rounded-2xl border-4 border-card shadow-2xl">
              {group.icon}
            </div>

            {/* Info */}
            <div className="flex-1 md:pb-2">
              <div className="flex items-start gap-3 mb-2">
                <h1 className="text-3xl md:text-4xl font-bold">{group.name}</h1>
                {group.isVerified && <CheckCircle2 className="w-8 h-8 fill-current flex-shrink-0" />}
                {group.isPrivate ? <Lock className="w-6 h-6" /> : <Globe className="w-6 h-6" />}
              </div>
              <p className="text-white/90 mb-3 max-w-3xl">{group.description}</p>
              
              {/* Stats */}
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span className="font-semibold">{group.members.toLocaleString()}</span> members
                </div>
                <div className="flex items-center gap-1">
                  <MessageSquare className="w-4 h-4" />
                  <span className="font-semibold">{group.posts.toLocaleString()}</span> posts
                </div>
                <div className="flex items-center gap-1">
                  <Activity className="w-4 h-4" />
                  <span className="font-semibold">{group.activeMembers}</span> active now
                </div>
                <div className="flex items-center gap-1">
                  <Hash className="w-4 h-4" />
                  {group.category}
                </div>
              </div>
            </div>

            {/* Join/Leave Button */}
            <div className="flex items-center gap-2 md:pb-2">
              {isMember ? (
                <>
                  <button
                    onClick={handleJoinLeave}
                    className="px-6 py-3 bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-xl font-semibold transition-all flex items-center gap-2"
                  >
                    <UserMinus className="w-5 h-5" />
                    Leave Group
                  </button>
                  <button className="px-6 py-3 bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-xl font-semibold transition-all">
                    <Settings className="w-5 h-5" />
                  </button>
                </>
              ) : (
                <button
                  onClick={handleJoinLeave}
                  className="px-8 py-3 bg-white text-purple-700 hover:bg-white/90 rounded-xl font-semibold transition-all flex items-center gap-2 shadow-lg"
                >
                  <UserPlus className="w-5 h-5" />
                  Join Group
                </button>
              )}
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {group.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-card border-b border-border sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 overflow-x-auto">
            
            <button
              onClick={() => setActiveTab('members')}
              className={`px-6 py-4 font-semibold border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'members'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Users className="w-4 h-4 inline mr-2" />
              Members ({group.members})
            </button>
            
            
            
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-6 py-4 font-semibold border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'chat'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <MessageCircle className="w-4 h-4 inline mr-2" />
              Chat
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            {/* Group Stats */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-lg font-bold mb-4">Group Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Created</span>
                  <span className="font-semibold">{group.created}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Category</span>
                  <span className="font-semibold">{group.category}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Activity</span>
                  <span className="font-semibold text-green-600">{group.weeklyActivity}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Location</span>
                  <span className="font-semibold">{group.location}</span>
                </div>
              </div>
            </motion.div>

            {/* Admin */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Crown className="w-5 h-5 text-purple-600" />
                Admin
              </h3>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-purple-50 dark:bg-purple-900/20">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                  {group.admin.avatar}
                </div>
                <div>
                  <div className="font-semibold">{group.admin.name}</div>
                  <div className="text-xs text-muted-foreground">{group.admin.bio}</div>
                </div>
              </div>

              {group.moderators.length > 0 && (
                <>
                  
                  
                </>
              )}
            </motion.div>

            {/* Quick Links */}
            
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              {/* Posts Tab */}
              {activeTab === 'posts' && (
                <motion.div
                  key="posts"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  {/* Create Post */}
                  {isMember && (
                    <div className="bg-card border border-border rounded-2xl p-6 shadow-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          YU
                        </div>
                        <button
                          onClick={() => setShowChatInput(!showChatInput)}
                          className="flex-1 px-4 py-3 bg-muted rounded-xl text-left text-muted-foreground hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all"
                        >
                          Share your thoughts with the group...
                        </button>
                      </div>
                      
                      {showChatInput && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="space-y-3"
                        >
                          <textarea
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Write your post..."
                            rows={4}
                            className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                          />
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <button className="p-2 hover:bg-muted rounded-lg transition-all">
                                <ImageIcon className="w-5 h-5 text-muted-foreground" />
                              </button>
                              <button className="p-2 hover:bg-muted rounded-lg transition-all">
                                <Video className="w-5 h-5 text-muted-foreground" />
                              </button>
                              <button className="p-2 hover:bg-muted rounded-lg transition-all">
                                <Smile className="w-5 h-5 text-muted-foreground" />
                              </button>
                              <button className="p-2 hover:bg-muted rounded-lg transition-all">
                                <Hash className="w-5 h-5 text-muted-foreground" />
                              </button>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => setShowChatInput(false)}
                                className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg font-semibold transition-all"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={handleSendMessage}
                                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2"
                              >
                                <Send className="w-4 h-4" />
                                Post
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  )}

                  {/* Filter */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold text-sm">
                        Latest
                      </button>
                      <button className="px-4 py-2 bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-xl font-semibold text-sm transition-all">
                        Popular
                      </button>
                      <button className="px-4 py-2 bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-xl font-semibold text-sm transition-all">
                        Pinned
                      </button>
                    </div>
                    <button className="p-2 hover:bg-muted rounded-lg transition-all">
                      <Filter className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Posts List */}
                  <div className="space-y-4">
                    {posts.map((post) => (
                      <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-card border border-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
                      >
                        {/* Post Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-start gap-3">
                            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                              {post.author.avatar}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold">{post.author.name}</span>
                                {getRoleBadge(post.author.role)}
                              </div>
                              <div className="text-sm text-muted-foreground">{post.timestamp}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {post.isPinned && (
                              <Pin className="w-4 h-4 text-purple-600 fill-current" />
                            )}
                            <button className="p-1 hover:bg-muted rounded-lg transition-all">
                              <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
                            </button>
                          </div>
                        </div>

                        {/* Post Content */}
                        <p className="mb-4">{post.content}</p>

                        {/* Tags */}
                        {post.tags && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {post.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded text-xs font-medium"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Post Actions */}
                        <div className="flex items-center gap-4 pt-4 border-t border-border">
                          <button
                            onClick={() => handleLikePost(post.id)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                              post.isLiked
                                ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600'
                                : 'hover:bg-muted'
                            }`}
                          >
                            <ThumbsUp className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
                            {post.likes}
                          </button>
                          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted font-semibold text-sm transition-all">
                            <MessageCircle className="w-4 h-4" />
                            {post.comments}
                          </button>
                          <button
                            onClick={() => handleSavePost(post.id)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                              post.isSaved
                                ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600'
                                : 'hover:bg-muted'
                            }`}
                          >
                            <Bookmark className={`w-4 h-4 ${post.isSaved ? 'fill-current' : ''}`} />
                          </button>
                          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted font-semibold text-sm transition-all ml-auto">
                            <Share2 className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Members Tab */}
              {activeTab === 'members' && (
                <motion.div
                  key="members"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  {/* Search */}
                  <div className="bg-card border border-border rounded-2xl p-4 shadow-lg">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search members..."
                        className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>

                  {/* Members Grid */}
                  <div className="grid md:grid-cols-2 gap-4">
                    {members.map((member) => (
                      <motion.div
                        key={member.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-card border border-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
                      >
                        <div className="flex items-start gap-4">
                          <div className="relative">
                            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                              {member.avatar}
                            </div>
                            {member.isOnline && (
                              <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-card rounded-full"></div>
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-bold">{member.name}</h3>
                              {getRoleBadge(member.role)}
                            </div>
                            {member.bio && (
                              <p className="text-sm text-muted-foreground mb-3">{member.bio}</p>
                            )}
                            <div className="grid grid-cols-3 gap-3 text-center">
                              <div>
                                <div className="font-bold text-sm">{member.posts}</div>
                                <div className="text-xs text-muted-foreground">Posts</div>
                              </div>
                              <div>
                                <div className="font-bold text-sm">{member.reputation}</div>
                                <div className="text-xs text-muted-foreground">Points</div>
                              </div>
                              <div>
                                <div className="font-bold text-sm">{member.joinedDate}</div>
                                <div className="text-xs text-muted-foreground">Joined</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 mt-4">
                              <button
                                onClick={() => openPrivateChat(member)}
                                className="flex-1 px-3 py-2 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all"
                              >
                                Message
                              </button>
                              
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* About Tab */}
              {activeTab === 'about' && (
                <motion.div
                  key="about"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  {/* Description */}
                  <div className="bg-card border border-border rounded-2xl p-6 shadow-lg">
                    <h3 className="text-xl font-bold mb-4">About This Group</h3>
                    <p className="text-muted-foreground leading-relaxed">{group.description}</p>
                  </div>

                  {/* Rules */}
                  <div className="bg-card border border-border rounded-2xl p-6 shadow-lg">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-purple-600" />
                      Group Rules
                    </h3>
                    <div className="space-y-3">
                      {group.rules.map((rule, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                            {index + 1}
                          </div>
                          <p className="text-muted-foreground">{rule}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Activity Chart */}
                  <div className="bg-card border border-border rounded-2xl p-6 shadow-lg">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-purple-600" />
                      Activity Overview
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                        <div className="text-2xl font-bold text-purple-600">95%</div>
                        <div className="text-sm text-muted-foreground">Weekly Activity</div>
                      </div>
                      <div className="text-center p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                        <div className="text-2xl font-bold text-amber-600">234</div>
                        <div className="text-sm text-muted-foreground">Active Now</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                        <div className="text-2xl font-bold text-green-600">1.2K</div>
                        <div className="text-sm text-muted-foreground">This Week</div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                        <div className="text-2xl font-bold text-blue-600">87%</div>
                        <div className="text-sm text-muted-foreground">Engagement</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Media Tab */}
              {activeTab === 'media' && (
                <motion.div
                  key="media"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-card border border-border rounded-2xl p-6 shadow-lg"
                >
                  <h3 className="text-xl font-bold mb-6">Shared Media</h3>
                  <div className="text-center py-12">
                    <ImageIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                    <h4 className="text-lg font-bold mb-2">No media yet</h4>
                    <p className="text-muted-foreground">
                      Photos and videos shared in this group will appear here
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Events Tab */}
              {activeTab === 'events' && (
                <motion.div
                  key="events"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-card border border-border rounded-2xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold">Upcoming Events</h3>
                    <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      Create Event
                    </button>
                  </div>
                  <div className="text-center py-12">
                    <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                    <h4 className="text-lg font-bold mb-2">No events scheduled</h4>
                    <p className="text-muted-foreground">
                      Be the first to organize an event for this group!
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Chat Tab */}
              {activeTab === 'chat' && (
                <motion.div
                  key="chat"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-card border border-border rounded-2xl shadow-lg flex flex-col h-[600px]"
                >
                  {/* Chat Header */}
                  <div className="px-6 py-4 border-b border-border">
                    <h3 className="text-xl font-bold">Group Chat</h3>
                    <p className="text-sm text-muted-foreground">{group.activeMembers} members online</p>
                  </div>

                  {/* Messages Container */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {groupChatMessages.map((msg) => (
                      <div key={msg.id} className="flex items-start gap-3 group">
                        <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                          {msg.sender.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <button
                              onClick={() => {
                                const member = members.find(m => m.name === msg.sender.name);
                                if (member) {
                                  openPrivateChat(member);
                                }
                              }}
                              className="font-bold hover:text-purple-600 transition-colors"
                            >
                              {msg.sender.name}
                            </button>
                            <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                          </div>
                          <p className="text-sm bg-muted px-4 py-2 rounded-lg rounded-tl-none">{msg.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Input Box */}
                  {isMember && (
                    <div className="px-6 py-4 border-t border-border">
                      <div className="flex items-end gap-3">
                        <div className="flex-1">
                          <textarea
                            value={groupChatMessage}
                            onChange={(e) => setGroupChatMessage(e.target.value)}
                            placeholder="Type a message..."
                            rows={2}
                            className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="p-3 hover:bg-muted rounded-lg transition-all">
                            <Smile className="w-5 h-5 text-muted-foreground" />
                          </button>
                          <button
                            onClick={() => {
                              if (groupChatMessage.trim()) {
                                console.log('Sending group message:', groupChatMessage);
                                setGroupChatMessage('');
                              }
                            }}
                            className="p-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl hover:shadow-lg transition-all"
                          >
                            <Send className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowShareModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-border rounded-2xl p-6 max-w-md w-full shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Share Group</h3>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3">
                <button className="w-full px-4 py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-all">
                  Share on Twitter
                </button>
                <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all">
                  Share on Facebook
                </button>
                <button className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                  Copy Link
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}