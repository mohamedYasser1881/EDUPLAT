import { useState } from 'react';
import { motion } from 'motion/react';
import {
  CreditCard,
  Lock,
  Check,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  Crown,
  Zap,
  Heart,
  FileText,
  DollarSign,
  Users,
  GraduationCap,
  X,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router';

const planDetails: Record<
  string,
  { name: string; price: string; icon: typeof Sparkles }
> = {
  basic: { name: 'Basic Plan', price: '$9.99', icon: Sparkles },
  pro: { name: 'Pro Plan', price: '$24.99', icon: Crown },
  enterprise: { name: 'Enterprise Plan', price: '$49.99', icon: Zap },
};

export function PaymentPage() {
  const [searchParams] = useSearchParams();
  const planId = searchParams.get('plan') || 'basic';
  const plan = planDetails[planId] || planDetails.basic;
  const PlanIcon = plan.icon;
  const [showFinancialAid, setShowFinancialAid] = useState(false);

  const [formData, setFormData] = useState({
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    email: '',
    country: 'US',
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle payment submission
    alert('Payment processing... (Demo only)');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAidChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setAidFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple-50/30 dark:via-purple-950/20 to-background py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <Link
          to="/premium"
          className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold">Back to Plans</span>
        </Link>

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Complete Your </span>
            <span className="bg-gradient-to-r from-purple-600 via-amber-500 to-purple-600 bg-clip-text text-transparent">
              Subscription
            </span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Secure checkout powered by industry-leading encryption
          </p>
        </motion.div>

        {/* Financial Aid Information Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-8"
        >
          <div className="bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 dark:from-blue-500 dark:via-cyan-500 dark:to-blue-500 rounded-2xl p-8 border-2 border-blue-400/30 shadow-2xl shadow-blue-900/20">
            <div className="flex flex-col md:flex-row items-center gap-6">
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                  <Heart className="w-10 h-10 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 flex items-center justify-center md:justify-start gap-2">
                  Financial Aid Available
                  <GraduationCap className="w-7 h-7" />
                </h3>
                <p className="text-white/90 text-lg mb-4">
                  We believe education should be accessible to everyone. Apply for up to <span className="font-bold text-amber-300">90% discount</span> on your subscription.
                </p>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <div className="flex items-center gap-2 text-white/90">
                    <Check className="w-5 h-5 text-amber-300" />
                    <span className="text-sm">5-7 Days Review</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <Check className="w-5 h-5 text-amber-300" />
                    <span className="text-sm">12 Months Valid</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <Check className="w-5 h-5 text-amber-300" />
                    <span className="text-sm">No Credit Card Required</span>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="flex-shrink-0">
                <button
                  onClick={() => setShowFinancialAid(true)}
                  className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-amber-50 transition-all shadow-lg hover:shadow-xl hover:scale-105"
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Payment Form - Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="bg-card border-2 border-border rounded-2xl p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Payment Details</h2>
                  <p className="text-sm text-muted-foreground">Enter your card information</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                  />
                </div>

                {/* Card Name */}
                <div>
                  <label htmlFor="cardName" className="block text-sm font-semibold text-foreground mb-2">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    id="cardName"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                  />
                </div>

                {/* Card Number */}
                <div>
                  <label htmlFor="cardNumber" className="block text-sm font-semibold text-foreground mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    id="cardNumber"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    required
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                  />
                </div>

                {/* Expiry & CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="expiryDate" className="block text-sm font-semibold text-foreground mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      id="expiryDate"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      required
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="cvv" className="block text-sm font-semibold text-foreground mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      id="cvv"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleChange}
                      required
                      placeholder="123"
                      maxLength={4}
                      className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                    />
                  </div>
                </div>

                {/* Country */}
                <div>
                  <label htmlFor="country" className="block text-sm font-semibold text-foreground mb-2">
                    Country
                  </label>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                  >
                    <option value="US">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="CA">Canada</option>
                    <option value="AU">Australia</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                    <option value="EG">Egypt</option>
                    <option value="SA">Saudi Arabia</option>
                    <option value="AE">United Arab Emirates</option>
                  </select>
                </div>

                {/* Security Notice */}
                <div className="flex items-start gap-3 p-4 bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/50 rounded-xl">
                  <Lock className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="text-foreground font-semibold mb-1">Secure Payment</p>
                    <p className="text-muted-foreground">
                      Your payment information is encrypted and secured with industry-standard SSL
                      technology.
                    </p>
                  </div>
                </div>

                {/* Financial Aid Button - First Option */}
                <button
                  type="button"
                  onClick={() => setShowFinancialAid(true)}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-500 dark:to-cyan-500 text-white font-bold rounded-xl hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Heart className="w-5 h-5" />
                  Apply for Financial Aid
                </button>

                {/* Divider */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-card text-muted-foreground">or</span>
                  </div>
                </div>

                {/* Payment Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white font-bold rounded-xl hover:shadow-[0_0_30px_rgba(124,58,237,0.6)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Lock className="w-5 h-5" />
                  Complete Secure Payment
                </button>
              </form>
            </div>
          </motion.div>

          {/* Order Summary - Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 dark:from-purple-950 dark:via-purple-900 dark:to-indigo-950 text-white rounded-2xl p-8 shadow-2xl shadow-purple-900/60 border-2 border-purple-500/40 sticky top-24">
              {/* Plan Icon & Name */}
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/20">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/30 to-amber-600/20 flex items-center justify-center border border-amber-500/30">
                  <PlanIcon className="w-7 h-7 text-amber-300" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <p className="text-white/70 text-sm">Monthly subscription</p>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-4 mb-6 pb-6 border-b border-white/20">
                <div className="flex justify-between items-center">
                  <span className="text-white/80">Subtotal</span>
                  <span className="font-semibold">{plan.price}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/80">Tax</span>
                  <span className="font-semibold">$0.00</span>
                </div>
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total Due Today</span>
                  <span className="text-2xl text-amber-300">{plan.price}</span>
                </div>
              </div>

              {/* Benefits */}
              <div className="space-y-3 mb-6">
                <p className="text-sm font-semibold text-white/90 mb-3">What's included:</p>
                {planId === 'basic' && (
                  <>
                    <div className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/90">50+ basic courses</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/90">Community access</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/90">Certificate of completion</span>
                    </div>
                  </>
                )}
                {planId === 'pro' && (
                  <>
                    <div className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/90">ALL 500+ premium courses</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/90">Live Q&A with instructors</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/90">Career mentorship</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/90">Offline downloads</span>
                    </div>
                  </>
                )}
                {planId === 'enterprise' && (
                  <>
                    <div className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/90">Everything in Pro</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/90">Team collaboration</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/90">Dedicated account manager</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/90">Custom integrations</span>
                    </div>
                  </>
                )}
              </div>

              {/* Trust Badges */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-amber-300" />
                  <span className="text-sm text-white/90">30-day money-back guarantee</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-amber-300" />
                  <span className="text-sm text-white/90">Cancel anytime, no questions</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-amber-300" />
                  <span className="text-sm text-white/90">Instant access after payment</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Security Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center text-sm text-muted-foreground"
        >
          <p>
            Protected by 256-bit SSL encryption • PCI DSS compliant • Your data is safe and secure
          </p>
        </motion.div>
      </div>

      {/* Financial Aid Modal */}
      {showFinancialAid && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-2xl border-2 border-border max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-500 dark:to-cyan-500 p-6 border-b border-white/20">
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
                    <Check className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                    <span>Demonstrated financial need</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                    <span>Commitment to learning</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                    <span>Clear educational goals</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                    <span>First-time applicant priority</span>
                  </div>
                </div>
              </div>

              {/* Application Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Financial Aid Application Submitted! You will receive a response within 5-7 business days.');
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
                        onChange={handleAidChange}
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
                        onChange={handleAidChange}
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
                        onChange={handleAidChange}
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
                        onChange={handleAidChange}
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
                        onChange={handleAidChange}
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
                      onChange={handleAidChange}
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
                    <label className="block text-sm font-semibold text-foreground mb-2">Course/Program of Interest *</label>
                    <input
                      type="text"
                      name="courseName"
                      value={aidFormData.courseName}
                      onChange={handleAidChange}
                      required
                      placeholder="e.g., Web Development, Data Science"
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
                      onChange={handleAidChange}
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
                      onChange={handleAidChange}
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
  );
}