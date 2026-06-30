import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Video,
  Globe,
  Search,
  Filter,
  ChevronDown,
  Star,
  Bookmark,
  Share2,
  ExternalLink,
  CheckCircle2,
  Award,
  TrendingUp,
  Zap,
  GraduationCap,
  Code,
  Palette,
  BarChart3,
  Briefcase,
  BookOpen,
  Coffee,
  Lightbulb,
  Target,
  X,
  Bell
} from 'lucide-react';
import { Link } from 'react-router';
import { EventPaymentModal } from '../components/EventPaymentModal';

type EventType = 'all' | 'workshop' | 'webinar' | 'meetup' | 'conference';
type EventCategory = 'all' | 'development' | 'design' | 'data-science' | 'business' | 'marketing';
type TimeFilter = 'upcoming' | 'this-week' | 'this-month' | 'past';

interface Event {
  id: number;
  title: string;
  description: string;
  type: EventType;
  category: EventCategory;
  date: string;
  time: string;
  duration: string;
  location: string;
  isOnline: boolean;
  instructor: {
    name: string;
    avatar: string;
    title: string;
    isVerified: boolean;
  };
  attendees: number;
  maxAttendees: number;
  price: number;
  isFree: boolean;
  isFeatured: boolean;
  isRegistered?: boolean;
  isSaved?: boolean;
  tags: string[];
  level: 'beginner' | 'intermediate' | 'advanced';
  image?: string;
}

