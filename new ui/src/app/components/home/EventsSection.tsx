import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Users, Video, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router';

export function EventsSection() {
  const upcomingEvents = [
    {
      id: 1,
      title: 'Advanced React Patterns Workshop',
      type: 'Workshop',
      date: 'March 15, 2026',
      time: '2:00 PM EST',
      duration: '3 hours',
      location: 'Online',
      instructor: 'Sarah Johnson',
      attendees: 234,
      maxAttendees: 300,
      isFree: true,
      isFeatured: true,
      image: '🎓',
    },
    {
      id: 2,
      title: 'AI in Education Webinar',
      type: 'Webinar',
      date: 'March 18, 2026',
      time: '4:00 PM EST',
      duration: '2 hours',
      location: 'Virtual',
      instructor: 'Dr. Michael Chen',
      attendees: 567,
      maxAttendees: 1000,
      isFree: false,
      isFeatured: true,
      image: '🤖',
    },
    {
      id: 3,
      title: 'Design Systems Masterclass',
      type: 'Workshop',
      date: 'March 20, 2026',
      time: '6:00 PM EST',
      duration: '4 hours',
      location: 'NYC',
      instructor: 'Emily Davis',
      attendees: 123,
      maxAttendees: 150,
      isFree: false,
      isFeatured: false,
      image: '🎨',
    },
    {
      id: 4,
      title: 'Machine Learning Fundamentals',
      type: 'Webinar',
      date: 'March 22, 2026',
      time: '3:00 PM EST',
      duration: '2.5 hours',
      location: 'Online',
      instructor: 'David Lee',
      attendees: 445,
      maxAttendees: 500,
      isFree: true,
      isFeatured: false,
      image: '📊',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-slate-800 relative overflow-hidden">
      {/* Radial Glow Effects */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 w-96 h-96 bg-purple-500/10 dark:bg-purple-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 -translate-y-1/2 right-0 w-96 h-96 bg-amber-500/10 dark:bg-amber-500/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-4">
            <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <span className="text-purple-600 dark:text-purple-400 font-semibold text-sm">
              Upcoming Events
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Join Live Events & Workshops
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Connect with experts and fellow learners in interactive sessions designed to accelerate your growth
          </p>
        </motion.div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                to="/events"
                className="group block h-full bg-card border border-border rounded-2xl p-6 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 relative overflow-hidden"
              >
                {/* Featured Badge */}
                {event.isFeatured && (
                  <div className="absolute top-3 right-3 px-3 py-1 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-full text-xs font-bold flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    Featured
                  </div>
                )}

                {/* Event Icon */}
                <div className="text-5xl mb-4">{event.image}</div>

                {/* Event Type */}
                <div className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg text-xs font-semibold mb-3">
                  {event.type}
                </div>

                {/* Title */}
                <h3 className="font-bold text-lg mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors line-clamp-2">
                  {event.title}
                </h3>

                {/* Event Details */}
                <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-purple-600" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-purple-600" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {event.location === 'Online' || event.location === 'Virtual' ? (
                      <Video className="w-4 h-4 text-purple-600" />
                    ) : (
                      <MapPin className="w-4 h-4 text-purple-600" />
                    )}
                    <span>{event.location}</span>
                  </div>
                </div>

                {/* Instructor */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-semibold">
                      {event.attendees}/{event.maxAttendees}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-purple-600">
                    {event.isFree ? 'Free' : 'Paid'}
                  </div>
                </div>

                {/* Hover Arrow */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-5 h-5 text-purple-600" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link
            to="/events"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <Calendar className="w-5 h-5" />
            View All Events
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent mb-2">
              24+
            </div>
            <div className="text-sm text-muted-foreground">Events This Month</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent mb-2">
              3.2K
            </div>
            <div className="text-sm text-muted-foreground">Total Attendees</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent mb-2">
              45+
            </div>
            <div className="text-sm text-muted-foreground">Expert Speakers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent mb-2">
              4.9
            </div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
