import { Link, useLocation } from 'react-router';
import { Moon, Sun, User, Menu, Bell, CheckCircle, Settings, LogOut, Crown, UserCircle, GraduationCap, Shield } from 'lucide-react';
import { useTheme } from 'next-themes';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface TopNavBarProps {
  onMenuClick: () => void;
}

export function TopNavBar({ onMenuClick }: TopNavBarProps) {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  // Get user role from auth token
  const userRole = (() => {
    try { return JSON.parse(localStorage.getItem('eduplat_user') || '{}').role || 'student'; } catch { return 'student'; }
  })();

  const navLinks = [
    { path: '/', label: 'Home Page' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/courses', label: 'Courses' },
    { path: '/agent', label: 'AI Agent' },
    { path: '/community', label: 'Community' },
    { path: '/groups', label: 'Groups' },
    { path: '/events', label: 'Events' },
    { path: '/achievements', label: 'Achievements' },
    { path: '/sponsors', label: 'Sponsors' },
    { path: '/premium', label: 'Premium' },
    // Instructor & Admin — only shown to those roles
    ...(userRole === 'instructor' || userRole === 'admin' ? [
      { path: '/instructor/dashboard', label: 'Instructor' },
    ] : []),
    ...(userRole === 'admin' ? [
      { path: '/admin/dashboard', label: 'Admin' },
    ] : []),
  ];

  const [notifications, setNotifications] = useState([
    { id: 1, message: 'New course available: Introduction to AI', read: false },
    { id: 2, message: 'Your assignment is due tomorrow', read: false },
    { id: 3, message: 'Your course registration is successful', read: true },
  ]);

  // Get application status from localStorage, default to 'student'
  const [applicationStatus, setApplicationStatus] = useState<string>(() => {
    return localStorage.getItem('instructorApplicationStatus') || 'student';
  });

  // Listen for status changes from localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      const newStatus = localStorage.getItem('instructorApplicationStatus') || 'student';
      setApplicationStatus(newStatus);
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also listen for custom event for same-window changes
    window.addEventListener('statusChange', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('statusChange', handleStorageChange);
    };
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.user-dropdown') && !target.closest('.notification-dropdown') && !target.closest('.status-dropdown')) {
        setShowUserMenu(false);
        setShowNotifications(false);
        setShowStatusMenu(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleNotificationClick = (id: number) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const getStatusColor = () => {
    switch (applicationStatus) {
      case 'student':
        return 'bg-gray-500';
      case 'pending':
        return 'bg-yellow-500';
      case 'under-review':
        return 'bg-blue-500';
      case 'approved':
        return 'bg-green-500';
      case 'rejected':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusLabel = () => {
    switch (applicationStatus) {
      case 'student':
        return 'Student';
      case 'pending':
        return 'Pending';
      case 'under-review':
        return 'Under Review';
      case 'approved':
        return 'Approved';
      case 'rejected':
        return 'Rejected';
      default:
        return 'Student';
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 shadow-lg backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side - Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 hover:bg-slate-800 rounded-lg transition-colors text-white"
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-2 rounded-lg">
                <span className="text-white font-bold text-lg">EP</span>
              </div>
              <span className="text-xl font-bold text-white">
                EduPlat
              </span>
            </Link>
          </div>

          {/* Center - Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative px-5 py-2 transition-colors"
              >
                <span className={`whitespace-nowrap ${isActive(link.path) ? 'text-white font-medium' : 'text-slate-400 hover:text-slate-300'}`}>
                  {link.label}
                </span>
                {isActive(link.path) && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right side - Theme toggle, User, Notifications, and Status */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-300 hover:text-white"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            <div className="relative user-dropdown">
              <button
                className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-300 hover:text-white relative"
                aria-label="Profile"
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <User className="w-5 h-5" />
              </button>
              <div className={`absolute right-0 top-12 w-64 bg-slate-800 shadow-xl rounded-lg z-50 border border-slate-700 ${showUserMenu ? 'block' : 'hidden'}`}>
                <div className="p-2">
                  <Link to="/profile" className="flex items-center gap-2 py-2 px-3 rounded cursor-pointer hover:bg-slate-700 transition-colors text-white">
                    <UserCircle className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm">Profile</span>
                  </Link>
                  <div className="flex items-center justify-between py-2 px-3 rounded bg-slate-700/50 text-white">
                    <div className="flex items-center gap-2">
                      <GraduationCap className={`w-4 h-4 flex-shrink-0 ${applicationStatus === 'approved' ? 'text-blue-500' : 'text-purple-500'}`} />
                      <span className="text-sm font-medium">Role:</span>
                    </div>
                    <span className={`text-sm font-semibold ${applicationStatus === 'approved' ? 'text-blue-400' : 'text-purple-400'}`}>
                      {applicationStatus === 'approved' ? 'Instructor' : 'Student'}
                    </span>
                  </div>
                  <Link to="/settings" className="flex items-center gap-2 py-2 px-3 rounded cursor-pointer hover:bg-slate-700 transition-colors text-white">
                    <Settings className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm">Settings</span>
                  </Link>
                  <Link to="/privacy-support" className="flex items-center gap-2 py-2 px-3 rounded cursor-pointer hover:bg-slate-700 transition-colors text-white">
                    <Shield className="w-4 h-4 flex-shrink-0 text-green-500" />
                    <span className="text-sm">Privacy & Support</span>
                  </Link>
                  <div className="border-t border-slate-700 my-2"></div>
                  <Link to="/auth?mode=login" className="flex items-center gap-2 py-2 px-3 rounded cursor-pointer hover:bg-slate-700 transition-colors text-red-400">
                    <LogOut className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm">Logout</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative notification-dropdown">
              <button
                className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-300 hover:text-white relative"
                aria-label="Notifications"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell className="w-5 h-5" />
                {notifications.some((notification) => !notification.read) && (
                  <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                )}
              </button>
              <div className={`absolute right-0 top-12 w-64 bg-slate-800 shadow-xl rounded-lg z-50 border border-slate-700 ${showNotifications ? 'block' : 'hidden'}`}>
                <div className="p-2">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`flex items-center gap-2 py-2 px-3 rounded cursor-pointer hover:bg-slate-700 transition-colors ${
                        notification.read ? 'text-slate-400' : 'text-white'
                      }`}
                      onClick={() => handleNotificationClick(notification.id)}
                    >
                      {notification.read ? (
                        <CheckCircle className="w-4 h-4 flex-shrink-0" />
                      ) : (
                        <Bell className="w-4 h-4 flex-shrink-0" />
                      )}
                      <span className="text-sm">{notification.message}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Status Button */}
            <div className="relative status-dropdown">
              <button
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors border border-slate-700"
                aria-label="Application Status"
                onClick={() => setShowStatusMenu(!showStatusMenu)}
              >
                <div className={`w-2 h-2 ${getStatusColor()} rounded-full`} />
                <span className="text-sm font-medium text-white hidden md:inline">{getStatusLabel()}</span>
              </button>
              
              {showStatusMenu && (
                <div className="absolute right-0 top-12 w-72 bg-slate-800 border border-slate-700 shadow-xl rounded-xl z-50 overflow-hidden">
                  <div className="p-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white">
                    <h3 className="font-bold text-lg">Application Status</h3>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-4 h-4 ${getStatusColor()} rounded-full`} />
                      <div>
                        <p className="font-semibold text-lg text-white">{getStatusLabel()}</p>
                        <p className="text-xs text-slate-400">Instructor Application</p>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-slate-700">
                      <p className="text-sm text-slate-300">
                        {applicationStatus === 'student' && 'You are currently enrolled as a student. Apply to become an instructor to start teaching!'}
                        {applicationStatus === 'pending' && 'Your application is waiting to be reviewed.'}
                        {applicationStatus === 'under-review' && 'Our team is currently reviewing your application.'}
                        {applicationStatus === 'approved' && 'Congratulations! Your application has been approved.'}
                        {applicationStatus === 'rejected' && 'Unfortunately, your application was not approved at this time.'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden mt-3 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                isActive(link.path)
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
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
    </nav>
  );
}