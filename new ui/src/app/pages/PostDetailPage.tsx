import { useParams, Link, useNavigate } from 'react-router';
import {
  ArrowLeft, Heart, MessageSquare, Share2, Bookmark, Send,
  MoreHorizontal, CheckCircle2, Crown, Eye, Flag, Award,
  Trash2, Edit, Copy
} from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
    role: string;
    isVerified: boolean;
  };
  title: string;
  content: string;
  category: string;
  type: 'question' | 'discussion' | 'announcement';
  timeAgo: string;
  likes: number;
  replies: number;
  views: number;
  tags: string[];
  isPinned?: boolean;
  isLiked: boolean;
  isSaved: boolean;
}

interface Reply {
  id: string;
  author: {
    name: string;
    avatar: string;
    role: string;
    isVerified: boolean;
  };
  content: string;
  timeAgo: string;
  likes: number;
  isLiked: boolean;
  isBestAnswer?: boolean;
}

// Mock data - in real app this would come from API/state
const getMockPost = (id: string): Post => ({
  id,
  author: {
    name: 'Ahmed Mohamed',
    avatar: 'AM',
    role: 'Advanced Learner',
    isVerified: true,
  },
  title: 'How to master React Hooks in real-world projects?',
  content: `I've been learning React for a few months now and I'm comfortable with the basics of hooks like useState and useEffect. However, I'm struggling to understand when and how to use more advanced hooks like useCallback, useMemo, and useRef in real-world scenarios.

Can someone explain:
1. When should I use useCallback vs useMemo?
2. What are the performance implications of overusing these hooks?
3. Are there any common patterns or best practices?

I'd really appreciate any examples from your experience!`,
  category: 'React Development',
  type: 'question',
  timeAgo: '2 hours ago',
  likes: 45,
  replies: 12,
  views: 234,
  tags: ['react', 'hooks', 'performance', 'javascript'],
  isPinned: false,
  isLiked: false,
  isSaved: false,
});

const getMockReplies = (): Reply[] => [
  {
    id: '1',
    author: {
      name: 'Sarah Ahmed',
      avatar: 'SA',
      role: 'Expert Instructor',
      isVerified: true,
    },
    content: `Great question! Let me break this down for you:

**useCallback** is used to memoize functions. Use it when you're passing callbacks to optimized child components that rely on reference equality to prevent unnecessary renders.

**useMemo** is for memoizing values. Use it for expensive calculations that you don't want to recalculate on every render.

Here's a simple rule: if you're creating a function, consider useCallback. If you're computing a value, consider useMemo. But don't overuse them - only use when you have a proven performance issue!`,
    timeAgo: '1 hour ago',
    likes: 28,
    isLiked: false,
    isBestAnswer: true,
  },
  {
    id: '2',
    author: {
      name: 'Mohammed Ali',
      avatar: 'MA',
      role: 'Senior Developer',
      isVerified: false,
    },
    content: `I'd add that useRef is incredibly useful for accessing DOM elements directly and for storing mutable values that don't trigger re-renders. I use it a lot for form inputs and animations.`,
    timeAgo: '45 minutes ago',
    likes: 15,
    isLiked: false,
  },
  {
    id: '3',
    author: {
      name: 'Fatima Hassan',
      avatar: 'FH',
      role: 'Junior Developer',
      isVerified: false,
    },
    content: `Thanks for asking this! I was wondering the same thing. The examples here are really helpful.`,
    timeAgo: '30 minutes ago',
    likes: 8,
    isLiked: false,
  },
];

