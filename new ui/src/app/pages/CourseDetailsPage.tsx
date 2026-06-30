import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  Star, Users, Clock, BookOpen, Award, CheckCircle, PlayCircle,
  ChevronDown, ChevronUp, Globe, Monitor, FileText, Download,
  Shield, Infinity, Smartphone, Share2, Heart, TrendingUp,
  DollarSign, Calendar, BarChart3, Target, Zap, MessageSquare,
  ThumbsUp, Video, Code, BookMarked, GraduationCap, Trophy
} from 'lucide-react';

interface Course {
  id: number;
  title: string;
  instructor: string;
  image: string;
  rating: number;
  students: number;
  duration: string;
  price: string;
  category: string;
}

interface Track {
  id: number;
  title: string;
  description: string;
  image: string;
  courses: number;
  duration: string;
  students: number;
  level: string;
  category: string;
  includedCourses: string[];
}

export function CourseDetailsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedSection, setExpandedSection] = useState<string>('curriculum');
  const [isFavorite, setIsFavorite] = useState(false);

  // Get course or track data from state
  const course = location.state?.course as Course | undefined;
  const track = location.state?.track as Track | undefined;

  // Determine if it's a course or track
  const isTrack = !!track;
  const itemData = isTrack ? track : course;

  if (!itemData) {
    navigate('/courses');
    return null;
  }

  // Course curriculum (for demonstration)
  const curriculum = [
    {
      section: 'Introduction',
      lessons: 5,
      duration: '45 min',
      items: [
        { title: 'Course Overview', duration: '10 min', type: 'video', isPreview: true },
        { title: 'Getting Started', duration: '8 min', type: 'video', isPreview: true },
        { title: 'Tools & Setup', duration: '12 min', type: 'video', isPreview: false },
        { title: 'Your First Project', duration: '10 min', type: 'video', isPreview: false },
        { title: 'Quiz: Introduction', duration: '5 min', type: 'quiz', isPreview: false },
      ]
    },
    {
      section: 'Core Concepts',
      lessons: 12,
      duration: '3h 20m',
      items: [
        { title: 'Understanding the Basics', duration: '15 min', type: 'video', isPreview: false },
        { title: 'Advanced Techniques', duration: '25 min', type: 'video', isPreview: false },
        { title: 'Practical Examples', duration: '30 min', type: 'video', isPreview: false },
        { title: 'Hands-on Exercise', duration: '20 min', type: 'exercise', isPreview: false },
        { title: 'Section Quiz', duration: '10 min', type: 'quiz', isPreview: false },
      ]
    },
    {
      section: 'Advanced Topics',
      lessons: 10,
      duration: '2h 45m',
      items: [
        { title: 'Expert Strategies', duration: '22 min', type: 'video', isPreview: false },
        { title: 'Real-World Projects', duration: '35 min', type: 'video', isPreview: false },
        { title: 'Best Practices', duration: '18 min', type: 'video', isPreview: false },
        { title: 'Case Studies', duration: '28 min', type: 'video', isPreview: false },
      ]
    },
    {
      section: 'Final Project',
      lessons: 6,
      duration: '1h 30m',
      items: [
        { title: 'Project Brief', duration: '10 min', type: 'reading', isPreview: false },
        { title: 'Building the Project', duration: '45 min', type: 'video', isPreview: false },
        { title: 'Code Review', duration: '20 min', type: 'video', isPreview: false },
        { title: 'Submit Project', duration: '15 min', type: 'exercise', isPreview: false },
      ]
    }
  ];

  // Course features
  const features = [
    { icon: Video, label: 'On-demand video', value: isTrack ? `${track.courses} courses` : '42 hours' },
    { icon: FileText, label: 'Articles', value: '15 articles' },
    { icon: Download, label: 'Downloadable resources', value: '23 resources' },
    { icon: Code, label: 'Coding exercises', value: '45 exercises' },
    { icon: Infinity, label: 'Full lifetime access', value: 'Forever' },
    { icon: Smartphone, label: 'Access on mobile and TV', value: 'Yes' },
    { icon: Award, label: 'Certificate of completion', value: 'Yes' },
  ];

  // Instructor info
  const instructorInfo = {
    name: isTrack ? 'Multiple Instructors' : course?.instructor || 'Expert Instructor',
    title: 'Senior Developer & Educator',
    students: 150000,
    courses: isTrack ? track.courses : 12,
    rating: isTrack ? 4.8 : course?.rating || 4.9,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NzIyMTg3Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    bio: 'Passionate educator with 10+ years of industry experience. Dedicated to helping students achieve their learning goals through practical, hands-on instruction.'
  };

  // Student reviews
  const reviews = [
    {
      name: 'Sarah M.',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Outstanding course! The instructor explains everything clearly and the projects are very practical. Highly recommended!',
      helpful: 234
    },
    {
      name: 'Michael K.',
      rating: 5,
      date: '1 month ago',
      comment: 'Best investment I made in my career. Went from beginner to confident in just a few weeks. The community support is amazing too!',
      helpful: 189
    },
    {
      name: 'Emma L.',
      rating: 4,
      date: '1 month ago',
      comment: 'Great content and well-structured. Some sections could be more in-depth, but overall excellent value for money.',
      helpful: 142
    }
  ];

  // What you'll learn
  const learningOutcomes = [
    'Master fundamental concepts and techniques',
    'Build real-world projects from scratch',
    'Understand industry best practices',
    'Develop problem-solving skills',
    'Create a professional portfolio',
    'Gain confidence in your abilities',
    'Learn advanced strategies and patterns',
    'Prepare for professional opportunities'
  ];

  // Requirements
  const requirements = [
    'Basic computer skills',
    'No prior experience required',
    'Access to a computer with internet',
    'Willingness to learn and practice'
  ];

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? '' : section);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple-50/30 dark:via-purple-950/20 to-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left: Course Info */}
            <div className="lg:col-span-2">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-sm text-purple-200 mb-4">
                <button onClick={() => navigate('/courses')} className="hover:text-white transition-colors">
                  Courses
                </button>
                <span>/</span>
                <button onClick={() => navigate('/courses')} className="hover:text-white transition-colors">
                  {isTrack ? track.category : course?.category}
                </button>
                <span>/</span>
                <span className="text-white">{itemData.title}</span>
              </div>

              {/* Category Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500 rounded-full text-sm font-semibold mb-4">
                {isTrack ? (
                  <>
                    <Target className="w-4 h-4" />
                    Learning Track
                  </>
                ) : (
                  <>
                    <BookOpen className="w-4 h-4" />
                    Course
                  </>
                )}
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{itemData.title}</h1>

              {/* Description */}
              <p className="text-lg text-purple-100 mb-6">
                {isTrack
                  ? track.description
                  : `Master ${course?.title.toLowerCase()} with comprehensive, hands-on training. Learn from industry experts and build real-world projects.`
                }
              </p>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold">{isTrack ? track.level : course?.rating}</span>
                  </div>
                  {!isTrack && <span className="text-purple-200">({(course?.students || 0).toLocaleString()} ratings)</span>}
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>{(itemData.students || 0).toLocaleString()} students</span>
                </div>
                <div className="flex items-center gap-2">
                  {isTrack ? (
                    <>
                      <BookOpen className="w-5 h-5" />
                      <span>{track.courses} courses</span>
                    </>
                  ) : (
                    <>
                      <Clock className="w-5 h-5" />
                      <span>{course?.duration} total</span>
                    </>
                  )}
                </div>
              </div>

              {/* Instructor */}
              <div className="flex items-center gap-3">
                <span className="text-purple-200">Created by</span>
                <span className="font-semibold">{instructorInfo.name}</span>
              </div>
            </div>

            {/* Right: Preview Card */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-2xl border border-border sticky top-4"
              >
                {/* Preview Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={itemData.image}
                    alt={itemData.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center">
                    <button className="w-16 h-16 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all hover:scale-110 group">
                      <PlayCircle className="w-8 h-8 text-purple-600 group-hover:text-purple-700" />
                    </button>
                  </div>
                  <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-all"
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                  </button>
                </div>

                <div className="p-6">
                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent">
                        {isTrack ? '$199.99' : course?.price}
                      </span>
                      <span className="text-lg text-muted-foreground line-through">$299.99</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-red-500 font-semibold">
                      <Zap className="w-4 h-4" />
                      <span>33% off • Offer ends soon!</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <button
                      onClick={() => navigate('/enrollment', { state: { course, track } })}
                      className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all"
                    >
                      Enroll Now
                    </button>
                    <button className="w-full px-6 py-3 bg-muted hover:bg-muted/80 rounded-xl font-semibold transition-all">
                      Add to Cart
                    </button>
                  </div>

                  {/* Money-back guarantee */}
                  <div className="mt-6 p-4 bg-green-50 dark:bg-green-950/20 rounded-xl border border-green-200 dark:border-green-800">
                    <div className="flex items-center gap-2 text-green-700 dark:text-green-400 font-semibold mb-1">
                      <Shield className="w-5 h-5" />
                      <span>30-Day Money-Back Guarantee</span>
                    </div>
                    <p className="text-sm text-green-600 dark:text-green-500">
                      Full refund if you're not satisfied
                    </p>
                  </div>

                  {/* Share */}
                  <button className="w-full mt-4 px-4 py-2 border border-border hover:bg-muted rounded-xl font-semibold transition-all flex items-center justify-center gap-2">
                    <Share2 className="w-4 h-4" />
                    Share this {isTrack ? 'track' : 'course'}
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* What You'll Learn */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-2xl border border-border shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                What You'll Learn
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {learningOutcomes.map((outcome, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{outcome}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Course Content / Curriculum */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl border border-border shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <BookOpen className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  Course Content
                </h2>
                <div className="text-sm text-muted-foreground">
                  {isTrack ? `${track.courses} courses` : `${curriculum.reduce((acc, section) => acc + section.lessons, 0)} lessons`} • {isTrack ? track.duration : course?.duration}
                </div>
              </div>

              {isTrack ? (
                // Track: Show included courses with details
                <div className="space-y-3">
                  {track.includedCourses.map((courseName, index) => {
                    // Generate mock course data for each course in track
                    const mockCourse = {
                      id: 100 + index,
                      title: courseName,
                      instructor: ['Dr. Sarah Johnson', 'Prof. Michael Chen', 'Alex Martinez', 'Dr. Emily Davis', 'James Wilson'][index % 5],
                      image: [
                        'https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2dyYW1taW5nfGVufDF8fHx8MTc3MjE3MDU0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
                        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdWxsJTIwc3RhY2slMjB3ZWIlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NzIyMTg3Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
                        'https://images.unsplash.com/photo-1633250391894-397930e3f5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NzIxNTg5MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
                      ][index % 3],
                      rating: 4.5 + (Math.random() * 0.4),
                      students: 8000 + Math.floor(Math.random() * 12000),
                      duration: `${Math.floor(Math.random() * 8) + 4}h ${Math.floor(Math.random() * 60)}min`,
                      price: `$${(Math.floor(Math.random() * 6) + 4) * 10 + 9}.99`,
                      category: track.category,
                    };

                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => navigate('/course-details', { state: { course: mockCourse } })}
                        className="border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
                      >
                        <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-muted/30 to-muted/50 group-hover:from-purple-50/50 group-hover:to-amber-50/50 dark:group-hover:from-purple-900/20 dark:group-hover:to-amber-900/20 transition-all">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-amber-600 rounded-lg flex items-center justify-center text-white font-bold text-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                            {index + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3 mb-2">
                              <h3 className="font-bold text-lg group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{courseName}</h3>
                              <div className="flex items-center gap-2">
                                <span className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                                  View Details
                                </span>
                                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                              Comprehensive course covering essential concepts, practical applications, and hands-on projects. Includes video lectures, quizzes, and assignments.
                            </p>
                            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1.5">
                                <Video className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                                <span>{Math.floor(Math.random() * 20) + 15} lectures</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                                <span>{mockCourse.duration}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <BookMarked className="w-4 h-4 text-green-600 dark:text-green-400" />
                                <span>{Math.floor(Math.random() * 5) + 2} quizzes</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Trophy className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                <span>{Math.floor(Math.random() * 3) + 1} projects</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                // Course: Show curriculum sections
                <div className="space-y-3">
                  {curriculum.map((section, sectionIndex) => (
                    <div
                      key={sectionIndex}
                      className="border border-border rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() => toggleSection(`section-${sectionIndex}`)}
                        className="w-full flex items-center justify-between p-4 bg-muted/30 hover:bg-muted/50 transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <div className="text-left">
                            <h3 className="font-bold">{section.section}</h3>
                            <p className="text-sm text-muted-foreground">
                              {section.lessons} lessons • {section.duration}
                            </p>
                          </div>
                        </div>
                        {expandedSection === `section-${sectionIndex}` ? (
                          <ChevronUp className="w-5 h-5 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-muted-foreground" />
                        )}
                      </button>

                      <AnimatePresence>
                        {expandedSection === `section-${sectionIndex}` && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="p-4 space-y-2 bg-background">
                              {section.items.map((item, itemIndex) => (
                                <div
                                  key={itemIndex}
                                  onClick={() => {
                                    if (item.isPreview && course) {
                                      navigate(`/course/${course.id}`, {
                                        state: {
                                          course,
                                          selectedLesson: {
                                            section: section.section,
                                            lesson: item.title,
                                            type: item.type,
                                            duration: item.duration
                                          }
                                        }
                                      });
                                    }
                                  }}
                                  className={`border border-border rounded-lg p-4 hover:bg-muted/50 transition-all group ${
                                    item.isPreview ? 'cursor-pointer hover:border-purple-500 dark:hover:border-purple-400 hover:shadow-md' : ''
                                  }`}
                                >
                                  <div className="flex items-start justify-between mb-2">
                                    <div className="flex items-start gap-3 flex-1">
                                      <div className="mt-0.5">
                                        {item.type === 'video' && <PlayCircle className={`w-5 h-5 text-purple-600 dark:text-purple-400 ${item.isPreview ? 'group-hover:scale-110 transition-transform' : ''}`} />}
                                        {item.type === 'quiz' && <BookMarked className="w-5 h-5 text-amber-600 dark:text-amber-400" />}
                                        {item.type === 'exercise' && <Code className="w-5 h-5 text-green-600 dark:text-green-400" />}
                                        {item.type === 'reading' && <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
                                      </div>
                                      <div className="flex-1">
                                        <h4 className={`font-semibold text-sm mb-1 ${item.isPreview ? 'group-hover:text-purple-600 dark:group-hover:text-purple-400' : ''}`}>
                                          {item.title}
                                        </h4>
                                        <p className="text-xs text-muted-foreground leading-relaxed">
                                          {item.type === 'video' && 'Watch this comprehensive video lecture covering key concepts and practical demonstrations.'}
                                          {item.type === 'quiz' && 'Test your understanding with this interactive quiz featuring multiple-choice questions.'}
                                          {item.type === 'exercise' && 'Apply what you learned through hands-on coding exercises and challenges.'}
                                          {item.type === 'reading' && 'Essential reading material with detailed explanations and examples.'}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-3 ml-3">
                                      {item.isPreview && (
                                        <span className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full font-semibold whitespace-nowrap group-hover:bg-purple-200 dark:group-hover:bg-purple-800/50 transition-colors">
                                          Preview
                                        </span>
                                      )}
                                      <span className="text-sm text-muted-foreground font-medium whitespace-nowrap">{item.duration}</span>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-3 text-xs text-muted-foreground mt-2 pt-2 border-t border-border/50">
                                    <div className="flex items-center gap-1.5">
                                      <Target className="w-3.5 h-3.5" />
                                      <span className="capitalize">{item.type}</span>
                                    </div>
                                    {item.type === 'video' && (
                                      <>
                                        <span>•</span>
                                        <div className="flex items-center gap-1.5">
                                          <Monitor className="w-3.5 h-3.5" />
                                          <span>HD Quality</span>
                                        </div>
                                        {item.isPreview && (
                                          <>
                                            <span>•</span>
                                            <div className="flex items-center gap-1.5 text-purple-600 dark:text-purple-400 font-semibold">
                                              <PlayCircle className="w-3.5 h-3.5" />
                                              <span>Click to Watch</span>
                                            </div>
                                          </>
                                        )}
                                      </>
                                    )}
                                    {(item.type === 'exercise' || item.type === 'quiz') && (
                                      <>
                                        <span>•</span>
                                        <div className="flex items-center gap-1.5">
                                          <CheckCircle className="w-3.5 h-3.5" />
                                          <span>Graded</span>
                                        </div>
                                      </>
                                    )}
                                    {item.type === 'reading' && (
                                      <>
                                        <span>•</span>
                                        <div className="flex items-center gap-1.5">
                                          <Download className="w-3.5 h-3.5" />
                                          <span>Downloadable</span>
                                        </div>
                                      </>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Requirements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-2xl border border-border shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Target className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                Requirements
              </h2>
              <ul className="space-y-3">
                {requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400 mt-2" />
                    <span className="text-sm">{requirement}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Instructor */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card rounded-2xl border border-border shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold mb-6">Instructor</h2>
              <div className="flex gap-6">
                <img
                  src={instructorInfo.image}
                  alt={instructorInfo.name}
                  className="w-24 h-24 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">{instructorInfo.name}</h3>
                  <p className="text-muted-foreground mb-4">{instructorInfo.title}</p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        <Star className="w-4 h-4 text-amber-500" />
                        <span className="font-bold">{instructorInfo.rating}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Rating</p>
                    </div>
                    <div>
                      <div className="font-bold mb-1">{(instructorInfo.students / 1000).toFixed(0)}K</div>
                      <p className="text-xs text-muted-foreground">Students</p>
                    </div>
                    <div>
                      <div className="font-bold mb-1">{instructorInfo.courses}</div>
                      <p className="text-xs text-muted-foreground">Courses</p>
                    </div>
                    <div>
                      <div className="font-bold mb-1">150+</div>
                      <p className="text-xs text-muted-foreground">Reviews</p>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground">{instructorInfo.bio}</p>
                </div>
              </div>
            </motion.div>

            {/* Student Reviews */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-card rounded-2xl border border-border shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Student Reviews</h2>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold">{isTrack ? '4.8' : course?.rating}</span>
                  <span className="text-muted-foreground">({(itemData.students / 10).toFixed(0)} reviews)</span>
                </div>
              </div>

              <div className="space-y-6">
                {reviews.map((review, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="pb-6 border-b border-border last:border-0 last:pb-0"
                  >
                    <div className="flex items-start gap-4 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                        {review.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h4 className="font-bold">{review.name}</h4>
                            <p className="text-xs text-muted-foreground">{review.date}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm mb-3">{review.comment}</p>
                        <div className="flex items-center gap-4">
                          <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                            <ThumbsUp className="w-4 h-4" />
                            <span>Helpful ({review.helpful})</span>
                          </button>
                          <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                            <MessageSquare className="w-4 h-4" />
                            <span>Reply</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <button className="w-full mt-6 px-4 py-3 border border-border hover:bg-muted rounded-xl font-semibold transition-all">
                Show More Reviews
              </button>
            </motion.div>
          </div>

          {/* Right Sidebar: Features & Info */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-6">
              {/* This course includes */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-2xl border border-border shadow-lg p-6"
              >
                <h3 className="text-xl font-bold mb-6">This {isTrack ? 'track' : 'course'} includes:</h3>
                <div className="space-y-4">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <feature.icon className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{feature.label}</p>
                        <p className="text-xs text-muted-foreground">{feature.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 rounded-2xl p-6 text-white shadow-lg"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Trophy className="w-6 h-6" />
                  <h3 className="text-xl font-bold">Achievement</h3>
                </div>
                <p className="text-sm mb-4 text-white/90">
                  Join over {(itemData.students / 1000).toFixed(0)}K students who have already transformed their careers!
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                    <div className="text-2xl font-bold mb-1">{isTrack ? '94%' : '96%'}</div>
                    <p className="text-xs text-white/80">Completion rate</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                    <div className="text-2xl font-bold mb-1">{isTrack ? track.level : '4.9'}</div>
                    <p className="text-xs text-white/80">{isTrack ? 'Level' : 'Average rating'}</p>
                  </div>
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-card rounded-2xl border-2 border-purple-600 dark:border-purple-400 shadow-lg p-6"
              >
                <h3 className="text-xl font-bold mb-3">Ready to start learning?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Join thousands of students and take the next step in your career journey today!
                </p>
                <button
                  onClick={() => navigate('/enrollment', { state: { course, track } })}
                  className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all"
                >
                  Enroll Now
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
