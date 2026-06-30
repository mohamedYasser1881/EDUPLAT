import { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpenCheck, ChevronRight, Loader2, AlertCircle,
  CheckCircle2, XCircle, ArrowLeft, RotateCcw, BarChart3,
} from 'lucide-react';
import { quiz, type QuizQuestion, type QuizSummary } from '../../lib/api';

const LABELS = ['A', 'B', 'C', 'D'];
const N_OPTIONS = [5, 10, 15, 20];

type Phase = 'setup' | 'quiz' | 'feedback' | 'summary';

interface FeedbackState { correct: boolean; explanation: string; correctAnswer: string; selected: string; nextQuestion?: QuizQuestion; nextNumber?: number; }

/* ── Summary ── */
function QuizSummaryView({ summary, onRetry, onAssess }: { summary: QuizSummary; onRetry: () => void; onAssess: () => void }) {
  const pct = Math.round(summary.score_pct);
  const color = pct >= 70 ? 'text-green-500' : pct >= 40 ? 'text-amber-500' : 'text-red-500';
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 mb-4">
          <BarChart3 size={32} className="text-amber-500" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-1">Quiz Complete!</h2>
        <p className="text-muted-foreground">{summary.topic}</p>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 text-center">
        <div className={`text-6xl font-black mb-2 ${color}`}>{pct}%</div>
        <div className="text-muted-foreground text-sm">{summary.correct} / {summary.total_questions} correct</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {summary.strong_concepts.length > 0 && (
          <div className="bg-card border border-border rounded-xl p-4">
            <h4 className="text-sm font-semibold text-green-600 dark:text-green-400 mb-2 flex items-center gap-1.5"><CheckCircle2 size={13} /> Strong</h4>
            {summary.strong_concepts.map(c => <div key={c} className="text-xs text-muted-foreground py-1.5 border-b border-border last:border-0">{c}</div>)}
          </div>
        )}
        {summary.weak_concepts.length > 0 && (
          <div className="bg-card border border-border rounded-xl p-4">
            <h4 className="text-sm font-semibold text-red-500 mb-2 flex items-center gap-1.5"><XCircle size={13} /> Needs work</h4>
            {summary.weak_concepts.map(c => <div key={c} className="text-xs text-muted-foreground py-1.5 border-b border-border last:border-0">{c}</div>)}
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <button onClick={onRetry} className="flex-1 py-3 rounded-xl border border-border text-sm font-medium flex items-center justify-center gap-2 hover:bg-muted/50 transition-colors">
          <RotateCcw size={15} /> Try Again
        </button>
        <button onClick={onAssess} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-amber-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-md shadow-purple-500/20">
          Full Assessment
        </button>
      </div>
    </motion.div>
  );
}

/* ── Main ── */
export function SelfQuizPage() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>('setup');
  const [track, setTrack] = useState('');
  const [topic, setTopic] = useState('');
  const [nQ, setNQ] = useState(5);
  const [sessionId, setSessionId] = useState('');
  const [currentQ, setCurrentQ] = useState<QuizQuestion | null>(null);
  const [qNum, setQNum] = useState(1);
  const [total, setTotal] = useState(5);
  const [selected, setSelected] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [summary, setSummary] = useState<QuizSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const startQuiz = async () => {
    if (!track || !topic) return;
    setLoading(true); setError('');
    try {
      const res = await quiz.start(track, topic, nQ);
      setSessionId(res.session_id); setCurrentQ(res.question);
      setQNum(res.question_number); setTotal(res.total_questions);
      setPhase('quiz');
    } catch (e: any) { setError(e.message || 'Failed to start quiz. Is the AI backend running?'); }
    finally { setLoading(false); }
  };

  const submitAnswer = async (option: string) => {
    if (loading || !sessionId) return;
    setSelected(option); setLoading(true); setError('');
    try {
      const res = await quiz.answer(sessionId, option);
      const fb: FeedbackState = {
        correct: res.correct, explanation: res.explanation,
        correctAnswer: res.correct_answer, selected: option,
        nextQuestion: res.question, nextNumber: res.question_number,
      };
      setFeedback(fb);
      if (res.done && res.summary) { setSummary(res.summary); setPhase('feedback'); }
      else { setPhase('feedback'); }
    } catch (e: any) { setError(e.message || 'Failed to submit.'); setSelected(''); }
    finally { setLoading(false); }
  };

  const nextQuestion = () => {
    if (!feedback?.nextQuestion) { setSummary(null); setPhase('summary'); return; }
    setCurrentQ(feedback.nextQuestion);
    setQNum(feedback.nextNumber ?? qNum + 1);
    setSelected(''); setFeedback(null); setPhase('quiz');
  };

  const afterFeedbackAction = () => {
    if (summary) { setPhase('summary'); }
    else { nextQuestion(); }
  };

  const reset = () => {
    setPhase('setup'); setTrack(''); setTopic(''); setSessionId('');
    setCurrentQ(null); setSelected(''); setFeedback(null); setSummary(null); setError('');
  };


  if (phase === 'summary' && summary) return (
    <div className="min-h-screen bg-background py-10 px-4 max-w-2xl mx-auto">
      <button onClick={() => navigate('/agent')} className="flex items-center gap-1.5 text-muted-foreground text-sm mb-8 hover:text-foreground transition-colors">
        <ArrowLeft size={15} /> Back to AI Agent
      </button>
      <QuizSummaryView summary={summary} onRetry={reset} onAssess={() => navigate('/agent/assessment')} />
    </div>
  );

  return (
    <div className="min-h-screen bg-background py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <button onClick={() => navigate('/agent')} className="flex items-center gap-1.5 text-muted-foreground text-sm mb-8 hover:text-foreground transition-colors">
          <ArrowLeft size={15} /> Back to AI Agent
        </button>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-amber-400 flex items-center justify-center shadow-md shadow-amber-500/30">
            <BookOpenCheck size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Self-Quiz</h1>
            <p className="text-sm text-muted-foreground">AI-generated multiple choice</p>
          </div>
        </div>

        <AnimatePresence mode="wait">

          {/* ══ SETUP ══ */}
          {phase === 'setup' && (
            <motion.div key="setup" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-foreground mb-1">Track</h3>
                <p className="text-xs text-muted-foreground mb-3">What subject do you want to be quizzed on?</p>
                <input
                  type="text"
                  value={track}
                  onChange={e => setTrack(e.target.value)}
                  placeholder="e.g. Machine Learning, Web Development…"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/20 transition-all"
                />
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-foreground mb-1">Topic</h3>
                <p className="text-xs text-muted-foreground mb-3">Specific topic within that track</p>
                <input
                  type="text"
                  value={topic}
                  onChange={e => setTopic(e.target.value)}
                  placeholder="e.g. Neural Networks, React Hooks, SQL…"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/20 transition-all"
                />
              </div>

              {topic && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="bg-card border border-border rounded-2xl p-6">
                  <h3 className="text-sm font-semibold text-foreground mb-3">Number of questions</h3>
                  <div className="flex gap-2">
                    {N_OPTIONS.map(n => (
                      <button key={n} onClick={() => setNQ(n)}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${nQ === n ? 'bg-amber-500/10 border-amber-500/40 text-amber-600 dark:text-amber-400' : 'border-border text-muted-foreground hover:border-amber-500/30'}`}>
                        {n}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {error && (
                <div className="flex items-start gap-2.5 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}
                </div>
              )}

              <button onClick={startQuiz} disabled={!track || !topic || loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-amber-500 text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity shadow-md shadow-purple-500/20">
                {loading ? <><Loader2 size={16} className="animate-spin" /> Generating…</> : <>Start Quiz <ChevronRight size={16} /></>}
              </button>
            </motion.div>
          )}

          {/* ══ QUIZ / FEEDBACK ══ */}
          {(phase === 'quiz' || phase === 'feedback') && currentQ && (
            <motion.div key="quiz" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">

              {/* Progress */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-600 to-amber-500 rounded-full transition-all duration-500"
                    style={{ width: `${((qNum - 1) / total) * 100}%` }} />
                </div>
                <span className="text-xs text-muted-foreground shrink-0 font-medium">{qNum}/{total}</span>
              </div>

              <div className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs inline-block">
                {currentQ.concept_name}
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <p className="text-foreground text-[15px] leading-relaxed">{currentQ.question}</p>
              </div>

              <div className="space-y-2">
                {(Array.isArray(currentQ.options) ? currentQ.options : []).map((opt, i) => {
                  const label = LABELS[i];
                  const isSel = selected === label;
                  const isCorrect = feedback?.correctAnswer === label;
                  const isWrong = isSel && !feedback?.correct;
                  return (
                    <button key={label}
                      onClick={() => phase === 'quiz' && submitAnswer(label)}
                      disabled={phase === 'feedback' || loading}
                      className={`w-full flex items-center gap-3 p-4 rounded-xl text-sm text-left border transition-all disabled:cursor-not-allowed ${
                        isCorrect && phase === 'feedback'
                          ? 'bg-green-500/10 border-green-500/40 text-green-600 dark:text-green-400'
                          : isWrong
                          ? 'bg-destructive/10 border-destructive/30 text-destructive'
                          : isSel
                          ? 'bg-amber-500/10 border-amber-500/40 text-amber-600'
                          : 'border-border text-foreground hover:border-purple-500/30 hover:bg-purple-500/5'
                      }`}
                    >
                      <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                        isCorrect && phase === 'feedback' ? 'bg-green-500/20'
                        : isWrong ? 'bg-destructive/20'
                        : 'bg-muted'
                      }`}>{label}</span>
                      <span className="flex-1">{opt}</span>
                      {isCorrect && phase === 'feedback' && <CheckCircle2 size={16} className="text-green-500 shrink-0" />}
                      {isWrong && <XCircle size={16} className="text-destructive shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {loading && (
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground py-2">
                  <Loader2 size={14} className="animate-spin" /> Checking…
                </div>
              )}
              {error && (
                <div className="flex items-start gap-2.5 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}
                </div>
              )}

              {phase === 'feedback' && feedback && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <div className={`p-4 rounded-xl border text-sm leading-relaxed mb-4 ${
                    feedback.correct
                      ? 'bg-green-500/10 border-green-500/20 text-green-700 dark:text-green-300'
                      : 'bg-destructive/10 border-destructive/20 text-destructive'
                  }`}>
                    <div className="font-semibold mb-1 flex items-center gap-1.5">
                      {feedback.correct ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                      {feedback.correct ? 'Correct!' : `Incorrect — Answer was: ${feedback.correctAnswer}`}
                    </div>
                    {feedback.explanation}
                  </div>
                  <button
                    onClick={afterFeedbackAction}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-amber-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-md shadow-purple-500/20"
                  >
                    {summary ? 'View Results' : 'Next Question →'}
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
