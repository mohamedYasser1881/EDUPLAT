import { Star, Quote, ThumbsUp } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface Feedback {
  id: number;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  feedback: string;
  course: string;
  verified: boolean;
}

export function FeedbackSection() {
  const feedbacks: Feedback[] = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      role: 'Full Stack Developer',
      company: 'Tech Solutions Inc',
      avatar: 'https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzE0NDIwMnww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5,
      feedback: 'This platform completely transformed my career! The Full Stack Developer track gave me exactly the skills I needed to land my dream job. The instructors are top-notch and the content is always up-to-date.',
      course: 'Full Stack Developer Track',
      verified: true,
    },
    {
      id: 2,
      name: 'David Chen',
      role: 'Data Scientist',
      company: 'Analytics Pro',
      avatar: 'https://images.unsplash.com/photo-1554765345-6ad6a5417cde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzMxMDgwOTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5,
      feedback: 'The Data Science Pro track exceeded all my expectations. The hands-on projects and real-world applications made complex concepts easy to understand. Highly recommended!',
      course: 'Data Science Pro Track',
      verified: true,
    },
    {
      id: 3,
      name: 'Maya Tanaka',
      role: 'UI/UX Designer',
      company: 'Creative Studio',
      avatar: 'https://images.unsplash.com/photo-1758600587839-56ba05596c69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMGFzaWFuJTIwd29tYW58ZW58MXx8fHwxNzczMTA0NzAxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5,
      feedback: 'As a beginner in design, I was nervous about starting. But the UI/UX Designer track made everything so clear and fun! The community support is amazing too.',
      course: 'UI/UX Designer Track',
      verified: true,
    },
    {
      id: 4,
      name: 'Marcus Johnson',
      role: 'Marketing Manager',
      company: 'Digital Ventures',
      avatar: 'https://images.unsplash.com/photo-1737574821698-862e77f044c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzA4NjQwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5,
      feedback: 'The Digital Marketing Expert track gave me practical skills that I could apply immediately. My campaign performance improved by 300% after completing the course!',
      course: 'Digital Marketing Expert Track',
      verified: true,
    },
    {
      id: 5,
      name: 'Alex Rodriguez',
      role: 'Software Engineer',
      company: 'Startup Hub',
      avatar: 'https://images.unsplash.com/photo-1737575655055-e3967cbefd03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzMwNzI0MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5,
      feedback: 'Best investment I have made in my career! The courses are comprehensive, well-structured, and the learning platform is incredibly user-friendly.',
      course: 'Web Development Bootcamp',
      verified: true,
    },
    {
      id: 6,
      name: 'Emma Williams',
      role: 'Product Designer',
      company: 'Innovation Labs',
      avatar: 'https://images.unsplash.com/photo-1600178572204-6ac8886aae63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczMTE3OTg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5,
      feedback: 'The interactive learning experience and supportive community helped me transition from graphic design to product design seamlessly. Forever grateful!',
      course: 'UI/UX Designer Track',
      verified: true,
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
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
          <div className="inline-block px-6 py-2 bg-gradient-to-r from-purple-500/20 to-amber-500/20 backdrop-blur-sm rounded-full mb-4 border border-purple-500/30">
            <span className="font-semibold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent dark:from-purple-400 dark:to-amber-400">
              Student Success Stories
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Our Students Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied learners who transformed their careers with EduPlat
          </p>
        </motion.div>

        {/* Horizontal Scrollable Feedbacks */}
        <div className="relative mb-8">
          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-6 min-w-max px-1">
              {feedbacks.map((feedback, index) => (
                <motion.div
                  key={feedback.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="w-96 group"
                >
                  <div className="h-full bg-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border border-border relative">
                    {/* Quote Icon */}
                    <div className="absolute top-6 right-6 text-purple-500/20 dark:text-purple-400/20">
                      <Quote className="w-12 h-12" fill="currentColor" />
                    </div>

                    {/* User Info */}
                    <div className="flex items-center gap-4 mb-6 relative z-10">
                      <div className="relative">
                        <ImageWithFallback
                          src={feedback.avatar}
                          alt={feedback.name}
                          className="w-16 h-16 rounded-full object-cover border-2 border-purple-500/50"
                        />
                        {feedback.verified && (
                          <div className="absolute -bottom-1 -right-1 bg-purple-500 rounded-full p-1">
                            <ThumbsUp className="w-3 h-3 text-white" fill="currentColor" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-lg">{feedback.name}</h4>
                        <p className="text-sm text-muted-foreground">{feedback.role}</p>
                        <p className="text-xs text-muted-foreground">{feedback.company}</p>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: feedback.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>

                    {/* Feedback Text */}
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      "{feedback.feedback}"
                    </p>

                    {/* Course Tag */}
                    <div className="mt-auto pt-4 border-t border-border">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-500/10 to-amber-500/10 rounded-lg">
                        <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-amber-500 rounded-full" />
                        <span className="text-sm font-medium bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent dark:from-purple-400 dark:to-amber-400">
                          {feedback.course}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
        >
          <div className="text-center p-6 bg-card rounded-2xl border border-border">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent mb-2">
              50K+
            </div>
            <div className="text-sm text-muted-foreground">Active Students</div>
          </div>
          <div className="text-center p-6 bg-card rounded-2xl border border-border">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent mb-2">
              4.9
            </div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center p-6 bg-card rounded-2xl border border-border">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent mb-2">
              95%
            </div>
            <div className="text-sm text-muted-foreground">Success Rate</div>
          </div>
          <div className="text-center p-6 bg-card rounded-2xl border border-border">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent mb-2">
              200+
            </div>
            <div className="text-sm text-muted-foreground">Expert Courses</div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
