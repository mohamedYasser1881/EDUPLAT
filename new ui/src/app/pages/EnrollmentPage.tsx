import { motion } from 'motion/react';
import { useState } from 'react';
import { useSearchParams, useNavigate, useLocation } from 'react-router';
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
  ArrowLeft,
  Heart,
  FileText,
  GraduationCap,
  X,
  Tag,
  Check
} from 'lucide-react';

export function EnrollmentPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const courseId = searchParams.get('course') || '1';
  
  // Get course from location state if passed from Home page
  const passedCourse = location.state?.course;
  
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showFinancialAid, setShowFinancialAid] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState('');
  const [couponStatus, setCouponStatus] = useState<'success' | 'error' | ''>('');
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

  const [aidFormData, setAidFormData] = useState({
    fullName: '',
    email: '',
    country: '',
    annualIncome: '',
    employmentStatus: '',
    reason: '',
    courseName: '',
    goals: '',
    previousEducation: '',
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

  const course = passedCourse || courses.find(c => c.id === parseInt(courseId)) || courses[0];
  const discount = ((Number(course.originalPrice) - Number(course.price)) / Number(course.originalPrice) * 100).toFixed(0);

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

  const handleApplyCoupon = () => {
    // Mock coupon codes - in real app, this would validate against API
    const validCoupons: { [key: string]: number } = {
      'SAVE10': 10,
      'SAVE20': 20,
      'SAVE30': 30,
      'WELCOME50': 50,
      'STUDENT25': 25,
    };

    const upperCouponCode = couponCode.toUpperCase();

    if (validCoupons[upperCouponCode]) {
      setAppliedDiscount(validCoupons[upperCouponCode]);
      setCouponStatus('success');
      setCouponMessage(`Coupon applied! ${validCoupons[upperCouponCode]}% discount`);
    } else {
      setAppliedDiscount(0);
      setCouponStatus('error');
      setCouponMessage('Invalid coupon code');
    }
  };

  const calculateFinalPrice = () => {
    const price = Number(course.price);
    if (appliedDiscount > 0) {
      return (price * (1 - appliedDiscount / 100)).toFixed(2);
    }
    return price.toFixed(2);
  };

  return (
    <div className="min-h-screen py-12 bg-muted/30">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-xl text-muted-foreground hover:text-foreground hover:border-purple-500/50 hover:bg-purple-500/5 mb-6 transition-all"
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
                      {/* Coupon Code Section */}
                      <div className="bg-gradient-to-r from-purple-500/10 to-amber-500/10 border border-purple-500/30 rounded-xl p-4">
                        <label className="block text-sm font-semibold mb-3 flex items-center gap-2">
                          <Tag className="w-4 h-4 text-primary" />
                          Have a coupon code?
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={couponCode}
                            onChange={(e) => {
                              setCouponCode(e.target.value);
                              setCouponMessage('');
                              setCouponStatus('');
                            }}
                            className="flex-1 px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary uppercase"
                            placeholder="Enter coupon code"
                          />
                          <button
                            type="button"
                            onClick={handleApplyCoupon}
                            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold whitespace-nowrap"
                          >
                            Apply
                          </button>
                        </div>
                        {couponMessage && (
                          <div className={`mt-3 flex items-center gap-2 text-sm font-semibold ${
                            couponStatus === 'success' ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {couponStatus === 'success' ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <X className="w-4 h-4" />
                            )}
                            {couponMessage}
                          </div>
                        )}
                      </div>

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
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        Complete Enrollment - ${calculateFinalPrice()}
                        {appliedDiscount > 0 && (
                          <span className="text-sm line-through opacity-60">${Number(course.price).toFixed(2)}</span>
                        )}
                      </span>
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
                    <span className="line-through text-muted-foreground">${Number(course.originalPrice).toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Discount ({discount}%)</span>
                    <span className="text-green-600 font-semibold">-${(Number(course.originalPrice) - Number(course.price)).toFixed(2)}</span>
                  </div>
                  {appliedDiscount > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        Coupon ({appliedDiscount}%)
                      </span>
                      <span className="text-green-600 font-semibold">-${(Number(course.price) * appliedDiscount / 100).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-xl font-bold pt-2 border-t border-border">
                    <span>Total</span>
                    <span className="text-primary">${calculateFinalPrice()}</span>
                  </div>
                  {appliedDiscount > 0 && (
                    <div className="text-center">
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-500/10 text-green-600 rounded-full text-xs font-semibold">
                        <Check className="w-3 h-3" />
                        You save ${(Number(course.price) - parseFloat(calculateFinalPrice())).toFixed(2)}!
                      </span>
                    </div>
                  )}
                </div>

                {/* Financial Aid Option */}
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setShowFinancialAid(true)}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-500 dark:to-cyan-500 text-white rounded-xl hover:shadow-[0_0_20px_rgba(37,99,235,0.5)] transition-all duration-300 flex items-center justify-center gap-2 font-semibold text-sm"
                  >
                    <Heart className="w-4 h-4" />
                    Need Financial Aid?
                  </button>
                  <p className="text-xs text-center text-muted-foreground mt-2">
                    Get up to 90% discount on this course
                  </p>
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
                    <span className="text-sm font-bold text-primary">${calculateFinalPrice()}</span>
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

        {/* Financial Aid Modal */}
        {showFinancialAid && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-card rounded-2xl border-2 border-border max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-500 dark:to-cyan-500 p-6 border-b border-white/20 z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-white/20 rounded-xl">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">Financial Aid Application</h2>
                      <p className="text-white/80 text-sm">We believe education should be accessible to everyone</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowFinancialAid(false)}
                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6 text-white" />
                  </button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                {/* Program Info */}
                <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    About Our Financial Aid Program
                  </h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>• We offer up to <span className="font-bold text-blue-600 dark:text-blue-400">90% discount</span> for eligible students</p>
                    <p>• Applications are reviewed within <span className="font-bold text-blue-600 dark:text-blue-400">5-7 business days</span></p>
                    <p>• Aid is valid for <span className="font-bold text-blue-600 dark:text-blue-400">12 months</span> from approval date</p>
                    <p>• You can apply once every 6 months</p>
                  </div>
                </div>

                {/* Eligibility Criteria */}
                <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    Eligibility Criteria
                  </h3>
                  <div className="grid md:grid-cols-2 gap-3 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                      <span>Demonstrated financial need</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                      <span>Commitment to learning</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                      <span>Clear educational goals</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                      <span>First-time applicant priority</span>
                    </div>
                  </div>
                </div>

                {/* Application Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert(`Financial Aid Application Submitted for ${course.title}! You will receive a response within 5-7 business days.`);
                    setShowFinancialAid(false);
                  }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-bold text-foreground">Application Form</h3>

                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide text-purple-600 dark:text-purple-400">Personal Information</h4>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="fullName"
                          value={aidFormData.fullName}
                          onChange={(e) => setAidFormData({ ...aidFormData, fullName: e.target.value })}
                          required
                          placeholder="John Doe"
                          className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={aidFormData.email}
                          onChange={(e) => setAidFormData({ ...aidFormData, email: e.target.value })}
                          required
                          placeholder="your.email@example.com"
                          className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Country *</label>
                        <select
                          name="country"
                          value={aidFormData.country}
                          onChange={(e) => setAidFormData({ ...aidFormData, country: e.target.value })}
                          required
                          className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                        >
                          <option value="">Select Country</option>
                          <option value="US">United States</option>
                          <option value="UK">United Kingdom</option>
                          <option value="CA">Canada</option>
                          <option value="IN">India</option>
                          <option value="PK">Pakistan</option>
                          <option value="BD">Bangladesh</option>
                          <option value="EG">Egypt</option>
                          <option value="NG">Nigeria</option>
                          <option value="BR">Brazil</option>
                          <option value="MX">Mexico</option>
                          <option value="PH">Philippines</option>
                          <option value="VN">Vietnam</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Employment Status *</label>
                        <select
                          name="employmentStatus"
                          value={aidFormData.employmentStatus}
                          onChange={(e) => setAidFormData({ ...aidFormData, employmentStatus: e.target.value })}
                          required
                          className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                        >
                          <option value="">Select Status</option>
                          <option value="student">Student</option>
                          <option value="unemployed">Unemployed</option>
                          <option value="part-time">Part-time Employee</option>
                          <option value="full-time">Full-time Employee</option>
                          <option value="self-employed">Self-employed</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Financial Information */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide text-purple-600 dark:text-purple-400">Financial Information</h4>
                    
                    {/* Show income field only if NOT student or unemployed */}
                    {aidFormData.employmentStatus && 
                     aidFormData.employmentStatus !== 'student' && 
                     aidFormData.employmentStatus !== 'unemployed' && (
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Annual Income (USD) *</label>
                        <select
                          name="annualIncome"
                          value={aidFormData.annualIncome}
                          onChange={(e) => setAidFormData({ ...aidFormData, annualIncome: e.target.value })}
                          required
                          className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                        >
                          <option value="">Select Income Range</option>
                          <option value="0-5000">$0 - $5,000</option>
                          <option value="5000-10000">$5,000 - $10,000</option>
                          <option value="10000-20000">$10,000 - $20,000</option>
                          <option value="20000-30000">$20,000 - $30,000</option>
                          <option value="30000+">$30,000+</option>
                        </select>
                      </div>
                    )}
                    
                    {/* Show helpful message for students and unemployed */}
                    {(aidFormData.employmentStatus === 'student' || aidFormData.employmentStatus === 'unemployed') && (
                      <div className="bg-blue-600/10 dark:bg-blue-500/10 border-2 border-blue-500/30 rounded-xl p-4">
                        <div className="flex items-start gap-3">
                          <Heart className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-blue-600 dark:text-blue-400 font-semibold mb-1">
                              {aidFormData.employmentStatus === 'student' ? 'Student Status Recognized' : 'Unemployment Status Recognized'}
                            </p>
                            <p className="text-blue-600/80 dark:text-blue-400/80 text-sm">
                              {aidFormData.employmentStatus === 'student' 
                                ? 'We understand students typically have limited income. You may qualify for up to 90% financial aid.'
                                : 'We understand your current situation. You may qualify for up to 90% financial aid based on your circumstances.'
                              }
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Educational Background */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide text-purple-600 dark:text-purple-400">Educational Background</h4>
                    
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Previous Education *</label>
                      <select
                        name="previousEducation"
                        value={aidFormData.previousEducation}
                        onChange={(e) => setAidFormData({ ...aidFormData, previousEducation: e.target.value })}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                      >
                        <option value="">Select Education Level</option>
                        <option value="high-school">High School</option>
                        <option value="some-college">Some College</option>
                        <option value="bachelors">Bachelor's Degree</option>
                        <option value="masters">Master's Degree</option>
                        <option value="doctorate">Doctorate</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Course of Interest *</label>
                      <input
                        type="text"
                        name="courseName"
                        value={aidFormData.courseName || course.title}
                        onChange={(e) => setAidFormData({ ...aidFormData, courseName: e.target.value })}
                        required
                        placeholder={course.title}
                        className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Essay Questions */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide text-purple-600 dark:text-purple-400">Essay Questions</h4>
                    
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Why do you need financial aid? * <span className="text-xs text-muted-foreground">(200-500 words)</span>
                      </label>
                      <textarea
                        name="reason"
                        value={aidFormData.reason}
                        onChange={(e) => setAidFormData({ ...aidFormData, reason: e.target.value })}
                        required
                        rows={4}
                        placeholder="Please explain your financial situation and why you need assistance..."
                        className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        What are your learning goals? * <span className="text-xs text-muted-foreground">(100-300 words)</span>
                      </label>
                      <textarea
                        name="goals"
                        value={aidFormData.goals}
                        onChange={(e) => setAidFormData({ ...aidFormData, goals: e.target.value })}
                        required
                        rows={4}
                        placeholder="Describe what you hope to achieve through this course and how it will impact your career..."
                        className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowFinancialAid(false)}
                      className="flex-1 px-6 py-3 bg-muted hover:bg-muted/80 text-foreground rounded-xl transition-colors font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-500 dark:to-cyan-500 text-white rounded-xl hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] transition-all font-semibold"
                    >
                      Submit Application
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}