import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Target, Zap, ArrowRight, X, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router';

export function FloatingStatsWidget() {
  const [isVisible, setIsVisible] = useState(true);
  const [isExpanded, setIsExpanded] = useState(true);
  
  const streakDays = 12;
  const todayGoalPercentage = 65;
  const remainingPercentage = 35;
  const momentumScore = 87;

  if (!isVisible) return null;

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0.2}
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="absolute top-24 right-6 z-[9999] cursor-move"
      style={{ width: '250px', minHeight: '210px' }}
    >
      <div className="bg-white dark:bg-[#0E1F1C] rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-[#1A3F37]">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-slate-700 cursor-move">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-600 dark:bg-amber-500 rounded-full" />
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">Today's Stats</h3>
          </div>
          <div className="flex items-center gap-0.5">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors cursor-pointer"
              aria-label={isExpanded ? 'Collapse' : 'Expand'}
            >
              {isExpanded ? (
                <ChevronUp className="w-4 h-4 text-gray-700 dark:text-gray-300" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-700 dark:text-gray-300" />
              )}
            </button>
            <button
              onClick={() => setIsVisible(false)}
              className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4 text-gray-700 dark:text-gray-300" />
            </button>
          </div>
        </div>

        {/* Collapsible Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="px-4 py-3 space-y-3">
                {/* Streak Section */}
                <div className="bg-orange-50 dark:bg-orange-900/10 rounded-xl px-3 py-2 flex items-center gap-2">
                  <Flame className="w-5 h-5 text-orange-500 flex-shrink-0" />
                  <span className="text-xs text-gray-700 dark:text-gray-300">Streak</span>
                  <div className="ml-auto flex items-baseline gap-0.5">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      {streakDays}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">days</span>
                  </div>
                </div>

                {/* Today's Goal Section */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-purple-600 dark:text-amber-400" />
                      <span className="text-xs text-gray-700 dark:text-gray-300">Today's Goal</span>
                    </div>
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      {todayGoalPercentage}%
                    </span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="relative h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${todayGoalPercentage}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="absolute inset-y-0 left-0 bg-purple-600 dark:bg-amber-500 rounded-full"
                    />
                  </div>

                  <p className="text-[10px] text-gray-500 dark:text-gray-400">
                    {remainingPercentage}% to reach today's goal
                  </p>
                </div>

                {/* Momentum Section */}
                <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl px-3 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-purple-600 dark:text-amber-400" />
                    <span className="text-xs text-gray-700 dark:text-gray-300">Momentum</span>
                  </div>
                  <div className="bg-purple-600 dark:bg-amber-500 text-white dark:text-slate-900 px-3 py-1 rounded-full">
                    <span className="text-base font-bold">{momentumScore}</span>
                  </div>
                </div>

                {/* Continue Learning Button */}
                <Link to="/courses">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-1 px-4 py-2.5 bg-purple-600 dark:bg-amber-500 text-white dark:text-slate-900 rounded-xl font-semibold hover:shadow-lg transition-shadow flex items-center justify-center gap-1.5 text-sm"
                  >
                    Continue Learning
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Collapsed State Preview */}
        {!isExpanded && (
          <div className="px-4 py-2 flex items-center justify-around text-center">
            <div className="flex items-center gap-1">
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-semibold text-gray-900 dark:text-white">{streakDays}d</span>
            </div>
            <div className="flex items-center gap-1">
              <Target className="w-4 h-4 text-purple-600 dark:text-amber-400" />
              <span className="text-xs font-semibold text-gray-900 dark:text-white">{todayGoalPercentage}%</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap className="w-4 h-4 text-purple-600 dark:text-amber-400" />
              <span className="text-xs font-semibold text-gray-900 dark:text-white">{momentumScore}</span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}