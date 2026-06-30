import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain, ChevronRight, Loader2, AlertCircle, CheckCircle2,
  Map, ArrowLeft, Send, HelpCircle, Target, Sparkles, BookOpen,
} from 'lucide-react';
import { assessment, type AssessmentStartResponse, type RoadmapData } from '../../lib/api';

const GOALS = ['Get a job', 'Build projects', 'Pass exams', 'Research', 'Freelancing'];

type Phase = 'setup' | 'topics' | 'questioning' | 'roadmap';

interface KGTopic {
  id: string; name: string; concept_count: number; levels_available: string[];
}

/* ─── Safe string helper ─────────────────────────────────────── */
const s = (v: unknown): string =>
  typeof v === 'string' ? v : typeof v === 'number' ? String(v) : v ? JSON.stringify(v) : '';

/* ─── Gamified Roadmap Node ───────────────────────────────────── */
function RoadmapNode({ node }: { node: { id: number; label: string; status: 'done'|'weak'|'locked'; progress: number } }) {
  const C = {
    done:   { ring: '#22c55e', bg: '#14532d22', text: '#4ade80', label: 'Mastered'   },
    weak:   { ring: '#f97316', bg: '#43140722', text: '#fb923c', label: 'Needs Work' },
    locked: { ring: '#334155', bg: '#1e293b',   text: '#64748b', label: 'Locked'     },
  }[node.status];
  const Icon = node.status === 'done' ? CheckCircle2 : node.status === 'weak' ? AlertCircle : HelpCircle;
  return (
    <div className="flex flex-col items-center gap-2" style={{ minWidth: 110 }}>
      <div className="relative flex items-center justify-center rounded-full font-bold text-lg"
        style={{ width: 64, height: 64, background: C.bg, border: `3px solid ${C.ring}`, boxShadow: `0 0 14px ${C.ring}44`, color: C.text }}>
        {node.status === 'locked' ? <HelpCircle size={20} style={{ color: C.text }} /> : node.id}
        <div className="absolute -top-1 -right-1 rounded-full flex items-center justify-center"
          style={{ width: 20, height: 20, background: '#0f172a', border: `2px solid ${C.ring}` }}>
          <Icon size={11} style={{ color: C.ring }} />
        </div>
      </div>
      <div className="rounded-xl px-2 py-2 text-center w-full" style={{ background: '#1e293b', border: `1px solid ${C.ring}33` }}>
        <div className="text-[10px] font-medium mb-0.5" style={{ color: C.text }}>{C.label}</div>
        <div className="text-[11px] font-semibold text-slate-200 leading-tight">{node.label}</div>
        <div className="mt-1.5 h-1 rounded-full bg-slate-700 overflow-hidden">
          <div className="h-full rounded-full" style={{ width: `${node.progress}%`, background: C.ring }} />
        </div>
        <div className="text-[9px] mt-0.5" style={{ color: C.text }}>{node.progress}%</div>
      </div>
    </div>
  );
}

