import { 
  ArrowLeft, ArrowRight, Save, Eye, Upload, Plus, Trash2, 
  GripVertical, Image as ImageIcon, Video, FileText,
  BookOpen, DollarSign, Users, Clock, Tag, Globe,
  CheckCircle, AlertCircle, Info, Settings, ChevronDown,
  ChevronUp, Play, X, File, HelpCircle, PenTool, Award,
  GraduationCap, ClipboardCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'essay' | 'quiz' | 'material';
  duration: string;
  isPreview?: boolean; // Allow non-subscribed students to preview this lesson
  // Video fields
  videoUrl?: string;
  // Essay fields
  essayPrompt?: string;
  essayInstructions?: string;
  answerMethod?: 'text' | 'file' | 'both'; // How students should answer
  maxWords?: string;
  // Quiz fields
  questions?: Array<{
    id: string;
    question: string;
    options: string[];
    correctAnswer: number;
  }>;
  // Material fields
  materialType?: 'pdf' | 'pptx' | 'docx' | 'mixed';
  materialUrl?: string;
  fileName?: string;
  // Mixed content fields (for combined materials)
  mixedContent?: Array<{
    id: string;
    type: 'image' | 'text' | 'document';
    content?: string; // For text content
    fileUrl?: string; // For image/document URL
    fileName?: string; // For document name
  }>;
}

interface Topic {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  isExpanded: boolean;
}

interface Section {
  id: string;
  title: string;
  description: string;
  topics: Topic[];
  isExpanded: boolean;
}

