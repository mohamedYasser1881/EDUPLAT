import {
  MessageSquare, Search, Filter, Clock, User, BookOpen,
  CheckCircle, Reply, MoreVertical, Star, Send, Paperclip,
  ArrowLeft, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';

interface Message {
  id: number;
  studentName: string;
  studentAvatar: string;
  courseName: string;
  lessonName: string;
  subject: string;
  message: string;
  timestamp: string;
  status: 'unread' | 'read' | 'replied';
  priority: 'high' | 'normal' | 'low';
  replies?: Array<{
    id: number;
    sender: 'instructor' | 'student';
    message: string;
    timestamp: string;
  }>;
}

export default function InstructorMessagesPage() {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState<'all' | 'unread' | 'replied'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [replyText, setReplyText] = useState('');

  // Mock messages data
  const messages: Message[] = [
    {
      id: 1,
      studentName: 'Ahmed Hassan',
      studentAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      courseName: 'Complete Web Development Bootcamp',
      lessonName: 'React Hooks - useEffect',
      subject: 'استفسار عن useEffect cleanup function',
      message: 'مش فاهم ليه محتاجين cleanup function في useEffect وإمتى نستخدمها بالظبط؟',
      timestamp: '2 hours ago',
      status: 'unread',
      priority: 'high',
      replies: []
    },
    {
      id: 2,
      studentName: 'Sara Mohamed',
      studentAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      courseName: 'Advanced Graphic Design',
      lessonName: 'Color Theory',
      subject: 'سؤال عن اختيار الألوان',
      message: 'عندي مشكلة في اختيار الألوان المناسبة للبراند. ممكن توضيح أكتر عن complementary colors؟',
      timestamp: '5 hours ago',
      status: 'read',
      priority: 'normal',
      replies: []
    },
    {
      id: 3,
      studentName: 'Omar Ali',
      studentAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      courseName: 'Data Science & Machine Learning',
      lessonName: 'Neural Networks',
      subject: 'Backpropagation algorithm',
      message: 'الشرح كان رائع لكن محتاج توضيح أكتر عن كيفية حساب الـ gradients في backpropagation',
      timestamp: '1 day ago',
      status: 'replied',
      priority: 'normal',
      replies: [
        {
          id: 1,
          sender: 'instructor',
          message: 'شكراً على سؤالك! الـ backpropagation بيحسب الـ gradients من خلال chain rule. هشرحلك بمثال...',
          timestamp: '18 hours ago'
        },
        {
          id: 2,
          sender: 'student',
          message: 'شكراً جداً! فهمت دلوقتي 👍',
          timestamp: '16 hours ago'
        }
      ]
    },
    {
      id: 4,
      studentName: 'Fatma Ibrahim',
      studentAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      courseName: 'Complete Web Development Bootcamp',
      lessonName: 'JavaScript Arrays',
      subject: 'الفرق بين map و forEach',
      message: 'مش فاهمة الفرق بين map و forEach وإمتى أستخدم كل واحد؟',
      timestamp: '2 days ago',
      status: 'unread',
      priority: 'normal',
      replies: []
    },
    {
      id: 5,
      studentName: 'Karim Youssef',
      studentAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      courseName: 'Digital Marketing Strategy',
      lessonName: 'SEO Fundamentals',
      subject: 'Keyword research tools',
      message: 'أي tools تنصحني بيها للـ keyword research غير اللي ذكرتها في الفيديو؟',
      timestamp: '3 days ago',
      status: 'replied',
      priority: 'low',
      replies: [
        {
          id: 1,
          sender: 'instructor',
          message: 'ممكن تستخدم: SEMrush, Ahrefs, Ubersuggest. كلهم ممتازين!',
          timestamp: '2 days ago'
        }
      ]
    },
    {
      id: 6,
      studentName: 'Nour Ahmed',
      studentAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      courseName: 'Advanced Graphic Design',
      lessonName: 'Typography',
      subject: 'Font pairing',
      message: 'محتاجة نصيحة في اختيار fonts تناسب بعضها. فيه قواعد معينة؟',
      timestamp: '4 days ago',
      status: 'read',
      priority: 'normal',
      replies: []
    },
    {
      id: 7,
      studentName: 'Youssef Hassan',
      studentAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100',
      courseName: 'Data Science & Machine Learning',
      lessonName: 'Data Preprocessing',
      subject: 'Handling missing data',
      message: 'عندي dataset فيه missing values كتير. أحسن طريقة للتعامل معاها إيه؟',
      timestamp: '5 days ago',
      status: 'unread',
      priority: 'high',
      replies: []
    },
    {
      id: 8,
      studentName: 'Mariam Khaled',
      studentAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
      courseName: 'Complete Web Development Bootcamp',
      lessonName: 'CSS Flexbox',
      subject: 'Flexbox alignment',
      message: 'مش عارفة أعمل center للعناصر بالـ Flexbox بشكل صحيح. ممكن مساعدة؟',
      timestamp: '6 days ago',
      status: 'replied',
      priority: 'normal',
      replies: [
        {
          id: 1,
          sender: 'instructor',
          message: 'استخدمي justify-content: center و align-items: center على الـ container',
          timestamp: '5 days ago'
        },
        {
          id: 2,
          sender: 'student',
          message: 'تمام! اشتغلت معايا. شكراً 🙏',
          timestamp: '5 days ago'
        }
      ]
    }
  ];

  const filteredMessages = messages.filter(message => {
    const matchesSearch =
      message.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      message.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      message.courseName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTab =
      selectedTab === 'all' ||
      (selectedTab === 'unread' && message.status === 'unread') ||
      (selectedTab === 'replied' && message.status === 'replied');

    return matchesSearch && matchesTab;
  });

  const handleReply = () => {
    if (!replyText.trim() || !selectedMessage) return;

    // Add reply to message
    const updatedReplies = [
      ...(selectedMessage.replies || []),
      {
        id: (selectedMessage.replies?.length || 0) + 1,
        sender: 'instructor' as const,
        message: replyText,
        timestamp: 'Just now'
      }
    ];

    setSelectedMessage({
      ...selectedMessage,
      replies: updatedReplies,
      status: 'replied'
    });

    setReplyText('');
  };

  const unreadCount = messages.filter(m => m.status === 'unread').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-blue-50/30 dark:via-blue-950/20 to-background pb-12">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate('/instructor/dashboard')}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>

          <div className="flex items-center justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-500/20 dark:to-purple-500/20 rounded-full mb-3 border border-blue-300/20 dark:border-blue-500/20">
                <MessageSquare className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">Student Messages</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">Messages</span> 💬
              </h1>
              <p className="text-muted-foreground">
                {unreadCount > 0 ? `You have ${unreadCount} unread messages` : 'All messages read'}
              </p>
            </div>

            {/* Quick Stats */}
            <div className="hidden md:flex gap-4">
              <div className="bg-card rounded-xl p-4 border border-border">
                <div className="text-2xl font-bold text-blue-600">8</div>
                <div className="text-xs text-muted-foreground">Total Messages</div>
              </div>
              <div className="bg-card rounded-xl p-4 border border-border">
                <div className="text-2xl font-bold text-orange-600">{unreadCount}</div>
                <div className="text-xs text-muted-foreground">Unread</div>
              </div>
              <div className="bg-card rounded-xl p-4 border border-border">
                <div className="text-2xl font-bold text-green-600">5</div>
                <div className="text-xs text-muted-foreground">Replied</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl border border-border shadow-lg overflow-hidden"
        >
          {/* Toolbar */}
          <div className="p-6 border-b border-border">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-4">
              {/* Search */}
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search messages..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Filter */}
              <button className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-muted/80 rounded-xl border border-border transition-all">
                <Filter className="w-4 h-4" />
                Filter
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-border -mb-6">
              {[
                { key: 'all', label: 'All Messages', count: messages.length },
                { key: 'unread', label: 'Unread', count: unreadCount },
                { key: 'replied', label: 'Replied', count: messages.filter(m => m.status === 'replied').length }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setSelectedTab(tab.key as any)}
                  className={`px-4 py-2 font-semibold text-sm transition-all border-b-2 flex items-center gap-2 ${
                    selectedTab === tab.key
                      ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    selectedTab === tab.key
                      ? 'bg-blue-600 text-white'
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Messages List */}
          <div className="divide-y divide-border max-h-[600px] overflow-y-auto">
            {filteredMessages.length === 0 ? (
              <div className="p-12 text-center">
                <MessageSquare className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
                <p className="text-muted-foreground">No messages found</p>
              </div>
            ) : (
              filteredMessages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedMessage(message)}
                  className={`p-4 hover:bg-muted/50 cursor-pointer transition-all group ${
                    message.status === 'unread' ? 'bg-blue-50/30 dark:bg-blue-950/10' : ''
                  }`}
                >
                  <div className="flex gap-4">
                    {/* Student Avatar */}
                    <div className="relative flex-shrink-0">
                      <img
                        src={message.studentAvatar}
                        alt={message.studentName}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      {message.status === 'unread' && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-600 rounded-full border-2 border-card" />
                      )}
                    </div>

                    {/* Message Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className={`font-bold ${message.status === 'unread' ? 'text-foreground' : 'text-muted-foreground'}`}>
                              {message.studentName}
                            </h3>
                            {message.priority === 'high' && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500/10 text-red-600">
                                High Priority
                              </span>
                            )}
                            {message.status === 'replied' && (
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            )}
                          </div>
                          <p className="text-sm font-semibold mb-1">{message.subject}</p>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                            {message.message}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <BookOpen className="w-3 h-3" />
                              <span>{message.courseName}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{message.timestamp}</span>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <button className="opacity-0 group-hover:opacity-100 p-2 hover:bg-muted rounded-lg transition-all">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>
      </div>

      {/* Message Detail Modal */}
      <AnimatePresence>
        {selectedMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedMessage(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-2xl border border-border shadow-2xl max-w-3xl w-full max-h-[80vh] overflow-hidden flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-border">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedMessage.studentAvatar}
                      alt={selectedMessage.studentName}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-bold text-lg">{selectedMessage.studentName}</h3>
                      <p className="text-sm text-muted-foreground">{selectedMessage.timestamp}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedMessage(null)}
                    className="p-2 hover:bg-muted rounded-lg transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl font-bold">{selectedMessage.subject}</h2>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{selectedMessage.courseName}</span>
                    </div>
                    <span>•</span>
                    <span>{selectedMessage.lessonName}</span>
                  </div>
                </div>
              </div>

              {/* Message Thread */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {/* Original Message */}
                <div className="bg-muted/50 rounded-xl p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <img
                      src={selectedMessage.studentAvatar}
                      alt={selectedMessage.studentName}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-sm mb-1">{selectedMessage.studentName}</div>
                      <p className="text-sm">{selectedMessage.message}</p>
                    </div>
                  </div>
                </div>

                {/* Replies */}
                {selectedMessage.replies?.map((reply) => (
                  <div
                    key={reply.id}
                    className={`rounded-xl p-4 ${
                      reply.sender === 'instructor'
                        ? 'bg-gradient-to-br from-blue-600/10 to-purple-600/10 ml-8'
                        : 'bg-muted/50 mr-8'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                        {reply.sender === 'instructor' ? 'I' : 'S'}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="font-semibold text-sm">
                            {reply.sender === 'instructor' ? 'You (Instructor)' : selectedMessage.studentName}
                          </div>
                          <span className="text-xs text-muted-foreground">{reply.timestamp}</span>
                        </div>
                        <p className="text-sm">{reply.message}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Reply Input */}
              <div className="p-6 border-t border-border">
                <div className="flex gap-3">
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Type your reply..."
                    className="flex-1 px-4 py-3 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    rows={3}
                  />
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={handleReply}
                      disabled={!replyText.trim()}
                      className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-semibold"
                    >
                      <Send className="w-4 h-4" />
                      Send
                    </button>
                    <button className="p-3 bg-muted hover:bg-muted/80 rounded-xl border border-border transition-all">
                      <Paperclip className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
