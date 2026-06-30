import { Link } from 'react-router';
import { Home, LayoutDashboard, BookOpen, Users, Star, Settings, HelpCircle, X, Crown, Trophy, GraduationCap, PlayCircle, Calendar, Brain } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidePanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SidePanel({ isOpen, onClose }: SidePanelProps) {
  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: BookOpen, label: 'Courses', path: '/courses' },
    { icon: PlayCircle, label: 'Course View', path: '/course/1' },
    { icon: Users, label: 'Community', path: '/community' },
    { icon: Users, label: 'Groups', path: '/groups' },
    { icon: Calendar, label: 'Events', path: '/events' },
    { icon: Trophy, label: 'Achievements', path: '/achievements' },
    { icon: Brain, label: 'AI Agent', path: '/agent' },
    { icon: GraduationCap, label: 'Instructor', path: '/instructor/dashboard' },
    { icon: Crown, label: 'Premium', path: '/premium' },
    { icon: Star, label: 'My Learning', path: '/learning' },
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: HelpCircle, label: 'Help & Support', path: '/help' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />

          {/* Side Panel */}
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 bottom-0 w-72 bg-sidebar border-r border-sidebar-border shadow-xl z-50 overflow-y-auto"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-r from-purple-600 to-amber-500 p-2 rounded-xl">
                    <span className="text-white font-bold">EP</span>
                  </div>
                  <span className="font-bold text-lg">EduPlat</span>
                </div>
                <button
                  onClick={onClose}
                  className="lg:hidden p-2 hover:bg-sidebar-accent rounded-lg transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Menu Items */}
              <nav className="space-y-2">
                {menuItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-sidebar-accent transition-colors group"
                  >
                    <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                ))}
              </nav>

              {/* Featured Section */}
              <div className="mt-8 p-4 bg-gradient-to-br from-purple-600 to-amber-500 rounded-xl text-white">
                <h3 className="font-bold mb-2">Premium Access</h3>
                <p className="text-sm opacity-90 mb-3">Unlock all courses and features</p>
                <Link 
                  to="/premium"
                  onClick={onClose}
                  className="block w-full bg-white text-purple-700 py-2 rounded-lg hover:bg-white/90 transition-colors font-semibold text-center"
                >
                  Upgrade Now
                </Link>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}