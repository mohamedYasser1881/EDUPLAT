import { MessageSquare, Heart, Share2, Users, TrendingUp, Award } from 'lucide-react';
import { motion } from 'motion/react';

export function CommunityPage() {
  const discussions = [
    {
      id: 1,
      author: 'Sarah Johnson',
      avatar: 'SJ',
      title: 'Best practices for React hooks in 2026?',
      content: 'What are the current best practices for using React hooks? I want to make sure I\'m following the latest standards...',
      category: 'Development',
      likes: 24,
      replies: 12,
      timeAgo: '2 hours ago',
      tags: ['React', 'JavaScript', 'Hooks'],
    },
    {
      id: 2,
      author: 'Michael Chen',
      avatar: 'MC',
      title: 'Color theory tips for beginners',
      content: 'As a beginner in design, I\'m struggling with color combinations. Any tips on mastering color theory?',
      category: 'Design',
      likes: 18,
      replies: 8,
      timeAgo: '4 hours ago',
      tags: ['Design', 'Color Theory', 'Beginner'],
    },
    {
      id: 3,
      author: 'Emily Davis',
      avatar: 'ED',
      title: 'Machine Learning project ideas',
      content: 'Looking for interesting ML project ideas to build my portfolio. What projects did you work on?',
      category: 'Data Science',
      likes: 32,
      replies: 15,
      timeAgo: '6 hours ago',
      tags: ['ML', 'Projects', 'Portfolio'],
    },
    {
      id: 4,
      author: 'James Wilson',
      avatar: 'JW',
      title: 'SEO strategies that actually work in 2026',
      content: 'With all the AI changes, what SEO strategies are still effective today?',
      category: 'Marketing',
      likes: 28,
      replies: 10,
      timeAgo: '8 hours ago',
      tags: ['SEO', 'Marketing', 'Strategy'],
    },
  ];

  const leaderboard = [
    { rank: 1, name: 'Alex Thompson', points: 2450, avatar: 'AT' },
    { rank: 2, name: 'Maria Garcia', points: 2380, avatar: 'MG' },
    { rank: 3, name: 'David Lee', points: 2210, avatar: 'DL' },
    { rank: 4, name: 'Sophie Brown', points: 2100, avatar: 'SB' },
    { rank: 5, name: 'John Smith', points: 1980, avatar: 'JS' },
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
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Community</h1>
          <p className="text-muted-foreground">Connect, share, and learn together</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card p-6 rounded-2xl border border-border shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <Users className="w-8 h-8 text-blue-500" />
              </div>
              <div>
                <div className="text-3xl font-bold">12.5K</div>
                <div className="text-sm text-muted-foreground">Active Members</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card p-6 rounded-2xl border border-border shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-500/10 rounded-xl">
                <MessageSquare className="w-8 h-8 text-purple-500" />
              </div>
              <div>
                <div className="text-3xl font-bold">2.8K</div>
                <div className="text-sm text-muted-foreground">Discussions</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card p-6 rounded-2xl border border-border shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-500/10 rounded-xl">
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
              <div>
                <div className="text-3xl font-bold">890</div>
                <div className="text-sm text-muted-foreground">Today's Posts</div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create Post Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-card p-6 rounded-2xl border border-border shadow-sm"
            >
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
                  U
                </div>
                <button className="flex-1 text-left px-4 py-3 bg-muted rounded-xl hover:bg-muted/80 transition-colors text-muted-foreground">
                  Share your thoughts with the community...
                </button>
              </div>
            </motion.div>

            {/* Discussions */}
            {discussions.map((discussion, index) => (
              <motion.div
                key={discussion.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Author Info */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    {discussion.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold">{discussion.author}</span>
                      <span className="text-xs text-muted-foreground">• {discussion.timeAgo}</span>
                    </div>
                    <div className="inline-block px-2 py-1 bg-primary/10 text-primary rounded text-xs font-semibold">
                      {discussion.category}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-bold text-lg mb-2">{discussion.title}</h3>
                <p className="text-muted-foreground mb-4">{discussion.content}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {discussion.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-muted rounded-lg text-sm">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-6 pt-4 border-t border-border">
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                    <Heart className="w-5 h-5" />
                    <span>{discussion.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                    <MessageSquare className="w-5 h-5" />
                    <span>{discussion.replies} replies</span>
                  </button>
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors ml-auto">
                    <Share2 className="w-5 h-5" />
                    <span>Share</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Leaderboard */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-card p-6 rounded-2xl border border-border shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-yellow-500/10 rounded-lg">
                  <Award className="w-6 h-6 text-yellow-500" />
                </div>
                <h2 className="text-xl font-bold">Leaderboard</h2>
              </div>

              <div className="space-y-4">
                {leaderboard.map((user) => (
                  <div key={user.rank} className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 flex items-center justify-center rounded-full font-bold ${
                        user.rank === 1
                          ? 'bg-yellow-500 text-white'
                          : user.rank === 2
                          ? 'bg-gray-400 text-white'
                          : user.rank === 3
                          ? 'bg-orange-600 text-white'
                          : 'bg-muted'
                      }`}
                    >
                      {user.rank}
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
                      {user.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold truncate">{user.name}</div>
                      <div className="text-sm text-muted-foreground">{user.points} points</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Popular Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-card p-6 rounded-2xl border border-border shadow-sm"
            >
              <h2 className="text-xl font-bold mb-4">Popular Tags</h2>
              <div className="flex flex-wrap gap-2">
                {['React', 'JavaScript', 'Design', 'Python', 'ML', 'CSS', 'Node.js', 'UI/UX'].map((tag) => (
                  <button
                    key={tag}
                    className="px-3 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors text-sm font-medium"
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