export function CreateCoursePage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [showPreview, setShowPreview] = useState(false);

  // Form Data
  const [courseData, setCourseData] = useState({
    title: '',
    subtitle: '',
    description: '',
    category: '',
    level: 'beginner',
    language: 'English',
    price: '',
    thumbnailUrl: '',
    promoVideoUrl: '',
    requirements: [''],
    learningOutcomes: [''],
    targetAudience: [''],
  });

  const [sections, setSections] = useState<Section[]>([
    {
      id: '1',
      title: '',
      description: '',
      topics: [],
      isExpanded: true,
    }
  ]);

  // Final Exam State
  const [finalExam, setFinalExam] = useState({
    title: 'Final Exam',
    description: '',
    passingScore: '70',
    duration: '60',
    questions: [] as Array<{
      id: string;
      question: string;
      options: string[];
      correctAnswer: number;
    }>
  });

  // Graduation Project State
  const [graduationProject, setGraduationProject] = useState({
    enabled: false,
    title: 'Graduation Project',
    description: '',
    requirements: [''],
    deliverables: [''],
    deadline: '',
    answerMethod: 'both' as 'text' | 'file' | 'both',
    maxWords: '',
  });

  // Certificate State
  const [certificate, setCertificate] = useState({
    enabled: true, // Always enabled - required
    completionTitle: 'Certificate of Completion',
    completionDescription: 'This certifies that the student has successfully completed the course',
    attendanceTitle: 'Certificate of Attendance',
    attendanceDescription: 'This certifies that the student has attended the course',
    allowReattempts: true,
    maxReattempts: '3',
    autoNotification: true,
    autoAddToProfile: true,
    certificateTemplate: 'modern', // modern, classic, minimal
    includeGrade: true,
    includeDate: true,
    signatoryName: '',
    signatoryTitle: '',
  });

  const categories = [
    'Web Development',
    'Mobile Development',
    'Data Science',
    'Machine Learning',
    'Graphic Design',
    'UI/UX Design',
    'Digital Marketing',
    'Business',
    'Photography',
    'Music',
  ];

  const levels = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
    { value: 'all', label: 'All Levels' },
  ];

  const steps = [
    { number: 1, title: 'Basic Info', icon: BookOpen },
    { number: 2, title: 'Curriculum', icon: FileText },
    { number: 3, title: 'Pricing', icon: DollarSign },
    { number: 4, title: 'Preview', icon: Eye },
  ];

  // Section Functions
  const addSection = () => {
    setSections([...sections, {
      id: Date.now().toString(),
      title: '',
      description: '',
      topics: [],
      isExpanded: true,
    }]);
  };

  const removeSection = (sectionId: string) => {
    setSections(sections.filter(s => s.id !== sectionId));
  };

  const toggleSection = (sectionId: string) => {
    setSections(sections.map(s =>
      s.id === sectionId ? { ...s, isExpanded: !s.isExpanded } : s
    ));
  };

  // Topic Functions
  const addTopic = (sectionId: string) => {
    setSections(sections.map(s =>
      s.id === sectionId
        ? {
            ...s,
            topics: [...s.topics, {
              id: Date.now().toString(),
              title: '',
              description: '',
              lessons: [],
              isExpanded: true,
            }]
          }
        : s
    ));
  };

  const removeTopic = (sectionId: string, topicId: string) => {
    setSections(sections.map(s =>
      s.id === sectionId
        ? { ...s, topics: s.topics.filter(t => t.id !== topicId) }
        : s
    ));
  };

  const toggleTopic = (sectionId: string, topicId: string) => {
    setSections(sections.map(s =>
      s.id === sectionId
        ? {
            ...s,
            topics: s.topics.map(t =>
              t.id === topicId ? { ...t, isExpanded: !t.isExpanded } : t
            )
          }
        : s
    ));
  };

  // Lesson Functions
  const addLesson = (sectionId: string, topicId: string) => {
    setSections(sections.map(s =>
      s.id === sectionId
        ? {
            ...s,
            topics: s.topics.map(t =>
              t.id === topicId
                ? {
                    ...t,
                    lessons: [...t.lessons, {
                      id: Date.now().toString(),
                      title: '',
                      type: 'video',
                      duration: '',
                      videoUrl: '',
                      isPreview: false,
                    }]
                  }
                : t
            )
          }
        : s
    ));
  };

  const removeLesson = (sectionId: string, topicId: string, lessonId: string) => {
    setSections(sections.map(s =>
      s.id === sectionId
        ? {
            ...s,
            topics: s.topics.map(t =>
              t.id === topicId
                ? { ...t, lessons: t.lessons.filter(l => l.id !== lessonId) }
                : t
            )
          }
        : s
    ));
  };

  const addArrayField = (field: 'requirements' | 'learningOutcomes' | 'targetAudience') => {
    setCourseData({
      ...courseData,
      [field]: [...courseData[field], '']
    });
  };

  const removeArrayField = (field: 'requirements' | 'learningOutcomes' | 'targetAudience', index: number) => {
    setCourseData({
      ...courseData,
      [field]: courseData[field].filter((_, i) => i !== index)
    });
  };

  const updateArrayField = (field: 'requirements' | 'learningOutcomes' | 'targetAudience', index: number, value: string) => {
    const newArray = [...courseData[field]];
    newArray[index] = value;
    setCourseData({
      ...courseData,
      [field]: newArray
    });
  };

  const handleSaveDraft = () => {
    console.log('Saving draft...', { courseData, sections });
    // Here you would save to backend
    alert('Course saved as draft!');
  };

  const handlePublish = () => {
    console.log('Publishing course...', { courseData, sections });
    // Here you would publish to backend
    alert('Course published successfully!');
    navigate('/instructor/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple-50/30 dark:via-purple-950/20 to-background pb-12">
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
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                <span className="bg-gradient-to-r from-purple-600 via-amber-500 to-purple-600 bg-clip-text text-transparent">Create New Course</span>
              </h1>
              <p className="text-muted-foreground">Build an amazing learning experience</p>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={handleSaveDraft}
                className="px-4 py-2 bg-card border border-border hover:bg-muted rounded-xl transition-all flex items-center gap-2 font-semibold"
              >
                <Save className="w-4 h-4" />
                Save Draft
              </button>
              <button 
                onClick={() => setShowPreview(!showPreview)}
                className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-xl transition-all flex items-center gap-2 font-semibold"
              >
                <Eye className="w-4 h-4" />
                Preview
              </button>
            </div>
          </div>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="bg-card rounded-2xl border border-border shadow-lg p-6">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <button
                      onClick={() => setCurrentStep(step.number)}
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                        currentStep >= step.number
                          ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      <step.icon className="w-5 h-5" />
                    </button>
                    <span className={`mt-2 text-xs font-semibold ${
                      currentStep >= step.number ? 'text-purple-600 dark:text-purple-400' : 'text-muted-foreground'
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`h-0.5 flex-1 transition-all ${
                      currentStep > step.number ? 'bg-gradient-to-r from-purple-600 to-amber-600' : 'bg-muted'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Form Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl border border-border shadow-lg p-8"
        >
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-purple-600" />
                  Course Basic Information
                </h2>
              </div>

              {/* Course Title */}
              <div>
                <label className="block text-sm font-semibold mb-2">Course Title *</label>
                <input
                  type="text"
                  value={courseData.title}
                  onChange={(e) => setCourseData({ ...courseData, title: e.target.value })}
                  placeholder="e.g., Complete Web Development Bootcamp 2024"
                  className="w-full px-4 py-3 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <p className="text-xs text-muted-foreground mt-1">Make it catchy and descriptive</p>
              </div>

              {/* Subtitle */}
              <div>
                <label className="block text-sm font-semibold mb-2">Subtitle</label>
                <input
                  type="text"
                  value={courseData.subtitle}
                  onChange={(e) => setCourseData({ ...courseData, subtitle: e.target.value })}
                  placeholder="Brief subtitle about your course"
                  className="w-full px-4 py-3 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold mb-2">Course Description *</label>
                <textarea
                  value={courseData.description}
                  onChange={(e) => setCourseData({ ...courseData, description: e.target.value })}
                  placeholder="Describe what students will learn in this course..."
                  rows={6}
                  className="w-full px-4 py-3 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                />
              </div>

              {/* Category & Level */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Category *</label>
                  <select
                    value={courseData.category}
                    onChange={(e) => setCourseData({ ...courseData, category: e.target.value })}
                    className="w-full px-4 py-3 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">Select a category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Level *</label>
                  <select
                    value={courseData.level}
                    onChange={(e) => setCourseData({ ...courseData, level: e.target.value })}
                    className="w-full px-4 py-3 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    {levels.map(level => (
                      <option key={level.value} value={level.value}>{level.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Language */}
              <div>
                <label className="block text-sm font-semibold mb-2">Language *</label>
                <input
                  type="text"
                  value={courseData.language}
                  onChange={(e) => setCourseData({ ...courseData, language: e.target.value })}
                  placeholder="e.g., English, Arabic"
                  className="w-full px-4 py-3 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Course Image */}
              <div>
                <label className="block text-sm font-semibold mb-2">Course Thumbnail *</label>
                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-purple-500 transition-all cursor-pointer">
                  <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-sm font-semibold mb-1">Click to upload or drag and drop</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG up to 5MB (Recommended: 1280x720)</p>
                </div>
              </div>

              {/* Learning Outcomes */}
              <div>
                <label className="block text-sm font-semibold mb-2">What will students learn? *</label>
                <div className="space-y-2">
                  {courseData.learningOutcomes.map((outcome, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={outcome}
                        onChange={(e) => updateArrayField('learningOutcomes', index, e.target.value)}
                        placeholder="e.g., Build responsive websites"
                        className="flex-1 px-4 py-2 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      {courseData.learningOutcomes.length > 1 && (
                        <button
                          onClick={() => removeArrayField('learningOutcomes', index)}
                          className="p-2 text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={() => addArrayField('learningOutcomes')}
                    className="w-full px-4 py-2 bg-muted hover:bg-muted/80 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Learning Outcome
                  </button>
                </div>
              </div>

              {/* Requirements */}
              <div>
                <label className="block text-sm font-semibold mb-2">Requirements</label>
                <div className="space-y-2">
                  {courseData.requirements.map((req, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={req}
                        onChange={(e) => updateArrayField('requirements', index, e.target.value)}
                        placeholder="e.g., Basic knowledge of HTML"
                        className="flex-1 px-4 py-2 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      {courseData.requirements.length > 1 && (
                        <button
                          onClick={() => removeArrayField('requirements', index)}
                          className="p-2 text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={() => addArrayField('requirements')}
                    className="w-full px-4 py-2 bg-muted hover:bg-muted/80 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Requirement
                  </button>
                </div>
              </div>

              {/* Target Audience */}
              <div>
                <label className="block text-sm font-semibold mb-2">Who is this course for?</label>
                <div className="space-y-2">
                  {courseData.targetAudience.map((audience, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={audience}
                        onChange={(e) => updateArrayField('targetAudience', index, e.target.value)}
                        placeholder="e.g., Beginner developers"
                        className="flex-1 px-4 py-2 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      {courseData.targetAudience.length > 1 && (
                        <button
                          onClick={() => removeArrayField('targetAudience', index)}
                          className="p-2 text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={() => addArrayField('targetAudience')}
                    className="w-full px-4 py-2 bg-muted hover:bg-muted/80 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Target Audience
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Curriculum */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                  <FileText className="w-6 h-6 text-purple-600" />
                  Course Curriculum
                </h2>
                <p className="text-muted-foreground mb-6">Organize your course content into sections and lessons</p>
              </div>

              {/* Sections */}
              <div className="space-y-4">
                {sections.map((section, sectionIndex) => (
                  <div key={section.id} className="bg-muted/50 rounded-xl p-4 border border-border">
                    {/* Section Header */}
                    <div className="flex items-center gap-3 mb-4">
                      <button className="cursor-move p-2 hover:bg-muted rounded-lg">
                        <GripVertical className="w-5 h-5 text-muted-foreground" />
                      </button>
                      <div className="flex-1">
                        <input
                          type="text"
                          placeholder={`Section ${sectionIndex + 1}: Title`}
                          value={section.title}
                          onChange={(e) => {
                            const newSections = [...sections];
                            newSections[sectionIndex].title = e.target.value;
                            setSections(newSections);
                          }}
                          className="w-full px-4 py-2 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-purple-500 font-semibold"
                        />
                      </div>
                      <button
                        onClick={() => toggleSection(section.id)}
                        className="p-2 hover:bg-muted rounded-lg"
                      >
                        {section.isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                      {sections.length > 1 && (
                        <button
                          onClick={() => removeSection(section.id)}
                          className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {section.isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="space-y-3"
                        >
                          {/* Section Description */}
                          <textarea
                            placeholder="Section description (optional)"
                            value={section.description}
                            onChange={(e) => {
                              const newSections = [...sections];
                              newSections[sectionIndex].description = e.target.value;
                              setSections(newSections);
                            }}
                            rows={2}
                            className="w-full px-4 py-2 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none text-sm"
                          />

                          {/* Topics */}
                          {section.topics.map((topic, topicIndex) => (
                            <div key={topic.id} className="ml-6 bg-background/70 rounded-lg p-3 border border-amber-200 dark:border-amber-800">
                              {/* Topic Header */}
                              <div className="flex items-center gap-2 mb-3">
                                <BookOpen className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                                <input
                                  type="text"
                                  placeholder={`Topic ${topicIndex + 1}: Title`}
                                  value={topic.title}
                                  onChange={(e) => {
                                    const newSections = [...sections];
                                    newSections[sectionIndex].topics[topicIndex].title = e.target.value;
                                    setSections(newSections);
                                  }}
                                  className="flex-1 px-3 py-2 bg-muted rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm font-semibold"
                                />
                                <button
                                  onClick={() => toggleTopic(section.id, topic.id)}
                                  className="p-1.5 hover:bg-muted rounded-lg"
                                >
                                  {topic.isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                </button>
                                <button
                                  onClick={() => removeTopic(section.id, topic.id)}
                                  className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>

                              <AnimatePresence>
                                {topic.isExpanded && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="space-y-2"
                                  >
                                    {/* Topic Description */}
                                    <textarea
                                      placeholder="Topic description (optional)"
                                      value={topic.description}
                                      onChange={(e) => {
                                        const newSections = [...sections];
                                        newSections[sectionIndex].topics[topicIndex].description = e.target.value;
                                        setSections(newSections);
                                      }}
                                      rows={1}
                                      className="w-full px-3 py-1.5 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none text-xs"
                                    />

                                    {/* Lessons */}
                                    {topic.lessons.map((lesson, lessonIndex) => (
                                      <div key={lesson.id} className="ml-4 space-y-2">
                                        {/* Lesson Header */}
                                        <div className="flex items-center gap-2 p-2 bg-background rounded-lg border border-border">
                                          {lesson.type === 'video' && <Video className="w-4 h-4 text-purple-600" />}
                                          {lesson.type === 'essay' && <FileText className="w-4 h-4 text-blue-600" />}
                                          {lesson.type === 'quiz' && <HelpCircle className="w-4 h-4 text-green-600" />}
                                          {lesson.type === 'material' && <File className="w-4 h-4 text-amber-600" />}

                                          <input
                                            type="text"
                                            placeholder="Lesson title"
                                            value={lesson.title}
                                            onChange={(e) => {
                                              const newSections = [...sections];
                                              newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].title = e.target.value;
                                              setSections(newSections);
                                            }}
                                            className="flex-1 px-2 py-1.5 bg-muted rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-purple-500 text-xs"
                                          />
                                          <select
                                            value={lesson.type}
                                            onChange={(e) => {
                                              const newSections = [...sections];
                                              newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].type = e.target.value as any;
                                              setSections(newSections);
                                            }}
                                            className="px-2 py-1.5 bg-muted rounded-lg border border-border focus:outline-none text-xs font-semibold"
                                          >
                                            <option value="video">🎥 Video</option>
                                            <option value="essay">📝 Essay</option>
                                            <option value="quiz">❓ Quiz</option>
                                            <option value="material">📎 Material</option>
                                          </select>
                                          <label className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 rounded-lg cursor-pointer border border-blue-500/20 transition-colors" title="Allow preview for non-subscribed students">
                                            <input
                                              type="checkbox"
                                              checked={lesson.isPreview || false}
                                              onChange={(e) => {
                                                const newSections = [...sections];
                                                newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].isPreview = e.target.checked;
                                                setSections(newSections);
                                              }}
                                              className="w-3.5 h-3.5 rounded border-blue-500"
                                            />
                                            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 whitespace-nowrap">Preview</span>
                                          </label>
                                          <button
                                            onClick={() => removeLesson(section.id, topic.id, lesson.id)}
                                            className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg"
                                          >
                                            <Trash2 className="w-3.5 h-3.5" />
                                          </button>
                                        </div>

                                        {/* Lesson Type Specific Fields */}
                                        <div className="ml-6 p-3 bg-muted/30 rounded-lg border border-border/50 space-y-2">
                                          {/* Video Fields */}
                                          {lesson.type === 'video' && (
                                            <div className="space-y-2">
                                              <div>
                                                <label className="block text-xs font-semibold mb-1 text-purple-600 dark:text-purple-400">Video URL *</label>
                                                <input
                                                  type="url"
                                                  placeholder="https://youtube.com/watch?v=... or upload video"
                                                  value={lesson.videoUrl || ''}
                                                  onChange={(e) => {
                                                    const newSections = [...sections];
                                                    newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].videoUrl = e.target.value;
                                                    setSections(newSections);
                                                  }}
                                                  className="w-full px-2 py-1.5 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-purple-500 text-xs"
                                                />
                                              </div>
                                              <div className="border-2 border-dashed border-purple-300 dark:border-purple-700 rounded-lg p-3 text-center hover:border-purple-500 transition-all cursor-pointer">
                                                <Upload className="w-6 h-6 mx-auto mb-1 text-purple-600 dark:text-purple-400" />
                                                <p className="text-[10px] font-semibold text-purple-600 dark:text-purple-400">Or upload video file</p>
                                                <p className="text-[9px] text-muted-foreground">MP4, MOV up to 500MB</p>
                                              </div>
                                            </div>
                                          )}

                                          {/* Essay Fields */}
                                          {lesson.type === 'essay' && (
                                            <div className="space-y-2">
                                              <div>
                                                <label className="block text-xs font-semibold mb-1 text-blue-600 dark:text-blue-400">Essay Prompt *</label>
                                                <textarea
                                                  placeholder="Write your essay prompt here..."
                                                  value={lesson.essayPrompt || ''}
                                                  onChange={(e) => {
                                                    const newSections = [...sections];
                                                    newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].essayPrompt = e.target.value;
                                                    setSections(newSections);
                                                  }}
                                                  rows={2}
                                                  className="w-full px-2 py-1.5 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs resize-none"
                                                />
                                              </div>
                                              <div>
                                                <label className="block text-xs font-semibold mb-1 text-blue-600 dark:text-blue-400">Answer Method *</label>
                                                <select
                                                  value={lesson.answerMethod || 'text'}
                                                  onChange={(e) => {
                                                    const newSections = [...sections];
                                                    newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].answerMethod = e.target.value as any;
                                                    setSections(newSections);
                                                  }}
                                                  className="w-full px-2 py-1.5 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                                                >
                                                  <option value="text">Text</option>
                                                  <option value="file">File Upload</option>
                                                  <option value="both">Text & File Upload</option>
                                                </select>
                                              </div>
                                            </div>
                                          )}

                                          {/* Quiz Fields */}
                                          {lesson.type === 'quiz' && (
                                            <div className="space-y-2">
                                              <div className="flex items-center justify-between">
                                                <label className="block text-xs font-semibold text-green-600 dark:text-green-400">Quiz Questions</label>
                                                <button
                                                  onClick={() => {
                                                    const newSections = [...sections];
                                                    if (!newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].questions) {
                                                      newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].questions = [];
                                                    }
                                                    newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].questions!.push({
                                                      id: Date.now().toString(),
                                                      question: '',
                                                      options: ['', '', '', ''],
                                                      correctAnswer: 0
                                                    });
                                                    setSections(newSections);
                                                  }}
                                                  className="px-2 py-0.5 bg-green-500/10 hover:bg-green-500/20 text-green-600 rounded text-[10px] font-semibold transition-all flex items-center gap-1"
                                                >
                                                  <Plus className="w-3 h-3" />
                                                  Add Question
                                                </button>
                                              </div>

                                              {lesson.questions && lesson.questions.length > 0 ? (
                                                <div className="space-y-2">
                                                  {lesson.questions.map((q, qIndex) => (
                                                    <div key={q.id} className="p-2 bg-background rounded-lg border border-green-200 dark:border-green-800 space-y-1">
                                                      <div className="flex gap-1">
                                                        <input
                                                          type="text"
                                                          placeholder={`Question ${qIndex + 1}`}
                                                          value={q.question}
                                                          onChange={(e) => {
                                                            const newSections = [...sections];
                                                            newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].questions![qIndex].question = e.target.value;
                                                            setSections(newSections);
                                                          }}
                                                          className="flex-1 px-2 py-1 bg-muted rounded text-[10px] border border-border focus:outline-none"
                                                        />
                                                        <button
                                                          onClick={() => {
                                                            const newSections = [...sections];
                                                            newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].questions =
                                                              newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].questions!.filter((_, i) => i !== qIndex);
                                                            setSections(newSections);
                                                          }}
                                                          className="p-1 text-red-500 hover:bg-red-500/10 rounded"
                                                        >
                                                          <X className="w-3 h-3" />
                                                        </button>
                                                      </div>
                                                      <div className="grid grid-cols-2 gap-1">
                                                        {q.options.map((opt, optIndex) => (
                                                          <div key={optIndex} className="flex items-center gap-0.5">
                                                            <input
                                                              type="radio"
                                                              name={`correct-${q.id}`}
                                                              checked={q.correctAnswer === optIndex}
                                                              onChange={() => {
                                                                const newSections = [...sections];
                                                                newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].questions![qIndex].correctAnswer = optIndex;
                                                                setSections(newSections);
                                                              }}
                                                              className="w-2.5 h-2.5"
                                                            />
                                                            <input
                                                              type="text"
                                                              placeholder={`Option ${optIndex + 1}`}
                                                              value={opt}
                                                              onChange={(e) => {
                                                                const newSections = [...sections];
                                                                newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].questions![qIndex].options[optIndex] = e.target.value;
                                                                setSections(newSections);
                                                              }}
                                                              className="flex-1 px-1.5 py-0.5 bg-muted rounded text-[10px] border border-border focus:outline-none"
                                                            />
                                                          </div>
                                                        ))}
                                                      </div>
                                                    </div>
                                                  ))}
                                                </div>
                                              ) : (
                                                <div className="text-center py-3 text-muted-foreground text-[10px]">
                                                  No questions yet. Click "Add Question" to start.
                                                </div>
                                              )}
                                            </div>
                                          )}

                                          {/* Material Fields */}
                                          {lesson.type === 'material' && (
                                            <div className="space-y-2">
                                              <div>
                                                <label className="block text-xs font-semibold mb-1 text-amber-600 dark:text-amber-400">Material Type *</label>
                                                <select
                                                  value={lesson.materialType || 'pdf'}
                                                  onChange={(e) => {
                                                    const newSections = [...sections];
                                                    newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].materialType = e.target.value as any;
                                                    // Initialize mixedContent array if selecting mixed type
                                                    if (e.target.value === 'mixed' && !newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].mixedContent) {
                                                      newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].mixedContent = [];
                                                    }
                                                    setSections(newSections);
                                                  }}
                                                  className="w-full px-2 py-1.5 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-amber-500 text-xs"
                                                >
                                                  <option value="pdf">📄 PDF Document</option>
                                                  <option value="pptx">📊 PowerPoint</option>
                                                  <option value="docx">📝 Word Document</option>
                                                  <option value="mixed">🎨 Mixed Content (Image + Text + Document)</option>
                                                </select>
                                              </div>

                                              {/* Regular Material Upload */}
                                              {lesson.materialType !== 'mixed' && (
                                                <div className="border-2 border-dashed border-amber-300 dark:border-amber-700 rounded-lg p-3 text-center hover:border-amber-500 transition-all cursor-pointer">
                                                  <File className="w-6 h-6 mx-auto mb-1 text-amber-600 dark:text-amber-400" />
                                                  <p className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">Upload {lesson.materialType?.toUpperCase() || 'PDF'}</p>
                                                  <p className="text-[9px] text-muted-foreground">Max 10MB</p>
                                                  {lesson.fileName && (
                                                    <div className="mt-1 px-2 py-0.5 bg-amber-500/10 rounded text-[10px] font-semibold text-amber-600">
                                                      📎 {lesson.fileName}
                                                    </div>
                                                  )}
                                                </div>
                                              )}

                                              {/* Mixed Content Section */}
                                              {lesson.materialType === 'mixed' && (
                                                <div className="space-y-2">
                                                  {/* Add Content Buttons */}
                                                  <div className="flex gap-2">
                                                    <button
                                                      onClick={() => {
                                                        const newSections = [...sections];
                                                        if (!newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].mixedContent) {
                                                          newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].mixedContent = [];
                                                        }
                                                        newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].mixedContent!.push({
                                                          id: Date.now().toString(),
                                                          type: 'image',
                                                          fileUrl: '',
                                                          fileName: ''
                                                        });
                                                        setSections(newSections);
                                                      }}
                                                      className="flex-1 px-2 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 rounded-lg text-[10px] font-semibold transition-all flex items-center justify-center gap-1"
                                                    >
                                                      <ImageIcon className="w-3 h-3" />
                                                      Add Image
                                                    </button>
                                                    <button
                                                      onClick={() => {
                                                        const newSections = [...sections];
                                                        if (!newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].mixedContent) {
                                                          newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].mixedContent = [];
                                                        }
                                                        newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].mixedContent!.push({
                                                          id: Date.now().toString(),
                                                          type: 'text',
                                                          content: ''
                                                        });
                                                        setSections(newSections);
                                                      }}
                                                      className="flex-1 px-2 py-1.5 bg-green-500/10 hover:bg-green-500/20 text-green-600 rounded-lg text-[10px] font-semibold transition-all flex items-center justify-center gap-1"
                                                    >
                                                      <FileText className="w-3 h-3" />
                                                      Add Text
                                                    </button>
                                                    <button
                                                      onClick={() => {
                                                        const newSections = [...sections];
                                                        if (!newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].mixedContent) {
                                                          newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].mixedContent = [];
                                                        }
                                                        newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].mixedContent!.push({
                                                          id: Date.now().toString(),
                                                          type: 'document',
                                                          fileUrl: '',
                                                          fileName: ''
                                                        });
                                                        setSections(newSections);
                                                      }}
                                                      className="flex-1 px-2 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 rounded-lg text-[10px] font-semibold transition-all flex items-center justify-center gap-1"
                                                    >
                                                      <File className="w-3 h-3" />
                                                      Add Document
                                                    </button>
                                                  </div>

                                                  {/* Mixed Content Items */}
                                                  {lesson.mixedContent && lesson.mixedContent.length > 0 ? (
                                                    <div className="space-y-2 max-h-64 overflow-y-auto">
                                                      {lesson.mixedContent.map((item, itemIndex) => (
                                                        <div key={item.id} className="p-2 bg-background rounded-lg border border-amber-200 dark:border-amber-800 space-y-1">
                                                          <div className="flex items-center justify-between mb-1">
                                                            <span className={`px-2 py-0.5 rounded text-[9px] font-semibold ${
                                                              item.type === 'image' ? 'bg-blue-500/10 text-blue-600' :
                                                              item.type === 'text' ? 'bg-green-500/10 text-green-600' :
                                                              'bg-amber-500/10 text-amber-600'
                                                            }`}>
                                                              {item.type === 'image' ? '🖼️ Image' :
                                                               item.type === 'text' ? '📝 Text' :
                                                               '📎 Document'}
                                                            </span>
                                                            <button
                                                              onClick={() => {
                                                                const newSections = [...sections];
                                                                newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].mixedContent =
                                                                  newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].mixedContent!.filter((_, i) => i !== itemIndex);
                                                                setSections(newSections);
                                                              }}
                                                              className="p-1 text-red-500 hover:bg-red-500/10 rounded"
                                                            >
                                                              <X className="w-3 h-3" />
                                                            </button>
                                                          </div>

                                                          {/* Image Upload */}
                                                          {item.type === 'image' && (
                                                            <div className="border border-dashed border-blue-300 dark:border-blue-700 rounded p-2 text-center hover:border-blue-500 transition-all cursor-pointer">
                                                              <ImageIcon className="w-4 h-4 mx-auto mb-0.5 text-blue-600 dark:text-blue-400" />
                                                              <p className="text-[9px] font-semibold text-blue-600 dark:text-blue-400">Upload Image</p>
                                                              <p className="text-[8px] text-muted-foreground">JPG, PNG up to 5MB</p>
                                                              {item.fileName && (
                                                                <div className="mt-1 px-2 py-0.5 bg-blue-500/10 rounded text-[9px] font-semibold text-blue-600">
                                                                  🖼️ {item.fileName}
                                                                </div>
                                                              )}
                                                            </div>
                                                          )}

                                                          {/* Text Content */}
                                                          {item.type === 'text' && (
                                                            <textarea
                                                              value={item.content || ''}
                                                              onChange={(e) => {
                                                                const newSections = [...sections];
                                                                newSections[sectionIndex].topics[topicIndex].lessons[lessonIndex].mixedContent![itemIndex].content = e.target.value;
                                                                setSections(newSections);
                                                              }}
                                                              placeholder="Enter text content..."
                                                              rows={3}
                                                              className="w-full px-2 py-1.5 bg-muted rounded border border-border focus:outline-none focus:ring-1 focus:ring-green-500 text-[10px] resize-none"
                                                            />
                                                          )}

                                                          {/* Document Upload */}
                                                          {item.type === 'document' && (
                                                            <div className="border border-dashed border-amber-300 dark:border-amber-700 rounded p-2 text-center hover:border-amber-500 transition-all cursor-pointer">
                                                              <File className="w-4 h-4 mx-auto mb-0.5 text-amber-600 dark:text-amber-400" />
                                                              <p className="text-[9px] font-semibold text-amber-600 dark:text-amber-400">Upload Document</p>
                                                              <p className="text-[8px] text-muted-foreground">PDF, DOC, PPT up to 10MB</p>
                                                              {item.fileName && (
                                                                <div className="mt-1 px-2 py-0.5 bg-amber-500/10 rounded text-[9px] font-semibold text-amber-600">
                                                                  📎 {item.fileName}
                                                                </div>
                                                              )}
                                                            </div>
                                                          )}
                                                        </div>
                                                      ))}
                                                    </div>
                                                  ) : (
                                                    <div className="text-center py-4 text-muted-foreground text-[10px] border-2 border-dashed border-amber-300 dark:border-amber-700 rounded-lg">
                                                      No content added yet. Click buttons above to add images, text, or documents.
                                                    </div>
                                                  )}
                                                </div>
                                              )}
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    ))}

                                    {/* Add Lesson Button */}
                                    <button
                                      onClick={() => addLesson(section.id, topic.id)}
                                      className="ml-4 w-full px-3 py-1.5 bg-background hover:bg-muted/80 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 border border-dashed border-border"
                                    >
                                      <Plus className="w-3.5 h-3.5" />
                                      Add Lesson
                                    </button>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ))}

                          {/* Add Topic Button */}
                          <button
                            onClick={() => addTopic(section.id)}
                            className="ml-6 w-full px-4 py-2 bg-gradient-to-r from-amber-600/10 to-amber-500/10 hover:from-amber-600/20 hover:to-amber-500/20 border border-dashed border-amber-300 dark:border-amber-700 rounded-lg text-amber-600 dark:text-amber-400 font-semibold transition-all flex items-center justify-center gap-2 text-sm"
                          >
                            <Plus className="w-4 h-4" />
                            Add Topic
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}

                {/* Add Section Button */}
                <button
                  onClick={addSection}
                  className="w-full px-6 py-4 bg-gradient-to-r from-purple-600/10 to-amber-600/10 hover:from-purple-600/20 hover:to-amber-600/20 border-2 border-dashed border-purple-300 dark:border-purple-700 rounded-xl text-purple-600 dark:text-purple-400 font-semibold transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add New Section
                </button>
              </div>

              {/* Divider */}
              <div className="my-8 border-t-2 border-dashed border-border"></div>

              {/* Final Exam Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center text-white">
                      <ClipboardCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold flex items-center gap-2">
                        Final Exam
                        <span className="px-2 py-0.5 bg-red-500/10 text-red-600 dark:text-red-400 rounded-full text-xs font-semibold">Required</span>
                      </h3>
                      <p className="text-sm text-muted-foreground">Test student understanding of the entire course</p>
                    </div>
                  </div>
                </div>

                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="bg-gradient-to-br from-red-50/50 to-pink-50/50 dark:from-red-950/20 dark:to-pink-950/20 rounded-xl p-6 border-2 border-red-200 dark:border-red-800"
                >
                    <div className="space-y-4">
                      {/* Exam Title */}
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-red-600 dark:text-red-400">Exam Title *</label>
                        <input
                          type="text"
                          value={finalExam.title}
                          onChange={(e) => setFinalExam({ ...finalExam, title: e.target.value })}
                          className="w-full px-4 py-2 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-red-500"
                        />
                      </div>

                      {/* Exam Description */}
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-red-600 dark:text-red-400">Exam Description</label>
                        <textarea
                          value={finalExam.description}
                          onChange={(e) => setFinalExam({ ...finalExam, description: e.target.value })}
                          placeholder="Describe what this exam covers..."
                          rows={3}
                          className="w-full px-4 py-2 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
                        />
                      </div>

                      {/* Exam Settings */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold mb-2 text-red-600 dark:text-red-400">Passing Score (%) *</label>
                          <input
                            type="number"
                            value={finalExam.passingScore}
                            onChange={(e) => setFinalExam({ ...finalExam, passingScore: e.target.value })}
                            placeholder="70"
                            min="0"
                            max="100"
                            className="w-full px-4 py-2 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-red-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-2 text-red-600 dark:text-red-400">Duration (minutes) *</label>
                          <input
                            type="number"
                            value={finalExam.duration}
                            onChange={(e) => setFinalExam({ ...finalExam, duration: e.target.value })}
                            placeholder="60"
                            min="1"
                            className="w-full px-4 py-2 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-red-500"
                          />
                        </div>
                      </div>

                      {/* Exam Questions */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <label className="block text-sm font-semibold text-red-600 dark:text-red-400">Exam Questions *</label>
                          <button
                            onClick={() => {
                              setFinalExam({
                                ...finalExam,
                                questions: [...finalExam.questions, {
                                  id: Date.now().toString(),
                                  question: '',
                                  options: ['', '', '', ''],
                                  correctAnswer: 0
                                }]
                              });
                            }}
                            className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-600 rounded-lg text-sm font-semibold transition-all flex items-center gap-1"
                          >
                            <Plus className="w-4 h-4" />
                            Add Question
                          </button>
                        </div>

                        {finalExam.questions.length > 0 ? (
                          <div className="space-y-3">
                            {finalExam.questions.map((q, qIndex) => (
                              <div key={q.id} className="p-4 bg-background rounded-lg border border-red-200 dark:border-red-800 space-y-3">
                                <div className="flex gap-2">
                                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-red-500/10 text-red-600 text-xs font-bold flex-shrink-0">
                                    {qIndex + 1}
                                  </span>
                                  <input
                                    type="text"
                                    placeholder="Question text"
                                    value={q.question}
                                    onChange={(e) => {
                                      const newQuestions = [...finalExam.questions];
                                      newQuestions[qIndex].question = e.target.value;
                                      setFinalExam({ ...finalExam, questions: newQuestions });
                                    }}
                                    className="flex-1 px-3 py-2 bg-muted rounded-lg border border-border focus:outline-none text-sm"
                                  />
                                  <button
                                    onClick={() => {
                                      setFinalExam({
                                        ...finalExam,
                                        questions: finalExam.questions.filter((_, i) => i !== qIndex)
                                      });
                                    }}
                                    className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>
                                <div className="grid grid-cols-2 gap-2 ml-8">
                                  {q.options.map((opt, optIndex) => (
                                    <div key={optIndex} className="flex items-center gap-2">
                                      <input
                                        type="radio"
                                        name={`exam-correct-${q.id}`}
                                        checked={q.correctAnswer === optIndex}
                                        onChange={() => {
                                          const newQuestions = [...finalExam.questions];
                                          newQuestions[qIndex].correctAnswer = optIndex;
                                          setFinalExam({ ...finalExam, questions: newQuestions });
                                        }}
                                        className="w-4 h-4"
                                      />
                                      <input
                                        type="text"
                                        placeholder={`Option ${optIndex + 1}`}
                                        value={opt}
                                        onChange={(e) => {
                                          const newQuestions = [...finalExam.questions];
                                          newQuestions[qIndex].options[optIndex] = e.target.value;
                                          setFinalExam({ ...finalExam, questions: newQuestions });
                                        }}
                                        className="flex-1 px-2 py-1 bg-muted rounded text-xs border border-border focus:outline-none"
                                      />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-8 text-muted-foreground text-sm border-2 border-dashed border-border rounded-lg">
                            No questions yet. Click "Add Question" to create exam questions.
                          </div>
                        )}
                      </div>
                    </div>
                </motion.div>
              </div>

              {/* Graduation Project Section */}
              <div className="space-y-4 mt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold flex items-center gap-2">
                        Graduation Project
                        <span className="px-2 py-0.5 bg-green-500/10 text-green-600 dark:text-green-400 rounded-full text-xs font-semibold">Optional</span>
                      </h3>
                      <p className="text-sm text-muted-foreground">Final project to demonstrate course skills</p>
                    </div>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={graduationProject.enabled}
                      onChange={(e) => setGraduationProject({ ...graduationProject, enabled: e.target.checked })}
                      className="w-5 h-5 rounded border-border"
                    />
                    <span className="text-sm font-semibold">Enable</span>
                  </label>
                </div>

                {graduationProject.enabled && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="bg-gradient-to-br from-green-50/50 to-emerald-50/50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-xl p-6 border-2 border-green-200 dark:border-green-800"
                  >
                    <div className="space-y-4">
                      {/* Project Title */}
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-green-600 dark:text-green-400">Project Title *</label>
                        <input
                          type="text"
                          value={graduationProject.title}
                          onChange={(e) => setGraduationProject({ ...graduationProject, title: e.target.value })}
                          className="w-full px-4 py-2 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>

                      {/* Project Description */}
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-green-600 dark:text-green-400">Project Description *</label>
                        <textarea
                          value={graduationProject.description}
                          onChange={(e) => setGraduationProject({ ...graduationProject, description: e.target.value })}
                          placeholder="Describe the graduation project requirements and goals..."
                          rows={4}
                          className="w-full px-4 py-2 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                        />
                      </div>

                      {/* Answer Method */}
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-green-600 dark:text-green-400">Submission Method *</label>
                        <select
                          value={graduationProject.answerMethod}
                          onChange={(e) => setGraduationProject({ ...graduationProject, answerMethod: e.target.value as any })}
                          className="w-full px-4 py-2 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-green-500"
                        >
                          <option value="text">Text Submission</option>
                          <option value="file">File Upload Only</option>
                          <option value="both">Text & File Upload</option>
                        </select>
                        <p className="text-xs text-muted-foreground mt-1">How students should submit their project</p>
                      </div>

                      {/* Deadline */}
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-green-600 dark:text-green-400">Deadline</label>
                        <input
                          type="text"
                          value={graduationProject.deadline}
                          onChange={(e) => setGraduationProject({ ...graduationProject, deadline: e.target.value })}
                          placeholder="e.g., 2 weeks after course completion"
                          className="w-full px-4 py-2 bg-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>

                      {/* Requirements */}
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-green-600 dark:text-green-400">Project Requirements</label>
                        <div className="space-y-2">
                          {graduationProject.requirements.map((req, index) => (
                            <div key={index} className="flex gap-2">
                              <input
                                type="text"
                                value={req}
                                onChange={(e) => {
                                  const newReqs = [...graduationProject.requirements];
                                  newReqs[index] = e.target.value;
                                  setGraduationProject({ ...graduationProject, requirements: newReqs });
                                }}
                                placeholder="e.g., Must include responsive design"
                                className="flex-1 px-3 py-2 bg-background rounded-lg border border-border focus:outline-none text-sm"
                              />
                              {graduationProject.requirements.length > 1 && (
                                <button
                                  onClick={() => {
                                    setGraduationProject({
                                      ...graduationProject,
                                      requirements: graduationProject.requirements.filter((_, i) => i !== index)
                                    });
                                  }}
                                  className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          ))}
                          <button
                            onClick={() => {
                              setGraduationProject({
                                ...graduationProject,
                                requirements: [...graduationProject.requirements, '']
                              });
                            }}
                            className="w-full px-3 py-2 bg-background hover:bg-muted rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 border border-dashed border-border"
                          >
                            <Plus className="w-4 h-4" />
                            Add Requirement
                          </button>
                        </div>
                      </div>

                      {/* Deliverables */}
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-green-600 dark:text-green-400">Expected Deliverables</label>
                        <div className="space-y-2">
                          {graduationProject.deliverables.map((del, index) => (
                            <div key={index} className="flex gap-2">
                              <input
                                type="text"
                                value={del}
                                onChange={(e) => {
                                  const newDels = [...graduationProject.deliverables];
                                  newDels[index] = e.target.value;
                                  setGraduationProject({ ...graduationProject, deliverables: newDels });
                                }}
                                placeholder="e.g., Source code on GitHub"
                                className="flex-1 px-3 py-2 bg-background rounded-lg border border-border focus:outline-none text-sm"
                              />
                              {graduationProject.deliverables.length > 1 && (
                                <button
                                  onClick={() => {
                                    setGraduationProject({
                                      ...graduationProject,
                                      deliverables: graduationProject.deliverables.filter((_, i) => i !== index)
                                    });
                                  }}
                                  className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          ))}
                          <button
                            onClick={() => {
                              setGraduationProject({
                                ...graduationProject,
                                deliverables: [...graduationProject.deliverables, '']
                              });
                            }}
                            className="w-full px-3 py-2 bg-background hover:bg-muted rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 border border-dashed border-border"
                          >
                            <Plus className="w-4 h-4" />
                            Add Deliverable
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Certificate Section */}
              <div className="space-y-4 mt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center text-white">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold flex items-center gap-2">
                        Course Certificate
                        <span className="px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-full text-xs font-semibold">Required</span>
                      </h3>
                      <p className="text-sm text-muted-foreground">Automatic certificate system for course completion</p>
                    </div>
                  </div>
                  <div className="px-3 py-1.5 bg-green-500/10 text-green-600 dark:text-green-400 rounded-lg text-xs font-bold flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Always Enabled
                  </div>
                </div>

                
              </div>
            </div>
          )}

          {/* Step 3: Pricing */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                  Course Pricing
                </h2>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-amber-50 dark:from-purple-950/30 dark:to-amber-950/30 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
                <Info className="w-5 h-5 text-purple-600 dark:text-purple-400 mb-2" />
                <p className="text-sm text-muted-foreground">
                  Set a price for your course. You can also offer it for free to attract more students.
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Course Price (USD) *</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="number"
                    value={courseData.price}
                    onChange={(e) => setCourseData({ ...courseData, price: e.target.value })}
                    placeholder="0.00"
                    className="w-full pl-12 pr-4 py-3 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">Set to 0 for a free course</p>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-muted/50 rounded-xl border border-border">
                  <p className="text-sm text-muted-foreground mb-1">Your Revenue (70%)</p>
                  <p className="text-2xl font-bold text-green-600">
                    ${courseData.price ? (parseFloat(courseData.price) * 0.7).toFixed(2) : '0.00'}
                  </p>
                </div>
                <div className="p-4 bg-muted/50 rounded-xl border border-border">
                  <p className="text-sm text-muted-foreground mb-1">Platform Fee (30%)</p>
                  <p className="text-2xl font-bold text-purple-600">
                    ${courseData.price ? (parseFloat(courseData.price) * 0.3).toFixed(2) : '0.00'}
                  </p>
                </div>
                <div className="p-4 bg-muted/50 rounded-xl border border-border">
                  <p className="text-sm text-muted-foreground mb-1">Student Pays</p>
                  <p className="text-2xl font-bold">
                    ${courseData.price || '0.00'}
                  </p>
                </div>
              </div>

              <div className="bg-amber-50 dark:bg-amber-950/30 rounded-xl p-6 border border-amber-200 dark:border-amber-800">
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                  Pricing Tips
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Research similar courses to set a competitive price</li>
                  <li>• Consider offering promotional discounts for early enrollments</li>
                  <li>• Free courses can help you build your audience</li>
                  <li>• You can always change the price later</li>
                </ul>
              </div>
            </div>
          )}

          {/* Step 4: Preview */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Eye className="w-6 h-6 text-purple-600" />
                  Course Preview
                </h2>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/30 dark:to-blue-950/30 rounded-xl p-6 border border-green-200 dark:border-green-800">
                <CheckCircle className="w-6 h-6 text-green-600 mb-2" />
                <h3 className="font-bold mb-2">Course Ready for Review!</h3>
                <p className="text-sm text-muted-foreground">
                  Review your course details below before publishing. You can always edit later.
                </p>
              </div>

              {/* Course Preview Card */}
              <div className="border border-border rounded-xl overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-purple-500 to-amber-500 flex items-center justify-center text-white">
                  <ImageIcon className="w-16 h-16 opacity-50" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{courseData.title || 'Course Title'}</h3>
                  <p className="text-muted-foreground mb-4">{courseData.subtitle || 'Course subtitle'}</p>
                  
                  <div className="flex flex-wrap gap-3 mb-4">
                    <span className="px-3 py-1 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-full text-sm font-semibold">
                      {courseData.category || 'Category'}
                    </span>
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full text-sm font-semibold">
                      {courseData.level}
                    </span>
                    <span className="px-3 py-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-full text-sm font-semibold">
                      {courseData.language}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4">
                    {courseData.description || 'Course description will appear here...'}
                  </p>

                  <div className="border-t border-border pt-4">
                    <h4 className="font-bold mb-3">What you'll learn:</h4>
                    <div className="grid md:grid-cols-2 gap-2">
                      {courseData.learningOutcomes.filter(o => o).map((outcome, index) => (
                        <div key={index} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-border pt-4 mt-4">
                    <h4 className="font-bold mb-3">Course Content:</h4>
                    <p className="text-sm text-muted-foreground">
                      {sections.length} sections • {sections.reduce((acc, s) => acc + (s.lessons?.length || 0), 0)} lessons
                    </p>
                  </div>

                  <div className="border-t border-border pt-4 mt-4 flex items-center justify-between">
                    <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent">
                      ${courseData.price || 'Free'}
                    </div>
                    <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold">
                      Enroll Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            <button
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
              className="px-6 py-3 bg-muted hover:bg-muted/80 rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>

            <div className="flex gap-3">
              {currentStep < 4 ? (
                <button
                  onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center gap-2"
                >
                  Next Step
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <>
                  <button
                    onClick={handleSaveDraft}
                    className="px-6 py-3 bg-muted hover:bg-muted/80 rounded-xl font-semibold transition-all flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save as Draft
                  </button>
                  <button
                    onClick={handlePublish}
                    className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Publish Course
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}