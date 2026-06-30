import { motion } from 'motion/react';
import { useState } from 'react';
import { 
  GraduationCap, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Video, 
  BookOpen, 
  Award, 
  Check, 
  ChevronDown,
  Globe,
  Clock,
  Star,
  MessageSquare,
  Target,
  Lightbulb,
  Upload,
  FileText,
  Camera,
  CheckCircle,
  X
} from 'lucide-react';

export function InstructorPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    expertise: '',
    experience: '',
    courseIdea: '',
    description: '',
    certifications: '',
    linkedinProfile: '',
    portfolioUrl: '',
    videoFile: null as File | null,
    cvFile: null as File | null,
    testimonials: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    
    // Update status to 'pending' in localStorage
    localStorage.setItem('instructorApplicationStatus', 'pending');
    
    // Dispatch custom event to notify TopNavBar
    window.dispatchEvent(new Event('statusChange'));
    
    setShowSuccessAlert(true);
  };

  const benefits = [
    {
      icon: Users,
      title: 'Teach Millions',
      description: 'Reach students from all around the world',
    },
    {
      icon: DollarSign,
      title: 'Earn Money',
      description: 'Get paid for every student enrollment',
    },
    {
      icon: TrendingUp,
      title: 'Grow Your Career',
      description: 'Build your reputation as an expert',
    },
    {
      icon: Award,
      title: 'Recognition',
      description: 'Get certified and recognized globally',
    },
  ];

  const steps = [
    {
      number: '01',
      icon: Video,
      title: 'Plan Your Course',
      description: 'Choose your topic and create a course outline with learning objectives.',
    },
    {
      number: '02',
      icon: BookOpen,
      title: 'Record Your Content',
      description: 'Use our tools and guidelines to create high-quality video lessons.',
    },
    {
      number: '03',
      icon: Target,
      title: 'Launch Your Course',
      description: 'Publish your course and start reaching thousands of students.',
    },
    {
      number: '04',
      icon: TrendingUp,
      title: 'Earn & Grow',
      description: 'Get paid and grow your teaching career with our support.',
    },
  ];

  const requirements = [
    'Expertise in a specific field or subject',
    'Passion for teaching and helping others learn',
    'Basic video recording and editing skills',
    'Commitment to creating quality content',
    'Good communication skills',
    'Minimum 3 years of professional experience',
  ];

  const stats = [
    { value: '25K+', label: 'Active Instructors' },
    { value: '$120K', label: 'Avg. Annual Earnings' },
    { value: '5M+', label: 'Students Taught' },
    { value: '98%', label: 'Satisfaction Rate' },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Web Development Instructor',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      quote: 'Teaching on EduPlat has been an incredible journey. I\'ve reached over 50,000 students worldwide!',
      earnings: '$180K+',
    },
    {
      name: 'Michael Chen',
      role: 'Design Expert',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      quote: 'The platform provides all the tools I need to create and sell my courses. Highly recommended!',
      earnings: '$95K+',
    },
    {
      name: 'Emily Davis',
      role: 'Data Science Professor',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      quote: 'I love the flexibility and the supportive community. It\'s the best decision I made for my career.',
      earnings: '$210K+',
    },
  ];

  const faqs = [
    {
      question: 'How much can I earn as an instructor?',
      answer: 'Instructors on EduPlat earn an average of $120K per year. Your earnings depend on factors like course quality, topic demand, pricing, and marketing. Top instructors earn over $200K annually.',
    },
    {
      question: 'What equipment do I need?',
      answer: 'You\'ll need a computer with a microphone and camera (or smartphone), screen recording software, and video editing tools. We provide detailed guides and recommendations for all equipment.',
    },
    {
      question: 'How long does the approval process take?',
      answer: 'Once you submit your application, our team reviews it within 3-5 business days. If approved, you can start creating your course immediately.',
    },
    {
      question: 'Can I teach multiple courses?',
      answer: 'Absolutely! Many of our successful instructors teach multiple courses across different topics. This helps diversify your income and reach more students.',
    },
    {
      question: 'What support do you provide?',
      answer: 'We offer comprehensive support including course creation guides, marketing tools, technical assistance, instructor community access, and a dedicated support team.',
    },
    {
      question: 'Do I retain rights to my content?',
      answer: 'Yes, you retain all rights to your content. We simply license the right to host and distribute your courses on our platform.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#06392F] via-[#0FB9A6] to-[#06392F] opacity-10" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#06392F] to-[#0FB9A6] text-white rounded-full text-sm font-semibold mb-6">
              <GraduationCap className="w-4 h-4" />
              Join 25,000+ Instructors
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#06392F] to-[#0FB9A6] bg-clip-text text-transparent">
              Become an Instructor
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Share your knowledge with millions of students worldwide. Create courses, build your reputation, and earn money doing what you love.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#apply"
                className="px-8 py-4 bg-gradient-to-r from-[#06392F] to-[#0FB9A6] text-white rounded-xl hover:shadow-2xl transition-all font-semibold text-lg"
              >
                Apply Now
              </a>
              <a
                href="#how-it-works"
                className="px-8 py-4 bg-card border-2 border-primary rounded-xl hover:bg-muted transition-all font-semibold text-lg"
              >
                Learn How
              </a>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-5xl mx-auto"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-xl transition-all"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Teach on EduPlat?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Join a global community of instructors and transform lives through education
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#06392F] to-[#0FB9A6] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Start teaching in 4 simple steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative bg-card border border-border rounded-2xl p-6 hover:shadow-xl transition-all"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-[#06392F] to-[#0FB9A6] text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  {step.number}
                </div>
                
                <div className="w-14 h-14 bg-gradient-to-br from-[#06392F]/10 to-[#0FB9A6]/10 rounded-xl flex items-center justify-center mb-4 mt-4">
                  <step.icon className="w-7 h-7 text-primary" />
                </div>
                
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Instructor Requirements</h2>
              <p className="text-muted-foreground text-lg">
                What we look for in our instructors
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-2xl p-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {requirements.map((requirement, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-[#06392F] to-[#0FB9A6] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-muted-foreground">{requirement}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Apply to Become an Instructor</h2>
              <p className="text-muted-foreground text-lg">
                Fill out the form below and we'll get back to you within 3-5 business days
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Area of Expertise *</label>
                  <select
                    required
                    value={formData.expertise}
                    onChange={(e) => setFormData({ ...formData, expertise: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select expertise</option>
                    <option value="development">Development</option>
                    <option value="design">Design</option>
                    <option value="business">Business</option>
                    <option value="marketing">Marketing</option>
                    <option value="data-science">Data Science</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Years of Experience *</label>
                <select
                  required
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select experience</option>
                  <option value="3-5">3-5 years</option>
                  <option value="5-10">5-10 years</option>
                  <option value="10+">10+ years</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Course Idea *</label>
                <input
                  type="text"
                  required
                  value={formData.courseIdea}
                  onChange={(e) => setFormData({ ...formData, courseIdea: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="What course would you like to teach?"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Tell Us About Yourself *</label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Share your background, teaching experience, and why you want to become an instructor..."
                />
              </div>

              {/* Professional Credentials Section */}
              <div className="mb-8 pb-8 border-b border-border">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  Professional Credentials
                </h3>
                
                {/* 1. Certifications */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                    <Award className="w-4 h-4 text-primary" />
                    Certifications & Qualifications
                  </label>
                  <textarea
                    value={formData.certifications}
                    onChange={(e) => setFormData({ ...formData, certifications: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="List your relevant certifications, degrees, and professional qualifications (e.g., Master's in Computer Science, AWS Certified Solutions Architect, etc.)"
                  />
                </div>

                {/* 2. Upload Introduction Video */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                    <Camera className="w-4 h-4 text-primary" />
                    Introduction Video *
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => setFormData({ ...formData, videoFile: e.target.files ? e.target.files[0] : null })}
                      className="hidden"
                      id="video-upload"
                      required
                    />
                    <label
                      htmlFor="video-upload"
                      className="w-full px-4 py-8 bg-background border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary transition-colors flex flex-col items-center justify-center gap-3"
                    >
                      <Upload className="w-8 h-8 text-primary" />
                      <div className="text-center">
                        <p className="font-semibold text-foreground">
                          {formData.videoFile ? formData.videoFile.name : 'Click to upload introduction video'}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Max 100MB • MP4, MOV, AVI format • 2-5 minutes recommended
                        </p>
                      </div>
                    </label>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Record a short video introducing yourself, your expertise, and teaching style
                  </p>
                </div>

                {/* 3. Upload CV/Resume */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary" />
                    CV / Resume *
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setFormData({ ...formData, cvFile: e.target.files ? e.target.files[0] : null })}
                      className="hidden"
                      id="cv-upload"
                      required
                    />
                    <label
                      htmlFor="cv-upload"
                      className="w-full px-4 py-8 bg-background border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary transition-colors flex flex-col items-center justify-center gap-3"
                    >
                      <Upload className="w-8 h-8 text-primary" />
                      <div className="text-center">
                        <p className="font-semibold text-foreground">
                          {formData.cvFile ? formData.cvFile.name : 'Click to upload your CV/Resume'}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Max 10MB • PDF, DOC, DOCX format
                        </p>
                      </div>
                    </label>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Upload your current CV highlighting your professional experience and qualifications
                  </p>
                </div>

                {/* 4. Student Feedback/Testimonials */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-primary" />
                    Previous Student Feedback & Testimonials
                  </label>
                  <textarea
                    value={formData.testimonials}
                    onChange={(e) => setFormData({ ...formData, testimonials: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Share feedback from previous students, clients, or colleagues about your teaching or expertise. Include names and context if possible."
                  />
                </div>

                {/* 5. Professional Links */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                      <Globe className="w-4 h-4 text-primary" />
                      LinkedIn Profile
                    </label>
                    <input
                      type="url"
                      value={formData.linkedinProfile}
                      onChange={(e) => setFormData({ ...formData, linkedinProfile: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="https://linkedin.com/in/yourprofile"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                      <Globe className="w-4 h-4 text-primary" />
                      Portfolio / Website
                    </label>
                    <input
                      type="url"
                      value={formData.portfolioUrl}
                      onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="https://yourportfolio.com"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-[#06392F] to-[#0FB9A6] text-white rounded-xl hover:shadow-2xl transition-all font-semibold text-lg flex items-center justify-center gap-2"
              >
                <Lightbulb className="w-5 h-5" />
                Submit Application
              </button>
            </form>

            {/* Success Alert */}
            {showSuccessAlert && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                onClick={() => setShowSuccessAlert(false)}
              >
                <motion.div 
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-card border border-border rounded-2xl p-8 max-w-md w-full shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-3">Application Submitted!</h3>
                    
                    <p className="text-muted-foreground mb-6">
                      Thank you for applying to become an instructor! We've received your application and will review it within 3-5 business days. You'll receive an email confirmation shortly.
                    </p>
                    
                    <button
                      onClick={() => setShowSuccessAlert(false)}
                      className="w-full px-6 py-3 bg-gradient-to-r from-[#06392F] to-[#0FB9A6] text-white rounded-xl hover:shadow-xl transition-all font-semibold"
                    >
                      Got it, Thanks!
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg">
              Everything you need to know about becoming an instructor
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-card border border-border rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                >
                  <span className="font-semibold pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                
                {openFaq === index && (
                  <div className="px-6 pb-4 text-muted-foreground">
                    {faq.answer}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Hear from our top instructors
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
                
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-primary font-bold">
                    <DollarSign className="w-5 h-5" />
                    <span>{testimonial.earnings} earned</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#06392F] to-[#0FB9A6] rounded-3xl p-12 text-white"
          >
            <GraduationCap className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Teaching Journey?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of instructors who are making a difference and earning while doing it.
            </p>
            <a
              href="#apply"
              className="inline-block px-8 py-4 bg-white text-[#06392F] rounded-xl hover:shadow-2xl transition-all font-semibold text-lg"
            >
              Apply Now
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}