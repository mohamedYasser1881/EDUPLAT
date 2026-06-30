import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  UserCheck,
  UserX,
  Clock,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  Download,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Send,
  MessageSquare,
  Gift,
  Shield,
  Activity,
  BarChart3,
  PieChart,
  Settings,
  Bell,
  Award,
  Calendar,
  Tag,
  FileText,
  AlertTriangle,
  RefreshCw,
  Plus,
  Check,
  X,
  ChevronDown,
  TrendingDown,
  Percent,
  CreditCard,
  Building,
  Building2,
  Globe,
  Heart,
  Mail,
  GraduationCap,
  User,
  Ban,
  Briefcase,
  Camera,
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Pagination State
  const [coursesPage, setCoursesPage] = useState(1);
  const [paymentsPage, setPaymentsPage] = useState(1);
  const [couponsPage, setCouponsPage] = useState(1);
  const itemsPerPage = 10;

  // Financial Aid Modals State
  const [viewDetailsModal, setViewDetailsModal] = useState<any>(null);
  const [approveModal, setApproveModal] = useState<any>(null);
  const [rejectModal, setRejectModal] = useState<any>(null);
  const [selectedDiscount, setSelectedDiscount] = useState('90');
  const [rejectionReason, setRejectionReason] = useState('');

  // Overview Modals State
  const [viewUserModal, setViewUserModal] = useState<any>(null);
  const [viewCourseModal, setViewCourseModal] = useState<any>(null);
  const [viewTicketModal, setViewTicketModal] = useState<any>(null);
  const [viewInstructorModal, setViewInstructorModal] = useState<any>(null);

  // Create User Modal State
  const [showCreateUserModal, setShowCreateUserModal] = useState(false);
  const [newUserData, setNewUserData] = useState({
    email: '',
    password: '',
    role: 'Student',
  });

  // Mock Data
  const stats = [
    {
      label: 'Total Users',
      value: '12,543',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'purple',
      bgColor: 'bg-purple-500/10',
      textColor: 'text-purple-500',
    },
    {
      label: 'Active Courses',
      value: '284',
      change: '+8.2%',
      trend: 'up',
      icon: BookOpen,
      color: 'blue',
      bgColor: 'bg-blue-500/10',
      textColor: 'text-blue-500',
    },
    {
      label: 'Total Revenue',
      value: '$156,420',
      change: '+23.1%',
      trend: 'up',
      icon: DollarSign,
      color: 'amber',
      bgColor: 'bg-amber-500/10',
      textColor: 'text-amber-500',
    },
    {
      label: 'Pending Requests',
      value: '47',
      change: '-5.3%',
      trend: 'down',
      icon: Clock,
      color: 'orange',
      bgColor: 'bg-orange-500/10',
      textColor: 'text-orange-500',
    },
    {
      label: 'Active Instructors',
      value: '156',
      change: '+15.8%',
      trend: 'up',
      icon: UserCheck,
      color: 'green',
      bgColor: 'bg-green-500/10',
      textColor: 'text-green-500',
    },
    {
      label: 'Support Tickets',
      value: '23',
      change: '-12.4%',
      trend: 'down',
      icon: MessageSquare,
      color: 'pink',
      bgColor: 'bg-pink-500/10',
      textColor: 'text-pink-500',
    },
  ];

  const revenueData = [
    { month: 'Jan', revenue: 12400, users: 1200, courses: 45 },
    { month: 'Feb', revenue: 15800, users: 1450, courses: 52 },
    { month: 'Mar', revenue: 18200, users: 1680, courses: 58 },
    { month: 'Apr', revenue: 22100, users: 1920, courses: 64 },
    { month: 'May', revenue: 26500, users: 2150, courses: 71 },
    { month: 'Jun', revenue: 31200, users: 2480, courses: 78 },
  ];

  const userDistribution = [
    { name: 'Students', value: 10543, color: '#7C3AED' },
    { name: 'Instructors', value: 1567, color: '#3B82F6' },
    { name: 'Admins', value: 433, color: '#F59E0B' },
  ];

  const coursesByCategory = [
    { category: 'Programming', courses: 85, color: '#8B5CF6' },
    { category: 'Design', courses: 62, color: '#EC4899' },
    { category: 'Business', courses: 48, color: '#10B981' },
    { category: 'Marketing', courses: 41, color: '#F59E0B' },
    { category: 'Data Science', courses: 38, color: '#3B82F6' },
    { category: 'Other', courses: 10, color: '#6B7280' },
  ];

  const instructorRequests = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 234-5678',
      expertise: 'Web Development',
      experience: '5-10',
      courseIdea: 'Full-Stack React & Node.js Bootcamp',
      description: 'I have been a senior full-stack developer for 5 years and have mentored over 30 junior developers. I am passionate about making web development accessible to beginners.',
      certifications: 'AWS Certified Developer, Meta Frontend Professional Certificate, B.Sc. Computer Science',
      linkedinProfile: 'https://linkedin.com/in/sarahjohnson',
      portfolioUrl: 'https://sarahjohnson.dev',
      testimonials: '"Sarah is an exceptional mentor — she explained concepts clearly and patiently." — Ahmed K.\n"Best instructor I\'ve had online!" — Mia T.',
      date: '2024-03-10',
      status: 'pending',
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.c@email.com',
      phone: '+1 (555) 345-6789',
      expertise: 'Data Science',
      experience: '10+',
      courseIdea: 'Python for Data Science & Machine Learning A-Z',
      description: 'PhD in Statistics with 7+ years in industry data science. Previously taught workshops at Stanford and produced several well-received YouTube tutorials.',
      certifications: 'Ph.D. Statistics — MIT, Google Data Analytics Certificate, Coursera ML Specialisation',
      linkedinProfile: 'https://linkedin.com/in/michaelchen',
      portfolioUrl: 'https://michaelchen.io',
      testimonials: '"Michael makes complex algorithms easy to grasp." — Priya M.\n"His Python course changed my career." — Jake L.',
      date: '2024-03-09',
      status: 'under-review',
    },
    {
      id: 3,
      name: 'Emma Williams',
      email: 'emma.w@email.com',
      phone: '+44 7911 123456',
      expertise: 'UI/UX Design',
      experience: '3-5',
      courseIdea: 'Figma Mastery: From Wireframes to Prototypes',
      description: 'Lead UX designer at a SaaS company, responsible for design systems used by 200k+ users. I love turning complex problems into simple, beautiful interfaces.',
      certifications: 'Google UX Design Certificate, Nielsen Norman Group UX Certification',
      linkedinProfile: 'https://linkedin.com/in/emmawilliams',
      portfolioUrl: 'https://emmawilliams.design',
      testimonials: '"Emma\'s design thinking workshops were transformative for our team." — David R.',
      date: '2024-03-08',
      status: 'pending',
    },
    {
      id: 4,
      name: 'David Brown',
      email: 'david.b@email.com',
      phone: '+1 (555) 456-7890',
      expertise: 'Digital Marketing',
      experience: '5-10',
      courseIdea: 'Digital Marketing Mastery: SEO, Ads & Analytics',
      description: 'Head of Growth at a Series B startup. Managed $2M+ in ad spend and grew organic traffic by 400% in 18 months.',
      certifications: 'Google Ads Certified, HubSpot Content Marketing, Facebook Blueprint',
      linkedinProfile: 'https://linkedin.com/in/davidbrown',
      portfolioUrl: '',
      testimonials: '"David helped our agency triple our client results in 3 months." — Sophie T.',
      date: '2024-03-07',
      status: 'approved',
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      email: 'lisa.a@email.com',
      phone: '+1 (555) 567-8901',
      expertise: 'Machine Learning',
      experience: '3-5',
      courseIdea: 'Deep Learning with TensorFlow & Keras',
      description: 'ML Engineer at a computer vision startup. Built models deployed in production serving 1M+ requests per day.',
      certifications: 'TensorFlow Developer Certificate, DeepLearning.AI Specialisation',
      linkedinProfile: 'https://linkedin.com/in/lisaanderson',
      portfolioUrl: 'https://lisaanderson.ai',
      testimonials: '',
      date: '2024-03-06',
      status: 'rejected',
    },
  ];

  const coupons = [
    {
      id: 1,
      code: 'SUMMER2024',
      discount: '30%',
      usage: '234/500',
      validUntil: '2024-08-31',
      status: 'active',
    },
    {
      id: 2,
      code: 'NEWUSER50',
      discount: '50%',
      usage: '567/1000',
      validUntil: '2024-12-31',
      status: 'active',
    },
    {
      id: 3,
      code: 'STUDENT20',
      discount: '20%',
      usage: '890/2000',
      validUntil: '2024-06-30',
      status: 'active',
    },
    {
      id: 4,
      code: 'FLASH40',
      discount: '40%',
      usage: '1200/1200',
      validUntil: '2024-03-15',
      status: 'expired',
    },
  ];

  const couponRequests = [
    {
      id: 1,
      code: 'WEBDEV50',
      instructor: 'John Smith',
      course: 'Complete Web Development Bootcamp 2024',
      discountType: 'percentage',
      discountValue: 50,
      maxUses: 100,
      validUntil: '2024-06-30',
      requestDate: '2024-03-10',
      status: 'pending',
      description: 'Summer promotion for new students',
    },
    {
      id: 2,
      code: 'DESIGN30',
      instructor: 'Sarah Johnson',
      course: 'Advanced Graphic Design Masterclass',
      discountType: 'percentage',
      discountValue: 30,
      maxUses: 200,
      validUntil: '2024-05-31',
      requestDate: '2024-03-09',
      status: 'pending',
      description: 'Spring discount campaign',
    },
    {
      id: 3,
      code: 'DATASCI40',
      instructor: 'Mike Chen',
      course: 'Data Science & Machine Learning',
      discountType: 'percentage',
      discountValue: 40,
      maxUses: 150,
      validUntil: '2024-04-30',
      requestDate: '2024-03-08',
      status: 'under-review',
      description: 'Limited time offer for early birds',
    },
    {
      id: 4,
      code: 'NEWSTUDENT20',
      instructor: 'John Smith',
      course: 'Complete Web Development Bootcamp 2024',
      discountType: 'percentage',
      discountValue: 20,
      maxUses: 500,
      validUntil: '2024-07-31',
      requestDate: '2024-03-11',
      status: 'under-review',
      description: 'Welcome discount for first-time students',
    },
    {
      id: 5,
      code: 'MOBILE25',
      instructor: 'Ahmed Hassan',
      course: 'Mobile App Development with React Native',
      discountType: 'percentage',
      discountValue: 25,
      maxUses: 80,
      validUntil: '2024-05-15',
      requestDate: '2024-03-12',
      status: 'pending',
      description: 'Mobile development special offer',
    },
    {
      id: 6,
      code: 'PYTHON35',
      instructor: 'Jane Smith',
      course: 'Python for Data Science',
      discountType: 'percentage',
      discountValue: 35,
      maxUses: 120,
      validUntil: '2024-06-15',
      requestDate: '2024-03-11',
      status: 'pending',
      description: 'Python course promotion',
    },
    {
      id: 7,
      code: 'MARKETING45',
      instructor: 'Mike Johnson',
      course: 'Digital Marketing Masterclass',
      discountType: 'percentage',
      discountValue: 45,
      maxUses: 90,
      validUntil: '2024-05-20',
      requestDate: '2024-03-10',
      status: 'under-review',
      description: 'Marketing bootcamp discount',
    },
    {
      id: 8,
      code: 'UIUX15',
      instructor: 'Omar Hassan',
      course: 'UI/UX Design Fundamentals',
      discountType: 'percentage',
      discountValue: 15,
      maxUses: 250,
      validUntil: '2024-07-10',
      requestDate: '2024-03-09',
      status: 'pending',
      description: 'Design course new student discount',
    },
    {
      id: 9,
      code: 'BACKEND60',
      instructor: 'Ali Mahmoud',
      course: 'Backend Development with Node.js',
      discountType: 'percentage',
      discountValue: 60,
      maxUses: 50,
      validUntil: '2024-04-30',
      requestDate: '2024-03-13',
      status: 'pending',
      description: 'Backend bootcamp mega sale',
    },
    {
      id: 10,
      code: 'DEVOPS40',
      instructor: 'Youssef Ahmed',
      course: 'DevOps and Cloud Computing',
      discountType: 'percentage',
      discountValue: 40,
      maxUses: 100,
      validUntil: '2024-06-25',
      requestDate: '2024-03-08',
      status: 'under-review',
      description: 'DevOps course launch promotion',
    },
    {
      id: 11,
      code: 'CYBER50',
      instructor: 'Layla Ibrahim',
      course: 'Cybersecurity Fundamentals',
      discountType: 'percentage',
      discountValue: 50,
      maxUses: 75,
      validUntil: '2024-05-31',
      requestDate: '2024-03-12',
      status: 'pending',
      description: 'Cybersecurity awareness campaign',
    },
    {
      id: 12,
      code: 'BLOCKCHAIN30',
      instructor: 'Khaled Mohamed',
      course: 'Blockchain Development Essentials',
      discountType: 'percentage',
      discountValue: 30,
      maxUses: 60,
      validUntil: '2024-07-20',
      requestDate: '2024-03-11',
      status: 'pending',
      description: 'Blockchain technology discount',
    },
  ];

  const supportTickets = [
    {
      id: 1,
      user: 'Ahmed Mohamed',
      email: 'ahmed.mohamed@email.com',
      subject: 'Cannot access course videos',
      description: 'I cannot access the course videos even though I have enrolled and paid for it. The video player shows an error message.',
      category: 'Technical',
      priority: 'high',
      status: 'open',
      date: '2024-03-12',
      assignedTo: 'Support Team A',
      responses: 0,
    },
    {
      id: 2,
      user: 'Fatima Ali',
      email: 'fatima.ali@email.com',
      subject: 'Payment not processed',
      description: 'I made a payment for the Premium Plan yesterday but it still shows as pending. My card was charged but the subscription is not active.',
      category: 'Billing',
      priority: 'urgent',
      status: 'in-progress',
      date: '2024-03-12',
      assignedTo: 'Support Team B',
      responses: 3,
    },
    {
      id: 3,
      user: 'Omar Hassan',
      email: 'omar.hassan@email.com',
      subject: 'Certificate download issue',
      description: 'I completed the course but the certificate download link is not working. I need this certificate for my job application.',
      category: 'Technical',
      priority: 'medium',
      status: 'open',
      date: '2024-03-11',
      assignedTo: 'Unassigned',
      responses: 0,
    },
    {
      id: 4,
      user: 'Layla Ibrahim',
      email: 'layla.ibrahim@email.com',
      subject: 'Account verification problem',
      description: 'I am unable to verify my email address. The verification email is not arriving in my inbox.',
      category: 'Account',
      priority: 'low',
      status: 'resolved',
      date: '2024-03-10',
      assignedTo: 'Support Team A',
      responses: 5,
    },
  ];

  const payments = [
    {
      id: 1,
      transactionId: 'TXN-2024-001234',
      user: 'Ahmed Mohamed',
      userEmail: 'ahmed.mohamed@email.com',
      course: 'Complete Web Development Bootcamp 2024',
      instructor: 'Sarah Ahmed',
      amount: '$129.99',
      platformFee: '$12.99',
      instructorPayout: '$117.00',
      paymentMethod: 'Credit Card',
      status: 'completed',
      date: '2024-03-13',
      time: '10:30 AM',
    },
    {
      id: 2,
      transactionId: 'TXN-2024-001235',
      user: 'Fatima Ali',
      userEmail: 'fatima.ali@email.com',
      course: 'UI/UX Design Fundamentals',
      instructor: 'Omar Hassan',
      amount: '$79.99',
      platformFee: '$7.99',
      instructorPayout: '$72.00',
      paymentMethod: 'PayPal',
      status: 'completed',
      date: '2024-03-13',
      time: '09:15 AM',
    },
    {
      id: 3,
      transactionId: 'TXN-2024-001236',
      user: 'Omar Hassan',
      userEmail: 'omar.hassan@email.com',
      course: 'Machine Learning & AI with Python',
      instructor: 'Ahmed Mohamed',
      amount: '$149.99',
      platformFee: '$14.99',
      instructorPayout: '$135.00',
      paymentMethod: 'Credit Card',
      status: 'pending',
      date: '2024-03-13',
      time: '08:45 AM',
    },
    {
      id: 4,
      transactionId: 'TXN-2024-001237',
      user: 'Layla Ibrahim',
      userEmail: 'layla.ibrahim@email.com',
      course: 'Digital Marketing Masterclass',
      instructor: 'Mike Johnson',
      amount: '$79.99',
      platformFee: '$7.99',
      instructorPayout: '$72.00',
      paymentMethod: 'Credit Card',
      status: 'completed',
      date: '2024-03-12',
      time: '07:20 PM',
    },
    {
      id: 5,
      transactionId: 'TXN-2024-001238',
      user: 'Mohamed Khaled',
      userEmail: 'mohamed.khaled@email.com',
      course: 'Advanced React Development',
      instructor: 'John Doe',
      amount: '$99.99',
      platformFee: '$9.99',
      instructorPayout: '$90.00',
      paymentMethod: 'PayPal',
      status: 'completed',
      date: '2024-03-12',
      time: '06:10 PM',
    },
    {
      id: 6,
      transactionId: 'TXN-2024-001239',
      user: 'Hana Mostafa',
      userEmail: 'hana.mostafa@email.com',
      course: 'Python for Data Science',
      instructor: 'Jane Smith',
      amount: '$89.99',
      platformFee: '$8.99',
      instructorPayout: '$81.00',
      paymentMethod: 'Credit Card',
      status: 'completed',
      date: '2024-03-12',
      time: '04:35 PM',
    },
    {
      id: 7,
      transactionId: 'TXN-2024-001240',
      user: 'Youssef Mahmoud',
      userEmail: 'youssef.mahmoud@email.com',
      course: 'Mobile App Development with Flutter',
      instructor: 'Layla Ibrahim',
      amount: '$119.99',
      platformFee: '$11.99',
      instructorPayout: '$108.00',
      paymentMethod: 'Credit Card',
      status: 'failed',
      date: '2024-03-12',
      time: '03:15 PM',
    },
    {
      id: 8,
      transactionId: 'TXN-2024-001241',
      user: 'Nour Sayed',
      userEmail: 'nour.sayed@email.com',
      course: 'Graphic Design with Adobe Creative Suite',
      instructor: 'Youssef Mahmoud',
      amount: '$109.99',
      platformFee: '$10.99',
      instructorPayout: '$99.00',
      paymentMethod: 'PayPal',
      status: 'completed',
      date: '2024-03-12',
      time: '02:00 PM',
    },
    {
      id: 9,
      transactionId: 'TXN-2024-001242',
      user: 'Sarah Johnson',
      userEmail: 'sarah.j@email.com',
      course: 'Business Analytics & Intelligence',
      instructor: 'Fatima Ali',
      amount: '$94.99',
      platformFee: '$9.49',
      instructorPayout: '$85.50',
      paymentMethod: 'Credit Card',
      status: 'completed',
      date: '2024-03-11',
      time: '11:45 AM',
    },
    {
      id: 10,
      transactionId: 'TXN-2024-001243',
      user: 'Ahmed Mohamed',
      userEmail: 'ahmed.mohamed@email.com',
      course: 'Cybersecurity Fundamentals',
      instructor: 'Mohamed Khaled',
      amount: '$99.99',
      platformFee: '$9.99',
      instructorPayout: '$90.00',
      paymentMethod: 'Credit Card',
      status: 'refunded',
      date: '2024-03-11',
      time: '10:20 AM',
    },
    {
      id: 11,
      transactionId: 'TXN-2024-001244',
      user: 'Fatima Ali',
      userEmail: 'fatima.ali@email.com',
      course: 'Financial Accounting & Management',
      instructor: 'Nour Sayed',
      amount: '$84.99',
      platformFee: '$8.49',
      instructorPayout: '$76.50',
      paymentMethod: 'PayPal',
      status: 'completed',
      date: '2024-03-11',
      time: '09:30 AM',
    },
    {
      id: 12,
      transactionId: 'TXN-2024-001245',
      user: 'Omar Hassan',
      userEmail: 'omar.hassan@email.com',
      course: 'Social Media Marketing Strategy 2024',
      instructor: 'Hana Mostafa',
      amount: '$74.99',
      platformFee: '$7.49',
      instructorPayout: '$67.50',
      paymentMethod: 'Credit Card',
      status: 'completed',
      date: '2024-03-10',
      time: '08:15 PM',
    },
  ];

  const recentUsers = [
    { 
      id: 1, 
      name: 'Ahmed Mohamed', 
      email: 'ahmed@email.com', 
      role: 'Student', 
      joinDate: '2024-03-12', 
      status: 'active',
      phone: '+20 123 456 7890',
      country: 'Egypt',
      coursesEnrolled: 3,
      totalSpent: '$269.97',
      lastLogin: '2024-03-13 10:30 AM',
    },
    { 
      id: 2, 
      name: 'Sarah Johnson', 
      email: 'sarah@email.com', 
      role: 'Instructor', 
      joinDate: '2024-03-11', 
      status: 'active',
      phone: '+1 555 123 4567',
      country: 'United States',
      coursesCreated: 5,
      totalRevenue: '$12,450',
      lastLogin: '2024-03-13 09:15 AM',
    },
    { 
      id: 3, 
      name: 'Omar Hassan', 
      email: 'omar@email.com', 
      role: 'Student', 
      joinDate: '2024-03-10', 
      status: 'active',
      phone: '+966 50 123 4567',
      country: 'Saudi Arabia',
      coursesEnrolled: 5,
      totalSpent: '$449.95',
      lastLogin: '2024-03-12 08:45 PM',
    },
    { 
      id: 4, 
      name: 'Fatima Ali', 
      email: 'fatima@email.com', 
      role: 'Student', 
      joinDate: '2024-03-09', 
      status: 'suspended',
      phone: '+971 55 987 6543',
      country: 'UAE',
      coursesEnrolled: 1,
      totalSpent: '$89.99',
      lastLogin: '2024-03-09 03:20 PM',
      suspensionReason: 'Violation of community guidelines',
    },
  ];

  const pendingCourses = [
    {
      id: 1,
      title: 'Advanced React Development',
      instructor: 'John Doe',
      instructorEmail: 'john.doe@email.com',
      date: '2024-03-12',
      students: 0,
      description: 'Master advanced React concepts including hooks, context API, performance optimization, and advanced patterns.',
      duration: '42 hours',
      price: '$99.99',
      category: 'Web Development',
      level: 'Advanced',
      lessons: 156,
      status: 'pending',
    },
    {
      id: 2,
      title: 'Python for Data Science',
      instructor: 'Jane Smith',
      instructorEmail: 'jane.smith@email.com',
      date: '2024-03-11',
      students: 0,
      description: 'Learn Python programming for data analysis, visualization, and machine learning applications.',
      duration: '38 hours',
      price: '$89.99',
      category: 'Data Science',
      level: 'Intermediate',
      lessons: 124,
      status: 'pending',
    },
    {
      id: 3,
      title: 'Digital Marketing Masterclass',
      instructor: 'Mike Johnson',
      instructorEmail: 'mike.johnson@email.com',
      date: '2024-03-10',
      students: 0,
      description: 'Complete guide to digital marketing including SEO, social media marketing, email marketing, and analytics.',
      duration: '28 hours',
      price: '$79.99',
      category: 'Marketing',
      level: 'Beginner',
      lessons: 98,
      status: 'pending',
    },
    {
      id: 4,
      title: 'Complete Web Development Bootcamp 2024',
      instructor: 'Sarah Ahmed',
      instructorEmail: 'sarah.ahmed@email.com',
      date: '2024-03-13',
      students: 0,
      description: 'Full-stack web development course covering HTML, CSS, JavaScript, React, Node.js, MongoDB, and deployment.',
      duration: '65 hours',
      price: '$129.99',
      category: 'Web Development',
      level: 'Beginner',
      lessons: 245,
      status: 'pending',
    },
    {
      id: 5,
      title: 'UI/UX Design Fundamentals',
      instructor: 'Omar Hassan',
      instructorEmail: 'omar.hassan@email.com',
      date: '2024-03-13',
      students: 0,
      description: 'Learn the principles of user interface and user experience design with Figma, wireframing, and prototyping.',
      duration: '32 hours',
      price: '$79.99',
      category: 'Design',
      level: 'Beginner',
      lessons: 118,
      status: 'pending',
    },
    {
      id: 6,
      title: 'Machine Learning & AI with Python',
      instructor: 'Ahmed Mohamed',
      instructorEmail: 'ahmed.mohamed@email.com',
      date: '2024-03-12',
      students: 0,
      description: 'Comprehensive guide to machine learning algorithms, deep learning, neural networks, and AI applications.',
      duration: '58 hours',
      price: '$149.99',
      category: 'Data Science',
      level: 'Advanced',
      lessons: 198,
      status: 'under-review',
    },
    {
      id: 7,
      title: 'Mobile App Development with Flutter',
      instructor: 'Layla Ibrahim',
      instructorEmail: 'layla.ibrahim@email.com',
      date: '2024-03-12',
      students: 0,
      description: 'Build beautiful cross-platform mobile apps for iOS and Android using Flutter and Dart.',
      duration: '48 hours',
      price: '$119.99',
      category: 'Mobile Development',
      level: 'Intermediate',
      lessons: 172,
      status: 'pending',
    },
    {
      id: 8,
      title: 'Business Analytics & Intelligence',
      instructor: 'Fatima Ali',
      instructorEmail: 'fatima.ali@email.com',
      date: '2024-03-11',
      students: 0,
      description: 'Learn data-driven decision making with Power BI, Tableau, Excel, and business intelligence tools.',
      duration: '36 hours',
      price: '$94.99',
      category: 'Business',
      level: 'Intermediate',
      lessons: 132,
      status: 'under-review',
    },
    {
      id: 9,
      title: 'Graphic Design with Adobe Creative Suite',
      instructor: 'Youssef Mahmoud',
      instructorEmail: 'youssef.mahmoud@email.com',
      date: '2024-03-11',
      students: 0,
      description: 'Master Photoshop, Illustrator, and InDesign for professional graphic design and branding projects.',
      duration: '44 hours',
      price: '$109.99',
      category: 'Design',
      level: 'Intermediate',
      lessons: 165,
      status: 'pending',
    },
    {
      id: 10,
      title: 'Cybersecurity Fundamentals',
      instructor: 'Mohamed Khaled',
      instructorEmail: 'mohamed.khaled@email.com',
      date: '2024-03-10',
      students: 0,
      description: 'Introduction to cybersecurity, ethical hacking, network security, and information protection.',
      duration: '40 hours',
      price: '$99.99',
      category: 'IT & Security',
      level: 'Beginner',
      lessons: 142,
      status: 'pending',
    },
    {
      id: 11,
      title: 'Financial Accounting & Management',
      instructor: 'Nour Sayed',
      instructorEmail: 'nour.sayed@email.com',
      date: '2024-03-10',
      students: 0,
      description: 'Comprehensive accounting course covering financial statements, budgeting, and financial analysis.',
      duration: '35 hours',
      price: '$84.99',
      category: 'Business',
      level: 'Beginner',
      lessons: 128,
      status: 'under-review',
    },
    {
      id: 12,
      title: 'Social Media Marketing Strategy 2024',
      instructor: 'Hana Mostafa',
      instructorEmail: 'hana.mostafa@email.com',
      date: '2024-03-09',
      students: 0,
      description: 'Master Instagram, Facebook, TikTok, and LinkedIn marketing with content creation and analytics.',
      duration: '30 hours',
      price: '$74.99',
      category: 'Marketing',
      level: 'Beginner',
      lessons: 105,
      status: 'pending',
    },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'instructors', label: 'Instructor Requests', icon: UserCheck },
    { id: 'payments', label: 'Payments', icon: DollarSign },
    { id: 'financial-aid', label: 'Financial Aid', icon: Heart },
    { id: 'support', label: 'Support', icon: MessageSquare },
    { id: 'analytics', label: 'Analytics', icon: PieChart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'under-review':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'approved':
      case 'active':
      case 'resolved':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'rejected':
      case 'expired':
      case 'suspended':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'open':
        return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'in-progress':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      default:
        return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'high':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'low':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      default:
        return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    }
  };

  // Create User Handler
  const handleCreateUser = () => {
    if (!newUserData.email || !newUserData.password) {
      alert('Please fill in all fields');
      return;
    }

    console.log('Creating user:', newUserData);
    alert(`User created successfully!\nEmail: ${newUserData.email}\nRole: ${newUserData.role}`);

    // Reset form
    setNewUserData({ email: '', password: '', role: 'Student' });
    setShowCreateUserModal(false);
  };

  // Pagination Helper
  const paginate = <T,>(items: T[], page: number, perPage: number) => {
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    return items.slice(startIndex, endIndex);
  };

  const getTotalPages = (totalItems: number, perPage: number) => {
    return Math.ceil(totalItems / perPage);
  };

  // Pagination Component
  const Pagination = ({ currentPage, totalPages, onPageChange }: { currentPage: number; totalPages: number; onPageChange: (page: number) => void }) => {
    const pages = [];
    const maxVisiblePages = 5;

    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return (
      <div className="flex items-center justify-center gap-2 mt-6">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-slate-700"
        >
          <ChevronDown className="w-4 h-4 rotate-90" />
        </button>

        {startPage > 1 && (
          <>
            <button
              onClick={() => onPageChange(1)}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700"
            >
              1
            </button>
            {startPage > 2 && <span className="text-slate-500">...</span>}
          </>
        )}

        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-4 py-2 rounded-lg transition-colors border ${
              currentPage === page
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700'
            }`}
          >
            {page}
          </button>
        ))}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="text-slate-500">...</span>}
            <button
              onClick={() => onPageChange(totalPages)}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700"
            >
              {totalPages}
            </button>
          </>
        )}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-slate-700"
        >
          <ChevronDown className="w-4 h-4 -rotate-90" />
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
              <p className="text-slate-400">Manage and monitor all platform activities</p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={() => window.location.href = '/admin/sponsors'}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg transition-colors font-semibold"
              >
                <Building2 className="w-4 h-4" />
                Manage Sponsors
              </button>
              <button
                onClick={() => window.location.href = '/admin/internships'}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-colors font-semibold"
              >
                <Briefcase className="w-4 h-4" />
                Manage Internships
              </button>
              <button
                onClick={() => window.location.href = '/admin/achievements'}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-600 to-yellow-600 hover:from-orange-700 hover:to-yellow-700 text-white rounded-lg transition-colors font-semibold"
              >
                <Award className="w-4 h-4" />
                Manage Achievements
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700">
                <Download className="w-4 h-4" />
                Export Report
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className={`${stat.bgColor} backdrop-blur-sm rounded-xl p-6 border border-slate-800`}
            >
              <div className="flex items-center justify-between mb-3">
                <stat.icon className={`w-8 h-8 ${stat.textColor}`} />
                <span
                  className={`flex items-center gap-1 text-sm font-medium ${
                    stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                  }`}
                >
                  {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tabs */}
        <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800 overflow-hidden mb-8">
          {/* Tab Headers */}
          <div className="flex border-b border-slate-800">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 px-3 py-3 transition-colors whitespace-nowrap flex-1 text-sm ${
                  activeTab === tab.id
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {/* Charts Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Revenue Chart */}
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <h3 className="text-xl font-bold text-white mb-4">Revenue Overview</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={revenueData}>
                        <defs>
                          <linearGradient id="adminColorRevenue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="month" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#1e293b',
                            border: '1px solid #334155',
                            borderRadius: '8px',
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="revenue"
                          stroke="#7C3AED"
                          fillOpacity={1}
                          fill="url(#adminColorRevenue)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  {/* User Growth Chart */}
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <h3 className="text-xl font-bold text-white mb-4">User Growth</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="month" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#1e293b',
                            border: '1px solid #334155',
                            borderRadius: '8px',
                          }}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="users" stroke="#3B82F6" strokeWidth={2} />
                        <Line type="monotone" dataKey="courses" stroke="#F59E0B" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Distribution Charts */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* User Distribution */}
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <h3 className="text-xl font-bold text-white mb-4">User Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <RechartsPieChart>
                        <Pie
                          data={userDistribution}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {userDistribution.map((entry, index) => (
                            <Cell key={`cell-user-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#1e293b',
                            border: '1px solid #334155',
                            borderRadius: '8px',
                          }}
                        />
                      </RechartsPieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Courses by Category */}
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <h3 className="text-xl font-bold text-white mb-4">Courses by Category</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={coursesByCategory}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="category" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#1e293b',
                            border: '1px solid #334155',
                            borderRadius: '8px',
                          }}
                        />
                        <Bar dataKey="courses" fill="#7C3AED">
                          {coursesByCategory.map((entry, index) => (
                            <Cell key={`cell-category-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold text-white">Pending Courses</h3>
                      <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 rounded-full text-sm font-medium">
                        {pendingCourses.length}
                      </span>
                    </div>
                    <div className="space-y-3">
                      {pendingCourses.slice(0, 3).map((course) => (
                        <div key={course.id} className="p-3 bg-slate-900/50 rounded-lg flex items-center justify-between">
                          <div>
                            <p className="text-white font-medium text-sm mb-1">{course.title}</p>
                            <p className="text-slate-400 text-xs">{course.instructor}</p>
                          </div>
                          <button
                            onClick={() => setViewCourseModal(course)}
                            className="p-1.5 hover:bg-slate-700 rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4 text-purple-400" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={() => setActiveTab('courses')}
                      className="w-full mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors text-sm font-semibold"
                    >
                      Review All
                    </button>
                  </div>

                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold text-white">Recent Users</h3>
                      <Users className="w-5 h-5 text-purple-500" />
                    </div>
                    <div className="space-y-3">
                      {recentUsers.slice(0, 3).map((user) => (
                        <div key={user.id} className="p-3 bg-slate-900/50 rounded-lg flex items-center justify-between">
                          <div>
                            <p className="text-white font-medium text-sm mb-1">{user.name}</p>
                            <p className="text-slate-400 text-xs">{user.role}</p>
                          </div>
                          <button
                            onClick={() => setViewUserModal(user)}
                            className="p-1.5 hover:bg-slate-700 rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4 text-purple-400" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={() => setActiveTab('users')}
                      className="w-full mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors text-sm font-semibold"
                    >
                      View All Users
                    </button>
                  </div>

                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold text-white">Support Tickets</h3>
                      <span className="px-3 py-1 bg-red-500/10 text-red-500 rounded-full text-sm font-medium">
                        {supportTickets.filter((t) => t.status !== 'resolved').length}
                      </span>
                    </div>
                    <div className="space-y-3">
                      {supportTickets.slice(0, 3).map((ticket) => (
                        <div key={ticket.id} className="p-3 bg-slate-900/50 rounded-lg flex items-center justify-between">
                          <div>
                            <p className="text-white font-medium text-sm mb-1">{ticket.subject}</p>
                            <p className="text-slate-400 text-xs">{ticket.user}</p>
                          </div>
                          <button
                            onClick={() => setViewTicketModal(ticket)}
                            className="p-1.5 hover:bg-slate-700 rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4 text-purple-400" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={() => setActiveTab('support')}
                      className="w-full mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors text-sm font-semibold"
                    >
                      View All Tickets
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {/* Search and Filters */}
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <select
                    value={selectedFilter}
                    onChange={(e) => setSelectedFilter(e.target.value)}
                    className="px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="all">All Users</option>
                    <option value="students">Students</option>
                    <option value="instructors">Instructors</option>
                    <option value="admins">Admins</option>
                  </select>
                  <button
                    onClick={() => setShowCreateUserModal(true)}
                    className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add User
                  </button>
                </div>

                {/* Users Table */}
                <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-slate-900/50 border-b border-slate-700">
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">User</th>
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">Email</th>
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">Role</th>
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">Join Date</th>
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">Status</th>
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentUsers.map((user) => (
                          <tr key={user.id} className="border-b border-slate-700 hover:bg-slate-800/50 transition-colors">
                            <td className="py-4 px-6 text-white font-medium">{user.name}</td>
                            <td className="py-4 px-6 text-slate-400">{user.email}</td>
                            <td className="py-4 px-6">
                              <span className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full text-sm">
                                {user.role}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-slate-400">{user.joinDate}</td>
                            <td className="py-4 px-6">
                              <span className={`px-3 py-1 rounded-full text-sm border ${getStatusColor(user.status)}`}>
                                {user.status}
                              </span>
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-blue-400">
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-amber-400">
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-red-400">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Courses Tab */}
            {activeTab === 'courses' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">Course Management</h2>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm">
                      All ({pendingCourses.length})
                    </button>
                    <button className="px-4 py-2 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 rounded-lg transition-colors text-sm">
                      Pending ({pendingCourses.filter((c) => c.status === 'pending').length})
                    </button>
                    <button className="px-4 py-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 rounded-lg transition-colors text-sm">
                      Under Review ({pendingCourses.filter((c) => c.status === 'under-review').length})
                    </button>
                  </div>
                </div>

                <div className="grid gap-4">
                  {paginate(pendingCourses, coursesPage, itemsPerPage).map((course) => (
                    <div
                      key={course.id}
                      className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-colors"
                    >
                      <div className="flex flex-col lg:flex-row gap-6">
                        {/* Course Details */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-xl font-bold text-white">{course.title}</h3>
                                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(course.status)}`}>
                                  {course.status}
                                </span>
                              </div>
                              <div className="flex items-center gap-4 text-sm text-slate-400 mb-3">
                                <div className="flex items-center gap-1">
                                  <GraduationCap className="w-4 h-4" />
                                  <span>{course.instructor}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Mail className="w-4 h-4" />
                                  <span>{course.instructorEmail}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  <span>{course.date}</span>
                                </div>
                              </div>
                              <p className="text-slate-300 text-sm mb-4">{course.description}</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-slate-900/50 rounded-lg p-3">
                              <p className="text-slate-400 text-xs mb-1">Category</p>
                              <p className="text-white font-medium text-sm">{course.category}</p>
                            </div>
                            <div className="bg-slate-900/50 rounded-lg p-3">
                              <p className="text-slate-400 text-xs mb-1">Level</p>
                              <p className="text-white font-medium text-sm">{course.level}</p>
                            </div>
                            <div className="bg-slate-900/50 rounded-lg p-3">
                              <p className="text-slate-400 text-xs mb-1">Duration</p>
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-purple-400" />
                                <p className="text-white font-medium text-sm">{course.duration}</p>
                              </div>
                            </div>
                            <div className="bg-slate-900/50 rounded-lg p-3">
                              <p className="text-slate-400 text-xs mb-1">Lessons</p>
                              <div className="flex items-center gap-1">
                                <BookOpen className="w-3 h-3 text-amber-400" />
                                <p className="text-white font-medium text-sm">{course.lessons}</p>
                              </div>
                            </div>
                            <div className="bg-slate-900/50 rounded-lg p-3">
                              <p className="text-slate-400 text-xs mb-1">Price</p>
                              <div className="flex items-center gap-1">
                                <DollarSign className="w-3 h-3 text-green-400" />
                                <p className="text-white font-bold text-sm">{course.price}</p>
                              </div>
                            </div>
                            <div className="bg-slate-900/50 rounded-lg p-3">
                              <p className="text-slate-400 text-xs mb-1">Students</p>
                              <div className="flex items-center gap-1">
                                <Users className="w-3 h-3 text-blue-400" />
                                <p className="text-white font-medium text-sm">{course.students}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col gap-2 lg:w-40">
                          {course.status === 'pending' || course.status === 'under-review' ? (
                            <>
                              <button
                                onClick={() => setViewCourseModal(course)}
                                className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
                              >
                                <Eye className="w-4 h-4" />
                                View Details
                              </button>
                              <button className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm font-medium">
                                <Check className="w-4 h-4" />
                                Approve
                              </button>
                              <button className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors text-sm font-medium">
                                <X className="w-4 h-4" />
                                Reject
                              </button>
                            </>
                          ) : (
                            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium">
                              <Eye className="w-4 h-4" />
                              View Course
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={coursesPage}
                  totalPages={getTotalPages(pendingCourses.length, itemsPerPage)}
                  onPageChange={(page) => {
                    setCoursesPage(page);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </motion.div>
            )}

            {/* Payments Tab */}
            {activeTab === 'payments' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">Payment Transactions</h2>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm">
                      All ({payments.length})
                    </button>
                    <button className="px-4 py-2 bg-green-500/10 hover:bg-green-500/20 text-green-500 rounded-lg transition-colors text-sm">
                      Completed ({payments.filter((p) => p.status === 'completed').length})
                    </button>
                    <button className="px-4 py-2 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 rounded-lg transition-colors text-sm">
                      Pending ({payments.filter((p) => p.status === 'pending').length})
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                      <Download className="w-4 h-4" />
                      Export Report
                    </button>
                  </div>
                </div>

                {/* Payment Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-slate-400 text-sm">Total Revenue</p>
                      <DollarSign className="w-5 h-5 text-green-500" />
                    </div>
                    <p className="text-2xl font-bold text-white">
                      ${payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + parseFloat(p.amount.replace('$', '')), 0).toFixed(2)}
                    </p>
                    <p className="text-xs text-green-500 mt-1">+23.5% from last month</p>
                  </div>
                  <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-slate-400 text-sm">Platform Fees</p>
                      <Percent className="w-5 h-5 text-amber-500" />
                    </div>
                    <p className="text-2xl font-bold text-white">
                      ${payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + parseFloat(p.platformFee.replace('$', '')), 0).toFixed(2)}
                    </p>
                    <p className="text-xs text-amber-500 mt-1">10% commission rate</p>
                  </div>
                  <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-slate-400 text-sm">Instructor Payouts</p>
                      <Users className="w-5 h-5 text-blue-500" />
                    </div>
                    <p className="text-2xl font-bold text-white">
                      ${payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + parseFloat(p.instructorPayout.replace('$', '')), 0).toFixed(2)}
                    </p>
                    <p className="text-xs text-blue-500 mt-1">To be distributed</p>
                  </div>
                  <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-slate-400 text-sm">Transactions</p>
                      <CreditCard className="w-5 h-5 text-purple-500" />
                    </div>
                    <p className="text-2xl font-bold text-white">{payments.length}</p>
                    <p className="text-xs text-purple-500 mt-1">{payments.filter(p => p.status === 'completed').length} successful</p>
                  </div>
                </div>

                {/* Payments Table */}
                <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-slate-900/50 border-b border-slate-700">
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">Transaction ID</th>
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">User</th>
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">Course</th>
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">Instructor</th>
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">Amount</th>
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">Method</th>
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">Status</th>
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">Date</th>
                          <th className="text-left py-4 px-6 text-slate-400 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {paginate(payments, paymentsPage, itemsPerPage).map((payment) => (
                          <tr key={payment.id} className="border-b border-slate-700 hover:bg-slate-800/50 transition-colors">
                            <td className="py-4 px-6">
                              <span className="text-white font-mono text-sm">{payment.transactionId}</span>
                            </td>
                            <td className="py-4 px-6">
                              <div>
                                <p className="text-white font-medium text-sm">{payment.user}</p>
                                <p className="text-slate-400 text-xs">{payment.userEmail}</p>
                              </div>
                            </td>
                            <td className="py-4 px-6">
                              <p className="text-white text-sm max-w-xs truncate">{payment.course}</p>
                            </td>
                            <td className="py-4 px-6">
                              <p className="text-purple-400 text-sm">{payment.instructor}</p>
                            </td>
                            <td className="py-4 px-6">
                              <div>
                                <p className="text-white font-bold text-sm">{payment.amount}</p>
                                <p className="text-slate-400 text-xs">Fee: {payment.platformFee}</p>
                              </div>
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex items-center gap-1">
                                <CreditCard className="w-4 h-4 text-slate-400" />
                                <span className="text-slate-300 text-sm">{payment.paymentMethod}</span>
                              </div>
                            </td>
                            <td className="py-4 px-6">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(payment.status)}`}>
                                {payment.status}
                              </span>
                            </td>
                            <td className="py-4 px-6">
                              <div>
                                <p className="text-white text-sm">{payment.date}</p>
                                <p className="text-slate-400 text-xs">{payment.time}</p>
                              </div>
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-blue-400">
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-purple-400">
                                  <Download className="w-4 h-4" />
                                </button>
                                {payment.status === 'completed' && (
                                  <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-red-400">
                                    <RefreshCw className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={paymentsPage}
                  totalPages={getTotalPages(payments.length, itemsPerPage)}
                  onPageChange={(page) => {
                    setPaymentsPage(page);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </motion.div>
            )}

            {/* Instructor Requests Tab */}
            {activeTab === 'instructors' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">Instructor Applications</h2>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm">
                      All ({instructorRequests.length})
                    </button>
                    <button className="px-4 py-2 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 rounded-lg transition-colors text-sm">
                      Pending ({instructorRequests.filter((r) => r.status === 'pending').length})
                    </button>
                  </div>
                </div>

                <div className="grid gap-4">
                  {instructorRequests.map((request) => (
                    <div
                      key={request.id}
                      className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-colors"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center">
                              <span className="text-white font-bold text-lg">
                                {request.name.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <h3 className="text-lg font-bold text-white">{request.name}</h3>
                              <p className="text-slate-400 text-sm">{request.email}</p>
                            </div>
                          </div>
                          <div className="grid md:grid-cols-3 gap-4">
                            <div>
                              <p className="text-slate-400 text-sm mb-1">Expertise</p>
                              <p className="text-white font-medium">{request.expertise}</p>
                            </div>
                            <div>
                              <p className="text-slate-400 text-sm mb-1">Experience</p>
                              <p className="text-white font-medium">{request.experience}</p>
                            </div>
                            <div>
                              <p className="text-slate-400 text-sm mb-1">Applied On</p>
                              <p className="text-white font-medium">{request.date}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          
                          {request.status === 'pending' || request.status === 'under-review' ? (
                            <div className="flex gap-2">
                              <button
                                onClick={() => setViewInstructorModal(request)}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm"
                              >
                                <Eye className="w-4 h-4" />
                                View Details
                              </button>
                              <button className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm">
                                <Check className="w-4 h-4" />
                                Approve
                              </button>
                              <button className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors text-sm">
                                <X className="w-4 h-4" />
                                Reject
                              </button>
                            </div>
                          ) : (
                            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm">
                              <Eye className="w-4 h-4" />
                              View Details
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Coupons Tab */}
            {activeTab === 'coupons' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">Coupon Management</h2>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm">
                      Active Coupons
                    </button>
                    <button className="px-4 py-2 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 rounded-lg transition-colors text-sm">
                      Pending Requests ({couponRequests.filter(r => r.status === 'pending' || r.status === 'under-review').length})
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                      <Plus className="w-4 h-4" />
                      Create Coupon
                    </button>
                  </div>
                </div>

                {/* Pending Coupon Requests */}
                {couponRequests.some(r => r.status === 'pending' || r.status === 'under-review') && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-yellow-500" />
                      <h3 className="text-xl font-bold text-white">Pending Coupon Requests</h3>
                      <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 rounded-full text-sm font-medium">
                        {couponRequests.filter(r => r.status === 'pending' || r.status === 'under-review').length}
                      </span>
                    </div>

                    {paginate(
                      couponRequests.filter(r => r.status === 'pending' || r.status === 'under-review'),
                      couponsPage,
                      itemsPerPage
                    ).map((request) => (
                        <div
                          key={request.id}
                          className="bg-slate-800/50 rounded-xl p-6 border border-yellow-500/30 hover:border-yellow-500/50 transition-colors"
                        >
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-3">
                                <div className="p-2 bg-yellow-500/10 rounded-lg">
                                  <Tag className="w-5 h-5 text-yellow-500" />
                                </div>
                                <div>
                                  <h4 className="text-xl font-bold text-white font-mono">{request.code}</h4>
                                  <p className="text-slate-400 text-sm">
                                    Requested by <span className="text-purple-400 font-medium">{request.instructor}</span>
                                  </p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-sm border ${getStatusColor(request.status)}`}>
                                  {request.status}
                                </span>
                              </div>

                              <div className="grid md:grid-cols-5 gap-4 mb-3">
                                <div>
                                  <p className="text-slate-400 text-sm mb-1">Course</p>
                                  <p className="text-white font-medium text-sm">{request.course}</p>
                                </div>
                                <div>
                                  <p className="text-slate-400 text-sm mb-1">Discount</p>
                                  <div className="flex items-center gap-2">
                                    <Percent className="w-4 h-4 text-amber-500" />
                                    <p className="text-white font-bold">{request.discountValue}%</p>
                                  </div>
                                </div>
                                <div>
                                  <p className="text-slate-400 text-sm mb-1">Max Uses</p>
                                  <p className="text-white font-medium">{request.maxUses}</p>
                                </div>
                                <div>
                                  <p className="text-slate-400 text-sm mb-1">Valid Until</p>
                                  <div className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4 text-green-500" />
                                    <p className="text-white font-medium text-sm">{request.validUntil}</p>
                                  </div>
                                </div>
                                <div>
                                  <p className="text-slate-400 text-sm mb-1">Request Date</p>
                                  <p className="text-white font-medium text-sm">{request.requestDate}</p>
                                </div>
                              </div>

                              <p className="text-slate-400 text-sm bg-slate-900/50 p-3 rounded-lg">
                                <span className="font-semibold text-slate-300">Description:</span> {request.description}
                              </p>
                            </div>

                            <div className="flex flex-col gap-2 min-w-[200px]">
                              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
                                <Check className="w-4 h-4" />
                                Approve Coupon
                              </button>
                              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors">
                                <X className="w-4 h-4" />
                                Reject Request
                              </button>
                              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                                <Eye className="w-4 h-4" />
                                View Details
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}

                    {/* Pagination for Coupon Requests */}
                    {couponRequests.filter(r => r.status === 'pending' || r.status === 'under-review').length > itemsPerPage && (
                      <Pagination
                        currentPage={couponsPage}
                        totalPages={getTotalPages(
                          couponRequests.filter(r => r.status === 'pending' || r.status === 'under-review').length,
                          itemsPerPage
                        )}
                        onPageChange={(page) => {
                          setCouponsPage(page);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      />
                    )}
                  </div>
                )}

                {/* Active Coupons */}
                <div className="space-y-4 mt-8">
                  <h3 className="text-xl font-bold text-white">Active Coupons</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {coupons.map((coupon) => (
                      <div
                        key={coupon.id}
                        className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-purple-500 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="p-3 bg-purple-500/10 rounded-lg">
                              <Gift className="w-6 h-6 text-purple-500" />
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-white font-mono">{coupon.code}</h3>
                              <p className="text-slate-400 text-sm">Discount Code</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm border ${getStatusColor(coupon.status)}`}>
                            {coupon.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-slate-400 text-sm mb-1">Discount</p>
                            <p className="text-2xl font-bold text-amber-500">{coupon.discount}</p>
                          </div>
                          <div>
                            <p className="text-slate-400 text-sm mb-1">Usage</p>
                            <p className="text-white font-bold">{coupon.usage}</p>
                          </div>
                          <div>
                            <p className="text-slate-400 text-sm mb-1">Valid Until</p>
                            <p className="text-white font-medium text-sm">{coupon.validUntil}</p>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors text-sm">
                            <Edit className="w-4 h-4 inline mr-2" />
                            Edit
                          </button>
                          <button className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors text-sm">
                            <Trash2 className="w-4 h-4 inline mr-2" />
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Support Tab */}
            {activeTab === 'support' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">Support Tickets</h2>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm">
                      All Tickets
                    </button>
                    <button className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors text-sm">
                      Urgent
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  {supportTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-colors"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <MessageSquare className="w-5 h-5 text-purple-500" />
                            <h3 className="text-lg font-bold text-white">{ticket.subject}</h3>
                          </div>
                          <div className="grid md:grid-cols-4 gap-4">
                            <div>
                              <p className="text-slate-400 text-sm mb-1">User</p>
                              <p className="text-white font-medium">{ticket.user}</p>
                            </div>
                            <div>
                              <p className="text-slate-400 text-sm mb-1">Priority</p>
                              <span className={`inline-block px-3 py-1 rounded-full text-sm border ${getPriorityColor(ticket.priority)}`}>
                                {ticket.priority}
                              </span>
                            </div>
                            <div>
                              <p className="text-slate-400 text-sm mb-1">Status</p>
                              <span className={`inline-block px-3 py-1 rounded-full text-sm border ${getStatusColor(ticket.status)}`}>
                                {ticket.status}
                              </span>
                            </div>
                            <div>
                              <p className="text-slate-400 text-sm mb-1">Date</p>
                              <p className="text-white font-medium">{ticket.date}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm">
                            <Eye className="w-4 h-4 inline mr-2" />
                            View
                          </button>
                          <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm">
                            <Send className="w-4 h-4 inline mr-2" />
                            Respond
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-white">Advanced Analytics</h2>

                {/* Key Metrics */}
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-6">
                    <Activity className="w-8 h-8 text-white mb-3" />
                    <p className="text-purple-200 text-sm mb-1">Avg. Session Time</p>
                    <p className="text-3xl font-bold text-white">24m 35s</p>
                    <p className="text-purple-200 text-xs mt-2">↑ 12% from last month</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6">
                    <TrendingUp className="w-8 h-8 text-white mb-3" />
                    <p className="text-blue-200 text-sm mb-1">Completion Rate</p>
                    <p className="text-3xl font-bold text-white">78.5%</p>
                    <p className="text-blue-200 text-xs mt-2">↑ 5.2% from last month</p>
                  </div>
                  <div className="bg-gradient-to-br from-amber-600 to-amber-800 rounded-xl p-6">
                    <Award className="w-8 h-8 text-white mb-3" />
                    <p className="text-amber-200 text-sm mb-1">Certificates Issued</p>
                    <p className="text-3xl font-bold text-white">3,421</p>
                    <p className="text-amber-200 text-xs mt-2">↑ 234 this month</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-xl p-6">
                    <CheckCircle className="w-8 h-8 text-white mb-3" />
                    <p className="text-green-200 text-sm mb-1">Success Rate</p>
                    <p className="text-3xl font-bold text-white">92.3%</p>
                    <p className="text-green-200 text-xs mt-2">↑ 3.1% from last month</p>
                  </div>
                </div>

                {/* Charts Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Revenue vs Expenses */}
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-white">Revenue vs Expenses</h3>
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-lg text-xs font-semibold">
                        Net: $67.4K
                      </span>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart
                        data={[
                          { month: 'Jan', revenue: 12400, expenses: 8200 },
                          { month: 'Feb', revenue: 15800, expenses: 9100 },
                          { month: 'Mar', revenue: 18200, expenses: 10500 },
                          { month: 'Apr', revenue: 22100, expenses: 12300 },
                          { month: 'May', revenue: 26500, expenses: 14800 },
                          { month: 'Jun', revenue: 31200, expenses: 16200 },
                        ]}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="month" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#1e293b',
                            border: '1px solid #334155',
                            borderRadius: '8px',
                          }}
                        />
                        <Legend />
                        <Bar dataKey="revenue" fill="#7C3AED" radius={[8, 8, 0, 0]} />
                        <Bar dataKey="expenses" fill="#F59E0B" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* User Engagement Over Time */}
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <h3 className="text-xl font-bold text-white mb-4">User Engagement Trend</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart
                        data={[
                          { month: 'Jan', activeUsers: 8500, newUsers: 1200 },
                          { month: 'Feb', activeUsers: 9200, newUsers: 1450 },
                          { month: 'Mar', activeUsers: 10100, newUsers: 1680 },
                          { month: 'Apr', activeUsers: 11300, newUsers: 1820 },
                          { month: 'May', activeUsers: 11800, newUsers: 1950 },
                          { month: 'Jun', activeUsers: 12543, newUsers: 2100 },
                        ]}
                      >
                        <defs>
                          <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="month" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#1e293b',
                            border: '1px solid #334155',
                            borderRadius: '8px',
                          }}
                        />
                        <Legend />
                        <Area
                          type="monotone"
                          dataKey="activeUsers"
                          stroke="#7C3AED"
                          fillOpacity={1}
                          fill="url(#colorActive)"
                        />
                        <Area
                          type="monotone"
                          dataKey="newUsers"
                          stroke="#10B981"
                          fillOpacity={1}
                          fill="url(#colorNew)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Enrollment Trends by Category */}
                <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                  <h3 className="text-xl font-bold text-white mb-4">Enrollment Trends by Category</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart
                      data={[
                        { month: 'Jan', webDev: 850, dataSci: 620, design: 480, marketing: 390 },
                        { month: 'Feb', webDev: 920, dataSci: 680, design: 520, marketing: 430 },
                        { month: 'Mar', webDev: 1050, dataSci: 750, design: 580, marketing: 480 },
                        { month: 'Apr', webDev: 1180, dataSci: 820, design: 640, marketing: 520 },
                        { month: 'May', webDev: 1320, dataSci: 890, design: 710, marketing: 580 },
                        { month: 'Jun', webDev: 1450, dataSci: 960, design: 780, marketing: 640 },
                      ]}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1e293b',
                          border: '1px solid #334155',
                          borderRadius: '8px',
                        }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="webDev" stroke="#7C3AED" strokeWidth={3} name="Web Development" />
                      <Line type="monotone" dataKey="dataSci" stroke="#3B82F6" strokeWidth={3} name="Data Science" />
                      <Line type="monotone" dataKey="design" stroke="#F59E0B" strokeWidth={3} name="Design" />
                      <Line type="monotone" dataKey="marketing" stroke="#10B981" strokeWidth={3} name="Marketing" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Bottom Row: Top Courses and Geographic Distribution */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Top Performing Courses */}
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <Award className="w-5 h-5 text-amber-400" />
                      Top Performing Courses
                    </h3>
                    <div className="space-y-4">
                      {[
                        { name: 'Advanced React Development', students: 2845, revenue: '$28,450', rating: 4.9, growth: '+15%' },
                        { name: 'Python for Data Science', students: 2134, revenue: '$21,340', rating: 4.8, growth: '+12%' },
                        { name: 'UI/UX Design Masterclass', students: 1876, revenue: '$18,760', rating: 4.7, growth: '+18%' },
                        { name: 'Digital Marketing Strategy', students: 1543, revenue: '$15,430', rating: 4.6, growth: '+8%' },
                        { name: 'Full Stack Web Development', students: 1298, revenue: '$12,980', rating: 4.8, growth: '+22%' },
                      ].map((course, index) => (
                        <div key={index} className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 hover:border-purple-500/50 transition-colors">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                                {index + 1}
                              </div>
                              <div>
                                <p className="text-white font-semibold text-sm">{course.name}</p>
                                <div className="flex items-center gap-3 mt-1">
                                  <span className="text-slate-400 text-xs flex items-center gap-1">
                                    <Users className="w-3 h-3" />
                                    {course.students.toLocaleString()}
                                  </span>
                                  <span className="text-amber-400 text-xs flex items-center gap-1">
                                    ⭐ {course.rating}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-green-400 font-bold text-sm">{course.revenue}</p>
                              <p className="text-green-400 text-xs">{course.growth}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Geographic Distribution & Other Stats */}
                  <div className="space-y-6">
                    {/* Geographic Distribution */}
                    <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Globe className="w-5 h-5 text-blue-400" />
                        Top Countries
                      </h3>
                      <div className="space-y-3">
                        {[
                          { country: 'United States', users: 4234, percentage: 33.7, flag: '🇺🇸', color: 'bg-blue-600' },
                          { country: 'Egypt', users: 2876, percentage: 22.9, flag: '🇪🇬', color: 'bg-red-600' },
                          { country: 'Saudi Arabia', users: 1945, percentage: 15.5, flag: '🇸🇦', color: 'bg-green-600' },
                          { country: 'United Kingdom', users: 1543, percentage: 12.3, flag: '🇬🇧', color: 'bg-purple-600' },
                          { country: 'UAE', users: 1945, percentage: 15.5, flag: '🇦🇪', color: 'bg-amber-600' },
                        ].map((country, index) => (
                          <div key={index} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="text-2xl">{country.flag}</span>
                                <span className="text-white font-medium text-sm">{country.country}</span>
                              </div>
                              <div className="text-right">
                                <p className="text-white font-semibold text-sm">{country.users.toLocaleString()}</p>
                                <p className="text-slate-400 text-xs">{country.percentage}%</p>
                              </div>
                            </div>
                            <div className="w-full bg-slate-700 rounded-full h-2">
                              <div
                                className={`${country.color} h-2 rounded-full transition-all duration-500`}
                                style={{ width: `${country.percentage}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Peak Usage Times */}
                    <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-purple-400" />
                        Peak Usage Times
                      </h3>
                      <div className="grid grid-cols-4 gap-2">
                        {[
                          { time: '6AM-9AM', activity: 'Low', level: 25, color: 'bg-blue-600' },
                          { time: '9AM-12PM', activity: 'Medium', level: 55, color: 'bg-green-600' },
                          { time: '12PM-6PM', activity: 'High', level: 85, color: 'bg-amber-600' },
                          { time: '6PM-12AM', activity: 'Peak', level: 95, color: 'bg-purple-600' },
                        ].map((slot, index) => (
                          <div key={index} className="text-center">
                            <div className="bg-slate-900/50 rounded-lg p-2 border border-slate-700">
                              <div className="mb-2">
                                <div className={`${slot.color} w-full rounded h-12 relative flex items-center justify-center`} style={{ opacity: slot.level / 100 }}>
                                  <span className="text-white font-bold text-xs">
                                    {slot.level}%
                                  </span>
                                </div>
                              </div>
                              <p className="text-white font-semibold text-xs mb-1">{slot.time}</p>
                              <p className="text-slate-400 text-xs">{slot.activity}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional Insights */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-white font-bold">Avg. Course Rating</h4>
                      <Award className="w-5 h-5 text-amber-400" />
                    </div>
                    <p className="text-3xl font-bold text-white mb-2">4.7 / 5.0</p>
                    <div className="flex items-center gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span key={star} className="text-amber-400 text-xl">★</span>
                      ))}
                    </div>
                    <p className="text-slate-400 text-sm">Based on 15,420 reviews</p>
                  </div>

                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-white font-bold">Refund Rate</h4>
                      <RefreshCw className="w-5 h-5 text-red-400" />
                    </div>
                    <p className="text-3xl font-bold text-white mb-2">2.1%</p>
                    <div className="w-full bg-slate-700 rounded-full h-2 mb-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '97.9%' }} />
                    </div>
                    <p className="text-green-400 text-sm">↓ 0.5% from last month</p>
                  </div>

                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-white font-bold">Support Response Time</h4>
                      <Clock className="w-5 h-5 text-blue-400" />
                    </div>
                    <p className="text-3xl font-bold text-white mb-2">2.3 hrs</p>
                    <div className="w-full bg-slate-700 rounded-full h-2 mb-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }} />
                    </div>
                    <p className="text-blue-400 text-sm">↓ 30 mins improvement</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Financial Aid Requests Tab */}
            {activeTab === 'financial-aid' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white">Financial Aid Requests</h2>
                    <p className="text-slate-400 mt-1">Review and manage financial aid applications</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="px-4 py-2 bg-blue-600/20 border border-blue-500/50 rounded-lg">
                      <span className="text-blue-400 font-semibold">12 Pending</span>
                    </div>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-400 text-sm">Total Requests</p>
                        <p className="text-2xl font-bold text-white mt-1">45</p>
                      </div>
                      <div className="p-3 bg-blue-600/20 rounded-lg">
                        <Heart className="w-6 h-6 text-blue-400" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-400 text-sm">Pending</p>
                        <p className="text-2xl font-bold text-yellow-400 mt-1">12</p>
                      </div>
                      <div className="p-3 bg-yellow-600/20 rounded-lg">
                        <Clock className="w-6 h-6 text-yellow-400" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-400 text-sm">Approved</p>
                        <p className="text-2xl font-bold text-green-400 mt-1">28</p>
                      </div>
                      <div className="p-3 bg-green-600/20 rounded-lg">
                        <CheckCircle className="w-6 h-6 text-green-400" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-400 text-sm">Rejected</p>
                        <p className="text-2xl font-bold text-red-400 mt-1">5</p>
                      </div>
                      <div className="p-3 bg-red-600/20 rounded-lg">
                        <XCircle className="w-6 h-6 text-red-400" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-3">
                  <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500">
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                  <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500">
                    <option value="all">All Discount Levels</option>
                    <option value="90">90% Discount</option>
                    <option value="75">75% Discount</option>
                    <option value="50">50% Discount</option>
                    <option value="25">25% Discount</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Search by name or email..."
                    className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500"
                  />
                </div>

                {/* Requests Table */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-slate-900">
                        <tr>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Applicant</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Course</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Income</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Applied</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700">
                        {[
                          {
                            id: 1,
                            name: 'Ahmed Hassan',
                            email: 'ahmed.hassan@email.com',
                            course: 'Complete Web Development Bootcamp',
                            country: 'Egypt',
                            income: '$0 - $5,000',
                            employmentStatus: 'Student',
                            reason: 'I am a student from Egypt with limited financial resources. This course would help me start my career in web development...',
                            goals: 'To become a professional web developer and secure a remote job to support my family...',
                            education: 'High School',
                            status: 'pending',
                            appliedDate: '2024-03-12',
                          },
                          {
                            id: 2,
                            name: 'Sara Ibrahim',
                            email: 'sara.ibrahim@email.com',
                            course: 'Advanced Graphic Design Masterclass',
                            country: 'Pakistan',
                            income: '$5,000 - $10,000',
                            employmentStatus: 'Unemployed',
                            reason: 'Recently lost my job and looking to upskill in graphic design to find better opportunities...',
                            goals: 'To freelance as a graphic designer and build a sustainable career...',
                            education: 'Bachelor\'s Degree',
                            status: 'pending',
                            appliedDate: '2024-03-11',
                          },
                          {
                            id: 3,
                            name: 'Mohamed Ali',
                            email: 'mohamed.ali@email.com',
                            course: 'Data Science & Machine Learning',
                            country: 'India',
                            income: '$10,000 - $20,000',
                            employmentStatus: 'Part-time Employee',
                            reason: 'Working part-time to support my studies. This course is too expensive for my current situation...',
                            goals: 'To transition into data science and increase my earning potential...',
                            education: 'Some College',
                            status: 'pending',
                            appliedDate: '2024-03-10',
                          },
                          {
                            id: 4,
                            name: 'Layla Ahmed',
                            email: 'layla.ahmed@email.com',
                            course: 'Digital Marketing Fundamentals',
                            country: 'Bangladesh',
                            income: '$0 - $5,000',
                            employmentStatus: 'Student',
                            reason: 'I am a university student passionate about digital marketing but cannot afford the course fees...',
                            goals: 'To help local businesses grow online and eventually start my own digital agency...',
                            education: 'Some College',
                            status: 'approved',
                            appliedDate: '2024-03-09',
                            discount: 90,
                          },
                          {
                            id: 5,
                            name: 'Omar Khalil',
                            email: 'omar.khalil@email.com',
                            course: 'Mobile App Development with React Native',
                            country: 'Nigeria',
                            income: '$5,000 - $10,000',
                            employmentStatus: 'Self-employed',
                            reason: 'Running a small business but need to expand my skills in app development...',
                            goals: 'To build mobile apps for my business and local community...',
                            education: 'High School',
                            status: 'approved',
                            appliedDate: '2024-03-08',
                            discount: 75,
                          },
                          {
                            id: 6,
                            name: 'Yasmin Noor',
                            email: 'yasmin.noor@email.com',
                            course: 'Complete Web Development Bootcamp',
                            country: 'Philippines',
                            income: '$30,000+',
                            employmentStatus: 'Full-time Employee',
                            reason: 'I have a good income but need financial help...',
                            goals: 'To learn web development...',
                            education: 'Bachelor\'s Degree',
                            status: 'rejected',
                            appliedDate: '2024-03-07',
                          },
                        ].map((request) => (
                          <tr key={request.id} className="hover:bg-slate-800/50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
                                  {request.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                  <p className="text-white font-semibold">{request.name}</p>
                                  <p className="text-slate-400 text-sm">{request.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-white text-sm max-w-xs truncate">{request.course}</p>
                              <p className="text-slate-400 text-xs mt-1">{request.country}</p>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-white text-sm">{request.income}</p>
                              <p className="text-slate-400 text-xs mt-1">{request.employmentStatus}</p>
                            </td>
                            <td className="px-6 py-4">
                              {request.status === 'pending' && (
                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-600/20 border border-yellow-500/50 text-yellow-400 rounded-full text-xs font-semibold">
                                  <Clock className="w-3 h-3" />
                                  Pending
                                </span>
                              )}
                              {request.status === 'approved' && (
                                <div>
                                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-600/20 border border-green-500/50 text-green-400 rounded-full text-xs font-semibold">
                                    <CheckCircle className="w-3 h-3" />
                                    Approved
                                  </span>
                                  <p className="text-green-400 text-xs mt-1 font-semibold">{request.discount}% discount</p>
                                </div>
                              )}
                              {request.status === 'rejected' && (
                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-600/20 border border-red-500/50 text-red-400 rounded-full text-xs font-semibold">
                                  <XCircle className="w-3 h-3" />
                                  Rejected
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-slate-400 text-sm">{request.appliedDate}</p>
                            </td>
                            <td className="px-6 py-4">
                              {request.status === 'pending' ? (
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => {
                                      setApproveModal(request);
                                      setSelectedDiscount('90');
                                    }}
                                    className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1"
                                  >
                                    <Check className="w-3 h-3" />
                                    Approve
                                  </button>
                                  <button
                                    onClick={() => {
                                      setRejectModal(request);
                                      setRejectionReason('');
                                    }}
                                    className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1"
                                  >
                                    <X className="w-3 h-3" />
                                    Reject
                                  </button>
                                  <button
                                    onClick={() => setViewDetailsModal(request)}
                                    className="p-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
                                  >
                                    <Eye className="w-4 h-4" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => setViewDetailsModal(request)}
                                  className="p-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between">
                  <p className="text-slate-400 text-sm">Showing 1 to 6 of 45 requests</p>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm">
                      Previous
                    </button>
                    <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm">1</button>
                    <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm">2</button>
                    <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm">3</button>
                    <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm">
                      Next
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-white">Platform Settings</h2>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* General Settings */}
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <h3 className="text-lg font-bold text-white mb-4">General Settings</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-slate-400 text-sm mb-2 block">Platform Name</label>
                        <input
                          type="text"
                          defaultValue="EduPlat"
                          className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                        />
                      </div>
                      <div>
                        <label className="text-slate-400 text-sm mb-2 block">Support Email</label>
                        <input
                          type="email"
                          defaultValue="support@eduPlat.com"
                          className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                        />
                      </div>
                      <div>
                        <label className="text-slate-400 text-sm mb-2 block">Default Language</label>
                        <select className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500">
                          <option>English</option>
                          <option>Arabic</option>
                          <option>French</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Payment Settings */}
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <h3 className="text-lg font-bold text-white mb-4">Payment Settings</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-slate-400 text-sm mb-2 block">Currency</label>
                        <select className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500">
                          <option>USD ($)</option>
                          <option>EUR (€)</option>
                          <option>EGP (£)</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-slate-400 text-sm mb-2 block">Commission Rate (%)</label>
                        <input
                          type="number"
                          defaultValue="15"
                          className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                        />
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-900 rounded-lg">
                        <span className="text-white">Auto-approve payments</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Notification Settings */}
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <h3 className="text-lg font-bold text-white mb-4">Notifications</h3>
                    <div className="space-y-4">
                      {[
                        { label: 'New User Registration', checked: true },
                        { label: 'Instructor Applications', checked: true },
                        { label: 'Course Submissions', checked: true },
                        { label: 'Payment Alerts', checked: true },
                        { label: 'Support Tickets', checked: false },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center justify-between p-4 bg-slate-900 rounded-lg">
                          <span className="text-white">{item.label}</span>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked={item.checked} />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Security Settings */}
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <h3 className="text-lg font-bold text-white mb-4">Security</h3>
                    <div className="space-y-4">
                      {[
                        { label: 'Require Email Verification', checked: true },
                        { label: 'Two-Factor Authentication', checked: false },
                        { label: 'Auto-lock Inactive Accounts', checked: true },
                        { label: 'Enable Session Timeout', checked: true },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center justify-between p-4 bg-slate-900 rounded-lg">
                          <span className="text-white">{item.label}</span>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked={item.checked} />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
                    Reset to Default
                  </button>
                  <button className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                    Save Changes
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* View User Modal */}
      {viewUserModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border-2 border-slate-700 rounded-2xl max-w-2xl w-full shadow-2xl"
          >
            {/* Modal Header */}
            <div className={`sticky top-0 ${
              viewUserModal.role === 'Instructor' 
                ? 'bg-gradient-to-r from-purple-600 to-pink-600' 
                : 'bg-gradient-to-r from-blue-600 to-cyan-600'
            } p-6 border-b border-white/20 z-10 rounded-t-2xl`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-xl">
                    {viewUserModal.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{viewUserModal.name}</h2>
                    <p className="text-white/80 text-sm">{viewUserModal.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => setViewUserModal(null)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Status Badge */}
              <div className={`${
                viewUserModal.status === 'active' 
                  ? 'bg-green-600/20 border-green-500/50' 
                  : 'bg-red-600/20 border-red-500/50'
              } border-2 rounded-xl p-4`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {viewUserModal.status === 'active' ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400" />
                    )}
                    <span className={`${
                      viewUserModal.status === 'active' ? 'text-green-400' : 'text-red-400'
                    } font-semibold`}>
                      {viewUserModal.status === 'active' ? 'Active Account' : 'Suspended Account'}
                    </span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    viewUserModal.role === 'Instructor' 
                      ? 'bg-purple-500/30 text-purple-400' 
                      : 'bg-blue-500/30 text-blue-400'
                  }`}>
                    {viewUserModal.role}
                  </span>
                </div>
                {viewUserModal.suspensionReason && (
                  <p className="text-red-400 text-sm mt-2">
                    Reason: {viewUserModal.suspensionReason}
                  </p>
                )}
              </div>

              {/* User Information */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-purple-400" />
                  User Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Phone</p>
                    <p className="text-white font-semibold">{viewUserModal.phone}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Country</p>
                    <p className="text-white font-semibold">{viewUserModal.country}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Join Date</p>
                    <p className="text-white font-semibold">{viewUserModal.joinDate}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Last Login</p>
                    <p className="text-white font-semibold">{viewUserModal.lastLogin}</p>
                  </div>
                </div>
              </div>

              {/* Activity Stats */}
              {viewUserModal.role === 'Student' && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-400" />
                    Student Activity
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Courses Enrolled</p>
                      <p className="text-white font-bold text-2xl">{viewUserModal.coursesEnrolled}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Total Spent</p>
                      <p className="text-white font-bold text-2xl text-green-400">{viewUserModal.totalSpent}</p>
                    </div>
                  </div>
                </div>
              )}

              {viewUserModal.role === 'Instructor' && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-purple-400" />
                    Instructor Stats
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Courses Created</p>
                      <p className="text-white font-bold text-2xl">{viewUserModal.coursesCreated}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Total Revenue</p>
                      <p className="text-white font-bold text-2xl text-green-400">{viewUserModal.totalRevenue}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                {viewUserModal.status === 'active' ? (
                  <button className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2">
                    <Ban className="w-5 h-5" />
                    Suspend Account
                  </button>
                ) : (
                  <button className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Activate Account
                  </button>
                )}
                <button
                  onClick={() => setViewUserModal(null)}
                  className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* View Course Modal */}
      {viewCourseModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border-2 border-slate-700 rounded-2xl max-w-2xl w-full shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-blue-600 p-6 border-b border-white/20 z-10 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white/20 rounded-xl">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Course Review</h2>
                    <p className="text-white/80 text-sm">Pending Approval</p>
                  </div>
                </div>
                <button
                  onClick={() => setViewCourseModal(null)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Course Title */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{viewCourseModal.title}</h3>
                <p className="text-slate-400">Submitted on {viewCourseModal.date}</p>
              </div>

              {/* Instructor Info */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
                    {viewCourseModal.instructor.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{viewCourseModal.instructor}</p>
                    <p className="text-slate-400 text-sm">{viewCourseModal.instructorEmail}</p>
                  </div>
                </div>
              </div>

              {/* Course Details */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h4 className="text-lg font-bold text-white mb-4">Course Details</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Category</p>
                    <p className="text-white font-semibold">{viewCourseModal.category}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Level</p>
                    <p className="text-white font-semibold">{viewCourseModal.level}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Duration</p>
                    <p className="text-white font-semibold">{viewCourseModal.duration}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Lessons</p>
                    <p className="text-white font-semibold">{viewCourseModal.lessons} lectures</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Price</p>
                    <p className="text-white font-semibold text-green-400">{viewCourseModal.price}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Students</p>
                    <p className="text-white font-semibold">{viewCourseModal.students}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h4 className="text-lg font-bold text-white mb-3">Course Description</h4>
                <p className="text-slate-300 leading-relaxed">{viewCourseModal.description}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2">
                  <X className="w-5 h-5" />
                  Reject Course
                </button>
                <button className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2">
                  <Check className="w-5 h-5" />
                  Approve Course
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* View Instructor Request Modal */}
      {viewInstructorModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border-2 border-slate-700 rounded-2xl max-w-2xl w-full shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-indigo-600 p-6 border-b border-white/20 z-10 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white/20 rounded-xl">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Instructor Application</h2>
                    <p className="text-white/80 text-sm capitalize">{viewInstructorModal.status}</p>
                  </div>
                </div>
                <button
                  onClick={() => setViewInstructorModal(null)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Applicant Info */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {viewInstructorModal.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-lg">{viewInstructorModal.name}</p>
                    <p className="text-slate-400 text-sm">{viewInstructorModal.email}</p>
                    {viewInstructorModal.phone && <p className="text-slate-400 text-sm">{viewInstructorModal.phone}</p>}
                  </div>
                  <span className={`ml-auto px-3 py-1 rounded-lg text-sm font-medium border ${getStatusColor(viewInstructorModal.status)}`}>
                    {viewInstructorModal.status}
                  </span>
                </div>
              </div>

              {/* Application Details */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h4 className="text-lg font-bold text-white mb-4">Application Details</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Area of Expertise</p>
                    <p className="text-white font-semibold">{viewInstructorModal.expertise}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Years of Experience</p>
                    <p className="text-white font-semibold">{viewInstructorModal.experience} years</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Applied On</p>
                    <p className="text-white font-semibold">{viewInstructorModal.date}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Course Idea</p>
                    <p className="text-white font-semibold">{viewInstructorModal.courseIdea || '—'}</p>
                  </div>
                </div>
              </div>

              {/* About */}
              {viewInstructorModal.description && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <h4 className="text-lg font-bold text-white mb-3">About the Applicant</h4>
                  <p className="text-slate-300 leading-relaxed">{viewInstructorModal.description}</p>
                </div>
              )}

              {/* Certifications */}
              {viewInstructorModal.certifications && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <h4 className="text-lg font-bold text-white mb-3">Certifications & Qualifications</h4>
                  <p className="text-slate-300 leading-relaxed">{viewInstructorModal.certifications}</p>
                </div>
              )}

              {/* Testimonials */}
              {viewInstructorModal.testimonials && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <h4 className="text-lg font-bold text-white mb-3">Student Feedback & Testimonials</h4>
                  <p className="text-slate-300 leading-relaxed whitespace-pre-line">{viewInstructorModal.testimonials}</p>
                </div>
              )}

              {/* Professional Links */}
              {(viewInstructorModal.linkedinProfile || viewInstructorModal.portfolioUrl) && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <h4 className="text-lg font-bold text-white mb-4">Professional Links</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {viewInstructorModal.linkedinProfile && (
                      <div>
                        <p className="text-slate-400 text-sm mb-1">LinkedIn Profile</p>
                        <a href={viewInstructorModal.linkedinProfile} target="_blank" rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 text-sm underline break-all">
                          {viewInstructorModal.linkedinProfile}
                        </a>
                      </div>
                    )}
                    {viewInstructorModal.portfolioUrl && (
                      <div>
                        <p className="text-slate-400 text-sm mb-1">Portfolio / Website</p>
                        <a href={viewInstructorModal.portfolioUrl} target="_blank" rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 text-sm underline break-all">
                          {viewInstructorModal.portfolioUrl}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Uploaded Files */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h4 className="text-lg font-bold text-white mb-4">Uploaded Files</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg">
                    <div className="p-2 bg-purple-600/20 rounded-lg">
                      <Camera className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">Introduction Video</p>
                      <p className="text-slate-400 text-xs">intro_video.mp4</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg">
                    <div className="p-2 bg-amber-600/20 rounded-lg">
                      <FileText className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">CV / Resume</p>
                      <p className="text-slate-400 text-xs">resume.pdf</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              {(viewInstructorModal.status === 'pending' || viewInstructorModal.status === 'under-review') && (
                <div className="flex gap-3">
                  <button
                    onClick={() => setViewInstructorModal(null)}
                    className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2"
                  >
                    <X className="w-5 h-5" />
                    Reject
                  </button>
                  <button
                    onClick={() => setViewInstructorModal(null)}
                    className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2"
                  >
                    <Check className="w-5 h-5" />
                    Approve
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* View Ticket Modal */}
      {viewTicketModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border-2 border-slate-700 rounded-2xl max-w-2xl w-full shadow-2xl"
          >
            {/* Modal Header */}
            <div className={`sticky top-0 ${
              viewTicketModal.priority === 'urgent' 
                ? 'bg-gradient-to-r from-red-600 to-orange-600' 
                : viewTicketModal.priority === 'high'
                ? 'bg-gradient-to-r from-orange-600 to-yellow-600'
                : viewTicketModal.priority === 'medium'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600'
                : 'bg-gradient-to-r from-slate-600 to-slate-700'
            } p-6 border-b border-white/20 z-10 rounded-t-2xl`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white/20 rounded-xl">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Support Ticket #{viewTicketModal.id}</h2>
                    <p className="text-white/80 text-sm">{viewTicketModal.category} - {viewTicketModal.priority.toUpperCase()}</p>
                  </div>
                </div>
                <button
                  onClick={() => setViewTicketModal(null)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Status Badge */}
              <div className={`${
                viewTicketModal.status === 'resolved' 
                  ? 'bg-green-600/20 border-green-500/50' 
                  : viewTicketModal.status === 'in-progress'
                  ? 'bg-blue-600/20 border-blue-500/50'
                  : 'bg-yellow-600/20 border-yellow-500/50'
              } border-2 rounded-xl p-4`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {viewTicketModal.status === 'resolved' ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : viewTicketModal.status === 'in-progress' ? (
                      <Clock className="w-5 h-5 text-blue-400" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-yellow-400" />
                    )}
                    <span className={`${
                      viewTicketModal.status === 'resolved' 
                        ? 'text-green-400' 
                        : viewTicketModal.status === 'in-progress'
                        ? 'text-blue-400'
                        : 'text-yellow-400'
                    } font-semibold`}>
                      {viewTicketModal.status === 'resolved' ? 'Resolved' : viewTicketModal.status === 'in-progress' ? 'In Progress' : 'Open'}
                    </span>
                  </div>
                  <span className="text-slate-400 text-sm">{viewTicketModal.date}</span>
                </div>
              </div>

              {/* Subject */}
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{viewTicketModal.subject}</h3>
              </div>

              {/* User Info */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                    {viewTicketModal.user.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{viewTicketModal.user}</p>
                    <p className="text-slate-400 text-sm">{viewTicketModal.email}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-400" />
                  Issue Description
                </h4>
                <p className="text-slate-300 leading-relaxed">{viewTicketModal.description}</p>
              </div>

              {/* Ticket Info */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h4 className="text-lg font-bold text-white mb-4">Ticket Information</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Assigned To</p>
                    <p className="text-white font-semibold">{viewTicketModal.assignedTo}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Responses</p>
                    <p className="text-white font-semibold">{viewTicketModal.responses} replies</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              {viewTicketModal.status !== 'resolved' && (
                <div className="flex gap-3">
                  <button className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Reply to Ticket
                  </button>
                  <button className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2">
                    <Check className="w-5 h-5" />
                    Mark as Resolved
                  </button>
                </div>
              )}
              {viewTicketModal.status === 'resolved' && (
                <button
                  onClick={() => setViewTicketModal(null)}
                  className="w-full px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors font-semibold"
                >
                  Close
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* View Details Modal */}
      {viewDetailsModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border-2 border-slate-700 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 border-b border-white/20 z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-lg">
                    {viewDetailsModal.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{viewDetailsModal.name}</h2>
                    <p className="text-white/80 text-sm">{viewDetailsModal.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => setViewDetailsModal(null)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Status Badge */}
              {viewDetailsModal.status === 'approved' && (
                <div className="bg-green-600/20 border border-green-500/50 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-green-400 font-semibold">Application Approved</span>
                    </div>
                    <span className="px-4 py-1.5 bg-green-500/30 rounded-full text-green-400 font-bold">
                      {viewDetailsModal.discount}% Discount
                    </span>
                  </div>
                </div>
              )}
              {viewDetailsModal.status === 'rejected' && (
                <div className="bg-red-600/20 border border-red-500/50 rounded-xl p-4">
                  <div className="flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-red-400" />
                    <span className="text-red-400 font-semibold">Application Rejected</span>
                  </div>
                </div>
              )}
              {viewDetailsModal.status === 'pending' && (
                <div className="bg-yellow-600/20 border border-yellow-500/50 rounded-xl p-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-yellow-400" />
                    <span className="text-yellow-400 font-semibold">Pending Review</span>
                  </div>
                </div>
              )}

              {/* Course Information */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-purple-400" />
                  Course Information
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Course:</span>
                    <span className="text-white font-semibold text-right">{viewDetailsModal.course}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Country:</span>
                    <span className="text-white font-semibold">{viewDetailsModal.country}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Applied Date:</span>
                    <span className="text-white font-semibold">{viewDetailsModal.appliedDate}</span>
                  </div>
                </div>
              </div>

              {/* Financial Information */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-amber-400" />
                  Financial Information
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Annual Income:</span>
                    <span className="text-white font-semibold">{viewDetailsModal.income}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Employment Status:</span>
                    <span className="text-white font-semibold">{viewDetailsModal.employmentStatus}</span>
                  </div>
                </div>
              </div>

              {/* Educational Background */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-400" />
                  Educational Background
                </h3>
                <div className="flex justify-between">
                  <span className="text-slate-400">Previous Education:</span>
                  <span className="text-white font-semibold">{viewDetailsModal.education}</span>
                </div>
              </div>

              {/* Application Essays */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-green-400" />
                  Why They Need Financial Aid
                </h3>
                <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{viewDetailsModal.reason}</p>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-400" />
                  Learning Goals
                </h3>
                <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{viewDetailsModal.goals}</p>
              </div>

              {/* Actions for Pending */}
              {viewDetailsModal.status === 'pending' && (
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => {
                      setViewDetailsModal(null);
                      setRejectModal(viewDetailsModal);
                      setRejectionReason('');
                    }}
                    className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2"
                  >
                    <X className="w-5 h-5" />
                    Reject Application
                  </button>
                  <button
                    onClick={() => {
                      setViewDetailsModal(null);
                      setApproveModal(viewDetailsModal);
                      setSelectedDiscount('90');
                    }}
                    className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2"
                  >
                    <Check className="w-5 h-5" />
                    Approve Application
                  </button>
                </div>
              )}

              {/* Close button for approved/rejected */}
              {viewDetailsModal.status !== 'pending' && (
                <button
                  onClick={() => setViewDetailsModal(null)}
                  className="w-full px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors font-semibold"
                >
                  Close
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Approve Modal */}
      {approveModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border-2 border-green-500/50 rounded-2xl max-w-lg w-full shadow-2xl"
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 border-b border-white/20 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white/20 rounded-xl">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Approve Application</h2>
                    <p className="text-white/80 text-sm">Set discount percentage for {approveModal.name}</p>
                  </div>
                </div>
                <button
                  onClick={() => setApproveModal(null)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Applicant Info */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
                    {approveModal.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{approveModal.name}</p>
                    <p className="text-slate-400 text-sm">{approveModal.email}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Course:</span>
                    <span className="text-white font-semibold">{approveModal.course}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Income:</span>
                    <span className="text-white font-semibold">{approveModal.income}</span>
                  </div>
                </div>
              </div>

              {/* Discount Selection */}
              <div>
                <label className="block text-white font-semibold mb-3">Select Discount Percentage *</label>
                <div className="grid grid-cols-4 gap-3">
                  {['25', '50', '75', '90'].map((discount) => (
                    <button
                      key={discount}
                      onClick={() => setSelectedDiscount(discount)}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        selectedDiscount === discount
                          ? 'bg-green-600 border-green-500 text-white'
                          : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-green-500/50'
                      }`}
                    >
                      <div className="text-2xl font-bold">{discount}%</div>
                      <div className="text-xs mt-1">Off</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Info Note */}
              <div className="bg-blue-600/20 border border-blue-500/50 rounded-xl p-4">
                <p className="text-blue-400 text-sm flex items-start gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  An email notification will be sent to {approveModal.email} with the approval and discount code.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setApproveModal(null)}
                  className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    alert(`✅ Application Approved!\n\nApplicant: ${approveModal.name}\nDiscount: ${selectedDiscount}%\n\n📧 Email notification sent to:\n${approveModal.email}\n\nThe applicant will receive a unique coupon code for ${selectedDiscount}% off on ${approveModal.course}.`);
                    setApproveModal(null);
                  }}
                  className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  Approve with {selectedDiscount}% Off
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Reject Modal */}
      {rejectModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border-2 border-red-500/50 rounded-2xl max-w-lg w-full shadow-2xl"
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-red-600 to-rose-600 p-6 border-b border-white/20 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white/20 rounded-xl">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Reject Application</h2>
                    <p className="text-white/80 text-sm">Provide a reason for {rejectModal.name}</p>
                  </div>
                </div>
                <button
                  onClick={() => setRejectModal(null)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Applicant Info */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
                    {rejectModal.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{rejectModal.name}</p>
                    <p className="text-slate-400 text-sm">{rejectModal.email}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Course:</span>
                    <span className="text-white font-semibold">{rejectModal.course}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Income:</span>
                    <span className="text-white font-semibold">{rejectModal.income}</span>
                  </div>
                </div>
              </div>

              {/* Rejection Reason */}
              <div>
                <label className="block text-white font-semibold mb-3">Reason for Rejection *</label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Please provide a clear reason for rejecting this application..."
                  rows={5}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 resize-none"
                />
              </div>

              {/* Common Reasons */}
              <div>
                <p className="text-slate-400 text-sm mb-2">Common reasons:</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Income level too high',
                    'Incomplete application',
                    'Does not meet eligibility criteria',
                    'Insufficient justification',
                  ].map((reason) => (
                    <button
                      key={reason}
                      onClick={() => setRejectionReason(reason)}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-lg text-xs transition-colors"
                    >
                      {reason}
                    </button>
                  ))}
                </div>
              </div>

              {/* Warning Note */}
              <div className="bg-yellow-600/20 border border-yellow-500/50 rounded-xl p-4">
                <p className="text-yellow-400 text-sm flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  This action will send a rejection email to {rejectModal.email} with your provided reason.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setRejectModal(null)}
                  className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (!rejectionReason.trim()) {
                      alert('⚠️ Please provide a reason for rejection.');
                      return;
                    }
                    alert(`❌ Application Rejected\n\nApplicant: ${rejectModal.name}\nReason: ${rejectionReason}\n\n📧 Email notification sent to:\n${rejectModal.email}\n\nThe applicant has been notified of the rejection with your provided reason.`);
                    setRejectModal(null);
                    setRejectionReason('');
                  }}
                  disabled={!rejectionReason.trim()}
                  className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 disabled:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2"
                >
                  <X className="w-5 h-5" />
                  Reject Application
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Create User Modal */}
      {showCreateUserModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-700"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Users className="w-6 h-6 text-purple-500" />
                Create New User
              </h2>
              <button
                onClick={() => {
                  setShowCreateUserModal(false);
                  setNewUserData({ email: '', password: '', role: 'Student' });
                }}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={newUserData.email}
                  onChange={(e) => setNewUserData({ ...newUserData, email: e.target.value })}
                  placeholder="user@example.com"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Password *
                </label>
                <input
                  type="password"
                  value={newUserData.password}
                  onChange={(e) => setNewUserData({ ...newUserData, password: e.target.value })}
                  placeholder="Enter password"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  User Role *
                </label>
                <select
                  value={newUserData.role}
                  onChange={(e) => setNewUserData({ ...newUserData, role: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="Student">Student</option>
                  <option value="Instructor">Instructor</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowCreateUserModal(false);
                  setNewUserData({ email: '', password: '', role: 'Student' });
                }}
                className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateUser}
                className="flex-1 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Create User
              </button>
            </div>
          </motion.div>
        </div>
      )}

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}