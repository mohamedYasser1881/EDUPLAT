import { motion } from 'motion/react';
import { useEffect, useState as useStateG } from 'react';
import { gamification, type GamificationStats, type Badge as ApiBadge, type LeaderboardEntry, type Reward } from '../../lib/api';
import {
  Trophy,
  Star,
  Zap,
  Target,
  Award,
  TrendingUp,
  Flame,
  Crown,
  Gift,
  Users,
  CheckCircle,
  Lock,
  Sparkles,
  Medal,
  MessageSquare,
  BookOpen,
  Clock,
  ArrowUp,
  ShoppingBag,
  Percent,
  Calendar,
  Unlock,
  BookMarked,
  Gem,
} from 'lucide-react';
import { useState } from 'react';

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: typeof Trophy;
  unlocked: boolean;
  progress?: number;
  total?: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface Quest {
  id: string;
  title: string;
  description: string;
  xp: number;
  progress: number;
  total: number;
  completed: boolean;
  icon: typeof Target;
}

interface LeaderboardUser {
  rank: number;
  name: string;
  avatar: string;
  xp: number;
  level: number;
  isCurrentUser?: boolean;
}

interface RewardItem {
  id: string;
  name: string;
  description: string;
  icon: typeof Gift;
  points: number;
  type: 'discount' | 'premium' | 'course' | 'exclusive';
  value: string;
  available: boolean;
  claimed?: boolean;
}

