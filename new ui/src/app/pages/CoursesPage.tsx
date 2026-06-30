import { Search, Filter, Star, Users, Clock, BookOpen, Target, TrendingUp, X, DollarSign, Award, CheckCircle, ChevronLeft, ChevronRight, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { courses as coursesApi } from '../../lib/api';

export function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTrackCategory, setSelectedTrackCategory] = useState('All');
  const [showFilterPanel, setShowFilterPanel] = useState(true);
  const [coursesPage, setCoursesPage] = useState(1);
  const [tracksPage, setTracksPage] = useState(1);
  const coursesPerPage = 5;
  const tracksPerPage = 4;

  // ── API state ──────────────────────────────────────────────────────────────
  const [apiCourses, setApiCourses] = useState<any[]>([]);
  const [apiLoading, setApiLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    coursesApi.list()
      .then(data => { setApiCourses(data); setApiError(''); })
      .catch(e => setApiError(e.message || 'Could not load courses'))
      .finally(() => setApiLoading(false));
  }, []);

  // Filter states
  const [filters, setFilters] = useState({
    categories: [] as string[],
    levels: [] as string[],
    priceRange: { min: 0, max: 200 },
    minRating: 0,
    duration: [] as string[],
  });

  const categories = ['All', 'Development', 'Design', 'Business', 'Marketing', 'Data Science'];

  // Courses from API (with fallback shape mapping)
  const courses = (apiCourses.length > 0 ? apiCourses : []).map((c: any) => ({
    id: c.id,
    title: c.title,
    instructor: c.instructor,
    image: c.thumbnailUrl || 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
    rating: c.rating ?? 4.5,
    students: c.students ?? 0,
    duration: c.duration ?? '—',
    price: 'Free',
    category: (c.tags && c.tags[0]) ? c.tags[0] : 'Development',
  }));

  const trackCategories = ['All', 'Development', 'Design', 'Business', 'Marketing', 'Data Science'];

  const tracks = [
    {
      id: 1,
      title: 'Full-Stack Web Developer Path',
      description: 'Master front-end and back-end development from scratch',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdWxsJTIwc3RhY2slMjB3ZWIlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NzIyMTg3Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      courses: 12,
      duration: '6 months',
      students: 25000,
      level: 'Beginner',
      category: 'Development',
      includedCourses: [
        'HTML & CSS Fundamentals',
        'JavaScript Mastery',
        'React.js Complete Guide',
        'Node.js & Express',
        'MongoDB Database',
        'Full-Stack Projects'
      ]
    },
    {
      id: 2,
      title: 'UI/UX Design Specialist',
      description: 'Learn user research, wireframing, prototyping, and visual design',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMHV4JTIwZGVzaWdufGVufDF8fHx8MTc3MjIxODczOXww&ixlib=rb-4.1.0&q=80&w=1080',
      courses: 10,
      duration: '5 months',
      students: 18500,
      level: 'Intermediate',
      category: 'Design',
      includedCourses: [
        'Design Principles',
        'User Research Methods',
        'Figma Advanced',
        'Prototyping & Wireframing',
        'Visual Design'
      ]
    },
    {
      id: 3,
      title: 'Data Scientist Career Track',
      description: 'From data analysis to machine learning and AI',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW50aXN0JTIwYW5hbHlzaXN8ZW58MXx8fHwxNzcyMjE4NzM5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      courses: 15,
      duration: '8 months',
      students: 21300,
      level: 'Advanced',
      category: 'Data Science',
      includedCourses: [
        'Python for Data Science',
        'Statistics & Probability',
        'Data Visualization',
        'Machine Learning',
        'Deep Learning',
        'AI Projects'
      ]
    },
    {
      id: 4,
      title: 'Digital Marketing Mastery',
      description: 'Complete marketing strategy from SEO to social media',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nfGVufDF8fHx8MTc3MjIxODczOXww&ixlib=rb-4.1.0&q=80&w=1080',
      courses: 9,
      duration: '4 months',
      students: 15700,
      level: 'Beginner',
      category: 'Marketing',
      includedCourses: [
        'SEO Fundamentals',
        'Social Media Marketing',
        'Content Marketing',
        'Email Marketing',
        'Analytics & Reporting'
      ]
    },
    {
      id: 5,
      title: 'Mobile App Developer Pro',
      description: 'Build cross-platform mobile applications',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudCUyMHByb2dyYW1taW5nfGVufDF8fHx8MTc3MjIxODczOXww&ixlib=rb-4.1.0&q=80&w=1080',
      courses: 11,
      duration: '6 months',
      students: 19200,
      level: 'Intermediate',
      category: 'Development',
      includedCourses: [
        'React Native Basics',
        'Mobile UI/UX',
        'API Integration',
        'State Management',
        'App Deployment'
      ]
    },
    {
      id: 6,
      title: 'Business Analytics Professional',
      description: 'Master business intelligence and data-driven decisions',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW50aXN0JTIwYW5hbHlzaXN8ZW58MXx8fHwxNzcyMjE4NzM5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      courses: 8,
      duration: '5 months',
      students: 12800,
      level: 'Professional',
      category: 'Business',
      includedCourses: [
        'Business Intelligence',
        'Data Analytics',
        'Excel Advanced',
        'Tableau & PowerBI',
        'Strategic Decision Making'
      ]
    },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    
    // Advanced filters
    const matchesAdvancedCategory = filters.categories.length === 0 || filters.categories.includes(course.category);
    const priceValue = parseFloat(course.price.replace('$', ''));
    const matchesPrice = priceValue >= filters.priceRange.min && priceValue <= filters.priceRange.max;
    const matchesRating = course.rating >= filters.minRating;
    
    // Duration filter
    let matchesDuration = filters.duration.length === 0;
    if (!matchesDuration) {
      const durationValue = parseInt(course.duration);
      for (const dur of filters.duration) {
        if (dur === '< 10 hours' && durationValue < 10) matchesDuration = true;
        if (dur === '10-20 hours' && durationValue >= 10 && durationValue <= 20) matchesDuration = true;
        if (dur === '20-30 hours' && durationValue > 20 && durationValue <= 30) matchesDuration = true;
        if (dur === '> 30 hours' && durationValue > 30) matchesDuration = true;
      }
    }
    
    return matchesSearch && matchesCategory && matchesAdvancedCategory && matchesPrice && matchesRating && matchesDuration;
  });

  const filteredTracks = tracks.filter((track) => {
    const matchesCategory = selectedTrackCategory === 'All' || track.category === selectedTrackCategory;
    
    // Advanced filters
    const matchesAdvancedCategory = filters.categories.length === 0 || filters.categories.includes(track.category);
    const matchesLevel = filters.levels.length === 0 || filters.levels.includes(track.level);
    
    return matchesCategory && matchesAdvancedCategory && matchesLevel;
  });

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple-50/30 dark:via-purple-950/20 to-background">
      <div className="flex relative">
        {/* Toggle Filter Button - Shows when sidebar is hidden */}
        <AnimatePresence>
          {!showFilterPanel && (
            <motion.button
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={() => setShowFilterPanel(true)}
              className="fixed top-24 left-0 z-50 pl-3 pr-4 py-4 bg-gradient-to-br from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white rounded-r-full shadow-2xl hover:shadow-purple-500/50 transition-all hover:pr-5 group"
              aria-label="Open Filters"
            >
              <div className="flex flex-col items-center gap-1.5">
                <Filter className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-bold tracking-wider" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
                    FILTERS
                  </span>
                </div>
              </div>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Fixed Sidebar Filter - 20% width with AnimatePresence */}
        <AnimatePresence>
          {showFilterPanel && (
            <motion.aside
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-1/5 min-w-[250px] fixed top-0 left-0 h-screen overflow-y-auto border-r border-border bg-card/95 backdrop-blur-md shadow-xl z-50"
            >
              <div className="p-6">
                {/* Filter Header with Close Button */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-600/10 to-amber-600/10 dark:from-purple-500/20 dark:to-amber-500/20 rounded-full border border-purple-300/20 dark:border-purple-500/20">
                      <Filter className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      <span className="text-xs font-semibold text-purple-700 dark:text-purple-300">Filters</span>
                    </div>
                    
                    {/* Close Button */}
                    <button
                      onClick={() => setShowFilterPanel(false)}
                      className="p-2 hover:bg-muted rounded-lg transition-all hover:scale-110 group"
                      aria-label="Close Filters"
                    >
                      <X className="w-5 h-5 text-muted-foreground group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
                    </button>
                  </div>
                  <h2 className="text-xl font-bold text-foreground">Filter Courses</h2>
                </div>

                {/* Search */}
                <div className="mb-6">
                  <label className="text-sm font-semibold mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search courses..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                    />
                  </div>
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold mb-3">Category</h4>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-300 ${
                          selectedCategory === category
                            ? 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white font-semibold shadow-md'
                            : 'bg-muted hover:bg-muted/80 text-foreground'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Level Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold mb-3">Level</h4>
                  <div className="space-y-2">
                    {['All Levels', 'Beginner', 'Intermediate', 'Advanced', 'Professional'].map((level) => (
                      <label key={level} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={level === 'All Levels' ? filters.levels.length === 0 : filters.levels.includes(level)}
                          onChange={() => {
                            if (level === 'All Levels') {
                              setFilters({ ...filters, levels: [] });
                            } else {
                              if (filters.levels.includes(level)) {
                                setFilters({ ...filters, levels: filters.levels.filter(l => l !== level) });
                              } else {
                                setFilters({ ...filters, levels: [...filters.levels, level] });
                              }
                            }
                          }}
                          className="w-4 h-4 rounded border-border text-purple-600 focus:ring-purple-500"
                        />
                        <span className="text-sm group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          {level}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold mb-3">Price Range</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.priceRange.min}
                        onChange={(e) => setFilters({ ...filters, priceRange: { ...filters.priceRange, min: parseFloat(e.target.value) || 0 } })}
                        className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                      />
                      <span className="text-muted-foreground">-</span>
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.priceRange.max}
                        onChange={(e) => setFilters({ ...filters, priceRange: { ...filters.priceRange, max: parseFloat(e.target.value) || 200 } })}
                        className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Minimum Rating Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold mb-3">Minimum Rating</h4>
                  <div className="space-y-2">
                    {[0, 3, 4, 4.5].map((rating) => (
                      <label key={rating} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="radio"
                          name="rating"
                          checked={filters.minRating === rating}
                          onChange={() => setFilters({ ...filters, minRating: rating })}
                          className="w-4 h-4 border-border text-purple-600 focus:ring-purple-500"
                        />
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                            {rating === 0 ? 'All' : `${rating}+`}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Duration Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold mb-3">Duration</h4>
                  <div className="space-y-2">
                    {['< 10 hours', '10-20 hours', '20-30 hours', '> 30 hours'].map((duration) => (
                      <label key={duration} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={filters.duration.includes(duration)}
                          onChange={() => {
                            if (filters.duration.includes(duration)) {
                              setFilters({ ...filters, duration: filters.duration.filter(d => d !== duration) });
                            } else {
                              setFilters({ ...filters, duration: [...filters.duration, duration] });
                            }
                          }}
                          className="w-4 h-4 rounded border-border text-purple-600 focus:ring-purple-500"
                        />
                        <span className="text-sm group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          {duration}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setFilters({
                      categories: [],
                      levels: [],
                      priceRange: { min: 0, max: 200 },
                      minRating: 0,
                      duration: [],
                    });
                  }}
                  className="w-full px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg text-sm font-semibold transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content - 80% width */}
        <main className={`flex-1 py-8 px-6 transition-all duration-300 ${showFilterPanel ? 'ml-[20%] min-w-0' : 'ml-0'}`}>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600/10 to-amber-600/10 dark:from-purple-500/20 dark:to-amber-500/20 rounded-full mb-4 border border-purple-300/20 dark:border-purple-500/20">
              <BookOpen className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-semibold text-purple-700 dark:text-purple-300">Course Library</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              <span className="bg-gradient-to-r from-purple-600 via-amber-500 to-purple-600 bg-clip-text text-transparent">
                All Courses
              </span>
            </h1>
            <p className="text-muted-foreground">Explore our comprehensive course library</p>
          </motion.div>

          {/* Results Count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6 flex items-center justify-between"
          >
            <p className="text-muted-foreground">
              Showing <span className="font-bold text-foreground">{filteredCourses.length}</span> courses
            </p>
          </motion.div>

          {/* Courses List */}
          <div className="space-y-6">
            {filteredCourses.slice((coursesPage - 1) * coursesPerPage, coursesPage * coursesPerPage).map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-border"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Left Side - Image & Basic Info */}
                  <div className="md:w-2/5 flex flex-col sm:flex-row">
                    {/* Course Image */}
                    <div className="relative sm:w-48 h-48 sm:h-auto overflow-hidden flex-shrink-0">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 px-3 py-1 bg-purple-600 dark:bg-purple-700 text-white rounded-full text-xs font-semibold shadow-lg">
                        {course.category}
                      </div>
                    </div>

                    {/* Course Basic Info */}
                    <div className="p-5 flex-1">
                      <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">by {course.instructor}</p>

                      {/* Rating & Stats */}
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold">{course.rating}</span>
                          <span className="text-muted-foreground ml-1">rating</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Users className="w-4 h-4" />
                          <span>{course.students.toLocaleString()} students</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>{course.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Description & Price */}
                  <div className="md:w-3/5 p-5 flex flex-col justify-between border-t md:border-t-0 md:border-l border-border">
                    <div className="flex-1">
                      <h4 className="font-semibold mb-2 text-foreground">Course Description</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        Learn everything you need to know about {course.title.toLowerCase()}. This comprehensive course covers all the essential topics and provides hands-on projects to build your skills. Perfect for anyone looking to master this subject.
                      </p>
                    </div>

                    {/* Price & Action - Right Aligned */}
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent">
                          {course.price}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => navigate(`/course/${course.id}`)}
                          className="flex-1 px-4 py-3 bg-muted hover:bg-muted/80 rounded-xl transition-all font-semibold text-sm"
                        >
                          Preview
                        </button>
                        <button
                          onClick={() => navigate('/course-details', { state: { course } })}
                          className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all font-semibold"
                        >
                          Enroll Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            {/* Courses Pagination */}
            {Math.ceil(filteredCourses.length / coursesPerPage) > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                <button
                  onClick={() => setCoursesPage(coursesPage - 1)}
                  disabled={coursesPage === 1}
                  className={`p-2 rounded-lg transition-all ${
                    coursesPage === 1
                      ? 'bg-muted text-muted-foreground cursor-not-allowed'
                      : 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white hover:shadow-lg'
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {[...Array(Math.ceil(filteredCourses.length / coursesPerPage))].map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCoursesPage(idx + 1)}
                    className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                      coursesPage === idx + 1
                        ? 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white shadow-lg scale-110'
                        : 'bg-muted hover:bg-muted/80 text-foreground'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}

                <button
                  onClick={() => setCoursesPage(coursesPage + 1)}
                  disabled={coursesPage >= Math.ceil(filteredCourses.length / coursesPerPage)}
                  className={`p-2 rounded-lg transition-all ${
                    coursesPage >= Math.ceil(filteredCourses.length / coursesPerPage)
                      ? 'bg-muted text-muted-foreground cursor-not-allowed'
                      : 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white hover:shadow-lg'
                  }`}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Learning Tracks Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-16"
          >
            {/* Tracks Header */}
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Learning Tracks</h2>
              <p className="text-muted-foreground">Structured paths to master your skills</p>
            </div>

            {/* Track Filters */}
            <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
              {trackCategories.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedTrackCategory(level)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-300 font-semibold flex items-center gap-2 ${
                    selectedTrackCategory === level
                      ? 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white shadow-lg scale-105'
                      : 'bg-muted hover:bg-muted/80 text-foreground'
                  }`}
                >
                  <Target className="w-4 h-4" />
                  {level}
                </button>
              ))}
            </div>

            {/* Tracks Count */}
            <div className="mb-6 text-muted-foreground">
              Showing {filteredTracks.length} learning tracks
            </div>

            {/* Tracks Grid */}
            <div className="space-y-6">
              {filteredTracks.slice((tracksPage - 1) * tracksPerPage, tracksPage * tracksPerPage).map((track, index) => (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-border"
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Left Side - Image & Basic Info */}
                    <div className="md:w-2/5 flex flex-col sm:flex-row">
                      {/* Track Image */}
                      <div className="relative sm:w-48 h-48 sm:h-auto overflow-hidden flex-shrink-0">
                        <img
                          src={track.image}
                          alt={track.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute top-3 right-3 flex gap-2">
                          <div className="px-3 py-1 bg-purple-600 dark:bg-purple-700 text-white rounded-full text-xs font-semibold shadow-lg">
                            {track.level}
                          </div>
                          <div className="px-3 py-1 bg-amber-600 dark:bg-amber-700 text-white rounded-full text-xs font-semibold shadow-lg">
                            {track.category}
                          </div>
                        </div>
                      </div>

                      {/* Track Basic Info */}
                      <div className="p-5 flex-1">
                        <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          {track.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">{track.description}</p>

                        {/* Stats */}
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                            <span className="font-semibold">{track.courses}</span>
                            <span className="text-muted-foreground ml-1">courses</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>{track.duration}</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Users className="w-4 h-4" />
                            <span>{(track.students / 1000).toFixed(1)}K students</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Side - Included Courses & Action */}
                    <div className="md:w-3/5 p-5 flex flex-col justify-between border-t md:border-t-0 md:border-l border-border">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-3 text-foreground flex items-center gap-2">
                          <Target className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                          Included Courses
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {track.includedCourses.map((course, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-muted-foreground">{course}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons - Right Aligned */}
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Award className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                          <span>Certificate Included</span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => navigate('/track-enrollment', { state: { track, preview: true } })}
                            className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg transition-colors font-semibold text-sm"
                          >
                            Preview
                          </button>
                          <button
                            onClick={() => navigate('/course-details', { state: { track } })}
                            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all font-semibold flex items-center gap-2"
                          >
                            <TrendingUp className="w-4 h-4" />
                            Start Track
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tracks Pagination */}
            {Math.ceil(filteredTracks.length / tracksPerPage) > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                <button
                  onClick={() => setTracksPage(tracksPage - 1)}
                  disabled={tracksPage === 1}
                  className={`p-2 rounded-lg transition-all ${
                    tracksPage === 1
                      ? 'bg-muted text-muted-foreground cursor-not-allowed'
                      : 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white hover:shadow-lg'
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {[...Array(Math.ceil(filteredTracks.length / tracksPerPage))].map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setTracksPage(idx + 1)}
                    className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                      tracksPage === idx + 1
                        ? 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white shadow-lg scale-110'
                        : 'bg-muted hover:bg-muted/80 text-foreground'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}

                <button
                  onClick={() => setTracksPage(tracksPage + 1)}
                  disabled={tracksPage >= Math.ceil(filteredTracks.length / tracksPerPage)}
                  className={`p-2 rounded-lg transition-all ${
                    tracksPage >= Math.ceil(filteredTracks.length / tracksPerPage)
                      ? 'bg-muted text-muted-foreground cursor-not-allowed'
                      : 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white hover:shadow-lg'
                  }`}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
}