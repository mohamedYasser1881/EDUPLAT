import { motion } from 'motion/react';
import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router';
import { 
  CheckCircle, 
  CreditCard, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Lock,
  Calendar,
  Star,
  Clock,
  Users,
  BookOpen,
  Award,
  ShieldCheck,
  ArrowLeft
} from 'lucide-react';

export function EnrollmentPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const courseId = searchParams.get('course') || '1';
  
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    zipCode: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  // Mock course data - in real app, this would come from API/props
  const courses = [
    {
      id: 1,
      title: 'Complete Web Development Bootcamp',
      instructor: 'Sarah Johnson',
      image: 'https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2dyYW1taW5nfGVufDF8fHx8MTc3MjE3MDU0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.9,
      students: 15420,
      duration: '42 hours',
      price: 89.99,
      originalPrice: 149.99,
      category: 'Development',
      lessons: 156,
      level: 'All Levels',
      language: 'English',
      certificate: true,
    },
    {
      id: 2,
      title: 'Advanced Graphic Design Masterclass',
      instructor: 'Michael Chen',
      image: 'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwY3JlYXRpdmV8ZW58MXx8fHwxNzcyMjE1NDE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.8,
      students: 12350,
      duration: '28 hours',
      price: 79.99,
      originalPrice: 129.99,
      category: 'Design',
      lessons: 98,
      level: 'Intermediate',
      language: 'English',
      certificate: true,
    },
    {
      id: 3,
      title: 'Data Science & Machine Learning',
      instructor: 'Dr. Emily Davis',
      image: 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMGFuYWx5dGljc3xlbnwxfHx8fDE3NzIyMTg3Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.9,
      students: 18900,
      duration: '56 hours',
      price: 129.99,
      originalPrice: 199.99,
      category: 'Data Science',
      lessons: 245,
      level: 'Advanced',
      language: 'English',
      certificate: true,
    },
    {
      id: 4,
      title: 'Digital Marketing Fundamentals',
      instructor: 'James Wilson',
      image: 'https://images.unsplash.com/photo-1589114207353-1fc98a11070b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hcmtldGluZyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzIxOTg1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.7,
      students: 9800,
      duration: '24 hours',
      price: 69.99,
      originalPrice: 99.99,
      category: 'Marketing',
      lessons: 78,
      level: 'Beginner',
      language: 'English',
      certificate: true,
    },
    {
      id: 5,
      title: 'Mobile App Development with React Native',
      instructor: 'Alex Martinez',
      image: 'https://images.unsplash.com/photo-1633250391894-397930e3f5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NzIxNTg5MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 4.8,
      students: 11200,
      duration: '38 hours',
      price: 94.99,
      originalPrice: 159.99,
      category: 'Development',
      lessons: 134,
      level: 'Intermediate',
      language: 'English',
      certificate: true,
    },
  ];

  const course = courses.find(c => c.id === parseInt(courseId)) || courses[0];
  const discount = ((course.originalPrice - course.price) / course.originalPrice * 100).toFixed(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      setShowSuccess(true);
    }
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    navigate('/dashboard');
  };

  const handleEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      setShowSuccess(true);
    }
  };

  return (
    <div className="min-h-screen py-12 bg-muted/30">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Complete Your Enrollment</h1>
          <p className="text-muted-foreground text-lg">
            You're just a few steps away from starting your learning journey
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border transition-all ${
              step >= 1 
                ? 'bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 text-white border-purple-800/50' 
                : 'bg-muted text-muted-foreground border-border'
            }`}>
              1
            </div>
            <span className={`hidden md:inline ${step >= 1 ? 'font-semibold' : 'text-muted-foreground'}`}>
              Personal Info
            </span>
          </div>
          <div className="w-20 h-1 bg-border" />
          <div className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border transition-all ${
              step >= 2 
                ? 'bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 text-white border-purple-800/50' 
                : 'bg-muted text-muted-foreground border-border'
            }`}>
              2
            </div>
            <span className={`hidden md:inline ${step >= 2 ? 'font-semibold' : 'text-muted-foreground'}`}>
              Payment
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-card border border-purple-500/30 rounded-2xl p-8 shadow-[0_20px_80px_-15px_rgba(124,58,237,0.5)]"
            >
              <form onSubmit={handleSubmit}>
                {step === 1 && (
                  <>
                    <h2 className="text-2xl font-bold mb-6">Personal Information</h2>
                    
                    <div className="space-y-5">
                      <div>
                        <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                          <User className="w-4 h-4 text-primary" />
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="John Doe"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                            <Mail className="w-4 h-4 text-primary" />
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="john@example.com"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                            <Phone className="w-4 h-4 text-primary" />
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-primary" />
                          Address *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="123 Main Street"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div>
                          <label className="block text-sm font-semibold mb-2">City *</label>
                          <input
                            type="text"
                            required
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="New York"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold mb-2">Country *</label>
                          <input
                            type="text"
                            required
                            value={formData.country}
                            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                            className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="USA"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold mb-2">Zip Code *</label>
                          <input
                            type="text"
                            required
                            value={formData.zipCode}
                            onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                            className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="10001"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleEnroll}
                      className="w-full mt-8 px-8 py-4 bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 text-white rounded-xl transition-all duration-300 font-semibold text-lg relative overflow-hidden group border border-purple-800/50 shadow-xl shadow-purple-900/30 hover:shadow-2xl hover:shadow-purple-600/50 hover:border-purple-700/70 hover:scale-[1.02]"
                    >
                      <span className="relative z-10">Continue to Payment</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/0 via-purple-600/20 to-purple-900/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="absolute inset-0 bg-purple-500/0 group-hover:bg-purple-500/10 blur-xl transition-all duration-500" />
                    </button>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold">Payment Information</h2>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-primary hover:underline text-sm font-semibold"
                      >
                        Edit Info
                      </button>
                    </div>

                    <div className="space-y-5">
                      <div>
                        <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-primary" />
                          Card Number *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.cardNumber}
                          onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2">Cardholder Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.cardName}
                          onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="John Doe"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-primary" />
                            Expiry Date *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.expiryDate}
                            onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                            className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="MM/YY"
                            maxLength={5}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                            <Lock className="w-4 h-4 text-primary" />
                            CVV *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.cvv}
                            onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                            className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="123"
                            maxLength={4}
                          />
                        </div>
                      </div>

                      {/* Security Badge */}
                      <div className="bg-muted/50 border border-border rounded-xl p-4 flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-sm mb-1">Secure Payment</p>
                          <p className="text-xs text-muted-foreground">
                            Your payment information is encrypted and secure. We never store your credit card details.
                          </p>
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-8 px-8 py-4 bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 text-white rounded-xl transition-all duration-300 font-semibold text-lg relative overflow-hidden group border border-purple-800/50 shadow-xl shadow-purple-900/30 hover:shadow-2xl hover:shadow-purple-600/50 hover:border-purple-700/70 hover:scale-[1.02]"
                    >
                      <span className="relative z-10">Complete Enrollment - ${course.price}</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/0 via-purple-600/20 to-purple-900/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="absolute inset-0 bg-purple-500/0 group-hover:bg-purple-500/10 blur-xl transition-all duration-500" />
                    </button>

                    <p className="text-xs text-center text-muted-foreground mt-4">
                      By completing this enrollment, you agree to our Terms of Service and Privacy Policy
                    </p>
                  </>
                )}
              </form>
            </motion.div>
          </div>

          {/* Right Side - Course Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-card border border-border rounded-2xl overflow-hidden sticky top-24"
            >
              {/* Course Image */}
              <div className="relative h-48">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 px-3 py-1 bg-red-500 text-white rounded-full text-sm font-bold">
                  {discount}% OFF
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-bold text-xl mb-2 line-clamp-2">{course.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">by {course.instructor}</p>

                {/* Course Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{course.rating} Rating</span>
                    </div>
                    <span className="font-semibold">{course.students.toLocaleString()} students</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>Duration</span>
                    </div>
                    <span className="font-semibold">{course.duration}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <BookOpen className="w-4 h-4" />
                      <span>Lessons</span>
                    </div>
                    <span className="font-semibold">{course.lessons} lectures</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>Level</span>
                    </div>
                    <span className="font-semibold">{course.level}</span>
                  </div>

                  {course.certificate && (
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Award className="w-4 h-4" />
                        <span>Certificate</span>
                      </div>
                      <span className="font-semibold text-green-600">Included</span>
                    </div>
                  )}
                </div>

                {/* Price Summary */}
                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Original Price</span>
                    <span className="line-through text-muted-foreground">${course.originalPrice}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Discount ({discount}%)</span>
                    <span className="text-green-600 font-semibold">-${(course.originalPrice - course.price).toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xl font-bold pt-2 border-t border-border">
                    <span>Total</span>
                    <span className="text-primary">${course.price}</span>
                  </div>
                </div>

                {/* What's Included */}
                <div className="mt-6 pt-6 border-t border-border">
                  <h4 className="font-bold mb-3">What's Included:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Lifetime access to course materials</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Certificate of completion</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Access to instructor Q&A</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Downloadable resources</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>30-day money-back guarantee</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Success Modal */}
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-card border border-border rounded-2xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-12 h-12 text-white" />
                </div>

                <h3 className="text-3xl font-bold mb-3">Enrollment Successful!</h3>

                <p className="text-muted-foreground mb-6">
                  Welcome to <span className="font-semibold text-foreground">{course.title}</span>! 
                  You can now start learning. Check your email for course access details.
                </p>

                <div className="w-full bg-muted/50 border border-border rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Course</span>
                    <span className="text-sm font-semibold">{course.title}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Instructor</span>
                    <span className="text-sm font-semibold">{course.instructor}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Amount Paid</span>
                    <span className="text-sm font-bold text-primary">${course.price}</span>
                  </div>
                </div>

                <button
                  onClick={handleSuccessClose}
                  className="w-full px-6 py-3 bg-gradient-to-r from-[#06392F] to-[#0FB9A6] text-white rounded-xl hover:shadow-xl transition-all font-semibold"
                >
                  Go to My Courses
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}