import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  User, 
  ArrowRight, 
  Github, 
  Chrome,
  GraduationCap,
  Sparkles,
  BookOpen,
  Award
} from 'lucide-react';
import { auth } from '../../lib/api';

type AuthMode = 'login' | 'signup';

export function AuthPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const urlMode = searchParams.get('mode');
  const initialMode: AuthMode = (urlMode === 'signup' ? 'signup' : 'login');
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  
  // Login State
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    remember: false
  });

  // Signup State
  const [signupData, setSignupData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false
  });

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setApiError('');
    try {
      const res = await auth.login(loginData.email, loginData.password);
      localStorage.setItem('eduplat_token', res.token);
      localStorage.setItem('eduplat_user', JSON.stringify(res.user));
      navigate('/dashboard');
    } catch (err: any) {
      setApiError(err.message || 'Login failed. Check your credentials.');
    } finally { setLoading(false); }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (signupData.password !== signupData.confirmPassword) {
      setApiError('Passwords do not match.'); return;
    }
    setLoading(true); setApiError('');
    try {
      const res = await auth.signup(signupData.fullName, signupData.email, signupData.password);
      localStorage.setItem('eduplat_token', res.token);
      localStorage.setItem('eduplat_user', JSON.stringify(res.user));
      navigate('/dashboard');
    } catch (err: any) {
      setApiError(err.message || 'Signup failed. Please try again.');
    } finally { setLoading(false); }
  };

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setShowPassword(false);
    setShowConfirmPassword(false);
    setApiError('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500/5 via-background to-amber-500/5 dark:from-purple-900/20 dark:via-background dark:to-amber-900/20 px-4 py-12 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-purple-500/10 dark:bg-purple-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
            opacity: [0.5, 0.3, 0.5]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-amber-500/10 dark:bg-amber-500/20 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-5xl relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-card border border-purple-500/30 rounded-3xl shadow-[0_20px_80px_-15px_rgba(124,58,237,0.5)] overflow-hidden">
          {/* Left Side - Branding & Features */}
          <div className="relative bg-gradient-to-br from-purple-600 via-purple-700 to-amber-600 p-12 flex flex-col justify-between text-white overflow-hidden">
            {/* Animated overlay */}
            <motion.div
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
              className="absolute inset-0 bg-gradient-to-br from-purple-600/50 via-transparent to-amber-600/50"
              style={{ backgroundSize: '200% 200%' }}
            />
            
            <div className="relative z-10">
              {/* Logo */}
              <Link to="/" className="inline-flex items-center gap-3 mb-12 group">
                <div className="bg-white/20 backdrop-blur-md p-3 rounded-xl group-hover:bg-white/30 transition-all">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <span className="text-3xl font-bold">EduPlat</span>
              </Link>

              {/* Animated Title */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Transform Your Future with Knowledge
                </h1>
                <p className="text-lg text-white/90 mb-12">
                  Join thousands of learners already mastering new skills and achieving their goals.
                </p>
              </motion.div>

              {/* Features */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-4"
                >
                  <div className="p-3 bg-white/20 backdrop-blur-md rounded-xl">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">10,000+ Courses</h3>
                    <p className="text-white/80 text-sm">Expert-led content in every field</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-4"
                >
                  <div className="p-3 bg-white/20 backdrop-blur-md rounded-xl">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Verified Certificates</h3>
                    <p className="text-white/80 text-sm">Boost your career prospects</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-center gap-4"
                >
                  <div className="p-3 bg-white/20 backdrop-blur-md rounded-xl">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Lifetime Access</h3>
                    <p className="text-white/80 text-sm">Learn at your own pace, anytime</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="relative z-10 grid grid-cols-3 gap-6 pt-12 border-t border-white/20"
            >
              <div>
                <div className="text-3xl font-bold mb-1">50K+</div>
                <div className="text-white/80 text-sm">Active Students</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">1,200+</div>
                <div className="text-white/80 text-sm">Expert Instructors</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">98%</div>
                <div className="text-white/80 text-sm">Success Rate</div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Auth Forms */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            {/* Tab Switcher */}
            <div className="flex gap-2 p-1 bg-muted rounded-xl mb-8">
              <button
                onClick={() => switchMode('login')}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                  mode === 'login'
                    ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => switchMode('signup')}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                  mode === 'signup'
                    ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-lg'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Forms with Animation */}
            <AnimatePresence mode="wait">
              {mode === 'login' ? (
                <motion.div
                  key="login"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">Welcome Back!</h2>
                    <p className="text-muted-foreground">Continue your learning journey</p>
                  </div>

                  <form onSubmit={handleLoginSubmit} className="space-y-5">
                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold mb-2">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="email"
                          value={loginData.email}
                          onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                          placeholder="your.email@example.com"
                          required
                          className="w-full pl-11 pr-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div>
                      <label className="block text-sm font-semibold mb-2">Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={loginData.password}
                          onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                          placeholder="Enter your password"
                          required
                          className="w-full pl-11 pr-12 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    {/* Remember & Forgot */}
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={loginData.remember}
                          onChange={(e) => setLoginData({ ...loginData, remember: e.target.checked })}
                          className="w-4 h-4 rounded border-border text-purple-600 focus:ring-purple-500"
                        />
                        <span className="text-sm text-muted-foreground">Remember me</span>
                      </label>
                      <button type="button" className="text-sm text-purple-600 hover:underline">
                        Forgot Password?
                      </button>
                    </div>

                    {/* API Error */}
                    {apiError && mode === 'login' && (
                      <div className="flex items-center gap-2 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                        <span className="shrink-0">⚠️</span> {apiError}
                      </div>
                    )}

                    {/* Submit */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-purple-600 to-amber-600 text-white py-3.5 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading && mode === 'login' ? (
                        <><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in…</>
                      ) : (
                        <>Sign In <ArrowRight className="w-5 h-5" /></>
                      )}
                    </motion.button>
                  </form>

                  {/* Divider */}
                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-card text-muted-foreground">Or continue with</span>
                    </div>
                  </div>

                  {/* Social Login */}
                  <div className="grid grid-cols-2 gap-4">
                    <button className="flex items-center justify-center gap-2 px-4 py-3 bg-background border border-border rounded-xl hover:bg-muted hover:border-purple-500/50 transition-all">
                      <Chrome className="w-5 h-5" />
                      <span className="font-medium">Google</span>
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 py-3 bg-background border border-border rounded-xl hover:bg-muted hover:border-purple-500/50 transition-all">
                      <Github className="w-5 h-5" />
                      <span className="font-medium">GitHub</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="signup"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">Create Account</h2>
                    <p className="text-muted-foreground">Start your learning journey today</p>
                  </div>

                  <form onSubmit={handleSignupSubmit} className="space-y-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-semibold mb-2">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="text"
                          value={signupData.fullName}
                          onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
                          placeholder="John Doe"
                          required
                          className="w-full pl-11 pr-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold mb-2">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="email"
                          value={signupData.email}
                          onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                          placeholder="your.email@example.com"
                          required
                          className="w-full pl-11 pr-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div>
                      <label className="block text-sm font-semibold mb-2">Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={signupData.password}
                          onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                          placeholder="Create a strong password"
                          required
                          className="w-full pl-11 pr-12 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label className="block text-sm font-semibold mb-2">Confirm Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={signupData.confirmPassword}
                          onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                          placeholder="Confirm your password"
                          required
                          className="w-full pl-11 pr-12 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    {/* Terms */}
                    <div>
                      <label className="flex items-start gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={signupData.terms}
                          onChange={(e) => setSignupData({ ...signupData, terms: e.target.checked })}
                          required
                          className="w-4 h-4 mt-1 rounded border-border text-purple-600 focus:ring-purple-500"
                        />
                        <span className="text-sm text-muted-foreground">
                          I agree to the{' '}
                          <Link to="/terms" className="text-purple-600 hover:underline">
                            Terms of Service
                          </Link>{' '}
                          and{' '}
                          <Link to="/privacy" className="text-purple-600 hover:underline">
                            Privacy Policy
                          </Link>
                        </span>
                      </label>
                    </div>

                    {/* Submit */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-600 to-amber-600 text-white py-3.5 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center justify-center gap-2"
                    >
                      Create Account
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </form>

                  {/* Divider */}
                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-card text-muted-foreground">Or sign up with</span>
                    </div>
                  </div>

                  {/* Social Signup */}
                  <div className="grid grid-cols-2 gap-4">
                    <button className="flex items-center justify-center gap-2 px-4 py-3 bg-background border border-border rounded-xl hover:bg-muted hover:border-purple-500/50 transition-all">
                      <Chrome className="w-5 h-5" />
                      <span className="font-medium">Google</span>
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 py-3 bg-background border border-border rounded-xl hover:bg-muted hover:border-purple-500/50 transition-all">
                      <Github className="w-5 h-5" />
                      <span className="font-medium">GitHub</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Terms */}
            <p className="text-center text-xs text-muted-foreground mt-6">
              Protected by reCAPTCHA and subject to the{' '}
              <Link to="/terms" className="text-purple-600 hover:underline">
                Terms of Service
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}