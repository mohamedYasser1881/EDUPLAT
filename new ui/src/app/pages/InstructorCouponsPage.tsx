import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Gift,
  Plus,
  Clock,
  CheckCircle,
  XCircle,
  Calendar,
  Percent,
  Tag,
  BookOpen,
  Users,
  DollarSign,
  Eye,
  Edit,
  Trash2,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react';
import { useNavigate } from 'react-router';

export default function InstructorCouponsPage() {
  const navigate = useNavigate();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [discountType, setDiscountType] = useState('percentage');
  const [discountValue, setDiscountValue] = useState('');
  const [maxUses, setMaxUses] = useState('');
  const [validUntil, setValidUntil] = useState('');
  const [description, setDescription] = useState('');

  // Instructor's courses
  const instructorCourses = [
    { id: 1, title: 'Complete Web Development Bootcamp 2024', students: 3420 },
    { id: 2, title: 'Advanced Graphic Design Masterclass', students: 2890 },
    { id: 3, title: 'Data Science & Machine Learning', students: 2150 },
    { id: 4, title: 'Digital Marketing Strategy 2024', students: 1890 },
  ];

  // Coupon requests data
  const couponRequests = [
    {
      id: 1,
      code: 'WEBDEV50',
      course: 'Complete Web Development Bootcamp 2024',
      discountType: 'percentage',
      discountValue: 50,
      maxUses: 100,
      currentUses: 0,
      validUntil: '2024-06-30',
      status: 'pending',
      requestDate: '2024-03-10',
      description: 'Summer promotion for new students',
    },
    {
      id: 2,
      code: 'DESIGN30',
      course: 'Advanced Graphic Design Masterclass',
      discountType: 'percentage',
      discountValue: 30,
      maxUses: 200,
      currentUses: 45,
      validUntil: '2024-05-31',
      status: 'approved',
      requestDate: '2024-03-05',
      approvedDate: '2024-03-06',
      description: 'Spring discount campaign',
    },
    {
      id: 3,
      code: 'DATASCI40',
      course: 'Data Science & Machine Learning',
      discountType: 'percentage',
      discountValue: 40,
      maxUses: 150,
      currentUses: 0,
      validUntil: '2024-04-30',
      status: 'rejected',
      requestDate: '2024-03-08',
      rejectedDate: '2024-03-09',
      rejectionReason: 'Discount value too high for course price',
      description: 'Limited time offer for early birds',
    },
    {
      id: 4,
      code: 'MARKETING25',
      course: 'Digital Marketing Strategy 2024',
      discountType: 'percentage',
      discountValue: 25,
      maxUses: 300,
      currentUses: 156,
      validUntil: '2024-12-31',
      status: 'approved',
      requestDate: '2024-02-15',
      approvedDate: '2024-02-16',
      description: 'Year-end special discount',
    },
    {
      id: 5,
      code: 'NEWSTUDENT20',
      course: 'Complete Web Development Bootcamp 2024',
      discountType: 'percentage',
      discountValue: 20,
      maxUses: 500,
      currentUses: 0,
      validUntil: '2024-07-31',
      status: 'under-review',
      requestDate: '2024-03-11',
      description: 'Welcome discount for first-time students',
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="flex items-center gap-1 px-3 py-1 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded-full text-sm">
            <Clock className="w-3 h-3" />
            Pending
          </span>
        );
      case 'under-review':
        return (
          <span className="flex items-center gap-1 px-3 py-1 bg-blue-500/10 text-blue-500 border border-blue-500/20 rounded-full text-sm">
            <Eye className="w-3 h-3" />
            Under Review
          </span>
        );
      case 'approved':
        return (
          <span className="flex items-center gap-1 px-3 py-1 bg-green-500/10 text-green-500 border border-green-500/20 rounded-full text-sm">
            <CheckCircle className="w-3 h-3" />
            Approved
          </span>
        );
      case 'rejected':
        return (
          <span className="flex items-center gap-1 px-3 py-1 bg-red-500/10 text-red-500 border border-red-500/20 rounded-full text-sm">
            <XCircle className="w-3 h-3" />
            Rejected
          </span>
        );
      default:
        return null;
    }
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would submit the coupon request to the backend
    console.log('Submitting coupon request:', {
      selectedCourse,
      couponCode,
      discountType,
      discountValue,
      maxUses,
      validUntil,
      description,
    });
    // Reset form
    setShowCreateModal(false);
    setCouponCode('');
    setDiscountValue('');
    setMaxUses('');
    setValidUntil('');
    setDescription('');
    setSelectedCourse('');
  };

  const stats = [
    {
      label: 'Total Requests',
      value: couponRequests.length,
      icon: Gift,
      color: 'purple',
      bgColor: 'bg-purple-500/10',
      textColor: 'text-purple-500',
    },
    {
      label: 'Approved',
      value: couponRequests.filter((r) => r.status === 'approved').length,
      icon: CheckCircle,
      color: 'green',
      bgColor: 'bg-green-500/10',
      textColor: 'text-green-500',
    },
    {
      label: 'Pending',
      value: couponRequests.filter((r) => r.status === 'pending' || r.status === 'under-review').length,
      icon: Clock,
      color: 'yellow',
      bgColor: 'bg-yellow-500/10',
      textColor: 'text-yellow-500',
    },
    {
      label: 'Rejected',
      value: couponRequests.filter((r) => r.status === 'rejected').length,
      icon: XCircle,
      color: 'red',
      bgColor: 'bg-red-500/10',
      textColor: 'text-red-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate('/instructor/dashboard')}
            className="flex items-center gap-2 text-slate-400 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-purple-500/10 rounded-xl">
                  <Gift className="w-8 h-8 text-purple-500" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-white">Coupon Requests</h1>
                  <p className="text-slate-400">Create and manage discount coupons for your courses</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Request New Coupon
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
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
              </div>
              <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-6 mb-8"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-lg font-bold text-blue-400 mb-2">How Coupon Requests Work</h3>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li>• Submit a coupon request with your desired discount and validity period</li>
                <li>• Admin team will review your request within 24-48 hours</li>
                <li>• Once approved, the coupon will be automatically activated</li>
                <li>• You can track usage statistics for all approved coupons</li>
                <li>• Maximum discount allowed is 50% for percentage-based coupons</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Coupon Requests List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold text-white mb-4">Your Coupon Requests</h2>

          {couponRequests.map((request, index) => (
            <motion.div
              key={request.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-800 p-6 hover:border-purple-500/50 transition-colors"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Coupon Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-purple-500/10 rounded-lg">
                      <Tag className="w-5 h-5 text-purple-500" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white font-mono">{request.code}</h3>
                      <p className="text-slate-400 text-sm">{request.course}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Discount</p>
                      <div className="flex items-center gap-2">
                        <Percent className="w-4 h-4 text-amber-500" />
                        <p className="text-white font-bold text-lg">{request.discountValue}%</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Usage</p>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-blue-500" />
                        <p className="text-white font-medium">
                          {request.currentUses}/{request.maxUses}
                        </p>
                      </div>
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Valid Until</p>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-green-500" />
                        <p className="text-white font-medium text-sm">{request.validUntil}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Request Date</p>
                      <p className="text-white font-medium text-sm">{request.requestDate}</p>
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm">{request.description}</p>

                  {request.status === 'rejected' && request.rejectionReason && (
                    <div className="mt-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                      <p className="text-red-400 text-sm">
                        <span className="font-semibold">Rejection Reason:</span> {request.rejectionReason}
                      </p>
                    </div>
                  )}
                </div>

                {/* Status & Actions */}
                <div className="flex flex-col items-end gap-3">
                  {getStatusBadge(request.status)}

                  {request.status === 'approved' && (
                    <div className="flex gap-2">
                      <button className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {(request.status === 'pending' || request.status === 'rejected') && (
                    <button className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Create Coupon Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-slate-900 rounded-2xl border border-slate-800 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-slate-800">
                <h2 className="text-2xl font-bold text-white">Request New Coupon</h2>
                <p className="text-slate-400 text-sm mt-1">
                  Submit a coupon request for admin approval
                </p>
              </div>

              <form onSubmit={handleSubmitRequest} className="p-6 space-y-6">
                {/* Course Selection */}
                <div>
                  <label className="flex items-center gap-2 text-slate-400 mb-2">
                    <BookOpen className="w-4 h-4" />
                    Select Course *
                  </label>
                  <select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="">Choose a course...</option>
                    {instructorCourses.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.title} ({course.students} students)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Coupon Code */}
                <div>
                  <label className="flex items-center gap-2 text-slate-400 mb-2">
                    <Tag className="w-4 h-4" />
                    Coupon Code *
                  </label>
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="e.g., SUMMER2024"
                    required
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white font-mono focus:outline-none focus:border-purple-500"
                  />
                  <p className="text-slate-500 text-xs mt-1">Use uppercase letters and numbers only</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Discount Type */}
                  <div>
                    <label className="flex items-center gap-2 text-slate-400 mb-2">
                      <Percent className="w-4 h-4" />
                      Discount Type *
                    </label>
                    <select
                      value={discountType}
                      onChange={(e) => setDiscountType(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    >
                      <option value="percentage">Percentage</option>
                      <option value="fixed">Fixed Amount</option>
                    </select>
                  </div>

                  {/* Discount Value */}
                  <div>
                    <label className="flex items-center gap-2 text-slate-400 mb-2">
                      <DollarSign className="w-4 h-4" />
                      Discount Value *
                    </label>
                    <input
                      type="number"
                      value={discountValue}
                      onChange={(e) => setDiscountValue(e.target.value)}
                      placeholder={discountType === 'percentage' ? '10-50' : '5-100'}
                      min={discountType === 'percentage' ? '10' : '5'}
                      max={discountType === 'percentage' ? '50' : '100'}
                      required
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  {/* Max Uses */}
                  <div>
                    <label className="flex items-center gap-2 text-slate-400 mb-2">
                      <Users className="w-4 h-4" />
                      Max Uses *
                    </label>
                    <input
                      type="number"
                      value={maxUses}
                      onChange={(e) => setMaxUses(e.target.value)}
                      placeholder="e.g., 100"
                      min="1"
                      required
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  {/* Valid Until */}
                  <div>
                    <label className="flex items-center gap-2 text-slate-400 mb-2">
                      <Calendar className="w-4 h-4" />
                      Valid Until *
                    </label>
                    <input
                      type="date"
                      value={validUntil}
                      onChange={(e) => setValidUntil(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      required
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="flex items-center gap-2 text-slate-400 mb-2">
                    <Edit className="w-4 h-4" />
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Briefly describe the purpose of this coupon..."
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 resize-none"
                  />
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
