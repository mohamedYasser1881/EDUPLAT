import { Star, Clock, Users, ArrowRight, Bookmark, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { useState } from 'react';

interface Course {
  id: number;
  title: string;
  instructor: string;
  image: string;
  rating: number;
  students: number;
  duration: string;
  progress?: number;
  price: string;
  category: string;
}

export function CoursesSection() {
  const courses: Course[] = [
    {
      id: 1,
      title: 'Complete Web Development Bootcamp',
      instructor: 'Sarah Johnson',
      image: 'https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2dyYW1taW5nfGVufDF8fHx8MTc3MjE3MDU0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.9,
      students: 15420,
      duration: '42 hours',
      progress: 65,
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
      progress: 40,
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
      progress: 20,
      price: '$94.99',
      category: 'Development',
    },
  ];

  const [savedCourses, setSavedCourses] = useState<number[]>([]);

  const toggleSaveCourse = (courseId: number) => {
    if (savedCourses.includes(courseId)) {
      setSavedCourses(savedCourses.filter(id => id !== courseId));
    } else {
      setSavedCourses([...savedCourses, courseId]);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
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
          <div className="inline-block px-6 py-2 bg-purple-500/20 backdrop-blur-sm rounded-full mb-4 border border-purple-500/30">
            <span className="font-semibold text-purple-600 dark:text-purple-300">Featured Courses</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Popular Courses
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our most sought-after courses and start your learning journey today
          </p>
        </motion.div>

        {/* Horizontal Scrollable Courses */}
        <div className="relative mb-8">
          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-6 min-w-max px-1">
              {courses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="w-80 group"
                >
                  <div className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-border">
                    {/* Course Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Action Icons - Top Left */}
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        {/* Save/Bookmark Icon */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            toggleSaveCourse(course.id);
                          }}
                          className={`p-2 rounded-full backdrop-blur-md transition-all hover:scale-110 ${
                            savedCourses.includes(course.id)
                              ? 'bg-amber-500 text-white'
                              : 'bg-white/90 text-gray-700 hover:bg-amber-500 hover:text-white'
                          }`}
                          title="Save Course"
                        >
                          <Bookmark className={`w-4 h-4 ${savedCourses.includes(course.id) ? 'fill-current' : ''}`} />
                        </button>

                        {/* Add to Cart Icon */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            // Add to cart logic here
                          }}
                          className="p-2 rounded-full bg-white/90 backdrop-blur-md text-gray-700 hover:bg-amber-500 hover:text-white transition-all hover:scale-110"
                          title="Add to Cart"
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Category Badge - Top Right */}
                      <div className="absolute top-3 right-3 px-3 py-1 bg-primary text-primary-foreground rounded-full text-sm font-semibold">
                        {course.category}
                      </div>
                      
                      {course.progress !== undefined && (
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                          <div className="flex items-center justify-between text-white text-xs mb-1">
                            <span>Progress</span>
                            <span>{course.progress}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-white/30 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-white rounded-full"
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Course Info */}
                    <div className="p-5">
                      <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        by {course.instructor}
                      </p>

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
                        <Link 
                          to={`/enroll?course=${course.id}`}
                          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
                        >
                          Enroll Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Gradient Overlays for scroll indication */}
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
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white rounded-xl font-semibold transition-all group"
          >
            Show All Courses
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