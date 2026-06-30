import { motion, AnimatePresence } from 'motion/react';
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
  BookOpen,
  Clock,
  Award,
  ShieldCheck,
  ArrowLeft,
  TrendingUp,
  Target,
  Zap,
  ChevronDown,
  ChevronUp,
  PlayCircle,
  FileText,
  Star,
  Wallet
} from 'lucide-react';

interface CourseDetail {
  title: string;
  duration: string;
  lessons: number;
  level: string;
  description: string;
  instructor: string;
}

export function TrackEnrollmentPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const trackId = searchParams.get('track') || '1';
  
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [expandedCourse, setExpandedCourse] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'instapay'>('card');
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
    paypalEmail: '',
    instaPayPhone: '',
  });

  // Mock track data with detailed course information
  const tracks = [
    {
      id: 1,
      title: 'Full Stack Developer',
      description: 'Master both frontend and backend development with modern technologies',
      coursesCount: 12,
      level: 'Intermediate',
      duration: '6 months',
      gradient: 'from-blue-500 to-cyan-500',
      skills: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'GraphQL', 'Docker'],
      price: 399.99,
      originalPrice: 799.99,
      icon: BookOpen,
      courses: [
        { title: 'HTML & CSS Fundamentals', duration: '8 hours', lessons: 45, level: 'Beginner', description: 'Learn the basics of web structure and styling', instructor: 'Sarah Johnson' },
        { title: 'JavaScript Mastery', duration: '18 hours', lessons: 78, level: 'Intermediate', description: 'Master modern JavaScript ES6+ features', instructor: 'Mike Chen' },
        { title: 'React Advanced Patterns', duration: '16 hours', lessons: 65, level: 'Advanced', description: 'Deep dive into React hooks, context, and performance', instructor: 'Emily Davis' },
        { title: 'Node.js & Express', duration: '14 hours', lessons: 52, level: 'Intermediate', description: 'Build scalable backend applications', instructor: 'John Smith' },
        { title: 'MongoDB Database Design', duration: '12 hours', lessons: 48, level: 'Intermediate', description: 'Master NoSQL database design and queries', instructor: 'Alex Martinez' },
        { title: 'REST API Development', duration: '10 hours', lessons: 42, level: 'Intermediate', description: 'Create robust RESTful APIs', instructor: 'Sarah Johnson' },
        { title: 'GraphQL Essentials', duration: '8 hours', lessons: 35, level: 'Advanced', description: 'Build modern APIs with GraphQL', instructor: 'Mike Chen' },
        { title: 'Authentication & Security', duration: '12 hours', lessons: 46, level: 'Advanced', description: 'Implement secure authentication systems', instructor: 'Emily Davis' },
        { title: 'DevOps Basics', duration: '10 hours', lessons: 38, level: 'Intermediate', description: 'Introduction to deployment and CI/CD', instructor: 'John Smith' },
        { title: 'Docker & Kubernetes', duration: '14 hours', lessons: 54, level: 'Advanced', description: 'Containerize and orchestrate applications', instructor: 'Alex Martinez' },
        { title: 'CI/CD Pipeline', duration: '8 hours', lessons: 32, level: 'Advanced', description: 'Automate your deployment workflow', instructor: 'Sarah Johnson' },
        { title: 'Full Stack Project', duration: '20 hours', lessons: 12, level: 'Advanced', description: 'Build a complete full-stack application', instructor: 'Mike Chen' }
      ],
      features: [
        '12 comprehensive courses',
        '200+ hours of content',
        '50+ hands-on projects',
        'Certificate of completion',
        'Lifetime access',
        'Expert instructor support',
        'Career guidance',
        'Portfolio projects'
      ]
    },
    {
      id: 2,
      title: 'Data Science Pro',
      description: 'Learn data analysis, machine learning, and AI fundamentals',
      coursesCount: 15,
      level: 'Advanced',
      duration: '8 months',
      gradient: 'from-purple-500 to-pink-500',
      skills: ['Python', 'ML', 'Statistics', 'Deep Learning', 'TensorFlow', 'Data Viz'],
      price: 499.99,
      originalPrice: 999.99,
      icon: TrendingUp,
      courses: [
        { title: 'Python for Data Science', duration: '16 hours', lessons: 68, level: 'Beginner', description: 'Master Python programming for data analysis', instructor: 'Dr. Sarah Lee' },
        { title: 'Statistics & Probability', duration: '18 hours', lessons: 72, level: 'Intermediate', description: 'Foundation in statistical analysis', instructor: 'Prof. James Wilson' },
        { title: 'Data Visualization', duration: '12 hours', lessons: 48, level: 'Intermediate', description: 'Create compelling data visualizations', instructor: 'Maria Garcia' },
        { title: 'Pandas & NumPy', duration: '14 hours', lessons: 56, level: 'Intermediate', description: 'Data manipulation with Python libraries', instructor: 'Dr. Sarah Lee' },
        { title: 'SQL for Data Analysis', duration: '10 hours', lessons: 42, level: 'Beginner', description: 'Query and analyze databases', instructor: 'Prof. James Wilson' },
        { title: 'Machine Learning Basics', duration: '16 hours', lessons: 64, level: 'Intermediate', description: 'Introduction to ML algorithms', instructor: 'Dr. Sarah Lee' },
        { title: 'Supervised Learning', duration: '18 hours', lessons: 74, level: 'Advanced', description: 'Classification and regression techniques', instructor: 'Maria Garcia' },
        { title: 'Unsupervised Learning', duration: '14 hours', lessons: 58, level: 'Advanced', description: 'Clustering and dimensionality reduction', instructor: 'Prof. James Wilson' },
        { title: 'Deep Learning Fundamentals', duration: '20 hours', lessons: 82, level: 'Advanced', description: 'Neural networks and backpropagation', instructor: 'Dr. Sarah Lee' },
        { title: 'TensorFlow & Keras', duration: '16 hours', lessons: 66, level: 'Advanced', description: 'Build deep learning models', instructor: 'Maria Garcia' },
        { title: 'Natural Language Processing', duration: '18 hours', lessons: 72, level: 'Advanced', description: 'Process and analyze text data', instructor: 'Prof. James Wilson' },
        { title: 'Computer Vision', duration: '16 hours', lessons: 68, level: 'Advanced', description: 'Image recognition and processing', instructor: 'Dr. Sarah Lee' },
        { title: 'Big Data with Spark', duration: '14 hours', lessons: 54, level: 'Advanced', description: 'Handle large-scale data processing', instructor: 'Maria Garcia' },
        { title: 'ML Model Deployment', duration: '12 hours', lessons: 48, level: 'Advanced', description: 'Deploy models to production', instructor: 'Prof. James Wilson' },
        { title: 'Capstone Project', duration: '24 hours', lessons: 15, level: 'Advanced', description: 'Complete end-to-end data science project', instructor: 'Dr. Sarah Lee' }
      ],
      features: [
        '15 comprehensive courses',
        '250+ hours of content',
        '60+ real-world projects',
        'Certificate of completion',
        'Lifetime access',
        'Kaggle competition prep',
        'Portfolio building',
        'Industry mentorship'
      ]
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      description: 'Create stunning user experiences and interfaces',
      coursesCount: 10,
      level: 'Beginner',
      duration: '4 months',
      gradient: 'from-orange-500 to-red-500',
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research', 'Wireframing', 'Design Systems'],
      price: 299.99,
      originalPrice: 599.99,
      icon: Target,
      courses: [
        { title: 'Design Thinking Basics', duration: '10 hours', lessons: 42, level: 'Beginner', description: 'Introduction to user-centered design', instructor: 'Lisa Brown' },
        { title: 'User Research Methods', duration: '12 hours', lessons: 48, level: 'Beginner', description: 'Conduct effective user research', instructor: 'Tom Anderson' },
        { title: 'Wireframing Essentials', duration: '8 hours', lessons: 36, level: 'Beginner', description: 'Create effective wireframes', instructor: 'Lisa Brown' },
        { title: 'Figma Mastery', duration: '16 hours', lessons: 64, level: 'Intermediate', description: 'Complete Figma design course', instructor: 'Tom Anderson' },
        { title: 'Adobe XD Complete', duration: '14 hours', lessons: 56, level: 'Intermediate', description: 'Master Adobe XD for design', instructor: 'Lisa Brown' },
        { title: 'Prototyping & Animation', duration: '12 hours', lessons: 48, level: 'Intermediate', description: 'Create interactive prototypes', instructor: 'Tom Anderson' },
        { title: 'UI Design Principles', duration: '14 hours', lessons: 58, level: 'Intermediate', description: 'Design beautiful interfaces', instructor: 'Lisa Brown' },
        { title: 'Typography & Color Theory', duration: '10 hours', lessons: 42, level: 'Intermediate', description: 'Master visual design fundamentals', instructor: 'Tom Anderson' },
        { title: 'Design Systems', duration: '16 hours', lessons: 62, level: 'Advanced', description: 'Build scalable design systems', instructor: 'Lisa Brown' },
        { title: 'Portfolio Projects', duration: '18 hours', lessons: 12, level: 'Advanced', description: 'Build your design portfolio', instructor: 'Tom Anderson' }
      ],
      features: [
        '10 comprehensive courses',
        '150+ hours of content',
        '30+ design projects',
        'Certificate of completion',
        'Lifetime access',
        'Design critique sessions',
        'Portfolio review',
        'Industry case studies'
      ]
    },
    {
      id: 4,
      title: 'Digital Marketing Expert',
      description: 'Build comprehensive marketing strategies for digital success',
      coursesCount: 8,
      level: 'Beginner',
      duration: '3 months',
      gradient: 'from-green-500 to-emerald-500',
      skills: ['SEO', 'Social Media', 'Analytics', 'Content Marketing', 'Email Marketing', 'PPC'],
      price: 249.99,
      originalPrice: 499.99,
      icon: Award,
      courses: [
        { title: 'Digital Marketing Fundamentals', duration: '12 hours', lessons: 48, level: 'Beginner', description: 'Introduction to digital marketing', instructor: 'Robert Taylor' },
        { title: 'SEO Mastery', duration: '16 hours', lessons: 64, level: 'Intermediate', description: 'Master search engine optimization', instructor: 'Jennifer White' },
        { title: 'Social Media Marketing', duration: '14 hours', lessons: 56, level: 'Intermediate', description: 'Build social media strategies', instructor: 'Robert Taylor' },
        { title: 'Content Marketing Strategy', duration: '12 hours', lessons: 48, level: 'Intermediate', description: 'Create compelling content', instructor: 'Jennifer White' },
        { title: 'Google Analytics', duration: '10 hours', lessons: 42, level: 'Intermediate', description: 'Track and analyze website data', instructor: 'Robert Taylor' },
        { title: 'Email Marketing', duration: '10 hours', lessons: 40, level: 'Beginner', description: 'Build effective email campaigns', instructor: 'Jennifer White' },
        { title: 'PPC & Google Ads', duration: '14 hours', lessons: 54, level: 'Advanced', description: 'Master paid advertising', instructor: 'Robert Taylor' },
        { title: 'Marketing Campaign Project', duration: '16 hours', lessons: 10, level: 'Advanced', description: 'Plan and execute a full campaign', instructor: 'Jennifer White' }
      ],
      features: [
        '8 comprehensive courses',
        '120+ hours of content',
        '20+ marketing campaigns',
        'Certificate of completion',
        'Lifetime access',
        'Real campaigns analysis',
        'Industry tools access',
        'Marketing mentor support'
      ]
    },
  ];

  const track = tracks.find(t => t.id === parseInt(trackId)) || tracks[0];
  const discount = ((track.originalPrice - track.price) / track.originalPrice * 100).toFixed(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      setShowSuccess(true);
    }
  };

  const handleEnroll = (e: React.FormEvent) => {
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

  const toggleCourse = (index: number) => {
    setExpandedCourse(expandedCourse === index ? null : index);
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
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Enroll in Learning Track</h1>
          <p className="text-muted-foreground text-lg">
            Start your journey to becoming a {track.title}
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
          <div className="lg:col-span-2 space-y-8">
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
                      {/* Payment Method Selection */}
                      <div>
                        <label className="block text-sm font-semibold mb-4">Select Payment Method</label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {/* Visa/Mastercard */}
                          <button
                            type="button"
                            onClick={() => setPaymentMethod('card')}
                            className={`group relative p-6 rounded-2xl transition-all duration-300 ${
                              paymentMethod === 'card' 
                                ? 'bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 shadow-2xl shadow-amber-500/50 scale-105' 
                                : 'bg-gradient-to-br from-amber-400/10 via-yellow-500/10 to-amber-600/10 border-2 border-amber-500/30 hover:border-amber-500/60 hover:shadow-xl hover:shadow-amber-500/20 hover:scale-102'
                            }`}
                          >
                            <div className="flex flex-col items-center gap-3">
                              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
                                paymentMethod === 'card'
                                  ? 'bg-white/20 backdrop-blur-sm shadow-lg'
                                  : 'bg-amber-500/20 group-hover:bg-amber-500/30'
                              }`}>
                                <CreditCard className={`w-8 h-8 ${paymentMethod === 'card' ? 'text-white drop-shadow-lg' : 'text-amber-600'}`} />
                              </div>
                              <div className="text-center">
                                <div className={`text-sm font-bold mb-1 ${paymentMethod === 'card' ? 'text-white drop-shadow-md' : 'text-foreground'}`}>
                                  Credit/Debit Card
                                </div>
                                <div className={`text-xs ${paymentMethod === 'card' ? 'text-white/90' : 'text-muted-foreground'}`}>
                                  Visa, Mastercard
                                </div>
                              </div>
                              {paymentMethod === 'card' && (
                                <motion.div
                                  initial={{ scale: 0, rotate: -180 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                  className="absolute top-3 right-3"
                                >
                                  <div className="w-7 h-7 rounded-full bg-white shadow-lg flex items-center justify-center">
                                    <CheckCircle className="w-5 h-5 text-amber-600" />
                                  </div>
                                </motion.div>
                              )}
                            </div>
                          </button>

                          {/* PayPal */}
                          <button
                            type="button"
                            onClick={() => setPaymentMethod('paypal')}
                            className={`group relative p-6 rounded-2xl transition-all duration-300 ${
                              paymentMethod === 'paypal' 
                                ? 'bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600 shadow-2xl shadow-yellow-500/50 scale-105' 
                                : 'bg-gradient-to-br from-yellow-400/10 via-amber-500/10 to-orange-600/10 border-2 border-yellow-500/30 hover:border-yellow-500/60 hover:shadow-xl hover:shadow-yellow-500/20 hover:scale-102'
                            }`}
                          >
                            <div className="flex flex-col items-center gap-3">
                              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
                                paymentMethod === 'paypal'
                                  ? 'bg-white/20 backdrop-blur-sm shadow-lg'
                                  : 'bg-yellow-500/20 group-hover:bg-yellow-500/30'
                              }`}>
                                <Wallet className={`w-8 h-8 ${paymentMethod === 'paypal' ? 'text-white drop-shadow-lg' : 'text-yellow-600'}`} />
                              </div>
                              <div className="text-center">
                                <div className={`text-sm font-bold mb-1 ${paymentMethod === 'paypal' ? 'text-white drop-shadow-md' : 'text-foreground'}`}>
                                  PayPal
                                </div>
                                <div className={`text-xs ${paymentMethod === 'paypal' ? 'text-white/90' : 'text-muted-foreground'}`}>
                                  Email Account
                                </div>
                              </div>
                              {paymentMethod === 'paypal' && (
                                <motion.div
                                  initial={{ scale: 0, rotate: -180 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                  className="absolute top-3 right-3"
                                >
                                  <div className="w-7 h-7 rounded-full bg-white shadow-lg flex items-center justify-center">
                                    <CheckCircle className="w-5 h-5 text-yellow-600" />
                                  </div>
                                </motion.div>
                              )}
                            </div>
                          </button>

                          {/* InstaPay */}
                          <button
                            type="button"
                            onClick={() => setPaymentMethod('instapay')}
                            className={`group relative p-6 rounded-2xl transition-all duration-300 ${
                              paymentMethod === 'instapay' 
                                ? 'bg-gradient-to-br from-amber-500 via-orange-500 to-yellow-600 shadow-2xl shadow-orange-500/50 scale-105' 
                                : 'bg-gradient-to-br from-amber-500/10 via-orange-500/10 to-yellow-600/10 border-2 border-orange-500/30 hover:border-orange-500/60 hover:shadow-xl hover:shadow-orange-500/20 hover:scale-102'
                            }`}
                          >
                            <div className="flex flex-col items-center gap-3">
                              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
                                paymentMethod === 'instapay'
                                  ? 'bg-white/20 backdrop-blur-sm shadow-lg'
                                  : 'bg-orange-500/20 group-hover:bg-orange-500/30'
                              }`}>
                                <Phone className={`w-8 h-8 ${paymentMethod === 'instapay' ? 'text-white drop-shadow-lg' : 'text-orange-600'}`} />
                              </div>
                              <div className="text-center">
                                <div className={`text-sm font-bold mb-1 ${paymentMethod === 'instapay' ? 'text-white drop-shadow-md' : 'text-foreground'}`}>
                                  InstaPay
                                </div>
                                <div className={`text-xs ${paymentMethod === 'instapay' ? 'text-white/90' : 'text-muted-foreground'}`}>
                                  Mobile Wallet
                                </div>
                              </div>
                              {paymentMethod === 'instapay' && (
                                <motion.div
                                  initial={{ scale: 0, rotate: -180 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                  className="absolute top-3 right-3"
                                >
                                  <div className="w-7 h-7 rounded-full bg-white shadow-lg flex items-center justify-center">
                                    <CheckCircle className="w-5 h-5 text-orange-600" />
                                  </div>
                                </motion.div>
                              )}
                            </div>
                          </button>
                        </div>
                      </div>

                      {paymentMethod === 'card' && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-5"
                        >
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
                        </motion.div>
                      )}

                      {paymentMethod === 'paypal' && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-5"
                        >
                          <div>
                            <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                              <Mail className="w-4 h-4 text-primary" />
                              PayPal Email Address *
                            </label>
                            <input
                              type="email"
                              required
                              value={formData.paypalEmail}
                              onChange={(e) => setFormData({ ...formData, paypalEmail: e.target.value })}
                              className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                              placeholder="john@example.com"
                            />
                            <p className="text-xs text-muted-foreground mt-2">
                              Enter the email address associated with your PayPal account
                            </p>
                          </div>

                          {/* PayPal Info */}
                          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-start gap-3">
                            <Wallet className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="font-semibold text-sm mb-1 text-blue-600 dark:text-blue-400">PayPal Payment</p>
                              <p className="text-xs text-muted-foreground">
                                You'll be redirected to PayPal to complete your payment securely.
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {paymentMethod === 'instapay' && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-5"
                        >
                          <div>
                            <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                              <Phone className="w-4 h-4 text-primary" />
                              InstaPay Phone Number *
                            </label>
                            <input
                              type="tel"
                              required
                              value={formData.instaPayPhone}
                              onChange={(e) => setFormData({ ...formData, instaPayPhone: e.target.value })}
                              className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                              placeholder="+20 1XX XXX XXXX"
                            />
                            <p className="text-xs text-muted-foreground mt-2">
                              Enter your mobile number registered with InstaPay
                            </p>
                          </div>

                          {/* InstaPay Info */}
                          <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-4 flex items-start gap-3">
                            <Phone className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="font-semibold text-sm mb-1 text-purple-600 dark:text-purple-400">InstaPay Payment</p>
                              <p className="text-xs text-muted-foreground">
                                A payment request will be sent to your InstaPay mobile wallet.
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-8 px-8 py-4 bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 text-white rounded-xl transition-all duration-300 font-semibold text-lg relative overflow-hidden group border border-purple-800/50 shadow-xl shadow-purple-900/30 hover:shadow-2xl hover:shadow-purple-600/50 hover:border-purple-700/70 hover:scale-[1.02]"
                    >
                      <span className="relative z-10">Complete Enrollment - ${track.price}</span>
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

            {/* Track Curriculum - Below Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card border border-border rounded-2xl p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Track Curriculum</h2>
                <span className="text-sm text-muted-foreground">{track.coursesCount} courses</span>
              </div>

              <div className="space-y-3">
                {track.courses.map((course, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-colors"
                  >
                    <button
                      onClick={() => toggleCourse(index)}
                      className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1 text-left">
                        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary font-bold text-sm flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold mb-1 line-clamp-1">{course.title}</h3>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {course.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <PlayCircle className="w-3 h-3" />
                              {course.lessons} lessons
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                              {course.level}
                            </span>
                          </div>
                        </div>
                      </div>
                      {expandedCourse === index ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      )}
                    </button>

                    <AnimatePresence>
                      {expandedCourse === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 pt-2 border-t border-border bg-muted/30">
                            <div className="space-y-3">
                              <p className="text-sm text-muted-foreground">
                                {course.description}
                              </p>
                              
                              <div className="grid grid-cols-2 gap-3">
                                <div className="flex items-start gap-2 text-sm">
                                  <User className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                  <div>
                                    <div className="text-xs text-muted-foreground mb-0.5">Instructor</div>
                                    <div className="font-semibold">{course.instructor}</div>
                                  </div>
                                </div>
                                
                                <div className="flex items-start gap-2 text-sm">
                                  <FileText className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                  <div>
                                    <div className="text-xs text-muted-foreground mb-0.5">Lessons</div>
                                    <div className="font-semibold">{course.lessons} lectures</div>
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 pt-2">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="text-sm font-semibold">4.8</span>
                                <span className="text-xs text-muted-foreground">(2,450 ratings)</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Side - Track Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-card border border-border rounded-2xl overflow-hidden sticky top-24"
            >
              {/* Track Header */}
              <div className={`relative p-6 bg-gradient-to-r ${track.gradient} text-white`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                    <track.icon className="w-8 h-8" />
                  </div>
                  <div className="px-3 py-1 bg-red-500 rounded-full text-xs font-bold">
                    {discount}% OFF
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">{track.title}</h3>
                <p className="text-white/90 text-sm">{track.description}</p>
              </div>

              <div className="p-6">
                {/* Track Stats */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-muted rounded-xl p-3">
                    <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
                      <BookOpen className="w-3 h-3" />
                      <span>Courses</span>
                    </div>
                    <div className="text-lg font-bold">{track.coursesCount}</div>
                  </div>
                  <div className="bg-muted rounded-xl p-3">
                    <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
                      <Clock className="w-3 h-3" />
                      <span>Duration</span>
                    </div>
                    <div className="text-lg font-bold">{track.duration}</div>
                  </div>
                </div>

                {/* Level Badge */}
                <div className="mb-6">
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold ${getLevelColor(track.level)}`}>
                    <Zap className="w-4 h-4" />
                    {track.level} Level
                  </div>
                </div>

                {/* Key Skills */}
                <div className="mb-6">
                  <h4 className="font-bold text-sm mb-3">Key Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {track.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 bg-primary/10 text-primary rounded-lg text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price Summary */}
                <div className="border-t border-border pt-4 space-y-2 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Original Price</span>
                    <span className="line-through text-muted-foreground">${track.originalPrice}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Discount ({discount}%)</span>
                    <span className="text-green-600 font-semibold">-${(track.originalPrice - track.price).toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xl font-bold pt-2 border-t border-border">
                    <span>Total</span>
                    <span className="text-primary">${track.price}</span>
                  </div>
                </div>

                {/* What's Included */}
                <div>
                  <h4 className="font-bold text-sm mb-3">What's Included:</h4>
                  <ul className="space-y-2">
                    {track.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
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
                  Welcome to the <span className="font-semibold text-foreground">{track.title}</span> learning track! 
                  You now have access to all {track.coursesCount} courses. Check your email for details.
                </p>

                <div className="w-full bg-muted/50 border border-border rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Track</span>
                    <span className="text-sm font-semibold">{track.title}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Courses</span>
                    <span className="text-sm font-semibold">{track.coursesCount} courses</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Duration</span>
                    <span className="text-sm font-semibold">{track.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Amount Paid</span>
                    <span className="text-sm font-bold text-primary">${track.price}</span>
                  </div>
                </div>

                <button
                  onClick={handleSuccessClose}
                  className="w-full px-6 py-3 bg-gradient-to-r from-[#06392F] to-[#0FB9A6] text-white rounded-xl hover:shadow-xl transition-all font-semibold"
                >
                  Start Learning Now
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}