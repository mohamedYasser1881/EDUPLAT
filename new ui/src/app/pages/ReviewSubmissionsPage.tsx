import {
  ArrowLeft, CheckCircle, Clock, FileText, User, Calendar,
  MessageSquare, Eye, Download, Star, ThumbsUp, X, Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';

interface Submission {
  id: number;
  studentName: string;
  studentAvatar: string;
  courseName: string;
  type: 'assignment' | 'quiz';
  title: string;
  submittedAt: string;
  status: 'pending' | 'reviewed';
  grade?: number;
  maxGrade?: number;
  comment?: string;
  content?: string;
  answers?: Array<{
    question: string;
    answer: string;
    correctAnswer?: string;
  }>;
}

export default function ReviewSubmissionsPage() {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState<'all' | 'pending' | 'reviewed'>('all');
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [reviewComment, setReviewComment] = useState('');
  const [grade, setGrade] = useState('');

  // Mock submissions data
  const [submissions, setSubmissions] = useState<Submission[]>([
    {
      id: 1,
      studentName: 'Ahmed Hassan',
      studentAvatar: 'https://i.pravatar.cc/150?img=12',
      courseName: 'Complete Web Development Bootcamp',
      type: 'assignment',
      title: 'Build a Todo App with React',
      submittedAt: '2 hours ago',
      status: 'pending',
      maxGrade: 100,
      content: 'I have completed the assignment and uploaded the code to GitHub. The app includes all required features: add, delete, edit, and mark as complete. I also added local storage functionality.',
    },
    {
      id: 2,
      studentName: 'Sara Mohamed',
      studentAvatar: 'https://i.pravatar.cc/150?img=45',
      courseName: 'Advanced Graphic Design Masterclass',
      type: 'quiz',
      title: 'Color Theory & Typography Quiz',
      submittedAt: '5 hours ago',
      status: 'pending',
      maxGrade: 50,
      answers: [
        {
          question: 'What is the primary color wheel?',
          answer: 'Red, Blue, Yellow',
          correctAnswer: 'Red, Blue, Yellow',
        },
        {
          question: 'What is a serif font?',
          answer: 'A font with decorative strokes',
          correctAnswer: 'A font with decorative strokes',
        },
      ],
    },
    {
      id: 3,
      studentName: 'Omar Ali',
      studentAvatar: 'https://i.pravatar.cc/150?img=33',
      courseName: 'Data Science & Machine Learning',
      type: 'assignment',
      title: 'Data Analysis with Pandas',
      submittedAt: '1 day ago',
      status: 'reviewed',
      grade: 85,
      maxGrade: 100,
      comment: 'Good work! Your analysis is clear and well-structured. Consider adding more visualizations next time.',
      content: 'Completed the data analysis assignment. Used pandas to clean and analyze the dataset.',
    },
    {
      id: 4,
      studentName: 'Nour Ibrahim',
      studentAvatar: 'https://i.pravatar.cc/150?img=25',
      courseName: 'Complete Web Development Bootcamp',
      type: 'quiz',
      title: 'JavaScript Fundamentals Quiz',
      submittedAt: '3 hours ago',
      status: 'pending',
      maxGrade: 50,
      answers: [
        {
          question: 'What is closure in JavaScript?',
          answer: 'A function that has access to outer scope',
          correctAnswer: 'A function that has access to outer scope',
        },
      ],
    },
    {
      id: 5,
      studentName: 'Youssef Khaled',
      studentAvatar: 'https://i.pravatar.cc/150?img=51',
      courseName: 'Digital Marketing Strategy 2024',
      type: 'assignment',
      title: 'Social Media Campaign Plan',
      submittedAt: '6 hours ago',
      status: 'pending',
      maxGrade: 100,
      content: 'Created a comprehensive social media campaign plan with target audience analysis, content calendar, and KPIs.',
    },
    {
      id: 6,
      studentName: 'Mona Adel',
      studentAvatar: 'https://i.pravatar.cc/150?img=16',
      courseName: 'Advanced Graphic Design Masterclass',
      type: 'assignment',
      title: 'Logo Design Project',
      submittedAt: '2 days ago',
      status: 'reviewed',
      grade: 92,
      maxGrade: 100,
      comment: 'Excellent work! Your logo design shows great creativity and understanding of brand identity.',
      content: 'Submitted logo design with brand guidelines and variations.',
    },
  ]);

  const filteredSubmissions = submissions.filter((submission) => {
    if (selectedTab === 'all') return true;
    return submission.status === selectedTab;
  });

  const handleMarkAsReviewed = (submissionId: number, newGrade: number, comment: string) => {
    setSubmissions((prev) =>
      prev.map((sub) =>
        sub.id === submissionId
          ? { ...sub, status: 'reviewed', grade: newGrade, comment }
          : sub
      )
    );
    setSelectedSubmission(null);
    setReviewComment('');
    setGrade('');
  };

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
            className="mb-4 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-500/20 dark:to-purple-500/20 rounded-full mb-3 border border-blue-300/20 dark:border-blue-500/20">
                <CheckCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                  Review Submissions
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                <span className="bg-gradient-to-r from-blue-600 via-purple-500 to-blue-600 bg-clip-text text-transparent">
                  Assignments & Quizzes
                </span>
              </h1>
              <p className="text-muted-foreground">
                Review and grade student submissions
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {submissions.filter((s) => s.status === 'pending').length}
                </div>
                <div className="text-xs text-muted-foreground">Pending</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {submissions.filter((s) => s.status === 'reviewed').length}
                </div>
                <div className="text-xs text-muted-foreground">Reviewed</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="flex gap-2 border-b border-border">
            {(['all', 'pending', 'reviewed'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 ${
                  selectedTab === tab
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {tab !== 'all' && (
                  <span className="ml-2 px-2 py-0.5 bg-muted rounded-full text-xs">
                    {submissions.filter((s) => s.status === tab).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Submissions List */}
        <div className="grid gap-4">
          {filteredSubmissions.map((submission, index) => (
            <motion.div
              key={submission.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              className="group bg-card rounded-2xl p-6 border border-border shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="flex items-start gap-4">
                {/* Student Avatar */}
                <img
                  src={submission.studentAvatar}
                  alt={submission.studentName}
                  className="w-14 h-14 rounded-full object-cover border-2 border-purple-200 dark:border-purple-800"
                />

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg">{submission.studentName}</h3>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            submission.status === 'pending'
                              ? 'bg-orange-500/10 text-orange-600'
                              : 'bg-green-500/10 text-green-600'
                          }`}
                        >
                          {submission.status}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            submission.type === 'assignment'
                              ? 'bg-blue-500/10 text-blue-600'
                              : 'bg-purple-500/10 text-purple-600'
                          }`}
                        >
                          {submission.type}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {submission.courseName}
                      </p>
                      <p className="font-semibold text-foreground mb-2">
                        {submission.title}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {submission.submittedAt}
                        </div>
                        {submission.grade !== undefined && (
                          <div className="flex items-center gap-1 text-green-600 font-semibold">
                            <Star className="w-3 h-3 fill-green-600" />
                            {submission.grade}/{submission.maxGrade}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => setSelectedSubmission(submission)}
                      className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 text-white rounded-xl hover:shadow-lg transition-all text-sm font-semibold flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      View & Review
                    </button>
                    {submission.status === 'pending' && (
                      <button
                        onClick={() => {
                          handleMarkAsReviewed(
                            submission.id,
                            submission.maxGrade || 100,
                            'Great work!'
                          );
                        }}
                        className="px-4 py-2 bg-green-500/10 hover:bg-green-500/20 text-green-600 rounded-xl transition-all text-sm font-semibold flex items-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Quick Approve
                      </button>
                    )}
                    <button className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-xl transition-all text-sm font-semibold flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Review Modal */}
        <AnimatePresence>
          {selectedSubmission && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedSubmission(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="bg-card rounded-2xl border border-border shadow-2xl max-w-3xl w-full max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="sticky top-0 bg-card/95 backdrop-blur-sm border-b border-border p-6 z-10">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <img
                        src={selectedSubmission.studentAvatar}
                        alt={selectedSubmission.studentName}
                        className="w-12 h-12 rounded-full object-cover border-2 border-purple-200 dark:border-purple-800"
                      />
                      <div>
                        <h2 className="text-2xl font-bold mb-1">
                          {selectedSubmission.title}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          Submitted by <span className="font-semibold">{selectedSubmission.studentName}</span>
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {selectedSubmission.courseName} • {selectedSubmission.submittedAt}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedSubmission(null)}
                      className="p-2 hover:bg-muted rounded-lg transition-all"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-6 space-y-6">
                  {/* Submission Content */}
                  <div>
                    <h3 className="font-bold mb-3 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-blue-600" />
                      Submission Content
                    </h3>
                    <div className="bg-muted/50 rounded-xl p-4">
                      {selectedSubmission.type === 'assignment' ? (
                        <p className="text-sm">{selectedSubmission.content}</p>
                      ) : (
                        <div className="space-y-4">
                          {selectedSubmission.answers?.map((answer, index) => (
                            <div
                              key={index}
                              className="p-3 bg-card rounded-lg border border-border"
                            >
                              <p className="font-semibold text-sm mb-2">
                                Q{index + 1}: {answer.question}
                              </p>
                              <p className="text-sm text-muted-foreground mb-1">
                                <span className="font-semibold">Answer:</span> {answer.answer}
                              </p>
                              {answer.correctAnswer && (
                                <div className="flex items-start gap-2 mt-2 text-xs">
                                  {answer.answer === answer.correctAnswer ? (
                                    <div className="flex items-center gap-1 text-green-600">
                                      <Check className="w-3 h-3" />
                                      <span className="font-semibold">Correct</span>
                                    </div>
                                  ) : (
                                    <div className="text-orange-600">
                                      <span className="font-semibold">Correct Answer:</span>{' '}
                                      {answer.correctAnswer}
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Previous Review (if exists) */}
                  {selectedSubmission.status === 'reviewed' && selectedSubmission.comment && (
                    <div>
                      <h3 className="font-bold mb-3 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        Previous Review
                      </h3>
                      <div className="bg-green-500/10 rounded-xl p-4 border border-green-200 dark:border-green-800">
                        <div className="flex items-center gap-2 mb-2">
                          <Star className="w-4 h-4 fill-green-600 text-green-600" />
                          <span className="font-bold text-green-600">
                            Grade: {selectedSubmission.grade}/{selectedSubmission.maxGrade}
                          </span>
                        </div>
                        <p className="text-sm">{selectedSubmission.comment}</p>
                      </div>
                    </div>
                  )}

                  {/* Review Form */}
                  {selectedSubmission.status === 'pending' && (
                    <div>
                      <h3 className="font-bold mb-3 flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-purple-600" />
                        Add Review
                      </h3>

                      {/* Grade Input */}
                      <div className="mb-4">
                        <label className="block text-sm font-semibold mb-2">
                          Grade (out of {selectedSubmission.maxGrade})
                        </label>
                        <input
                          type="number"
                          min="0"
                          max={selectedSubmission.maxGrade}
                          value={grade}
                          onChange={(e) => setGrade(e.target.value)}
                          placeholder={`Enter grade (0-${selectedSubmission.maxGrade})`}
                          className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>

                      {/* Comment Input */}
                      <div className="mb-4">
                        <label className="block text-sm font-semibold mb-2">
                          Feedback Comment
                        </label>
                        <textarea
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          placeholder="Write your feedback for the student..."
                          rows={4}
                          className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        onClick={() => {
                          if (grade && reviewComment) {
                            handleMarkAsReviewed(
                              selectedSubmission.id,
                              parseInt(grade),
                              reviewComment
                            );
                          }
                        }}
                        disabled={!grade || !reviewComment}
                        className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 text-white rounded-xl hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <CheckCircle className="w-5 h-5" />
                        Submit Review
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
