import { motion } from 'motion/react';
import { Check, Zap, Crown, Sparkles, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router';
import { useState } from 'react';

interface PricingPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  period: string;
  description: string;
  features: string[];
  isPopular: boolean;
  icon: typeof Zap;
  buttonText: string;
  badge?: string;
}

type BillingPeriod = 'monthly' | 'semi-annual' | 'annual';

const plans: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    monthlyPrice: 9.99,
    period: '/month',
    description: 'Perfect for beginners starting their learning journey',
    features: [
      'Access to 50+ basic courses',
      'Community forum access',
      'Basic progress tracking',
      'Mobile app access',
      'Email support',
      'Certificate of completion',
    ],
    isPopular: false,
    icon: Sparkles,
    buttonText: 'Get Started',
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 24.99,
    period: '/month',
    description: 'Most popular choice for serious learners',
    features: [
      'Access to ALL 500+ courses',
      'Priority community support',
      'Advanced analytics & insights',
      'Offline course downloads',
      'Live Q&A sessions with instructors',
      'Career guidance & mentorship',
      'Project-based learning',
      'Premium certificate',
      'Ad-free experience',
    ],
    isPopular: true,
    icon: Crown,
    buttonText: 'Start Pro Today',
    badge: 'Most Popular',
  },
  {
    id: 'enterprise',
    name: 'Ultra',
    monthlyPrice: 49.99,
    period: '/month',
    description: 'Ultimate package for teams and professionals',
    features: [
      'Everything in Pro plan',
      'Team collaboration tools',
      'Custom learning paths',
      'Dedicated account manager',
      '1-on-1 expert consultations',
      'Advanced API access',
      'White-label certificates',
      'Priority feature requests',
      'Custom integrations',
      'Bulk team licensing',
    ],
    isPopular: false,
    icon: Zap,
    buttonText: 'Contact Sales',
  },
];

