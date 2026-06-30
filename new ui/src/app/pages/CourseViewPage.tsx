import { 
  PlayCircle, CheckCircle, Lock, ChevronDown, ChevronUp, 
  Video, FileText, HelpCircle, File, Download, Upload,
  Clock, Award, Star, BookOpen, Menu, X, ArrowLeft,
  MessageSquare, Share2, Bookmark, MoreVertical, Play,
  Pause, Volume2, VolumeX, Maximize, Settings, Trophy,
  GraduationCap, ClipboardCheck, AlertCircle, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'essay' | 'quiz' | 'material';
  duration: string;
  completed: boolean;
  locked: boolean;
  // Video
  videoUrl?: string;
  // Essay
  essayPrompt?: string;
  essayInstructions?: string;
  answerMethod?: 'text' | 'file' | 'both';
  maxWords?: string;
  // Quiz
  questions?: Question[];
  // Material
  materialType?: 'pdf' | 'pptx' | 'docx';
  materialUrl?: string;
  fileName?: string;
}

interface Section {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  isExpanded: boolean;
}

export function CourseViewPage() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState('');
  
  // Essay State
  const [essayText, setEssayText] = useState('');
  const [essayFile, setEssayFile] = useState<File | null>(null);
  
  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState<{ [key: string]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  
  // Video State
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);

  // Final Exam State
  const [showFinalExam, setShowFinalExam] = useState(false);
  const [finalExamAnswers, setFinalExamAnswers] = useState<{ [key: string]: number }>({});
  const [finalExamSubmitted, setFinalExamSubmitted] = useState(false);
  const [finalExamScore, setFinalExamScore] = useState(0);
  const [examAttempts, setExamAttempts] = useState(0);

  // Project State
  const [showGradProject, setShowGradProject] = useState(false);
  const [projectText, setProjectText] = useState('');
  const [projectFiles, setProjectFiles] = useState<File[]>([]);

  // Certificate State
  const [showCertificate, setShowCertificate] = useState(false);

  // Mock Course Data - متوافق مع Create Course
  const courseData = {
    id: '1',
    title: 'Complete Web Development Bootcamp 2024',
    instructor: 'Dr. Sarah Johnson',
    instructorAvatar: 'https://i.pravatar.cc/150?img=5',
    progress: 45,
    rating: 4.8,
    totalStudents: 12453,
    lastUpdated: 'March 2024',
  };

  const [sections, setSections] = useState<Section[]>([
    {
      id: '1',
      title: 'Introduction to Web Development',
      description: 'Get started with the basics of web development',
      isExpanded: true,
      lessons: [
        {
          id: '1-1',
          title: 'Welcome to the Course',
          type: 'video',
          duration: '10:30',
          completed: true,
          locked: false,
          videoUrl: 'https://example.com/video1',
        },
        {
          id: '1-2',
          title: 'Setting Up Your Environment',
          type: 'video',
          duration: '15:45',
          completed: true,
          locked: false,
          videoUrl: 'https://example.com/video2',
        },
        {
          id: '1-3',
          title: 'Essay: Your Learning Goals',
          type: 'essay',
          duration: '30:00',
          completed: false,
          locked: false,
          essayPrompt: 'Describe your goals for this course and what you hope to achieve.',
          essayInstructions: 'Write a detailed essay about your learning objectives. Be specific about the skills you want to develop.',
          answerMethod: 'both',
          maxWords: '500',
        },
        {
          id: '1-4',
          title: 'Quiz: Introduction Assessment',
          type: 'quiz',
          duration: '15:00',
          completed: false,
          locked: false,
          questions: [
            {
              id: 'q1',
              question: 'What does HTML stand for?',
              options: [
                'Hyper Text Markup Language',
                'High Tech Modern Language',
                'Home Tool Markup Language',
                'Hyperlinks and Text Markup Language'
              ],
              correctAnswer: 0
            },
            {
              id: 'q2',
              question: 'Which language is used for styling web pages?',
              options: ['HTML', 'CSS', 'JavaScript', 'Python'],
              correctAnswer: 1
            },
          ],
        },
      ],
    },
    {
      id: '2',
      title: 'HTML Fundamentals',
      description: 'Master the building blocks of web pages',
      isExpanded: false,
      lessons: [
        {
          id: '2-1',
          title: 'HTML Structure and Tags',
          type: 'video',
          duration: '25:20',
          completed: false,
          locked: false,
          videoUrl: 'https://example.com/video3',
        },
        {
          id: '2-2',
          title: 'Course Materials: HTML Cheat Sheet',
          type: 'material',
          duration: '5:00',
          completed: false,
          locked: false,
          materialType: 'pdf',
          fileName: 'html-cheat-sheet.pdf',
          materialUrl: 'https://example.com/materials/html-cheatsheet.pdf',
        },
        {
          id: '2-3',
          title: 'HTML Quiz',
          type: 'quiz',
          duration: '20:00',
          completed: false,
          locked: true,
          questions: [],
        },
      ],
    },
    {
      id: '3',
      title: 'CSS Styling',
      description: 'Learn to style beautiful web pages',
      isExpanded: false,
      lessons: [
        {
          id: '3-1',
          title: 'CSS Basics',
          type: 'video',
          duration: '30:15',
          completed: false,
          locked: true,
        },
      ],
    },
  ]);

  // Final Exam Data
  const finalExam = {
    enabled: true,
    title: 'Web Development Final Exam',
    description: 'Test your comprehensive understanding of all course topics',
    passingScore: 70,
    duration: 90,
    maxAttempts: 3,
    questions: [
      {
        id: 'fe1',
        question: 'What is the purpose of semantic HTML?',
        options: [
          'To make code more meaningful and accessible',
          'To make pages load faster',
          'To add styling to elements',
          'To create animations'
        ],
        correctAnswer: 0
      },
      {
        id: 'fe2',
        question: 'Which CSS property is used for spacing inside an element?',
        options: ['margin', 'padding', 'border', 'spacing'],
        correctAnswer: 1
      },
      {
        id: 'fe3',
        question: 'What does DOM stand for?',
        options: [
          'Document Object Model',
          'Data Object Management',
          'Digital Operational Method',
          'Document Oriented Markup'
        ],
        correctAnswer: 0
      },
    ]
  };

  // Graduation Project Data
  const gradProject = {
    enabled: true,
    title: 'Build a Personal Portfolio Website',
    description: 'Create a fully responsive portfolio website showcasing your skills and projects using HTML, CSS, and JavaScript.',
    requirements: [
      'Must be fully responsive (mobile, tablet, desktop)',
      'Must include at least 4 sections (About, Skills, Projects, Contact)',
      'Must use semantic HTML',
      'Must include smooth scrolling and animations'
    ],
    deliverables: [
      'Source code repository (GitHub)',
      'Live demo URL',
      'README documentation',
      'Screenshots of responsive design'
    ],
    deadline: '2 weeks after course completion',
    answerMethod: 'both' as const,
  };

  const toggleSection = (sectionId: string) => {
    setSections(sections.map(s => 
      s.id === sectionId ? { ...s, isExpanded: !s.isExpanded } : s
    ));
  };

  const selectLesson = (lesson: Lesson) => {
    if (!lesson.locked) {
      setCurrentLesson(lesson);
      setQuizSubmitted(false);
      setQuizAnswers({});
      setEssayText('');
      setEssayFile(null);
    }
  };

  const markLessonComplete = (lessonId: string) => {
    setSections(sections.map(section => ({
      ...section,
      lessons: section.lessons.map(lesson =>
        lesson.id === lessonId ? { ...lesson, completed: true } : lesson
      )
    })));
  };

  const handleQuizSubmit = () => {
    if (!currentLesson?.questions) return;
    
    let correct = 0;
    currentLesson.questions.forEach((q) => {
      if (quizAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    
    const score = (correct / currentLesson.questions.length) * 100;
    setQuizScore(score);
    setQuizSubmitted(true);
    
    if (score >= 70) {
      markLessonComplete(currentLesson.id);
    }
  };

  const handleEssaySubmit = () => {
    if (currentLesson) {
      markLessonComplete(currentLesson.id);
      alert('Essay submitted successfully!');
    }
  };

  const handleFinalExamSubmit = () => {
    let correct = 0;
    finalExam.questions.forEach((q) => {
      if (finalExamAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    
    const score = (correct / finalExam.questions.length) * 100;
    setFinalExamScore(score);
    setFinalExamSubmitted(true);
    setExamAttempts(examAttempts + 1);
    
    if (score >= finalExam.passingScore) {
      setShowCertificate(true);
    }
  };

  const handleRetakeExam = () => {
    if (examAttempts < finalExam.maxAttempts) {
      setFinalExamAnswers({});
      setFinalExamSubmitted(false);
      setFinalExamScore(0);
    }
  };

  const completedLessons = sections.reduce(
    (acc, s) => acc + s.lessons.filter(l => l.completed).length,
    0
  );
  const totalLessons = sections.reduce((acc, s) => acc + s.lessons.length, 0);
  const progressPercentage = (completedLessons / totalLessons) * 100;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <div className="bg-card border-b border-border sticky top-0 z-40">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-muted rounded-lg transition-all lg:hidden"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate('/courses')}
              className="p-2 hover:bg-muted rounded-lg transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="hidden md:block">
              <h1 className="font-bold text-lg">{courseData.title}</h1>
              <p className="text-xs text-muted-foreground">by {courseData.instructor}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-muted rounded-xl">
              <Trophy className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-semibold">{Math.round(progressPercentage)}% Complete</span>
            </div>
            <button className="p-2 hover:bg-muted rounded-lg transition-all">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-muted rounded-lg transition-all">
              <Bookmark className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-muted rounded-lg transition-all">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1 bg-muted">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-600 to-amber-600"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Course Content */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              className="w-full lg:w-96 bg-card border-r border-border overflow-y-auto absolute lg:relative inset-y-0 left-0 z-30 lg:z-0"
            >
              {/* Sidebar Header */}
              <div className="p-4 border-b border-border sticky top-0 bg-card z-10">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-bold">Course Content</h2>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-1 hover:bg-muted rounded lg:hidden"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="text-sm text-muted-foreground">
                  {completedLessons} of {totalLessons} lessons completed
                </div>
              </div>

              {/* Sections List */}
              <div className="p-2">
                {sections.map((section, sectionIndex) => (
                  <div key={section.id} className="mb-2">
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full p-3 bg-muted/50 hover:bg-muted rounded-lg flex items-center justify-between transition-all"
                    >
                      <div className="flex-1 text-left">
                        <div className="font-semibold text-sm">
                          Section {sectionIndex + 1}: {section.title}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {section.lessons.filter(l => l.completed).length}/{section.lessons.length} completed
                        </div>
                      </div>
                      {section.isExpanded ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>

                    <AnimatePresence>
                      {section.isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="mt-1 space-y-1"
                        >
                          {section.lessons.map((lesson, lessonIndex) => (
                            <button
                              key={lesson.id}
                              onClick={() => selectLesson(lesson)}
                              disabled={lesson.locked}
                              className={`w-full p-3 rounded-lg flex items-center gap-3 transition-all text-left ${
                                currentLesson?.id === lesson.id
                                  ? 'bg-purple-500/10 border-2 border-purple-500'
                                  : 'bg-background hover:bg-muted border border-border'
                              } ${lesson.locked ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                              {/* Icon */}
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                                lesson.completed
                                  ? 'bg-green-500 text-white'
                                  : lesson.locked
                                  ? 'bg-muted'
                                  : 'bg-muted'
                              }`}>
                                {lesson.completed ? (
                                  <CheckCircle className="w-5 h-5" />
                                ) : lesson.locked ? (
                                  <Lock className="w-4 h-4" />
                                ) : lesson.type === 'video' ? (
                                  <Video className="w-4 h-4 text-purple-600" />
                                ) : lesson.type === 'essay' ? (
                                  <FileText className="w-4 h-4 text-blue-600" />
                                ) : lesson.type === 'quiz' ? (
                                  <HelpCircle className="w-4 h-4 text-green-600" />
                                ) : (
                                  <File className="w-4 h-4 text-amber-600" />
                                )}
                              </div>

                              {/* Info */}
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-semibold truncate">
                                  {lessonIndex + 1}. {lesson.title}
                                </div>
                                <div className="text-xs text-muted-foreground flex items-center gap-2 mt-1">
                                  <Clock className="w-3 h-3" />
                                  {lesson.duration}
                                </div>
                              </div>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}

                {/* Final Exam in Sidebar */}
                <div className="mb-2 mt-6">
                  <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-4" />
                  <button
                    onClick={() => {
                      setShowFinalExam(true);
                      setCurrentLesson(null);
                      setShowGradProject(false);
                      setShowCertificate(false);
                    }}
                    className={`w-full p-4 rounded-lg border-2 transition-all ${
                      showFinalExam
                        ? 'bg-red-500/10 border-red-500'
                        : 'bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 border-red-200 dark:border-red-800 hover:border-red-500'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center text-white">
                        <ClipboardCheck className="w-6 h-6" />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-bold text-sm flex items-center gap-2">
                          Final Exam
                          <span className="px-2 py-0.5 bg-red-500/10 text-red-600 dark:text-red-400 rounded-full text-xs">Required</span>
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {examAttempts > 0 
                            ? `Attempts: ${examAttempts}/${finalExam.maxAttempts}`
                            : `${finalExam.questions.length} questions • ${finalExam.duration} min`
                          }
                        </div>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Graduation Project in Sidebar */}
                {gradProject.enabled && (
                  <div className="mb-2">
                    <button
                      onClick={() => {
                        setShowGradProject(true);
                        setCurrentLesson(null);
                        setShowFinalExam(false);
                        setShowCertificate(false);
                      }}
                      className={`w-full p-4 rounded-lg border-2 transition-all ${
                        showGradProject
                          ? 'bg-green-500/10 border-green-500'
                          : 'bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-800 hover:border-green-500'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white">
                          <GraduationCap className="w-6 h-6" />
                        </div>
                        <div className="flex-1 text-left">
                          <div className="font-bold text-sm flex items-center gap-2">
                            Graduation Project
                            <span className="px-2 py-0.5 bg-green-500/10 text-green-600 dark:text-green-400 rounded-full text-xs">Optional</span>
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            Final project submission
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                )}

                {/* Certificate in Sidebar */}
                <div className="mb-2">
                  <button
                    onClick={() => {
                      setShowCertificate(true);
                      setCurrentLesson(null);
                      setShowFinalExam(false);
                      setShowGradProject(false);
                    }}
                    className={`w-full p-4 rounded-lg border-2 transition-all ${
                      showCertificate
                        ? 'bg-amber-500/10 border-amber-500'
                        : 'bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20 border-amber-200 dark:border-amber-800 hover:border-amber-500'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center text-white">
                        <Award className="w-6 h-6" />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-bold text-sm">
                          Course Certificate
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          View your certificate
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto p-4 md:p-8">
            {/* Lesson Content */}
            {currentLesson && (
              <motion.div
                key={currentLesson.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Lesson Header */}
                <div className="bg-card rounded-2xl border border-border p-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      currentLesson.type === 'video' ? 'bg-purple-500/10' :
                      currentLesson.type === 'essay' ? 'bg-blue-500/10' :
                      currentLesson.type === 'quiz' ? 'bg-green-500/10' :
                      'bg-amber-500/10'
                    }`}>
                      {currentLesson.type === 'video' && <Video className="w-6 h-6 text-purple-600" />}
                      {currentLesson.type === 'essay' && <FileText className="w-6 h-6 text-blue-600" />}
                      {currentLesson.type === 'quiz' && <HelpCircle className="w-6 h-6 text-green-600" />}
                      {currentLesson.type === 'material' && <File className="w-6 h-6 text-amber-600" />}
                    </div>
                    <div className="flex-1">
                      <h1 className="text-2xl md:text-3xl font-bold mb-2">{currentLesson.title}</h1>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {currentLesson.duration}
                        </span>
                        <span className="px-2 py-1 bg-muted rounded-lg font-semibold capitalize">
                          {currentLesson.type}
                        </span>
                        {currentLesson.completed && (
                          <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                            <CheckCircle className="w-4 h-4" />
                            Completed
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Video Lesson */}
                {currentLesson.type === 'video' && (
                  <div className="bg-card rounded-2xl border border-border overflow-hidden">
                    <div className="relative aspect-video bg-black group">
                      {/* Mock Video Player */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-white text-center">
                          <PlayCircle className="w-20 h-20 mx-auto mb-4 opacity-80" />
                          <p className="text-sm opacity-60">Video Player</p>
                          <p className="text-xs opacity-40 mt-1">{currentLesson.videoUrl}</p>
                        </div>
                      </div>

                      {/* Video Controls */}
                      {showControls && (
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={() => setIsPlaying(!isPlaying)}
                              className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
                            >
                              {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white" />}
                            </button>
                            <div className="flex-1 h-1 bg-white/20 rounded-full">
                              <div className="w-1/3 h-full bg-purple-600 rounded-full" />
                            </div>
                            <button 
                              onClick={() => setIsMuted(!isMuted)}
                              className="p-2 hover:bg-white/10 rounded-lg transition-all"
                            >
                              {isMuted ? <VolumeX className="w-5 h-5 text-white" /> : <Volume2 className="w-5 h-5 text-white" />}
                            </button>
                            <button className="p-2 hover:bg-white/10 rounded-lg transition-all">
                              <Settings className="w-5 h-5 text-white" />
                            </button>
                            <button className="p-2 hover:bg-white/10 rounded-lg transition-all">
                              <Maximize className="w-5 h-5 text-white" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <button
                        onClick={() => markLessonComplete(currentLesson.id)}
                        className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-5 h-5" />
                        Mark as Complete
                      </button>
                    </div>
                  </div>
                )}

                {/* Essay Lesson */}
                {currentLesson.type === 'essay' && (
                  <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
                    {/* Essay Prompt */}
                    <div className="bg-blue-50 dark:bg-blue-950/30 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                      <h3 className="font-bold mb-2 text-blue-900 dark:text-blue-300">Essay Prompt</h3>
                      <p className="text-blue-800 dark:text-blue-400">{currentLesson.essayPrompt}</p>
                    </div>

                    {/* Instructions */}
                    {currentLesson.essayInstructions && (
                      <div className="bg-muted/50 rounded-xl p-4">
                        <h3 className="font-bold mb-2 flex items-center gap-2">
                          <Info className="w-5 h-5 text-purple-600" />
                          Instructions
                        </h3>
                        <p className="text-sm text-muted-foreground">{currentLesson.essayInstructions}</p>
                      </div>
                    )}

                    {/* Answer Method Info */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>Submission method:</span>
                      <span className="px-2 py-1 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded font-semibold">
                        {currentLesson.answerMethod === 'text' ? 'Text Only' :
                         currentLesson.answerMethod === 'file' ? 'File Upload Only' :
                         'Text & File Upload'}
                      </span>
                      {currentLesson.maxWords && (
                        <span className="px-2 py-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded font-semibold">
                          Max {currentLesson.maxWords} words
                        </span>
                      )}
                    </div>

                    {/* Text Answer */}
                    {(currentLesson.answerMethod === 'text' || currentLesson.answerMethod === 'both') && (
                      <div>
                        <label className="block text-sm font-semibold mb-2">Your Answer</label>
                        <textarea
                          value={essayText}
                          onChange={(e) => setEssayText(e.target.value)}
                          placeholder="Type your essay here..."
                          rows={12}
                          className="w-full px-4 py-3 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                        />
                        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                          <span>{essayText.split(/\s+/).filter(w => w).length} words</span>
                          {currentLesson.maxWords && (
                            <span className={essayText.split(/\s+/).filter(w => w).length > parseInt(currentLesson.maxWords) ? 'text-red-500' : ''}>
                              Max: {currentLesson.maxWords} words
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* File Upload */}
                    {(currentLesson.answerMethod === 'file' || currentLesson.answerMethod === 'both') && (
                      <div>
                        <label className="block text-sm font-semibold mb-2">Upload File (Optional)</label>
                        <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-purple-500 transition-all cursor-pointer">
                          <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                          <p className="text-sm font-semibold mb-1">Click to upload or drag and drop</p>
                          <p className="text-xs text-muted-foreground">PDF, DOCX up to 10MB</p>
                          {essayFile && (
                            <div className="mt-4 px-4 py-2 bg-green-500/10 text-green-600 dark:text-green-400 rounded-lg inline-flex items-center gap-2">
                              <File className="w-4 h-4" />
                              {essayFile.name}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      onClick={handleEssaySubmit}
                      disabled={
                        (currentLesson.answerMethod === 'text' && !essayText) ||
                        (currentLesson.answerMethod === 'file' && !essayFile) ||
                        (currentLesson.answerMethod === 'both' && !essayText && !essayFile)
                      }
                      className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      <Upload className="w-5 h-5" />
                      Submit Essay
                    </button>
                  </div>
                )}

                {/* Quiz Lesson */}
                {currentLesson.type === 'quiz' && currentLesson.questions && (
                  <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
                    <div className="flex items-center justify-between pb-4 border-b border-border">
                      <h2 className="text-xl font-bold">Quiz Assessment</h2>
                      <div className="text-sm text-muted-foreground">
                        {currentLesson.questions.length} Questions
                      </div>
                    </div>

                    {!quizSubmitted ? (
                      <>
                        {currentLesson.questions.map((question, qIndex) => (
                          <div key={question.id} className="bg-muted/30 rounded-xl p-4">
                            <div className="font-semibold mb-4 flex items-start gap-2">
                              <span className="w-6 h-6 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 flex items-center justify-center text-sm flex-shrink-0">
                                {qIndex + 1}
                              </span>
                              <span className="flex-1">{question.question}</span>
                            </div>
                            <div className="space-y-2 ml-8">
                              {question.options.map((option, optIndex) => (
                                <label
                                  key={optIndex}
                                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                                    quizAnswers[question.id] === optIndex
                                      ? 'bg-purple-500/10 border-purple-500'
                                      : 'bg-background border-border hover:border-purple-300'
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name={question.id}
                                    checked={quizAnswers[question.id] === optIndex}
                                    onChange={() => setQuizAnswers({ ...quizAnswers, [question.id]: optIndex })}
                                    className="w-4 h-4"
                                  />
                                  <span className="text-sm">{option}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        ))}

                        <button
                          onClick={handleQuizSubmit}
                          disabled={Object.keys(quizAnswers).length !== currentLesson.questions.length}
                          className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                          <CheckCircle className="w-5 h-5" />
                          Submit Quiz
                        </button>
                      </>
                    ) : (
                      <div className="space-y-4">
                        {/* Quiz Result */}
                        <div className={`rounded-xl p-6 text-center ${
                          quizScore >= 70 
                            ? 'bg-green-50 dark:bg-green-950/30 border-2 border-green-500'
                            : 'bg-red-50 dark:bg-red-950/30 border-2 border-red-500'
                        }`}>
                          <div className={`text-6xl font-bold mb-2 ${
                            quizScore >= 70 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {Math.round(quizScore)}%
                          </div>
                          <div className={`text-xl font-bold ${
                            quizScore >= 70 ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
                          }`}>
                            {quizScore >= 70 ? '🎉 Great Job!' : '😔 Keep Trying!'}
                          </div>
                          <p className="text-sm mt-2 text-muted-foreground">
                            You got {Object.keys(quizAnswers).filter(qId => {
                              const q = currentLesson.questions?.find(q => q.id === qId);
                              return q && quizAnswers[qId] === q.correctAnswer;
                            }).length} out of {currentLesson.questions.length} questions correct
                          </p>
                        </div>

                        {/* Review Answers */}
                        <div className="space-y-3">
                          {currentLesson.questions.map((question, qIndex) => {
                            const isCorrect = quizAnswers[question.id] === question.correctAnswer;
                            return (
                              <div key={question.id} className={`rounded-xl p-4 border-2 ${
                                isCorrect ? 'bg-green-50 dark:bg-green-950/20 border-green-500' : 'bg-red-50 dark:bg-red-950/20 border-red-500'
                              }`}>
                                <div className="font-semibold mb-2 flex items-center gap-2">
                                  {isCorrect ? (
                                    <CheckCircle className="w-5 h-5 text-green-600" />
                                  ) : (
                                    <X className="w-5 h-5 text-red-600" />
                                  )}
                                  <span>Question {qIndex + 1}</span>
                                </div>
                                <p className="text-sm mb-2">{question.question}</p>
                                <div className="text-sm">
                                  <div className={`${isCorrect ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                                    Your answer: {question.options[quizAnswers[question.id]]}
                                  </div>
                                  {!isCorrect && (
                                    <div className="text-green-700 dark:text-green-400 mt-1">
                                      Correct answer: {question.options[question.correctAnswer]}
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <button
                          onClick={() => {
                            setQuizSubmitted(false);
                            setQuizAnswers({});
                          }}
                          className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                        >
                          Retake Quiz
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Material Lesson */}
                {currentLesson.type === 'material' && (
                  <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
                    <div className="text-center py-12">
                      <div className="w-20 h-20 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-4">
                        <File className="w-10 h-10 text-amber-600" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">{currentLesson.fileName}</h3>
                      <p className="text-muted-foreground mb-6">
                        {currentLesson.materialType?.toUpperCase()} Document
                      </p>
                      <div className="flex gap-3 justify-center">
                        <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center gap-2">
                          <Download className="w-5 h-5" />
                          Download Material
                        </button>
                        <button
                          onClick={() => markLessonComplete(currentLesson.id)}
                          className="px-6 py-3 bg-muted hover:bg-muted/80 rounded-xl font-semibold transition-all flex items-center gap-2"
                        >
                          <CheckCircle className="w-5 h-5" />
                          Mark as Complete
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Notes Section */}
                <div className="bg-card rounded-2xl border border-border overflow-hidden">
                  <button
                    onClick={() => setShowNotes(!showNotes)}
                    className="w-full p-4 flex items-center justify-between hover:bg-muted transition-all"
                  >
                    <div className="flex items-center gap-2 font-semibold">
                      <MessageSquare className="w-5 h-5" />
                      Lesson Notes
                    </div>
                    {showNotes ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                  
                  <AnimatePresence>
                    {showNotes && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="border-t border-border"
                      >
                        <div className="p-4">
                          <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Take notes while learning..."
                            rows={6}
                            className="w-full px-4 py-3 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                          />
                          <button className="mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-all">
                            Save Notes
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {/* Final Exam View */}
            {showFinalExam && !currentLesson && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Exam Header */}
                <div className="bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 rounded-2xl border-2 border-red-200 dark:border-red-800 p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center text-white">
                      <ClipboardCheck className="w-8 h-8" />
                    </div>
                    <div className="flex-1">
                      <h1 className="text-2xl md:text-3xl font-bold mb-2">{finalExam.title}</h1>
                      <p className="text-muted-foreground mb-4">{finalExam.description}</p>
                      <div className="flex flex-wrap gap-3">
                        <div className="px-3 py-1.5 bg-red-500/10 text-red-600 dark:text-red-400 rounded-lg font-semibold text-sm">
                          {finalExam.questions.length} Questions
                        </div>
                        <div className="px-3 py-1.5 bg-red-500/10 text-red-600 dark:text-red-400 rounded-lg font-semibold text-sm">
                          {finalExam.duration} Minutes
                        </div>
                        <div className="px-3 py-1.5 bg-green-500/10 text-green-600 dark:text-green-400 rounded-lg font-semibold text-sm">
                          Passing: {finalExam.passingScore}%
                        </div>
                        <div className="px-3 py-1.5 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-lg font-semibold text-sm">
                          Attempts: {examAttempts}/{finalExam.maxAttempts}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {!finalExamSubmitted ? (
                  <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
                    {finalExam.questions.map((question, qIndex) => (
                      <div key={question.id} className="bg-muted/30 rounded-xl p-4">
                        <div className="font-semibold mb-4 flex items-start gap-2">
                          <span className="w-8 h-8 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center text-sm flex-shrink-0">
                            {qIndex + 1}
                          </span>
                          <span className="flex-1">{question.question}</span>
                        </div>
                        <div className="space-y-2 ml-10">
                          {question.options.map((option, optIndex) => (
                            <label
                              key={optIndex}
                              className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                                finalExamAnswers[question.id] === optIndex
                                  ? 'bg-red-500/10 border-red-500'
                                  : 'bg-background border-border hover:border-red-300'
                              }`}
                            >
                              <input
                                type="radio"
                                name={question.id}
                                checked={finalExamAnswers[question.id] === optIndex}
                                onChange={() => setFinalExamAnswers({ ...finalExamAnswers, [question.id]: optIndex })}
                                className="w-4 h-4"
                              />
                              <span className="text-sm">{option}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}

                    <button
                      onClick={handleFinalExamSubmit}
                      disabled={Object.keys(finalExamAnswers).length !== finalExam.questions.length}
                      className="w-full px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-5 h-5" />
                      Submit Final Exam
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Exam Result */}
                    <div className={`rounded-2xl p-8 text-center ${
                      finalExamScore >= finalExam.passingScore
                        ? 'bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-2 border-green-500'
                        : 'bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 border-2 border-red-500'
                    }`}>
                      <div className={`text-7xl font-bold mb-4 ${
                        finalExamScore >= finalExam.passingScore ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {Math.round(finalExamScore)}%
                      </div>
                      <div className={`text-2xl font-bold mb-2 ${
                        finalExamScore >= finalExam.passingScore 
                          ? 'text-green-700 dark:text-green-400' 
                          : 'text-red-700 dark:text-red-400'
                      }`}>
                        {finalExamScore >= finalExam.passingScore 
                          ? '🎉 Congratulations! You Passed!' 
                          : '😔 You Did Not Pass'}
                      </div>
                      <p className="text-muted-foreground mb-6">
                        Required passing score: {finalExam.passingScore}%
                      </p>

                      {finalExamScore >= finalExam.passingScore ? (
                        <div className="bg-white dark:bg-card rounded-xl p-6 space-y-3">
                          <div className="flex items-center justify-center gap-2 text-green-600 dark:text-green-400 font-bold">
                            <Award className="w-6 h-6" />
                            Certificate of Completion Earned!
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Your certificate has been automatically added to your profile and you've received a notification.
                          </p>
                          <button
                            onClick={() => setShowCertificate(true)}
                            className="w-full px-6 py-3 bg-gradient-to-r from-amber-600 to-yellow-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                          >
                            View Certificate
                          </button>
                        </div>
                      ) : (
                        <div className="bg-white dark:bg-card rounded-xl p-6 space-y-3">
                          {examAttempts < finalExam.maxAttempts ? (
                            <>
                              <div className="flex items-center justify-center gap-2 text-purple-600 dark:text-purple-400 font-bold">
                                <AlertCircle className="w-6 h-6" />
                                You Can Reattempt the Exam
                              </div>
                              <p className="text-sm text-muted-foreground">
                                You have {finalExam.maxAttempts - examAttempts} attempt(s) remaining
                              </p>
                              <button
                                onClick={handleRetakeExam}
                                className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                              >
                                Retake Exam
                              </button>
                            </>
                          ) : (
                            <>
                              <div className="flex items-center justify-center gap-2 text-orange-600 dark:text-orange-400 font-bold">
                                <Award className="w-6 h-6" />
                                Certificate of Attendance Issued
                              </div>
                              <p className="text-sm text-muted-foreground">
                                You've used all {finalExam.maxAttempts} attempts. A Certificate of Attendance has been issued to recognize your participation.
                              </p>
                              <button
                                onClick={() => setShowCertificate(true)}
                                className="w-full px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                              >
                                View Certificate
                              </button>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Graduation Project View */}
            {showGradProject && !currentLesson && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Project Header */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-2xl border-2 border-green-200 dark:border-green-800 p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white">
                      <GraduationCap className="w-8 h-8" />
                    </div>
                    <div className="flex-1">
                      <h1 className="text-2xl md:text-3xl font-bold mb-2">{gradProject.title}</h1>
                      <p className="text-muted-foreground mb-4">{gradProject.description}</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1.5 bg-green-500/10 text-green-600 dark:text-green-400 rounded-lg font-semibold text-sm">
                          Optional Project
                        </span>
                        <span className="px-3 py-1.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-lg font-semibold text-sm">
                          Deadline: {gradProject.deadline}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
                  {/* Requirements */}
                  <div className="bg-blue-50 dark:bg-blue-950/30 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                    <h3 className="font-bold mb-3 text-blue-900 dark:text-blue-300">Project Requirements</h3>
                    <ul className="space-y-2">
                      {gradProject.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-blue-800 dark:text-blue-400">
                          <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-blue-600" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Deliverables */}
                  <div className="bg-purple-50 dark:bg-purple-950/30 rounded-xl p-4 border border-purple-200 dark:border-purple-800">
                    <h3 className="font-bold mb-3 text-purple-900 dark:text-purple-300">Expected Deliverables</h3>
                    <ul className="space-y-2">
                      {gradProject.deliverables.map((del, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-purple-800 dark:text-purple-400">
                          <Star className="w-4 h-4 flex-shrink-0 mt-0.5 text-purple-600" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Submission */}
                  <div>
                    <h3 className="font-bold mb-4">Submit Your Project</h3>
                    
                    {(gradProject.answerMethod === 'text' || gradProject.answerMethod === 'both') && (
                      <div className="mb-4">
                        <label className="block text-sm font-semibold mb-2">Project Description & Links</label>
                        <textarea
                          value={projectText}
                          onChange={(e) => setProjectText(e.target.value)}
                          placeholder="Describe your project and include relevant links (GitHub, Live Demo, etc.)..."
                          rows={8}
                          className="w-full px-4 py-3 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                        />
                      </div>
                    )}

                    {(gradProject.answerMethod === 'file' || gradProject.answerMethod === 'both') && (
                      <div className="mb-4">
                        <label className="block text-sm font-semibold mb-2">Upload Project Files</label>
                        <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-green-500 transition-all cursor-pointer">
                          <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                          <p className="text-sm font-semibold mb-1">Click to upload project files</p>
                          <p className="text-xs text-muted-foreground">ZIP, PDF, or multiple files</p>
                        </div>
                      </div>
                    )}

                    <button className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2">
                      <Upload className="w-5 h-5" />
                      Submit Graduation Project
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Certificate View */}
            {showCertificate && !currentLesson && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20 rounded-2xl border-2 border-amber-200 dark:border-amber-800 p-8">
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center text-white mx-auto mb-4">
                      <Award className="w-10 h-10" />
                    </div>
                    <h1 className="text-3xl font-bold mb-2">
                      {finalExamScore >= finalExam.passingScore || examAttempts === 0
                        ? 'Certificate of Completion'
                        : 'Certificate of Attendance'}
                    </h1>
                    <p className="text-muted-foreground">This certifies that</p>
                  </div>

                  {/* Certificate Mock */}
                  <div className="bg-white dark:bg-card rounded-xl p-8 border-4 border-amber-400 shadow-2xl">
                    <div className="text-center space-y-4">
                      <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent">
                        John Doe
                      </div>
                      <p className="text-lg text-muted-foreground">
                        has successfully {finalExamScore >= finalExam.passingScore || examAttempts === 0 ? 'completed' : 'attended'}
                      </p>
                      <h2 className="text-2xl font-bold">{courseData.title}</h2>
                      <div className="pt-6 flex justify-between items-end border-t border-border mt-8">
                        <div className="text-left">
                          <div className="text-sm text-muted-foreground">Completion Date</div>
                          <div className="font-semibold">March 10, 2026</div>
                        </div>
                        {(finalExamScore >= finalExam.passingScore || examAttempts === 0) && (
                          <div className="text-center">
                            <div className="text-sm text-muted-foreground">Final Grade</div>
                            <div className="font-semibold text-green-600">{Math.round(finalExamScore)}%</div>
                          </div>
                        )}
                        <div className="text-right">
                          <div className="text-sm text-muted-foreground">Instructor</div>
                          <div className="font-semibold">{courseData.instructor}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                      Download Certificate
                    </button>
                    <button className="flex-1 px-6 py-3 bg-muted hover:bg-muted/80 rounded-xl font-semibold transition-all">
                      Share on LinkedIn
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Empty State */}
            {!currentLesson && !showFinalExam && !showGradProject && !showCertificate && (
              <div className="text-center py-20">
                <BookOpen className="w-20 h-20 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h2 className="text-2xl font-bold mb-2">Welcome to Your Course!</h2>
                <p className="text-muted-foreground mb-6">Select a lesson from the sidebar to start learning</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
