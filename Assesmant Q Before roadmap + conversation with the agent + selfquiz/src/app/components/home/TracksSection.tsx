import { BookOpen, TrendingUp, Target, ArrowRight, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';

interface Track {
  id: number;
  title: string;
  description: string;
  coursesCount: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  icon: typeof BookOpen;
  gradient: string;
  skills: string[];
}

export function TracksSection() {
  const tracks: Track[] = [
    {
      id: 1,
      title: 'Full Stack Developer',
      description: 'Master both frontend and backend development with modern technologies',
      coursesCount: 12,
      level: 'Intermediate',
      duration: '6 months',
      icon: BookOpen,
      gradient: 'from-blue-500 to-cyan-500',
      skills: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
    },
    {
      id: 2,
      title: 'Data Science Pro',
      description: 'Learn data analysis, machine learning, and AI fundamentals',
      coursesCount: 15,
      level: 'Advanced',
      duration: '8 months',
      icon: TrendingUp,
      gradient: 'from-purple-500 to-pink-500',
      skills: ['Python', 'ML', 'Statistics', 'Deep Learning'],
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      description: 'Create stunning user experiences and interfaces',
      coursesCount: 10,
      level: 'Beginner',
      duration: '4 months',
      icon: Target,
      gradient: 'from-orange-500 to-red-500',
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
    },
    {
      id: 4,
      title: 'Digital Marketing Expert',
      description: 'Build comprehensive marketing strategies for digital success',
      coursesCount: 8,
      level: 'Beginner',
      duration: '3 months',
      icon: Award,
      gradient: 'from-green-500 to-emerald-500',
      skills: ['SEO', 'Social Media', 'Analytics', 'Content Marketing'],
    },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-500/10 text-green-600 dark:text-green-400';
      case 'Intermediate':
        return 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400';
      case 'Advanced':
        return 'bg-red-500/10 text-red-600 dark:text-red-400';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section className="py-16 md:py-24 bg-slate-100 dark:bg-slate-900 relative overflow-hidden">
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
          <div className="inline-block px-4 py-2 bg-purple-500/20 rounded-full mb-4 border border-purple-500/30">
            <span className="font-semibold text-purple-600 dark:text-amber-400">Learning Paths</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Career-Focused Learning Tracks
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Follow structured paths designed by industry experts to achieve your career goals
          </p>
        </motion.div>

        {/* Horizontal Scrollable Tracks */}
        <div className="relative mb-8">
          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-6 min-w-max px-1">
              {tracks.map((track, index) => (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="w-96 group"
                >
                  <div className="h-full bg-card rounded-2xl overflow-hidden transition-all border border-border">
                    {/* Header with Gradient */}
                    <div className={`relative p-6 bg-gradient-to-r ${track.gradient} text-white`}>
                      <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                          <track.icon className="w-8 h-8" />
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getLevelColor(track.level)} bg-white`}>
                          {track.level}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{track.title}</h3>
                      <p className="text-white/90 text-sm">{track.description}</p>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="p-3 bg-muted rounded-xl">
                          <div className="text-sm text-muted-foreground mb-1">Courses</div>
                          <div className="text-xl font-bold">{track.coursesCount}</div>
                        </div>
                        <div className="p-3 bg-muted rounded-xl">
                          <div className="text-sm text-muted-foreground mb-1">Duration</div>
                          <div className="text-xl font-bold">{track.duration}</div>
                        </div>
                      </div>

                      {/* Skills */}
                      <div className="mb-6">
                        <div className="text-sm font-semibold mb-3">Key Skills You'll Learn:</div>
                        <div className="flex flex-wrap gap-2">
                          {track.skills.map((skill, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 bg-primary/10 text-primary rounded-lg text-sm font-medium"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* CTA */}
                      <Link 
                        to={`/enroll-track?track=${track.id}`}
                        className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
                      >
                        Start Learning
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Gradient Overlays */}
          <div className="absolute top-0 left-0 bottom-4 w-20 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent pointer-events-none" />
          <div className="absolute top-0 right-0 bottom-4 w-20 bg-gradient-to-l from-slate-900 via-slate-900/80 to-transparent pointer-events-none" />
        </div>

        {/* Show All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold transition-all group"
          >
            Show All Tracks
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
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