export function EventsPage() {
  const [selectedType, setSelectedType] = useState<EventType>('all');
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('all');
  const [selectedTime, setSelectedTime] = useState<TimeFilter>('upcoming');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const events: Event[] = [
    {
      id: 1,
      title: 'Advanced React Patterns & Performance Optimization',
      description: 'Master advanced React patterns including render props, compound components, and custom hooks. Learn performance optimization techniques for production applications.',
      type: 'workshop',
      category: 'development',
      date: 'March 15, 2026',
      time: '2:00 PM EST',
      duration: '3 hours',
      location: 'Online',
      isOnline: true,
      instructor: {
        name: 'Sarah Johnson',
        avatar: 'SJ',
        title: 'Senior React Developer',
        isVerified: true,
      },
      attendees: 234,
      maxAttendees: 300,
      price: 0,
      isFree: true,
      isFeatured: true,
      isRegistered: false,
      isSaved: true,
      tags: ['React', 'JavaScript', 'Performance', 'Advanced'],
      level: 'advanced',
    },
    {
      id: 2,
      title: 'AI in Education: Transforming Learning Experiences',
      description: 'Explore how artificial intelligence is revolutionizing education. Learn about AI-powered personalization, adaptive learning, and intelligent tutoring systems.',
      type: 'webinar',
      category: 'business',
      date: 'March 18, 2026',
      time: '4:00 PM EST',
      duration: '2 hours',
      location: 'Virtual Conference Room',
      isOnline: true,
      instructor: {
        name: 'Dr. Michael Chen',
        avatar: 'MC',
        title: 'AI Research Lead',
        isVerified: true,
      },
      attendees: 567,
      maxAttendees: 1000,
      price: 29.99,
      isFree: false,
      isFeatured: true,
      isRegistered: true,
      isSaved: false,
      tags: ['AI', 'Education', 'Innovation', 'Technology'],
      level: 'intermediate',
    },
    {
      id: 3,
      title: 'Design Systems Masterclass: Building Scalable UI',
      description: 'Learn how to create, maintain, and scale design systems for enterprise applications. Cover component libraries, design tokens, and documentation.',
      type: 'workshop',
      category: 'design',
      date: 'March 20, 2026',
      time: '6:00 PM EST',
      duration: '4 hours',
      location: 'Tech Hub - NYC',
      isOnline: false,
      instructor: {
        name: 'Emily Davis',
        avatar: 'ED',
        title: 'Lead Product Designer',
        isVerified: true,
      },
      attendees: 123,
      maxAttendees: 150,
      price: 49.99,
      isFree: false,
      isFeatured: false,
      isRegistered: false,
      isSaved: false,
      tags: ['Design Systems', 'UI/UX', 'Components', 'Figma'],
      level: 'intermediate',
    },
    {
      id: 4,
      title: 'Machine Learning Fundamentals for Beginners',
      description: 'Start your ML journey with this comprehensive introduction. Learn the basics of supervised learning, neural networks, and model training.',
      type: 'webinar',
      category: 'data-science',
      date: 'March 22, 2026',
      time: '3:00 PM EST',
      duration: '2.5 hours',
      location: 'Online',
      isOnline: true,
      instructor: {
        name: 'David Lee',
        avatar: 'DL',
        title: 'ML Engineer',
        isVerified: true,
      },
      attendees: 445,
      maxAttendees: 500,
      price: 0,
      isFree: true,
      isFeatured: false,
      isRegistered: false,
      isSaved: true,
      tags: ['Machine Learning', 'Python', 'AI', 'Beginner'],
      level: 'beginner',
    },
    {
      id: 5,
      title: 'Product Management Summit 2026',
      description: 'Join industry leaders for a full-day conference on product management best practices, roadmap planning, and stakeholder communication.',
      type: 'conference',
      category: 'business',
      date: 'March 25, 2026',
      time: '9:00 AM EST',
      duration: '8 hours',
      location: 'Convention Center - SF',
      isOnline: false,
      instructor: {
        name: 'Lisa Anderson',
        avatar: 'LA',
        title: 'VP of Product',
        isVerified: true,
      },
      attendees: 890,
      maxAttendees: 1500,
      price: 199.99,
      isFree: false,
      isFeatured: true,
      isRegistered: false,
      isSaved: false,
      tags: ['Product Management', 'Strategy', 'Leadership', 'Business'],
      level: 'intermediate',
    },
    {
      id: 6,
      title: 'Full-Stack Web Development Bootcamp',
      description: 'Intensive 6-week bootcamp covering frontend, backend, databases, and deployment. Build real-world projects and get job-ready.',
      type: 'workshop',
      category: 'development',
      date: 'March 28, 2026',
      time: '10:00 AM EST',
      duration: '6 weeks',
      location: 'Online + In-Person Options',
      isOnline: true,
      instructor: {
        name: 'James Wilson',
        avatar: 'JW',
        title: 'Full-Stack Architect',
        isVerified: true,
      },
      attendees: 156,
      maxAttendees: 200,
      price: 999.99,
      isFree: false,
      isFeatured: true,
      isRegistered: false,
      isSaved: true,
      tags: ['Web Development', 'Full-Stack', 'Bootcamp', 'Career'],
      level: 'beginner',
    },
    {
      id: 7,
      title: 'UX Research Methods & User Testing',
      description: 'Learn effective UX research methodologies, conduct user interviews, and analyze testing results to improve product experiences.',
      type: 'meetup',
      category: 'design',
      date: 'March 30, 2026',
      time: '5:00 PM EST',
      duration: '2 hours',
      location: 'Design Studio - LA',
      isOnline: false,
      instructor: {
        name: 'Sophie Brown',
        avatar: 'SB',
        title: 'UX Researcher',
        isVerified: true,
      },
      attendees: 67,
      maxAttendees: 80,
      price: 0,
      isFree: true,
      isFeatured: false,
      isRegistered: true,
      isSaved: false,
      tags: ['UX Research', 'User Testing', 'Design Thinking'],
      level: 'intermediate',
    },
    {
      id: 8,
      title: 'Data Visualization with D3.js & Python',
      description: 'Create stunning interactive visualizations using D3.js and Python. Learn to tell stories with data through compelling charts and graphs.',
      type: 'workshop',
      category: 'data-science',
      date: 'April 2, 2026',
      time: '1:00 PM EST',
      duration: '3 hours',
      location: 'Online',
      isOnline: true,
      instructor: {
        name: 'Alex Thompson',
        avatar: 'AT',
        title: 'Data Visualization Expert',
        isVerified: true,
      },
      attendees: 289,
      maxAttendees: 400,
      price: 39.99,
      isFree: false,
      isFeatured: false,
      isRegistered: false,
      isSaved: false,
      tags: ['Data Viz', 'D3.js', 'Python', 'Analytics'],
      level: 'intermediate',
    },
  ];

  const categories = [
    { id: 'all', name: 'All Categories', icon: Globe, color: 'purple' },
    { id: 'development', name: 'Development', icon: Code, color: 'blue' },
    { id: 'design', name: 'Design', icon: Palette, color: 'pink' },
    { id: 'data-science', name: 'Data Science', icon: BarChart3, color: 'green' },
    { id: 'business', name: 'Business', icon: Briefcase, color: 'amber' },
    { id: 'marketing', name: 'Marketing', icon: TrendingUp, color: 'red' },
  ];

  const eventTypes = [
    { id: 'all', name: 'All Events', icon: Calendar },
    { id: 'workshop', name: 'Workshops', icon: GraduationCap },
    { id: 'webinar', name: 'Webinars', icon: Video },
    { id: 'meetup', name: 'Meetups', icon: Coffee },
    { id: 'conference', name: 'Conferences', icon: Users },
  ];

  const handleRegister = (eventId: number) => {
    const event = events.find(e => e.id === eventId);
    if (event && !event.isFree && !event.isRegistered) {
      setSelectedEvent(event);
      setShowPaymentModal(true);
    } else {
      console.log('Registering for free event:', eventId);
    }
  };

  const handleSave = (eventId: number) => {
    console.log('Saving event:', eventId);
  };

  const getEventIcon = (type: EventType) => {
    switch (type) {
      case 'workshop':
        return GraduationCap;
      case 'webinar':
        return Video;
      case 'meetup':
        return Coffee;
      case 'conference':
        return Users;
      default:
        return Calendar;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300';
      case 'intermediate':
        return 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300';
      case 'advanced':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-300';
    }
  };

  const filteredEvents = events.filter((event) => {
    if (selectedType !== 'all' && event.type !== selectedType) return false;
    if (selectedCategory !== 'all' && event.category !== selectedCategory) return false;
    if (searchQuery && !event.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const featuredEvents = events.filter((event) => event.isFeatured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50/30 dark:from-purple-950/20 via-background to-amber-50/30 dark:to-amber-950/20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-600 via-purple-700 to-amber-600 text-white py-16 px-4 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-0 right-0 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [90, 0, 90],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full mb-4">
              <Calendar className="w-5 h-5" />
              <span className="text-sm font-semibold">Upcoming Events</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Learn, Connect & Grow
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8">
              Join live workshops, webinars, and meetups with industry experts and fellow learners
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-300" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search events by title, topic, or instructor..."
                  className="w-full pl-12 pr-4 py-4 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md text-foreground rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-2xl"
                />
              </div>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/20 backdrop-blur-md p-4 rounded-xl text-center"
            >
              <Calendar className="w-8 h-8 mx-auto mb-2" />
              <div className="text-3xl font-bold mb-1">24+</div>
              <div className="text-sm text-white/80">Events This Month</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/20 backdrop-blur-md p-4 rounded-xl text-center"
            >
              <Users className="w-8 h-8 mx-auto mb-2" />
              <div className="text-3xl font-bold mb-1">3.2K</div>
              <div className="text-sm text-white/80">Total Attendees</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/20 backdrop-blur-md p-4 rounded-xl text-center"
            >
              <Award className="w-8 h-8 mx-auto mb-2" />
              <div className="text-3xl font-bold mb-1">45+</div>
              <div className="text-sm text-white/80">Expert Speakers</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/20 backdrop-blur-md p-4 rounded-xl text-center"
            >
              <Star className="w-8 h-8 mx-auto mb-2" />
              <div className="text-3xl font-bold mb-1">4.9</div>
              <div className="text-sm text-white/80">Average Rating</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Featured Events */}
        {featuredEvents.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold flex items-center gap-2">
                <Star className="w-8 h-8 text-amber-600 fill-amber-600" />
                Featured Events
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredEvents.map((event, index) => {
                const EventIcon = getEventIcon(event.type);
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gradient-to-br from-purple-600 via-purple-700 to-amber-600 p-[2px] rounded-2xl shadow-lg hover:shadow-2xl transition-all group"
                  >
                    <div className="bg-card rounded-2xl p-6 h-full">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className="p-2 bg-gradient-to-r from-purple-600 to-amber-600 rounded-lg">
                            <EventIcon className="w-5 h-5 text-white" />
                          </div>
                          <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-lg text-xs font-semibold">
                            Featured
                          </span>
                        </div>
                        <button
                          onClick={() => handleSave(event.id)}
                          className={`p-2 rounded-lg transition-all ${
                            event.isSaved
                              ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600'
                              : 'hover:bg-muted'
                          }`}
                        >
                          <Bookmark className={`w-5 h-5 ${event.isSaved ? 'fill-current' : ''}`} />
                        </button>
                      </div>

                      <h3 className="font-bold text-xl mb-3 group-hover:text-purple-600 transition-colors line-clamp-2">
                        {event.title}
                      </h3>

                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {event.description}
                      </p>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-purple-600" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="w-4 h-4 text-purple-600" />
                          <span>{event.time} • {event.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          {event.isOnline ? (
                            <Video className="w-4 h-4 text-purple-600" />
                          ) : (
                            <MapPin className="w-4 h-4 text-purple-600" />
                          )}
                          <span>{event.location}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
                        <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                          {event.instructor.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="font-semibold text-sm truncate">{event.instructor.name}</span>
                            {event.instructor.isVerified && (
                              <CheckCircle2 className="w-3 h-3 text-blue-500 fill-current flex-shrink-0" />
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground">{event.instructor.title}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm font-semibold">
                            {event.attendees}/{event.maxAttendees}
                          </span>
                        </div>
                        <div className="text-lg font-bold text-purple-600">
                          {event.isFree ? 'Free' : `$${event.price}`}
                        </div>
                      </div>

                      <button
                        onClick={() => handleRegister(event.id)}
                        className={`w-full mt-4 px-4 py-3 rounded-xl font-semibold transition-all ${
                          event.isRegistered
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                            : 'bg-gradient-to-r from-purple-600 to-amber-600 text-white hover:shadow-lg hover:scale-105'
                        }`}
                      >
                        {event.isRegistered ? '✓ Registered' : 'Register Now'}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            {/* Event Types */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5 text-purple-600" />
                Event Type
              </h3>
              <div className="space-y-2">
                {eventTypes.map((type) => {
                  const TypeIcon = type.icon;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id as EventType)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        selectedType === type.id
                          ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                          : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                      }`}
                    >
                      <TypeIcon className="w-5 h-5" />
                      <span className="font-medium">{type.name}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Categories */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-lg font-bold mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => {
                  const CategoryIcon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id as EventCategory)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        selectedCategory === category.id
                          ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                          : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                      }`}
                    >
                      <CategoryIcon className="w-5 h-5" />
                      <span className="font-medium text-sm">{category.name}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Time Filter */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-600" />
                Time Period
              </h3>
              <div className="space-y-2">
                {[
                  { id: 'upcoming', name: 'Upcoming' },
                  { id: 'this-week', name: 'This Week' },
                  { id: 'this-month', name: 'This Month' },
                  { id: 'past', name: 'Past Events' },
                ].map((time) => (
                  <button
                    key={time.id}
                    onClick={() => setSelectedTime(time.id as TimeFilter)}
                    className={`w-full px-4 py-3 rounded-xl font-medium transition-all text-left ${
                      selectedTime === time.id
                        ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                        : 'bg-muted hover:bg-purple-100 dark:hover:bg-purple-900/30'
                    }`}
                  >
                    {time.name}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-purple-600 via-purple-700 to-amber-600 text-white rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-lg font-bold mb-4">Subscribe to Calendar</h3>
              <p className="text-sm text-white/90 mb-4">
                Get all events in your calendar app
              </p>
              <button className="w-full px-4 py-3 bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-xl font-semibold transition-all flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5" />
                Add to Calendar
              </button>
            </motion.div>
          </div>

          {/* Events List */}
          <div className="lg:col-span-9 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <h2 className="text-2xl font-bold">
                All Events ({filteredEvents.length})
              </h2>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 bg-card border border-border rounded-xl hover:bg-muted transition-colors flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  More Filters
                </button>
              </div>
            </div>

            {/* Events Grid */}
            <div className="space-y-4">
              {filteredEvents.map((event, index) => {
                const EventIcon = getEventIcon(event.type);
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-card border border-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all group"
                  >
                    <div className="flex flex-col md:flex-row gap-6">
                      {/* Left: Icon & Date */}
                      <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-2">
                        <div className="p-4 bg-gradient-to-br from-purple-100 to-amber-100 dark:from-purple-900/30 dark:to-amber-900/30 rounded-2xl">
                          <EventIcon className="w-8 h-8 text-purple-600" />
                        </div>
                        <div className="text-center md:text-left">
                          <div className="text-2xl font-bold text-purple-600">
                            {new Date(event.date).getDate()}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                          </div>
                        </div>
                      </div>

                      {/* Middle: Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap mb-2">
                              <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                                event.type === 'workshop' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' :
                                event.type === 'webinar' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' :
                                event.type === 'meetup' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' :
                                'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                              }`}>
                                {event.type}
                              </span>
                              <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${getLevelColor(event.level)}`}>
                                {event.level}
                              </span>
                              {event.isFree && (
                                <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg text-xs font-semibold">
                                  Free
                                </span>
                              )}
                            </div>
                            <h3 className="font-bold text-xl mb-2 group-hover:text-purple-600 transition-colors">
                              {event.title}
                            </h3>
                            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                              {event.description}
                            </p>
                          </div>
                          <button
                            onClick={() => handleSave(event.id)}
                            className={`p-2 rounded-lg transition-all flex-shrink-0 ${
                              event.isSaved
                                ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600'
                                : 'hover:bg-muted'
                            }`}
                          >
                            <Bookmark className={`w-5 h-5 ${event.isSaved ? 'fill-current' : ''}`} />
                          </button>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3 mb-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Clock className="w-4 h-4 text-purple-600" />
                            <span>{event.time} • {event.duration}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            {event.isOnline ? (
                              <Video className="w-4 h-4 text-purple-600" />
                            ) : (
                              <MapPin className="w-4 h-4 text-purple-600" />
                            )}
                            <span>{event.location}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {event.instructor.avatar}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1">
                              <span className="font-semibold text-sm truncate">{event.instructor.name}</span>
                              {event.instructor.isVerified && (
                                <CheckCircle2 className="w-3 h-3 text-blue-500 fill-current flex-shrink-0" />
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {event.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 bg-muted rounded-lg text-xs font-medium"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right: Actions */}
                      <div className="flex md:flex-col items-center md:items-end gap-3 md:gap-4 justify-between md:justify-start">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-purple-600 mb-1">
                            {event.isFree ? 'Free' : `$${event.price}`}
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Users className="w-4 h-4" />
                            <span className="font-semibold">
                              {event.attendees}/{event.maxAttendees}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleRegister(event.id)}
                          className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                            event.isRegistered
                              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                              : 'bg-gradient-to-r from-purple-600 to-amber-600 text-white hover:shadow-lg hover:scale-105'
                          }`}
                        >
                          {event.isRegistered ? '✓ Registered' : 'Register'}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Load More */}
            {filteredEvents.length > 0 && (
              <div className="text-center pt-8">
                <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all">
                  Load More Events
                </button>
              </div>
            )}

            {filteredEvents.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">No Events Found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters or search query
                </p>
                <button
                  onClick={() => {
                    setSelectedType('all');
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Event Payment Modal */}
      <EventPaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        event={selectedEvent}
      />
    </div>
  );
}