export function PremiumPage() {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>('monthly');

  // Calculate price based on billing period
  const calculatePrice = (monthlyPrice: number) => {
    switch (billingPeriod) {
      case 'monthly':
        return { price: monthlyPrice.toFixed(2), total: monthlyPrice.toFixed(2), period: '/month' };
      case 'semi-annual':
        const semiAnnualMonthly = monthlyPrice * 0.85; // 15% discount
        const semiAnnualTotal = semiAnnualMonthly * 6;
        return { price: semiAnnualMonthly.toFixed(2), total: semiAnnualTotal.toFixed(2), period: '/month', savings: Math.round(15) };
      case 'annual':
        const annualMonthly = monthlyPrice * 0.7; // 30% discount
        const annualTotal = annualMonthly * 12;
        return { price: annualMonthly.toFixed(2), total: annualTotal.toFixed(2), period: '/month', savings: Math.round(30) };
      default:
        return { price: monthlyPrice.toFixed(2), total: monthlyPrice.toFixed(2), period: '/month' };
    }
  };

  const getBillingPeriodLabel = () => {
    switch (billingPeriod) {
      case 'monthly':
        return 'Billed Monthly';
      case 'semi-annual':
        return 'Billed Every 6 Months';
      case 'annual':
        return 'Billed Annually';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple-50/30 dark:via-purple-950/20 to-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-500/10 dark:bg-amber-500/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600/10 to-amber-600/10 dark:from-purple-500/20 dark:to-amber-500/20 rounded-full mb-6 border border-purple-300/20 dark:border-purple-500/20">
              <Crown className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-semibold text-purple-700 dark:text-purple-300">Premium Plans</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-foreground">Unlock Your</span>
              <br />
              <span className="bg-gradient-to-r from-purple-600 via-amber-500 to-purple-600 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(124,58,237,0.3)] animate-shimmer">
                Learning Potential
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Choose the perfect plan that fits your learning goals. Get unlimited access to premium courses, expert instructors, and exclusive features.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span>7-day money back</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span>24/7 support</span>
              </div>
            </div>
          </motion.div>

          {/* Billing Period Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-12 flex justify-center"
          >
            <div className="inline-flex items-center gap-2 p-2 bg-card border-2 border-border rounded-2xl shadow-xl">
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  billingPeriod === 'monthly'
                    ? 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white shadow-lg scale-105'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <div className="text-center">
                  <div className="text-sm md:text-base">Monthly</div>
                  <div className="text-xs opacity-80">Pay monthly</div>
                </div>
              </button>
              <button
                onClick={() => setBillingPeriod('semi-annual')}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 relative ${
                  billingPeriod === 'semi-annual'
                    ? 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white shadow-lg scale-105'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <div className="text-center">
                  <div className="text-sm md:text-base">6 Months</div>
                  <div className="text-xs opacity-80">Save 15%</div>
                </div>
                {billingPeriod !== 'semi-annual' && (
                  <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                    -15%
                  </div>
                )}
              </button>
              <button
                onClick={() => setBillingPeriod('annual')}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 relative ${
                  billingPeriod === 'annual'
                    ? 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white shadow-lg scale-105'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <div className="text-center">
                  <div className="text-sm md:text-base">Yearly</div>
                  <div className="text-xs opacity-80">Save 30%</div>
                </div>
                {billingPeriod !== 'annual' && (
                  <div className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs px-2 py-0.5 rounded-full font-bold shadow-lg">
                    -30%
                  </div>
                )}
              </button>
            </div>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => {
              const Icon = plan.icon;
              const { price, total, period, savings } = calculatePrice(plan.monthlyPrice);
              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group"
                >
                  {/* Popular Badge */}
                  {plan.isPopular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 transition-transform duration-300 group-hover:scale-110">
                      <div className="px-4 py-1.5 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 text-white text-sm font-semibold rounded-full shadow-2xl shadow-amber-500/50 flex items-center gap-1.5 border border-amber-400/30">
                        <Star className="w-4 h-4 fill-white group-hover:rotate-180 transition-transform duration-500 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
                        {plan.badge}
                      </div>
                    </div>
                  )}

                  {/* Card */}
                  <div
                    className={`relative h-full p-8 rounded-2xl transition-all duration-300 cursor-pointer overflow-hidden flex flex-col ${
                      plan.isPopular
                        ? 'bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 dark:from-purple-950 dark:via-purple-900 dark:to-indigo-950 text-white shadow-2xl shadow-purple-900/60 border-2 border-purple-500/40 hover:scale-105 hover:shadow-[0_25px_70px_rgba(88,28,135,0.7)] hover:-translate-y-1 hover:border-purple-400/60'
                        : 'bg-card border-2 border-border hover:border-purple-400 dark:hover:border-purple-500 hover:scale-105 hover:shadow-[0_20px_60px_rgba(124,58,237,0.4)] hover:-translate-y-1'
                    }`}
                  >
                    {/* Subtle Pattern Overlay for Popular */}
                    {plan.isPopular && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-purple-500/10 pointer-events-none" />
                        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -translate-y-32 translate-x-32" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none translate-y-32 -translate-x-32" />
                      </>
                    )}

                    {/* Icon Container with Glow Effect */}
                    <div
                      className={`relative w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 ${
                        plan.isPopular
                          ? 'bg-gradient-to-br from-amber-500/30 to-amber-600/20 backdrop-blur-sm shadow-lg shadow-amber-500/20 group-hover:shadow-[0_0_35px_rgba(245,158,11,0.5)] border border-amber-500/30'
                          : 'bg-gradient-to-br from-purple-100 to-amber-100 dark:from-purple-900/50 dark:to-amber-900/50 group-hover:shadow-[0_0_30px_rgba(124,58,237,0.6)]'
                      } group-hover:scale-125 group-hover:rotate-12`}
                    >
                      <Icon
                        className={`w-8 h-8 transition-all duration-500 ${
                          plan.isPopular
                            ? 'text-amber-300 group-hover:text-amber-200 group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(252,211,77,0.9)]'
                            : 'text-purple-600 dark:text-purple-400 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(124,58,237,0.8)]'
                        }`}
                      />
                      
                      {/* Pulse Ring on Hover */}
                      <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                        plan.isPopular ? 'bg-amber-400/20' : 'bg-purple-500/20'
                      } animate-ping`} />
                    </div>

                    {/* Plan Info */}
                    <h3
                      className={`text-2xl font-bold mb-2 transition-all duration-300 group-hover:scale-105 ${
                        plan.isPopular ? 'text-white' : 'text-foreground'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <p
                      className={`text-sm mb-6 ${
                        plan.isPopular ? 'text-white/90' : 'text-muted-foreground'
                      }`}
                    >
                      {plan.description}
                    </p>

                    {/* Price */}
                    <div className="mb-8">
                      <div className="flex items-baseline gap-1">
                        <span
                          className={`text-5xl font-bold transition-all duration-300 group-hover:scale-110 inline-block ${
                            plan.isPopular ? 'text-white' : 'text-foreground'
                          }`}
                        >
                          {price}
                        </span>
                        <span
                          className={`text-lg ${
                            plan.isPopular ? 'text-white/80' : 'text-muted-foreground'
                          }`}
                        >
                          {period}
                        </span>
                      </div>
                      {savings && (
                        <div className="text-sm text-muted-foreground">
                          <span className="text-green-500">Save {savings}%</span> on {getBillingPeriodLabel()}
                        </div>
                      )}
                    </div>

                    {/* Features */}
                    <ul className="space-y-4 mb-8 flex-grow">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 group/item">
                          <Check
                            className={`w-5 h-5 mt-0.5 flex-shrink-0 transition-all duration-300 group-hover/item:scale-125 ${
                              plan.isPopular
                                ? 'text-white group-hover/item:drop-shadow-[0_0_6px_rgba(255,255,255,0.8)]'
                                : 'text-green-500 group-hover/item:drop-shadow-[0_0_6px_rgba(34,197,94,0.8)]'
                            }`}
                          />
                          <span
                            className={`text-sm ${
                              plan.isPopular ? 'text-white/95' : 'text-foreground'
                            }`}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <Link
                      to={`/payment?plan=${plan.id}`}
                      className={`block w-full py-3.5 rounded-xl font-semibold transition-all duration-300 text-center mt-auto ${
                        plan.isPopular
                          ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-purple-950 hover:from-amber-300 hover:to-amber-400 hover:shadow-[0_0_35px_rgba(245,158,11,0.7)] hover:scale-105 shadow-lg shadow-amber-500/30'
                          : 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white hover:shadow-[0_0_30px_rgba(124,58,237,0.6)] hover:scale-105'
                      }`}
                    >
                      <span className="flex items-center justify-center gap-2">
                        {plan.buttonText}
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                      </span>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-20 text-center"
          >
            <div className="max-w-3xl mx-auto p-8 bg-gradient-to-r from-purple-600/10 via-amber-600/10 to-purple-600/10 dark:from-purple-500/20 dark:via-amber-500/20 dark:to-purple-500/20 rounded-2xl border border-purple-300/20 dark:border-purple-500/20">
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                Still not sure which plan is right for you?
              </h3>
              <p className="text-muted-foreground mb-6">
                Try our free 7-day trial with full access to all Pro features. No credit card required.
              </p>
              <Link
                to="/auth?mode=signup"
                className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-xl font-semibold hover:opacity-90 transition-opacity"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>

          {/* FAQ Teaser */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 text-center"
          >
            <p className="text-muted-foreground">
              Have questions?{' '}
              <Link to="/faq" className="text-purple-600 dark:text-purple-400 hover:underline font-semibold">
                Check our FAQ
              </Link>{' '}
              or{' '}
              <Link to="/contact" className="text-purple-600 dark:text-purple-400 hover:underline font-semibold">
                contact support
              </Link>
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}