export default function PostDetailPage() {
  const { postId } = useParams<{ postId: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post>(getMockPost(postId || '1'));
  const [replies, setReplies] = useState<Reply[]>(getMockReplies());
  const [newReply, setNewReply] = useState('');
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');
  const [openCommentMenu, setOpenCommentMenu] = useState<string | null>(null);

  // Simulated current user — in a real app this comes from auth context
  const currentUser = { name: 'Ahmed Mohamed', isPostAuthor: true };

  const handleLikePost = () => {
    setPost({ ...post, likes: post.isLiked ? post.likes - 1 : post.likes + 1, isLiked: !post.isLiked });
  };

  const handleSavePost = () => {
    setPost({ ...post, isSaved: !post.isSaved });
  };

  const handleLikeReply = (replyId: string) => {
    setReplies(replies.map(reply =>
      reply.id === replyId
        ? { ...reply, likes: reply.isLiked ? reply.likes - 1 : reply.likes + 1, isLiked: !reply.isLiked }
        : reply
    ));
  };

  const handleSubmitReply = () => {
    if (!newReply.trim()) return;

    const reply: Reply = {
      id: Date.now().toString(),
      author: {
        name: 'You',
        avatar: 'YO',
        role: 'Student',
        isVerified: false,
      },
      content: newReply,
      timeAgo: 'Just now',
      likes: 0,
      isLiked: false,
    };

    setReplies([...replies, reply]);
    setNewReply('');
    setPost({ ...post, replies: post.replies + 1 });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple-50/30 dark:via-purple-950/20 to-background pb-12">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back to Community
        </motion.button>

        {/* Post Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`bg-card border rounded-2xl p-8 shadow-xl mb-6 ${
            post.isPinned ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-900/10' : 'border-border'
          }`}
        >
          {/* Pinned Badge */}
          {post.isPinned && (
            <div className="flex items-center gap-2 mb-6 text-amber-600 dark:text-amber-400">
              <Crown className="w-5 h-5 fill-current" />
              <span className="font-semibold">Pinned Post</span>
            </div>
          )}

          {/* Author Info */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                {post.author.avatar}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <span className="font-bold text-lg">{post.author.name}</span>
                  {post.author.isVerified && (
                    <CheckCircle2 className="w-5 h-5 text-blue-500 fill-current" />
                  )}
                  <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg text-sm font-semibold">
                    {post.author.role}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span>{post.timeAgo}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {post.views} views
                  </div>
                </div>
              </div>
            </div>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* Category & Type */}
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg text-sm font-semibold">
              {post.category}
            </span>
            <span className={`px-3 py-1.5 rounded-lg text-sm font-semibold ${
              post.type === 'question' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' :
              post.type === 'announcement' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' :
              'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
            }`}>
              {post.type}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold mb-4">{post.title}</h1>

          {/* Content */}
          <div className="prose prose-slate dark:prose-invert max-w-none mb-6">
            <p className="text-base leading-relaxed whitespace-pre-line">{post.content}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-lg text-sm font-medium transition-colors cursor-pointer"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-6 border-t border-border">
            <div className="flex items-center gap-6">
              <button
                onClick={handleLikePost}
                className={`flex items-center gap-2 transition-all hover:scale-110 ${
                  post.isLiked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
                }`}
              >
                <Heart className={`w-6 h-6 ${post.isLiked ? 'fill-current' : ''}`} />
                <span className="font-semibold text-lg">{post.likes}</span>
              </button>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MessageSquare className="w-6 h-6" />
                <span className="font-semibold text-lg">{post.replies}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleSavePost}
                className={`p-3 rounded-lg transition-all hover:scale-110 ${
                  post.isSaved
                    ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600'
                    : 'hover:bg-muted'
                }`}
              >
                <Bookmark className={`w-5 h-5 ${post.isSaved ? 'fill-current' : ''}`} />
              </button>
              <button className="p-3 hover:bg-muted rounded-lg transition-all hover:scale-110">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="p-3 hover:bg-muted text-red-500 rounded-lg transition-all hover:scale-110">
                <Flag className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Replies Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card border border-border rounded-2xl p-8 shadow-xl mb-6"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-purple-600" />
            {post.replies} Replies
          </h2>

          {/* Add Reply */}
          <div className="mb-8 pb-8 border-b border-border">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                YO
              </div>
              <div className="flex-1">
                <textarea
                  value={newReply}
                  onChange={(e) => setNewReply(e.target.value)}
                  placeholder="Write your reply..."
                  rows={4}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none mb-3"
                />
                <div className="flex justify-end">
                  <button
                    onClick={handleSubmitReply}
                    className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Post Reply
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Replies List */}
          <div className="space-y-6">
            {replies.map((reply, index) => (
              <motion.div
                key={reply.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className={`flex gap-4 p-4 rounded-xl transition-all ${
                  reply.isBestAnswer
                    ? 'bg-green-50 dark:bg-green-950/20 border-2 border-green-500'
                    : 'hover:bg-muted/50'
                }`}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  {reply.author.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-bold">{reply.author.name}</span>
                        {reply.author.isVerified && (
                          <CheckCircle2 className="w-4 h-4 text-blue-500 fill-current" />
                        )}
                        <span className="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded text-xs font-semibold">
                          {reply.author.role}
                        </span>
                        {reply.isBestAnswer && (
                          <span className="px-2 py-0.5 bg-green-500 text-white rounded text-xs font-semibold flex items-center gap-1">
                            <Award className="w-3 h-3" />
                            Best Answer
                          </span>
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground">{reply.timeAgo}</span>
                    </div>
                    <div className="relative">
                      <button
                        onClick={(e) => { e.stopPropagation(); setOpenCommentMenu(openCommentMenu === reply.id ? null : reply.id); }}
                        className="p-1 hover:bg-muted rounded transition-colors"
                      >
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                      <AnimatePresence>
                        {openCommentMenu === reply.id && (
                          <>
                            <div className="fixed inset-0 z-10" onClick={() => setOpenCommentMenu(null)} />
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95, y: -8 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95, y: -8 }}
                              transition={{ duration: 0.15 }}
                              className="absolute right-0 top-8 z-20 w-48 bg-background border border-border rounded-xl shadow-xl overflow-hidden"
                            >
                              {/* Owner of comment: Edit */}
                              {reply.author.name === currentUser.name && (
                                <button
                                  onClick={() => setOpenCommentMenu(null)}
                                  className="flex items-center gap-3 w-full px-4 py-3 text-sm hover:bg-muted transition-colors text-left"
                                >
                                  <Edit className="w-4 h-4 text-muted-foreground" />
                                  <span>Edit Comment</span>
                                </button>
                              )}
                              {/* Post author: Mark best answer */}
                              {currentUser.isPostAuthor && !reply.isBestAnswer && (
                                <button
                                  onClick={() => {
                                    setReplies(replies.map(r => ({ ...r, isBestAnswer: r.id === reply.id })));
                                    setOpenCommentMenu(null);
                                  }}
                                  className="flex items-center gap-3 w-full px-4 py-3 text-sm hover:bg-muted transition-colors text-left"
                                >
                                  <Award className="w-4 h-4 text-muted-foreground" />
                                  <span>Mark Best Answer</span>
                                </button>
                              )}
                              <button
                                onClick={() => setOpenCommentMenu(null)}
                                className="flex items-center gap-3 w-full px-4 py-3 text-sm hover:bg-muted transition-colors text-left"
                              >
                                <Copy className="w-4 h-4 text-muted-foreground" />
                                <span>Copy Link</span>
                              </button>
                              <div className="border-t border-border" />
                              <button
                                onClick={() => setOpenCommentMenu(null)}
                                className="flex items-center gap-3 w-full px-4 py-3 text-sm hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 transition-colors text-left"
                              >
                                <Flag className="w-4 h-4" />
                                <span>Report</span>
                              </button>
                              {/* Delete: visible to comment owner OR post author */}
                              {(reply.author.name === currentUser.name || currentUser.isPostAuthor) && (
                                <button
                                  onClick={() => {
                                    setReplies(replies.filter(r => r.id !== reply.id));
                                    setOpenCommentMenu(null);
                                  }}
                                  className="flex items-center gap-3 w-full px-4 py-3 text-sm hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 transition-colors text-left"
                                >
                                  <Trash2 className="w-4 h-4" />
                                  <span>Delete Comment</span>
                                </button>
                              )}
                            </motion.div>
                          </>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                  <p className="text-base mb-3 leading-relaxed whitespace-pre-line">{reply.content}</p>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleLikeReply(reply.id)}
                      className={`flex items-center gap-2 transition-all hover:scale-110 ${
                        reply.isLiked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${reply.isLiked ? 'fill-current' : ''}`} />
                      <span className="font-semibold text-sm">{reply.likes}</span>
                    </button>
                    <button
                      onClick={() => { setReplyingTo(replyingTo === reply.id ? null : reply.id); setReplyText(''); }}
                      className={`text-sm font-semibold transition-colors ${replyingTo === reply.id ? 'text-purple-600' : 'text-muted-foreground hover:text-purple-600'}`}
                    >
                      Reply
                    </button>
                  </div>
                  <AnimatePresence>
                    {replyingTo === reply.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-3 overflow-hidden"
                      >
                        <div className="flex items-start gap-3 pt-3 border-t border-border">
                          <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                            You
                          </div>
                          <div className="flex-1 relative">
                            <textarea
                              autoFocus
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              placeholder={`Replying to ${reply.author.name}...`}
                              rows={2}
                              className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all pr-12"
                            />
                            <button
                              onClick={() => { setReplyingTo(null); setReplyText(''); }}
                              disabled={!replyText.trim()}
                              className="absolute right-3 bottom-3 p-1.5 bg-purple-600 hover:bg-purple-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                            >
                              <Send className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Related Posts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-2xl p-6 shadow-xl"
        >
          <h3 className="text-xl font-bold mb-4">Related Discussions</h3>
          <div className="space-y-3">
            {[
              { title: 'Best practices for React performance optimization', replies: 8 },
              { title: 'Understanding React Context API', replies: 15 },
              { title: 'When to use Redux vs Context?', replies: 23 },
            ].map((related, index) => (
              <Link
                key={index}
                to={`/community/post/${index + 100}`}
                className="block p-3 rounded-lg hover:bg-muted transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium group-hover:text-purple-600 transition-colors">
                    {related.title}
                  </span>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MessageSquare className="w-4 h-4" />
                    {related.replies}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
