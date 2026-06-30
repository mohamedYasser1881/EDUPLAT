import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  ArrowLeft,
  BookOpen,
  Save,
  Eye,
  Plus,
  X,
  GraduationCap,
  Clock,
  BarChart,
  Upload,
  Image as ImageIcon,
} from 'lucide-react';

interface Course {
  id: number;
  title: string;
  duration: string;
  category: string;
}

export function CreateTrackPage() {
  const navigate = useNavigate();

  const [trackData, setTrackData] = useState({
    title: '',
    description: '',
    level: 'Beginner' as 'Beginner' | 'Intermediate' | 'Advanced',
    duration: '',
  });

  const [trackImage, setTrackImage] = useState<string | null>(null);
  const [skills, setSkills] = useState<string[]>([]);
  const [currentSkill, setCurrentSkill] = useState('');
  const [selectedCourses, setSelectedCourses] = useState<number[]>([]);
  const [showPreview, setShowPreview] = useState(false);

  // Mock courses - in real app, these would come from instructor's courses
  const availableCourses: Course[] = [
    { id: 1, title: 'Complete Web Development Bootcamp', duration: '42 hours', category: 'Development' },
    { id: 2, title: 'Advanced React Development', duration: '28 hours', category: 'Development' },
    { id: 3, title: 'Node.js Backend Masterclass', duration: '35 hours', category: 'Development' },
    { id: 4, title: 'TypeScript Fundamentals', duration: '18 hours', category: 'Development' },
    { id: 5, title: 'MongoDB Database Design', duration: '22 hours', category: 'Database' },
    { id: 6, title: 'RESTful API Development', duration: '25 hours', category: 'Backend' },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTrackImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddSkill = () => {
    if (currentSkill.trim() && !skills.includes(currentSkill.trim())) {
      setSkills([...skills, currentSkill.trim()]);
      setCurrentSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const toggleCourse = (courseId: number) => {
    if (selectedCourses.includes(courseId)) {
      setSelectedCourses(selectedCourses.filter(id => id !== courseId));
    } else {
      setSelectedCourses([...selectedCourses, courseId]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would save the track
    console.log('Track Data:', { ...trackData, trackImage, skills, selectedCourses });
    alert('Track created successfully! (This is a demo)');
    navigate('/instructor/dashboard');
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-500/10 text-green-600 border-green-500/30';
      case 'Intermediate':
        return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/30';
      case 'Advanced':
        return 'bg-red-500/10 text-red-600 border-red-500/30';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/instructor/dashboard')}
              className="p-2 hover:bg-muted rounded-lg transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-3xl font-bold">Create Learning Track</h1>
              <p className="text-muted-foreground">Build a comprehensive learning path for students</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setShowPreview(!showPreview)}
              className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-xl hover:bg-muted transition-all"
            >
              <Eye className="w-4 h-4" />
              {showPreview ? 'Hide' : 'Show'} Preview
            </button>
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold"
            >
              <Save className="w-4 h-4" />
              Create Track
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-2xl p-6 border border-border"
            >
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-primary" />
                Basic Information
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Track Title *</label>
                  <input
                    type="text"
                    required
                    value={trackData.title}
                    onChange={(e) => setTrackData({ ...trackData, title: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g., Full Stack Developer"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Description *</label>
                  <textarea
                    required
                    value={trackData.description}
                    onChange={(e) => setTrackData({ ...trackData, description: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    rows={4}
                    placeholder="Describe what students will learn in this track..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Level *</label>
                    <select
                      value={trackData.level}
                      onChange={(e) => setTrackData({ ...trackData, level: e.target.value as any })}
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Duration *</label>
                    <input
                      type="text"
                      required
                      value={trackData.duration}
                      onChange={(e) => setTrackData({ ...trackData, duration: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="e.g., 6 months"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Track Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl p-6 border border-border"
            >
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-primary" />
                Track Image
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-3">Upload Track Cover Image *</label>
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="track-image-upload"
                    />
                    <label
                      htmlFor="track-image-upload"
                      className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-border rounded-xl hover:border-primary transition-all cursor-pointer bg-muted/30 hover:bg-muted/50"
                    >
                      {trackImage ? (
                        <div className="relative w-full h-full">
                          <img
                            src={trackImage}
                            alt="Track preview"
                            className="w-full h-full object-cover rounded-xl"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                            <div className="text-white text-center">
                              <Upload className="w-8 h-8 mx-auto mb-2" />
                              <p className="text-sm font-semibold">Click to change image</p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center p-6">
                          <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                          <p className="text-sm font-semibold mb-1">Click to upload track image</p>
                          <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB</p>
                        </div>
                      )}
                    </label>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Upload an image that represents your learning track. Recommended size: 800x400px
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-2xl p-6 border border-border"
            >
              <h2 className="text-xl font-bold mb-6">Key Skills</h2>

              <div className="space-y-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={currentSkill}
                    onChange={(e) => setCurrentSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                    className="flex-1 px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g., React, Node.js, MongoDB"
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="px-4 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>

                {skills.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium flex items-center gap-2"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(skill)}
                          className="hover:bg-primary/20 rounded-full p-0.5 transition-all"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>

            {/* Course Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card rounded-2xl p-6 border border-border"
            >
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                Select Courses ({selectedCourses.length} selected)
              </h2>

              <div className="space-y-3">
                {availableCourses.map((course) => (
                  <label
                    key={course.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedCourses.includes(course.id)
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedCourses.includes(course.id)}
                      onChange={() => toggleCourse(course.id)}
                      className="w-5 h-5 text-primary rounded focus:ring-2 focus:ring-primary"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold">{course.title}</h3>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <BarChart className="w-3 h-3" />
                          {course.category}
                        </span>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Preview Section */}
          {showPreview && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-24">
                <h2 className="text-xl font-bold mb-4">Preview</h2>
                <div className="bg-card rounded-2xl overflow-hidden border border-border">
                  {/* Track Image Header */}
                  <div className="relative h-48">
                    {trackImage ? (
                      <img
                        src={trackImage}
                        alt="Track preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                        <ImageIcon className="w-16 h-16 text-white/50" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute top-3 right-3">
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-sm ${getLevelColor(trackData.level)}`}>
                        {trackData.level}
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white mb-1">{trackData.title || 'Track Title'}</h3>
                      <p className="text-white/90 text-sm line-clamp-2">{trackData.description || 'Track description will appear here...'}</p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="p-3 bg-muted rounded-xl">
                        <div className="text-sm text-muted-foreground mb-1">Courses</div>
                        <div className="text-xl font-bold">{selectedCourses.length}</div>
                      </div>
                      <div className="p-3 bg-muted rounded-xl">
                        <div className="text-sm text-muted-foreground mb-1">Duration</div>
                        <div className="text-xl font-bold">{trackData.duration || 'N/A'}</div>
                      </div>
                    </div>

                    {/* Skills */}
                    {skills.length > 0 && (
                      <div className="mb-6">
                        <div className="text-sm font-semibold mb-3">Key Skills:</div>
                        <div className="flex flex-wrap gap-2">
                          {skills.map((skill, index) => (
                            <span key={index} className="px-3 py-1 bg-muted rounded-full text-xs font-medium">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
