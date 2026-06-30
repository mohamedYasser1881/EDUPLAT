import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Brain, BookOpenCheck, MessageCircle, ArrowRight, Zap, Target, Sparkles, BarChart3 } from 'lucide-react';

const MODES = [
  {
    id: 'assessment',
    title: 'AI Assessment',
    subtitle: 'Adaptive knowledge mapping',
    description:
      'Answer open-ended questions while the AI builds a Bayesian model of your knowledge. Get a fully personalized roadmap at the end.',
    icon: Brain,
    gradient: 'from-purple-600 to-purple-400',
    glowColor: 'shadow-purple-500/30',
    accent: 'text-purple-500 dark:text-purple-400',
    pillBg: 'bg-purple-500/10 border-purple-500/20 text-purple-600 dark:text-purple-400',
    path: '/agent/assessment',
    stats: ['~10–15 adaptive questions', 'Personalized roadmap', 'Concept-level scoring'],
  },
  {
    id: 'quiz',
    title: 'Self-Quiz',
    subtitle: 'AI-generated MCQs',
    description:
      'Test yourself with AI-generated multiple-choice questions on any topic. Get instant explanations and a detailed weak-spot summary.',
    icon: BookOpenCheck,
    gradient: 'from-amber-500 to-amber-400',
    glowColor: 'shadow-amber-500/30',
    accent: 'text-amber-600 dark:text-amber-400',
    pillBg: 'bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400',
    path: '/agent/quiz',
    stats: ['5–20 questions', 'Instant feedback', 'Weak-spot analysis'],
  },
  {
    id: 'qa',
    title: 'Ask the Mentor',
    subtitle: 'Socratic AI tutor',
    description:
      'Ask anything about your track. The AI mentor explains concepts with depth, examples, and guided questions — up to 20 questions per session.',
    icon: MessageCircle,
    gradient: 'from-purple-600 to-amber-500',
    glowColor: 'shadow-purple-500/20',
    accent: 'text-purple-500 dark:text-purple-400',
    pillBg: 'bg-purple-500/10 border-purple-500/20 text-purple-600 dark:text-purple-400',
    path: '/agent/qa',
    stats: ['20 questions/session', 'Deep explanations', 'Concept-aware chat'],
  },
];

export function AgentPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-5xl mx-auto">

        {/* ── Hero ── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 text-sm font-medium mb-5">
            <Sparkles size={14} />
            Powered by GPT-4.1 &amp; Claude Sonnet
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Your{' '}
            <span className="bg-gradient-to-r from-purple-600 to-amber-500 bg-clip-text text-transparent">
              AI Learning Agent
            </span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Choose a mode. The AI adapts to your exact level and teaches you precisely what you need.
          </p>
        </motion.div>

        {/* ── Mode Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MODES.map((mode, i) => {
            const Icon = mode.icon;
            return (
              <motion.div
                key={mode.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ y: -5, scale: 1.01 }}
                onClick={() => navigate(mode.path)}
                className={`
                  relative cursor-pointer rounded-2xl border border-border bg-card
                  shadow-lg ${mode.glowColor} hover:shadow-xl transition-all duration-300
                  overflow-hidden flex flex-col
                `}
              >
                {/* Top gradient bar */}
                <div className={`h-1 w-full bg-gradient-to-r ${mode.gradient}`} />

                <div className="p-6 flex flex-col flex-1">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${mode.gradient} flex items-center justify-center mb-5 shadow-md`}>
                    <Icon size={22} className="text-white" />
                  </div>

                  <h2 className="text-xl font-bold text-foreground mb-1">{mode.title}</h2>
                  <p className={`text-sm font-medium ${mode.accent} mb-3`}>{mode.subtitle}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                    {mode.description}
                  </p>

                  {/* Stat pills */}
                  <div className="flex flex-col gap-1.5 mb-6">
                    {mode.stats.map((s) => (
                      <div key={s} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Target size={11} className={mode.accent} />
                        {s}
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <button
                    className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r ${mode.gradient} text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm`}
                  >
                    Start <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Bottom row ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground"
        >
          <span className="flex items-center gap-2">
            <BarChart3 size={15} className="text-purple-500" />
            Bayesian knowledge modeling
          </span>
          <span className="flex items-center gap-2">
            <Zap size={15} className="text-amber-500" />
            Real-time AI generation
          </span>
          <span className="flex items-center gap-2">
            <Target size={15} className="text-purple-500" />
            Adaptive difficulty
          </span>
        </motion.div>
      </div>
    </div>
  );
}
