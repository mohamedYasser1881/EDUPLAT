import { Search, Filter, Star, Users, Clock, BookOpen, Target, TrendingUp, X, DollarSign, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTrackCategory, setSelectedTrackCategory] = useState('All');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  
  // Filter states
  const [filters, setFilters] = useState({
    categories: [] as string[],
    levels: [] as string[],
    priceRange: { min: 0, max: 200 },
    minRating: 0,
    duration: [] as string[],
  });

  const categories = ['All', 'Development', 'Design', 'Business', 'Marketing', 'Data Science'];

  const courses = [
    {
      id: 1,
      title: 'Complete Web Development Bootcamp',
      instructor: 'Sarah Johnson',
      image: 'https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2dyYW1taW5nfGVufDF8fHx8MTc3MjE3MDU0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.9,
      students: 15420,
      duration: '42 hours',
      price: '$89.99',
      category: 'Development',
    },
    {
      id: 2,
      title: 'Advanced Graphic Design Masterclass',
      instructor: 'Michael Chen',
      image: 'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwY3JlYXRpdmV8ZW58MXx8fHwxNzcyMjE1NDE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.8,
      students: 12350,
      duration: '28 hours',
      price: '$79.99',
      category: 'Design',
    },
    {
      id: 3,
      title: 'Data Science & Machine Learning',
      instructor: 'Dr. Emily Davis',
      image: 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMGFuYWx5dGljc3xlbnwxfHx8fDE3NzIyMTg3Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.9,
      students: 18900,
      duration: '56 hours',
      price: '$129.99',
      category: 'Data Science',
    },
    {
      id: 4,
      title: 'Digital Marketing Fundamentals',
      instructor: 'James Wilson',
      image: 'https://images.unsplash.com/photo-1589114207353-1fc98a11070b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hcmtldGluZyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzIxOTg1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.7,
      students: 9800,
      duration: '24 hours',
      price: '$69.99',
      category: 'Marketing',
    },
    {
      id: 5,
      title: 'Mobile App Development with React Native',
      instructor: 'Alex Martinez',
      image: 'https://images.unsplash.com/photo-1633250391894-397930e3f5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NzIxNTg5MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.8,
      students: 11200,
      duration: '38 hours',
      price: '$94.99',
      category: 'Development',
    },
    {
      id: 6,
      title: 'Business Strategy & Leadership',
      instructor: 'Robert Thompson',
      image: 'https://images.unsplash.com/photo-1589114207353-1fc98a11070b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hcmtldGluZyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzIxOTg1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.6,
      students: 8500,
      duration: '32 hours',
      price: '$74.99',
      category: 'Business',
    },
  ];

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

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">All Courses</h1>
          <p className="text-muted-foreground">Explore our comprehensive course library</p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Filter Button */}
            <button className="flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-xl hover:bg-muted transition-colors" onClick={() => setShowFilterPanel(!showFilterPanel)}>
              <Filter className="w-5 h-5" />
              <span>Filters</span>
            </button>
          </div>

          {/* Categories */}
          <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted hover:bg-muted/80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Filter Panel */}
        <AnimatePresence>
          {showFilterPanel && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">Filters</h3>
                  <button className="text-muted-foreground hover:text-primary" onClick={() => setShowFilterPanel(false)}>
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Category Filter */}
                <div className="mb-4">
                  <h4 className="text-sm font-bold mb-2">Category</h4>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => {
                          if (filters.categories.includes(category)) {
                            setFilters({ ...filters, categories: filters.categories.filter(c => c !== category) });
                          } else {
                            setFilters({ ...filters, categories: [...filters.categories, category] });
                          }
                        }}
                        className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                          filters.categories.includes(category)
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted hover:bg-muted/80'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Level Filter */}
                <div className="mb-4">
                  <h4 className="text-sm font-bold mb-2">Level</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Beginner', 'Intermediate', 'Advanced', 'Professional'].map((level) => (
                      <button
                        key={level}
                        onClick={() => {
                          if (filters.levels.includes(level)) {
                            setFilters({ ...filters, levels: filters.levels.filter(l => l !== level) });
                          } else {
                            setFilters({ ...filters, levels: [...filters.levels, level] });
                          }
                        }}
                        className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                          filters.levels.includes(level)
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted hover:bg-muted/80'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range Filter */}
                <div className="mb-4">
                  <h4 className="text-sm font-bold mb-2">Price Range</h4>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.priceRange.min}
                      onChange={(e) => setFilters({ ...filters, priceRange: { ...filters.priceRange, min: parseFloat(e.target.value) } })}
                      className="w-16 px-2 py-1 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <span className="text-muted-foreground">to</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.priceRange.max}
                      onChange={(e) => setFilters({ ...filters, priceRange: { ...filters.priceRange, max: parseFloat(e.target.value) } })}
                      className="w-16 px-2 py-1 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                {/* Minimum Rating Filter */}
                <div className="mb-4">
                  <h4 className="text-sm font-bold mb-2">Minimum Rating</h4>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <input
                      type="number"
                      placeholder="Min Rating"
                      value={filters.minRating}
                      onChange={(e) => setFilters({ ...filters, minRating: parseFloat(e.target.value) })}
                      className="w-16 px-2 py-1 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                {/* Duration Filter */}
                <div className="mb-4">
                  <h4 className="text-sm font-bold mb-2">Duration</h4>
                  <div className="flex flex-wrap gap-2">
                    {['< 10 hours', '10-20 hours', '20-30 hours', '> 30 hours'].map((duration) => (
                      <button
                        key={duration}
                        onClick={() => {
                          if (filters.duration.includes(duration)) {
                            setFilters({ ...filters, duration: filters.duration.filter(d => d !== duration) });
                          } else {
                            setFilters({ ...filters, duration: [...filters.duration, duration] });
                          }
                        }}
                        className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                          filters.duration.includes(duration)
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted hover:bg-muted/80'
                        }`}
                      >
                        {duration}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6 text-muted-foreground"
        >
          Showing {filteredCourses.length} courses
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-border"
            >
              {/* Course Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 px-3 py-1 bg-primary text-primary-foreground rounded-full text-sm font-semibold">
                  {course.category}
                </div>
              </div>

              {/* Course Info */}
              <div className="p-5">
                <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {course.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">by {course.instructor}</p>

                {/* Rating & Stats */}
                <div className="flex items-center gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>{course.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>

                {/* Price & Action */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-2xl font-bold text-primary">{course.price}</span>
                  <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold">
                    Enroll
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Learning Tracks Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          {/* Tracks Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Learning Tracks</h2>
              <p className="text-muted-foreground">Structured paths to master your skills</p>
            </div>
          </div>

          {/* Track Filters */}
          <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
            {trackCategories.map((level) => (
              <button
                key={level}
                onClick={() => setSelectedTrackCategory(level)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors flex items-center gap-2 ${
                  selectedTrackCategory === level
                    ? 'bg-gradient-to-r from-[#06392F] to-[#0FB9A6] text-white'
                    : 'bg-muted hover:bg-muted/80'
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTracks.map((track, index) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-border"
              >
                {/* Track Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={track.image}
                    alt={track.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <div className="px-3 py-1 bg-[#06392F] text-white rounded-full text-sm font-semibold">
                      {track.level}
                    </div>
                    <div className="px-3 py-1 bg-[#0FB9A6] text-white rounded-full text-sm font-semibold">
                      {track.category}
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-xl mb-1">{track.title}</h3>
                  </div>
                </div>

                {/* Track Info */}
                <div className="p-6">
                  <p className="text-muted-foreground mb-4">{track.description}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-primary mb-1">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <p className="text-sm text-muted-foreground">Courses</p>
                      <p className="font-bold">{track.courses}</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-primary mb-1">
                        <Clock className="w-5 h-5" />
                      </div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="font-bold">{track.duration}</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-primary mb-1">
                        <Users className="w-5 h-5" />
                      </div>
                      <p className="text-sm text-muted-foreground">Students</p>
                      <p className="font-bold">{(track.students / 1000).toFixed(1)}K</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-border">
                    <button className="flex-1 px-4 py-3 bg-gradient-to-r from-[#06392F] to-[#0FB9A6] text-white rounded-xl hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Start Track
                    </button>
                    <button className="px-4 py-3 bg-muted hover:bg-muted/80 rounded-xl transition-colors font-semibold">
                      Preview
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}