export function GamificationPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'badges' | 'quests' | 'leaderboard' | 'rewards'>(
    'overview'
  );

  // ── API state ───────────────────────────────────────────────────────────
  const [apiStats, setApiStats] = useStateG<GamificationStats | null>(null);
  const [apiBadges, setApiBadges] = useStateG<ApiBadge[]>([]);
  const [apiLeaderboard, setApiLeaderboard] = useStateG<LeaderboardEntry[]>([]);
  const [apiRewards, setApiRewards] = useStateG<Reward[]>([]);
  const [apiLoading, setApiLoading] = useStateG(true);
  const [apiError, setApiError] = useStateG('');

  useEffect(() => {
    Promise.all([
      gamification.stats(),
      gamification.badges(),
      gamification.leaderboard(),
      gamification.rewards(),
    ]).then(([stats, badges, lb, rewards]) => {
      setApiStats(stats);
      setApiBadges(badges);
      setApiLeaderboard(lb);
      setApiRewards(rewards);
      setApiError('');
    }).catch(e => setApiError(e.message || 'Could not load gamification data'))
      .finally(() => setApiLoading(false));
  }, []);

  // Derived userStats from API
  const userStats = {
    level:            apiStats?.level           ?? 1,
    currentXP:        apiStats?.xp              ?? 0,
    nextLevelXP:      apiStats?.xpToNextLevel   ?? 500,
    totalXP:          apiStats?.xp              ?? 0,
    rewardPoints:     apiStats?.xp              ?? 0,
    streak:           apiStats?.streak          ?? 0,
    totalBadges:      apiBadges.length,
    unlockedBadges:   apiBadges.filter(b => b.earned).length,
    rank:             apiStats?.rank            ?? 999,
    completedCourses: apiStats?.completedCourses ?? 0,
    activeQuests: 0,
  };

  // Badges derived from API — map badge id → Lucide icon (server sends emoji icons, not names)
  const badgeIconMap: Record<string, any> = {
    first_login:      Star,
    first_course:     BookOpen,
    quiz_ace:         Trophy,
    streak_7:         Flame,
    streak_30:        Flame,
    assessment_done:  Medal,
    course_complete:  Crown,
    legend:           Sparkles,
  };
  const badges: Badge[] = apiBadges.length > 0
    ? apiBadges.map(b => ({
        id: String(b.id),
        name: b.name,
        description: b.description,
        icon: badgeIconMap[b.id] ?? Award,
        unlocked: b.earned,
        progress: b.progress,
        total: b.total,
        rarity: (b.rarity as Badge['rarity']) || 'common',
      }))
    : [
        { id: '1', name: 'First Steps',    description: 'Complete your first course',         icon: Award,    unlocked: false, rarity: 'common'    },
        { id: '2', name: 'Week Warrior',   description: 'Maintain a 7-day streak',            icon: Flame,    unlocked: false, rarity: 'rare'      },
        { id: '3', name: 'Master Learner', description: 'Complete 10 courses',                icon: Crown,    unlocked: false, rarity: 'epic'      },
        { id: '4', name: 'Speed Demon',    description: 'Complete a course in under 24 hours',icon: Zap,      unlocked: false, rarity: 'epic'      },
      ];

  const quests: Quest[] = [
    {
      id: '1',
      title: 'Daily Learning Goal',
      description: 'Study for 30 minutes today',
      xp: 100,
      progress: 22,
      total: 30,
      completed: false,
      icon: BookOpen,
    },
    {
      id: '2',
      title: 'Quiz Master',
      description: 'Complete 3 quizzes with 80% or higher',
      xp: 250,
      progress: 2,
      total: 3,
      completed: false,
      icon: Target,
    },
    {
      id: '3',
      title: 'Community Helper',
      description: 'Answer 5 questions in the forum',
      xp: 150,
      progress: 3,
      total: 5,
      completed: false,
      icon: MessageSquare,
    },
    {
      id: '4',
      title: 'Streak Champion',
      description: 'Maintain your learning streak',
      xp: 50,
      progress: 7,
      total: 7,
      completed: true,
      icon: Flame,
    },
    {
      id: '5',
      title: 'Course Explorer',
      description: 'Start 2 new courses this week',
      xp: 200,
      progress: 1,
      total: 2,
      completed: false,
      icon: Sparkles,
    },
  ];

  // Leaderboard from API
  const leaderboard: LeaderboardUser[] = apiLeaderboard.length > 0
    ? apiLeaderboard.map(u => ({
        rank: u.rank,
        name: u.name,
        avatar: u.avatarUrl || '🎓',
        xp: u.xp,
        level: u.level,
        isCurrentUser: u.isCurrentUser,
      }))
    : [
        { rank: 1, name: 'Sarah Johnson', avatar: '👩‍💻', xp: 28500, level: 28 },
        { rank: 2, name: 'Mike Chen',     avatar: '👨‍🎓', xp: 26300, level: 26 },
        { rank: 3, name: 'Emma Davis',    avatar: '👩‍🔬', xp: 24800, level: 25 },
        { rank: userStats.rank, name: 'You', avatar: '🎯', xp: userStats.totalXP, level: userStats.level, isCurrentUser: true },
      ];

  const rarityColors = {
    common: 'from-gray-400 to-gray-500',
    rare: 'from-blue-400 to-blue-600',
    epic: 'from-purple-400 to-purple-600',
    legendary: 'from-amber-400 to-amber-600',
  };

  const rarityGlow = {
    common: 'shadow-gray-500/30',
    rare: 'shadow-blue-500/40',
    epic: 'shadow-purple-500/50',
    legendary: 'shadow-amber-500/60',
  };

  // Rewards from API
  const rewardIconMap: Record<string, any> = { Percent, Crown, BookMarked, Gem, Gift, Sparkles };
  const rewards: RewardItem[] = apiRewards.length > 0
    ? apiRewards.map(r => ({
        id: String(r.id),
        name: r.title,
        description: r.description,
        icon: Gift,
        points: r.cost,
        type: (r.category === 'subscription' || r.category === 'certificate' || r.category === 'mentorship'
               ? 'premium' : 'discount') as RewardItem['type'],
        value: r.category,
        available: r.available && userStats.rewardPoints >= r.cost,
        claimed: false,
      }))
    : [
        { id: '1', name: '20% Course Discount', description: '20% off any course', icon: Percent, points: 500,  type: 'discount' as const, value: '20%', available: true,  claimed: false },
        { id: '2', name: '1 Week Premium',       description: 'Premium for 7 days', icon: Crown,   points: 1500, type: 'premium'  as const, value: '1 Week', available: true,  claimed: false },
        { id: '3', name: 'Exclusive Course',     description: 'Free masterclass',   icon: BookMarked, points: 2000, type: 'course' as const, value: 'Free', available: false, claimed: false },
      ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple-50/30 dark:via-purple-950/20 to-background py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600/10 to-amber-600/10 dark:from-purple-500/20 dark:to-amber-500/20 rounded-full mb-6 border border-purple-300/20 dark:border-purple-500/20">
            <Trophy className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <span className="text-sm font-semibold text-purple-700 dark:text-purple-300">
              Achievements & Rewards
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Your Learning </span>
            <span className="bg-gradient-to-r from-purple-600 via-amber-500 to-purple-600 bg-clip-text text-transparent">
              Journey
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Track your progress, unlock achievements, and compete with learners worldwide
          </p>
        </motion.div>

        {/* Stats Overview Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {/* Level Card */}
          <div className="bg-gradient-to-br from-purple-600 to-purple-700 dark:from-purple-700 dark:to-purple-800 text-white rounded-2xl p-6 shadow-xl hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Star className="w-6 h-6" />
              </div>
              <span className="text-3xl font-bold">{userStats.level}</span>
            </div>
            <h3 className="font-semibold mb-2">Current Level</h3>
            <div className="w-full bg-white/20 rounded-full h-2 mb-2">
              <div
                className="bg-white rounded-full h-2 transition-all duration-500"
                style={{ width: `${(userStats.currentXP / userStats.nextLevelXP) * 100}%` }}
              />
            </div>
            <p className="text-xs text-white/80">
              {userStats.currentXP} / {userStats.nextLevelXP} XP
            </p>
          </div>

          {/* Streak Card */}
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 dark:from-amber-600 dark:to-amber-700 text-white rounded-2xl p-6 shadow-xl hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Flame className="w-6 h-6" />
              </div>
              <span className="text-3xl font-bold">{userStats.streak}</span>
            </div>
            <h3 className="font-semibold mb-2">Day Streak</h3>
            <p className="text-sm text-white/90">Keep it up! 🔥</p>
          </div>

          {/* Badges Card */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white rounded-2xl p-6 shadow-xl hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <span className="text-3xl font-bold">
                {userStats.unlockedBadges}/{userStats.totalBadges}
              </span>
            </div>
            <h3 className="font-semibold mb-2">Badges Earned</h3>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div
                className="bg-white rounded-full h-2 transition-all duration-500"
                style={{
                  width: `${(userStats.unlockedBadges / userStats.totalBadges) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Rank Card */}
          <div className="bg-gradient-to-br from-green-600 to-green-700 dark:from-green-700 dark:to-green-800 text-white rounded-2xl p-6 shadow-xl hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <span className="text-3xl font-bold">#{userStats.rank}</span>
            </div>
            <h3 className="font-semibold mb-2">Global Rank</h3>
            <div className="flex items-center gap-1 text-sm">
              <ArrowUp className="w-4 h-4" />
              <span>Moved up 5 spots!</span>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-3 bg-card border-2 border-border rounded-2xl p-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 min-w-[140px] px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === 'overview'
                  ? 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white shadow-lg'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5" />
                Overview
              </span>
            </button>
            <button
              onClick={() => setActiveTab('badges')}
              className={`flex-1 min-w-[140px] px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === 'badges'
                  ? 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white shadow-lg'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Award className="w-5 h-5" />
                Badges
              </span>
            </button>
            <button
              onClick={() => setActiveTab('quests')}
              className={`flex-1 min-w-[140px] px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === 'quests'
                  ? 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white shadow-lg'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Target className="w-5 h-5" />
                Quests
              </span>
            </button>
            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`flex-1 min-w-[140px] px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === 'leaderboard'
                  ? 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white shadow-lg'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Trophy className="w-5 h-5" />
                Leaderboard
              </span>
            </button>
            <button
              onClick={() => setActiveTab('rewards')}
              className={`flex-1 min-w-[140px] px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === 'rewards'
                  ? 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white shadow-lg'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Gift className="w-5 h-5" />
                Rewards
              </span>
            </button>
          </div>
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Recent Achievements */}
              <div className="bg-card border-2 border-border rounded-2xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                  <Trophy className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  Recent Achievements
                </h2>
                <div className="space-y-4">
                  {badges
                    .filter((b) => b.unlocked)
                    .slice(0, 4)
                    .map((badge) => {
                      const Icon = badge.icon;
                      return (
                        <div
                          key={badge.id}
                          className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-amber-50 dark:from-purple-950/30 dark:to-amber-950/30 rounded-xl border border-purple-200/50 dark:border-purple-800/30 hover:scale-105 transition-transform duration-300"
                        >
                          <div
                            className={`w-14 h-14 rounded-xl bg-gradient-to-br ${rarityColors[badge.rarity]} flex items-center justify-center shadow-lg ${rarityGlow[badge.rarity]}`}
                          >
                            <Icon className="w-7 h-7 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{badge.name}</h3>
                            <p className="text-sm text-muted-foreground">{badge.description}</p>
                          </div>
                          <CheckCircle className="w-6 h-6 text-green-500" />
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Active Quests */}
              <div className="bg-card border-2 border-border rounded-2xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                  <Target className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                  Active Quests
                </h2>
                <div className="space-y-4">
                  {quests.slice(0, 4).map((quest) => {
                    const Icon = quest.icon;
                    const progress = (quest.progress / quest.total) * 100;
                    return (
                      <div
                        key={quest.id}
                        className="p-4 bg-muted/50 rounded-xl border border-border hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-300"
                      >
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{quest.title}</h3>
                            <p className="text-xs text-muted-foreground mb-2">
                              {quest.description}
                            </p>
                            <div className="flex items-center gap-2">
                              <div className="flex-1 bg-muted rounded-full h-2">
                                <div
                                  className="bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 rounded-full h-2 transition-all duration-500"
                                  style={{ width: `${progress}%` }}
                                />
                              </div>
                              <span className="text-xs font-semibold text-muted-foreground">
                                {quest.progress}/{quest.total}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-bold text-amber-600 dark:text-amber-400">
                              +{quest.xp} XP
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Badges Tab */}
          {activeTab === 'badges' && (
            <div className="bg-card border-2 border-border rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-foreground mb-6">All Badges</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {badges.map((badge) => {
                  const Icon = badge.icon;
                  const progress = badge.progress && badge.total ? (badge.progress / badge.total) * 100 : 0;
                  return (
                    <motion.div
                      key={badge.id}
                      whileHover={{ scale: 1.05 }}
                      className={`relative p-6 rounded-2xl border-2 transition-all duration-300 ${
                        badge.unlocked
                          ? 'bg-gradient-to-br from-purple-50 to-amber-50 dark:from-purple-950/30 dark:to-amber-950/30 border-purple-300 dark:border-purple-700'
                          : 'bg-muted/30 border-border opacity-60'
                      }`}
                    >
                      {!badge.unlocked && (
                        <div className="absolute top-3 right-3">
                          <Lock className="w-5 h-5 text-muted-foreground" />
                        </div>
                      )}
                      <div className="flex flex-col items-center text-center">
                        <div
                          className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${rarityColors[badge.rarity]} flex items-center justify-center shadow-xl ${rarityGlow[badge.rarity]} mb-4`}
                        >
                          <Icon className="w-10 h-10 text-white" />
                        </div>
                        <h3 className="font-bold text-foreground mb-1">{badge.name}</h3>
                        <p className="text-xs text-muted-foreground mb-3">{badge.description}</p>
                        {!badge.unlocked && badge.progress && badge.total && (
                          <div className="w-full">
                            <div className="w-full bg-muted rounded-full h-2 mb-1">
                              <div
                                className={`bg-gradient-to-r ${rarityColors[badge.rarity]} rounded-full h-2 transition-all duration-500`}
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {badge.progress}/{badge.total}
                            </p>
                          </div>
                        )}
                        <span
                          className={`text-xs font-semibold uppercase mt-2 px-2 py-1 rounded-full ${
                            badge.rarity === 'legendary'
                              ? 'bg-gradient-to-r from-amber-400 to-amber-600 text-white'
                              : badge.rarity === 'epic'
                              ? 'bg-gradient-to-r from-purple-400 to-purple-600 text-white'
                              : badge.rarity === 'rare'
                              ? 'bg-gradient-to-r from-blue-400 to-blue-600 text-white'
                              : 'bg-gray-400 text-white'
                          }`}
                        >
                          {badge.rarity}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quests Tab */}
          {activeTab === 'quests' && (
            <div className="bg-card border-2 border-border rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-foreground mb-6">Daily & Weekly Quests</h2>
              <div className="space-y-4">
                {quests.map((quest) => {
                  const Icon = quest.icon;
                  const progress = (quest.progress / quest.total) * 100;
                  return (
                    <div
                      key={quest.id}
                      className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                        quest.completed
                          ? 'bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-green-300 dark:border-green-700'
                          : 'bg-muted/30 border-border hover:border-purple-300 dark:hover:border-purple-600'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${
                            quest.completed
                              ? 'bg-gradient-to-br from-green-500 to-emerald-600'
                              : 'bg-gradient-to-br from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500'
                          }`}
                        >
                          {quest.completed ? (
                            <CheckCircle className="w-8 h-8 text-white" />
                          ) : (
                            <Icon className="w-8 h-8 text-white" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-xl font-bold text-foreground">{quest.title}</h3>
                              <p className="text-sm text-muted-foreground">{quest.description}</p>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-bold">
                                <Zap className="w-5 h-5" />
                                +{quest.xp} XP
                              </div>
                            </div>
                          </div>
                          {!quest.completed && (
                            <div className="mt-4">
                              <div className="flex items-center gap-3">
                                <div className="flex-1 bg-muted rounded-full h-3">
                                  <div
                                    className="bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 rounded-full h-3 transition-all duration-500"
                                    style={{ width: `${progress}%` }}
                                  />
                                </div>
                                <span className="text-sm font-bold text-foreground min-w-[60px] text-right">
                                  {quest.progress}/{quest.total}
                                </span>
                              </div>
                            </div>
                          )}
                          {quest.completed && (
                            <div className="mt-3 flex items-center gap-2 text-green-600 dark:text-green-400 font-semibold">
                              <Gift className="w-5 h-5" />
                              <span>Quest Completed! Reward claimed</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Leaderboard Tab */}
          {activeTab === 'leaderboard' && (
            <div className="bg-card border-2 border-border rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                <Trophy className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                Global Leaderboard
              </h2>
              <div className="space-y-3">
                {leaderboard.map((user, index) => (
                  <div
                    key={user.rank}
                    className={`p-5 rounded-xl transition-all duration-300 ${
                      user.isCurrentUser
                        ? 'bg-gradient-to-r from-purple-600/20 to-amber-600/20 dark:from-purple-500/30 dark:to-amber-500/30 border-2 border-purple-400 dark:border-purple-500 scale-105'
                        : index < 3
                        ? 'bg-gradient-to-r from-amber-50 to-amber-100 dark:from-amber-950/30 dark:to-amber-900/30 border-2 border-amber-300 dark:border-amber-700'
                        : 'bg-muted/50 border border-border hover:border-purple-300 dark:hover:border-purple-600'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Rank */}
                      <div className="min-w-[50px] text-center">
                        {index < 3 ? (
                          <div
                            className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white shadow-lg ${
                              index === 0
                                ? 'bg-gradient-to-br from-amber-400 to-amber-600'
                                : index === 1
                                ? 'bg-gradient-to-br from-gray-300 to-gray-500'
                                : 'bg-gradient-to-br from-amber-700 to-amber-900'
                            }`}
                          >
                            {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                          </div>
                        ) : (
                          <span className="text-2xl font-bold text-muted-foreground">
                            #{user.rank}
                          </span>
                        )}
                      </div>

                      {/* Avatar */}
                      <div className="text-4xl">{user.avatar}</div>

                      {/* User Info */}
                      <div className="flex-1">
                        <h3 className="font-bold text-foreground text-lg">
                          {user.name}
                          {user.isCurrentUser && (
                            <span className="ml-2 text-xs px-2 py-1 bg-purple-600 text-white rounded-full">
                              YOU
                            </span>
                          )}
                        </h3>
                        <p className="text-sm text-muted-foreground">Level {user.level}</p>
                      </div>

                      {/* XP */}
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-purple-600 dark:text-purple-400 font-bold">
                          <Zap className="w-5 h-5" />
                          <span>{user.xp.toLocaleString()} XP</span>
                        </div>
                      </div>

                      {/* Medal for top 3 */}
                      {index < 3 && <Medal className="w-6 h-6 text-amber-500" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rewards Tab */}
          {activeTab === 'rewards' && (
            <div>
              {/* Rewards Points Banner */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 dark:from-purple-800 dark:via-purple-900 dark:to-indigo-950 text-white rounded-2xl p-8 mb-8 shadow-2xl border-2 border-purple-400/30"
              >
                <div className="flex items-center justify-between flex-wrap gap-6">
                  <div>
                    <h3 className="text-sm font-semibold text-white/80 mb-2">Your Reward Points</h3>
                    <div className="flex items-baseline gap-3">
                      <span className="text-5xl font-bold">{userStats.rewardPoints.toLocaleString()}</span>
                      <Gem className="w-10 h-10 text-amber-300" />
                    </div>
                    <p className="text-white/70 mt-2 text-sm">
                      Earn points by completing quests and achievements!
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-4 text-center">
                      <ShoppingBag className="w-6 h-6 mx-auto mb-2 text-amber-300" />
                      <p className="text-xs text-white/70 mb-1">Total Rewards</p>
                      <p className="text-xl font-bold">{rewards.length}</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-4 text-center">
                      <Unlock className="w-6 h-6 mx-auto mb-2 text-green-300" />
                      <p className="text-xs text-white/70 mb-1">Available</p>
                      <p className="text-xl font-bold">{rewards.filter(r => r.available).length}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Rewards Store */}
              <div className="bg-card border-2 border-border rounded-2xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                  <Gift className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                  Rewards Store
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {rewards.map((reward) => {
                    const Icon = reward.icon;
                    const canAfford = userStats.rewardPoints >= reward.points;
                    return (
                      <motion.div
                        key={reward.id}
                        whileHover={{ scale: 1.05 }}
                        className={`relative p-6 rounded-2xl border-2 transition-all duration-300 ${
                          reward.available && canAfford
                            ? 'bg-gradient-to-br from-purple-50 to-amber-50 dark:from-purple-950/30 dark:to-amber-950/30 border-purple-300 dark:border-purple-700 cursor-pointer hover:shadow-xl hover:shadow-purple-500/20'
                            : reward.available
                            ? 'bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950/30 dark:to-gray-900/30 border-gray-300 dark:border-gray-700 opacity-75'
                            : 'bg-muted/30 border-border opacity-50'
                        }`}
                      >
                        {/* Locked Icon */}
                        {!reward.available && (
                          <div className="absolute top-3 right-3 bg-red-500 rounded-full p-1">
                            <Lock className="w-4 h-4 text-white" />
                          </div>
                        )}

                        {/* Discount Badge */}
                        {reward.type === 'discount' && (
                          <div className="absolute -top-3 -right-3 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                            {reward.value} OFF
                          </div>
                        )}

                        {/* Premium Badge */}
                        {reward.type === 'premium' && (
                          <div className="absolute -top-3 -right-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                            <Crown className="w-3 h-3" />
                            PREMIUM
                          </div>
                        )}

                        <div className="flex flex-col items-center text-center">
                          {/* Icon */}
                          <div
                            className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-xl mb-4 ${
                              reward.type === 'discount'
                                ? 'bg-gradient-to-br from-orange-400 to-red-600'
                                : reward.type === 'premium'
                                ? 'bg-gradient-to-br from-purple-500 to-indigo-600'
                                : reward.type === 'course'
                                ? 'bg-gradient-to-br from-blue-500 to-cyan-600'
                                : 'bg-gradient-to-br from-amber-400 to-amber-600'
                            }`}
                          >
                            <Icon className="w-10 h-10 text-white" />
                          </div>

                          {/* Title & Description */}
                          <h3 className="font-bold text-foreground mb-1 text-sm">{reward.name}</h3>
                          <p className="text-xs text-muted-foreground mb-4 h-8">{reward.description}</p>

                          {/* Points Cost */}
                          <div className="flex items-center gap-2 mb-4">
                            <Gem className={`w-5 h-5 ${canAfford ? 'text-amber-500' : 'text-gray-400'}`} />
                            <span
                              className={`text-lg font-bold ${
                                canAfford ? 'text-foreground' : 'text-red-500'
                              }`}
                            >
                              {reward.points.toLocaleString()}
                            </span>
                          </div>

                          {/* Action Button */}
                          <button
                            disabled={!reward.available || !canAfford}
                            className={`w-full py-2.5 rounded-xl font-semibold transition-all duration-300 text-sm ${
                              reward.available && canAfford
                                ? 'bg-gradient-to-r from-purple-600 to-amber-600 dark:from-purple-500 dark:to-amber-500 text-white hover:shadow-lg hover:scale-105'
                                : 'bg-muted text-muted-foreground cursor-not-allowed'
                            }`}
                          >
                            {!reward.available
                              ? 'Locked'
                              : !canAfford
                              ? 'Not Enough Points'
                              : reward.claimed
                              ? 'Claimed'
                              : 'Redeem Now'}
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Info Section */}
                <div className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-amber-50 dark:from-purple-950/20 dark:to-amber-950/20 rounded-xl border border-purple-200 dark:border-purple-800/30">
                  <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    How to Earn More Points
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Complete daily and weekly quests to earn XP and bonus points</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Unlock achievements and badges for special point rewards</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Maintain your learning streak for daily point bonuses</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Help community members and climb the leaderboard</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