/* ─── Roadmap result view ─────────────────────────────────────── */
function RoadmapView({ roadmap, track, onRestart }: { roadmap: RoadmapData; track: string; onRestart: () => void }) {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem('eduplat_last_roadmap', JSON.stringify(roadmap));
  }, [roadmap]);

  const strongArr = roadmap.strong_topics ?? [];
  const weakArr   = roadmap.weak_topics   ?? [];
  let order = roadmap.recommended_order ?? [];
  if (order.length === 0) {
    const seen = new Set<string>();
    [...strongArr, ...weakArr].forEach(t => { if (t && !seen.has(t)) { seen.add(t); order.push(t); } });
  }
  const strong = new Set(strongArr);
  const weak   = new Set(weakArr);
  const nodes  = order.map((topic, i) => ({
    id: i + 1, label: s(topic),
    status: (strong.has(topic) ? 'done' : weak.has(topic) ? 'weak' : 'locked') as 'done'|'weak'|'locked',
    progress: strong.has(topic) ? 80 + Math.floor(Math.random()*18)
            : weak.has(topic)   ? 20 + Math.floor(Math.random()*40) : 0,
  }));

  const rows: typeof nodes[] = [];
  for (let i = 0; i < nodes.length; i += 4) rows.push(nodes.slice(i, i + 4));

  const done = nodes.filter(n => n.status === 'done').length;
  const weakCount = nodes.filter(n => n.status === 'weak').length;
  const pct = nodes.length ? Math.round((done / nodes.length) * 100) : 0;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-500/10 border border-green-500/30 mb-3">
          <CheckCircle2 size={28} className="text-green-500" />
        </div>
        <h2 className="text-xl font-bold text-foreground mb-1">Assessment Complete!</h2>
        <p className="text-sm text-muted-foreground">
          Your personalized roadmap for <span className="text-purple-500 font-semibold">{track}</span>
        </p>
      </div>

      <div className="bg-card border border-border rounded-2xl p-4">
        <p className="text-sm text-foreground leading-relaxed mb-4">{s(roadmap.summary)}</p>
        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { label: 'Mastered',   value: done,      color: '#22c55e' },
            { label: 'Needs Work', value: weakCount,  color: '#f97316' },
            { label: 'Weeks',      value: roadmap.timeline_weeks, color: '#a855f7' },
            { label: 'hrs/day',    value: roadmap.daily_hours,    color: '#f59e0b' },
          ].map(stat => (
            <div key={stat.label} className="rounded-xl py-2 px-1" style={{ background: '#1e293b' }}>
              <div className="text-lg font-bold" style={{ color: stat.color }}>{s(stat.value)}</div>
              <div className="text-[10px] text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl p-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-foreground font-medium">Overall Progress</span>
          <span className="text-purple-400 font-bold">{pct}%</span>
        </div>
        <div className="h-2 rounded-full bg-muted overflow-hidden">
          <div className="h-full rounded-full" style={{ width: `${pct}%`, background: 'linear-gradient(90deg,#22c55e,#a855f7,#f97316)' }} />
        </div>
      </div>

      <div className="rounded-2xl p-4" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
        <h4 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
          <Target size={14} className="text-purple-400" /> Learning Path
        </h4>
        <div className="space-y-4">
          {rows.map((row, ri) => (
            <div key={ri}>
              <div className="flex items-start gap-2 flex-wrap justify-center">
                {(ri % 2 === 0 ? row.slice().reverse() : row).map((node, i, arr) => (
                  <div key={node.id} className="flex items-center gap-1">
                    <RoadmapNode node={node} />
                    {i < arr.length - 1 && (
                      <div className="flex gap-0.5 items-center px-0.5">
                        {[...Array(5)].map((_, j) => (
                          <div key={j} className="w-1.5 h-1.5 rounded-full" style={{ background: j % 2 === 0 ? '#334155' : '#475569' }} />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {ri < rows.length - 1 && (
                <div className="flex justify-end pr-8 my-1">
                  <div className="w-0.5 h-6 rounded" style={{ background: '#334155' }} />
                </div>
              )}
            </div>
          ))}
          <div className="flex justify-start pl-8 mt-2">
            <div className="rounded-full flex items-center justify-center" style={{ width: 48, height: 48, background: '#fef08a11', border: '2px solid #eab308' }}>
              <Target size={20} style={{ color: '#eab308' }} />
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={onRestart} className="flex-1 py-3 rounded-xl border border-border text-foreground text-sm font-medium hover:bg-muted/50 transition-colors">
          New Assessment
        </button>
        <button onClick={() => navigate('/ai-roadmap')}
          className="flex-1 py-3 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-md shadow-purple-500/20"
          style={{ background: 'linear-gradient(90deg,#7c3aed,#f59e0b)' }}>
          <Map size={14} /> Full Roadmap
        </button>
      </div>
    </motion.div>
  );
}

/* ─── Main page ───────────────────────────────────────────────── */
export function AssessmentPage() {
  const navigate = useNavigate();
  const [phase, setPhase]                   = useState<Phase>('setup');
  const [track, setTrack]                   = useState('');
  const [goals, setGoals]                   = useState<string[]>([]);
  const [kgTopics, setKgTopics]             = useState<KGTopic[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [sessionId, setSessionId]           = useState('');
  const [current, setCurrent]               = useState<AssessmentStartResponse | null>(null);
  const [answer, setAnswer]                 = useState('');
  const [explanation, setExplanation]       = useState('');
  const [showExplanation, setShowExplanation] = useState(false);
  const [loading, setLoading]               = useState(false);
  const [error, setError]                   = useState('');
  const [roadmap, setRoadmap]               = useState<RoadmapData | null>(null);
  const answerRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { if (phase === 'questioning') answerRef.current?.focus(); }, [phase, current]);

  const studentId = () => {
    let id = localStorage.getItem('eduplat_student_id');
    if (!id) { id = `s_${Date.now()}`; localStorage.setItem('eduplat_student_id', id); }
    return id;
  };

  /* Step 1 → 2: load KG topics for the entered track */
  const loadTopics = async () => {
    if (!track.trim()) return;
    setLoading(true); setError('');
    try {
      const res = await assessment.topics(track.trim(), goals.length ? goals : undefined);
      const list: KGTopic[] = Object.values(res.topics ?? {});
      setKgTopics(list);
      setSelectedTopics(list.map(t => t.id)); // all selected by default
      setPhase('topics');
    } catch (e: any) {
      setError(e.message || 'Failed to load topics. Is the AI backend running?');
    } finally { setLoading(false); }
  };

  /* Step 2 → 3: start assessment with selected topics */
  const startAssessment = async () => {
    setLoading(true); setError('');
    try {
      const res = await assessment.start(studentId(), track.trim(), selectedTopics, goals.length ? goals : undefined);
      setSessionId(res.session_id); setCurrent(res); setPhase('questioning');
    } catch (e: any) {
      setError(e.message || 'Failed to start assessment.');
    } finally { setLoading(false); }
  };

  /* Step 3: submit answer, agent decides when done */
  const submitAnswer = async () => {
    if (!answer.trim() || !sessionId) return;
    setLoading(true); setError('');
    try {
      const res = await assessment.next(sessionId, answer.trim(), explanation.trim() || undefined);
      setAnswer(''); setExplanation(''); setShowExplanation(false);
      if (res.done && res.roadmap) {
        setRoadmap(res.roadmap); setPhase('roadmap');
      } else if (!res.done && res.question) {
        setCurrent({
          ...current!,
          question:        s(res.question),
          question_number: res.question_number!,
          topic:           s(res.topic),
          concept:         s(res.concept),
          question_type:   s(res.question_type),
        });
      }
    } catch (e: any) { setError(e.message || 'Failed to submit answer.'); }
    finally { setLoading(false); }
  };

  const reset = () => {
    setPhase('setup'); setTrack(''); setGoals([]); setKgTopics([]);
    setSelectedTopics([]); setSessionId(''); setCurrent(null);
    setAnswer(''); setExplanation(''); setError(''); setRoadmap(null);
  };

  const toggleTopic = (id: string) =>
    setSelectedTopics(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  return (
    <div className="min-h-screen bg-background py-10 px-4">
      <div className="max-w-2xl mx-auto">

        <button onClick={() => navigate('/agent')}
          className="flex items-center gap-1.5 text-muted-foreground text-sm mb-8 hover:text-foreground transition-colors">
          <ArrowLeft size={15} /> Back to AI Agent
        </button>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-600 to-purple-400 flex items-center justify-center shadow-md shadow-purple-500/30">
            <Brain size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">AI Assessment</h1>
            <p className="text-sm text-muted-foreground">Adaptive knowledge evaluation — agent decides when you're done</p>
          </div>
        </div>

        <AnimatePresence mode="wait">

          {/* ══ ROADMAP ══ */}
          {phase === 'roadmap' && roadmap && (
            <motion.div key="roadmap" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <RoadmapView roadmap={roadmap} track={track} onRestart={reset} />
            </motion.div>
          )}

          {/* ══ SETUP ══ */}
          {phase === 'setup' && (
            <motion.div key="setup" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">

              <div className="bg-card border border-border rounded-2xl p-6">
                <h2 className="text-base font-semibold text-foreground mb-1">What do you want to learn?</h2>
                <p className="text-xs text-muted-foreground mb-4">Type a track or skill — the AI will build a knowledge graph for it</p>
                <input
                  type="text"
                  value={track}
                  onChange={e => setTrack(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && track.trim()) loadTopics(); }}
                  placeholder="e.g. Machine Learning, Python, React, Cybersecurity…"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/20 transition-all"
                />
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <h2 className="text-base font-semibold text-foreground mb-1">
                  Your goals <span className="text-muted-foreground font-normal text-sm">(optional)</span>
                </h2>
                <p className="text-xs text-muted-foreground mb-4">Helps the AI tailor questions to what matters most</p>
                <div className="flex flex-wrap gap-2">
                  {GOALS.map(g => (
                    <button key={g} onClick={() => setGoals(prev => prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g])}
                      className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                        goals.includes(g)
                          ? 'bg-amber-500/10 border-amber-500/40 text-amber-600 dark:text-amber-400'
                          : 'border-border text-muted-foreground hover:border-amber-500/30'
                      }`}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div className="flex items-start gap-2.5 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}
                </div>
              )}

              <button onClick={loadTopics} disabled={!track.trim() || loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-amber-500 text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity shadow-md shadow-purple-500/20">
                {loading ? <><Loader2 size={16} className="animate-spin" /> Loading topics…</> : <>Load Knowledge Topics <ChevronRight size={16} /></>}
              </button>
            </motion.div>
          )}

          {/* ══ TOPICS ══ */}
          {phase === 'topics' && (
            <motion.div key="topics" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">

              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center justify-between mb-1">
                  <h2 className="text-base font-semibold text-foreground">Select topics to assess</h2>
                  <span className="text-xs text-muted-foreground">{selectedTopics.length}/{kgTopics.length} selected</span>
                </div>
                <p className="text-xs text-muted-foreground mb-4">
                  The AI will ask questions across your selected topics. Unselect any you already know well.
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {kgTopics.map(t => {
                    const sel = selectedTopics.includes(t.id);
                    return (
                      <button key={t.id} onClick={() => toggleTopic(t.id)}
                        className={`flex items-center justify-between w-full px-4 py-3 rounded-xl border text-left transition-all ${
                          sel
                            ? 'bg-purple-500/10 border-purple-500/40 text-foreground'
                            : 'border-border text-muted-foreground hover:border-border/80'
                        }`}>
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${sel ? 'bg-purple-600 border-purple-600' : 'border-border'}`}>
                            {sel && <CheckCircle2 size={10} className="text-white" />}
                          </div>
                          <div>
                            <div className="text-sm font-medium">{t.name}</div>
                            <div className="text-xs text-muted-foreground">{t.concept_count} concepts</div>
                          </div>
                        </div>
                        <BookOpen size={14} className={sel ? 'text-purple-400' : 'text-muted-foreground/40'} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setPhase('setup')} className="px-5 py-3 rounded-xl border border-border text-muted-foreground text-sm hover:bg-muted/50 transition-colors">
                  Back
                </button>
                <button onClick={() => { setSelectedTopics(kgTopics.map(t => t.id)); }}
                  className="px-5 py-3 rounded-xl border border-border text-sm hover:bg-muted/50 transition-colors">
                  Select All
                </button>
                <button onClick={startAssessment} disabled={selectedTopics.length === 0 || loading}
                  className="flex-1 py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity shadow-md shadow-purple-500/20"
                  style={{ background: 'linear-gradient(90deg,#7c3aed,#f59e0b)' }}>
                  {loading ? <><Loader2 size={16} className="animate-spin" /> Starting…</> : <>Start Assessment <ChevronRight size={16} /></>}
                </button>
              </div>

              {error && (
                <div className="flex items-start gap-2.5 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}
                </div>
              )}
            </motion.div>
          )}

          {/* ══ QUESTIONING ══ */}
          {phase === 'questioning' && current && (
            <motion.div key="questioning" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">

              {/* Progress — no fixed count, agent decides */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                  <motion.div className="h-full bg-gradient-to-r from-purple-600 to-amber-500 rounded-full"
                    initial={{ width: '4%' }} animate={{ width: `${Math.min(current.question_number * 7, 90)}%` }}
                    transition={{ duration: 0.4 }} />
                </div>
                <span className="text-xs text-muted-foreground shrink-0 font-medium">Q{current.question_number}</span>
              </div>

              {/* Topic + concept chips */}
              <div className="flex flex-wrap gap-2">
                {s(current.topic) && (
                  <span className="px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 text-xs font-medium">
                    {s(current.topic)}
                  </span>
                )}
                {s(current.concept) && (
                  <span className="px-2.5 py-1 rounded-full bg-muted border border-border text-muted-foreground text-xs">
                    {s(current.concept)}
                  </span>
                )}
              </div>

              {/* Question */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-amber-500 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles size={14} className="text-white" />
                  </div>
                  <p className="text-foreground leading-relaxed text-[15px]">{s(current.question)}</p>
                </div>
              </div>

              {/* Answer */}
              <div className="space-y-3">
                <textarea ref={answerRef} value={answer} onChange={e => setAnswer(e.target.value)}
                  placeholder="Write your answer here…" rows={4}
                  className="w-full bg-card border border-border rounded-xl p-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/50 resize-none transition-all"
                  onKeyDown={e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) submitAnswer(); }}
                />
                <button onClick={() => setShowExplanation(v => !v)}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <HelpCircle size={12} />
                  {showExplanation ? 'Hide' : 'Add'} explanation (optional)
                </button>
                <AnimatePresence>
                  {showExplanation && (
                    <motion.textarea initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      value={explanation} onChange={e => setExplanation(e.target.value)}
                      placeholder="Explain your reasoning…" rows={2}
                      className="w-full bg-card border border-border rounded-xl p-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/30 resize-none transition-all"
                    />
                  )}
                </AnimatePresence>
              </div>

              {error && (
                <div className="flex items-start gap-2.5 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}
                </div>
              )}

              <div className="flex gap-3">
                <button onClick={async () => { if (sessionId) await assessment.abandon(sessionId).catch(() => {}); reset(); }}
                  className="px-5 py-3 rounded-xl border border-border text-muted-foreground text-sm hover:bg-muted/50 transition-colors">
                  Cancel
                </button>
                <button onClick={submitAnswer} disabled={!answer.trim() || loading}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-amber-500 text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity shadow-md shadow-purple-500/20">
                  {loading ? <><Loader2 size={15} className="animate-spin" /> Analyzing…</> : <>Submit Answer <Send size={14} /></>}
                </button>
              </div>
              <p className="text-center text-xs text-muted-foreground">Ctrl + Enter to submit quickly</p>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
