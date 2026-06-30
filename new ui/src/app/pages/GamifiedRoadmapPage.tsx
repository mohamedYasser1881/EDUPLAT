import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, Zap, Trophy, Lock } from 'lucide-react';

/* ────────────────────────────────────────────────────
   TYPES
──────────────────────────────────────────────────── */
type StationState = 'completed' | 'failed' | 'locked';

interface StationDef {
  id: string;
  label: string;
  state: StationState;
  cx: number;
  cy: number;
}

interface DashDef {
  id: string;
  segment: string;
  label: string;
  state: 'green' | 'red' | 'locked';
  x1: number; y1: number;
  x2: number; y2: number;
}

interface WeakItem { id: string; label: string; open: boolean }

/* ────────────────────────────────────────────────────
   SVG CANVAS SIZE
──────────────────────────────────────────────────── */
const W = 900;
const H = 380;

/* ────────────────────────────────────────────────────
   STATIONS  (S-shape flow)
   Python(top-left) → Math(top-right) → Supervised(mid-right) → Unsupervised(mid-left) → Reinforcement(bot-left) → Trophy(bot-right)
──────────────────────────────────────────────────── */
const STATIONS: StationDef[] = [
  { id: 'python',        label: 'Python',               state: 'completed', cx: 90,  cy: 72  },
  { id: 'math',          label: 'Math',                 state: 'completed', cx: 810, cy: 72  },
  { id: 'supervised',    label: 'Supervised Learning',  state: 'locked',    cx: 810, cy: 192 },
  { id: 'unsupervised',  label: 'Unsupervised Learning',state: 'locked',    cx: 90,  cy: 192 },
  { id: 'reinforcement', label: 'Reinforcement Learning',state:'locked',    cx: 90,  cy: 312 },
  { id: 'trophy',        label: 'Final Goal',           state: 'locked',    cx: 810, cy: 312 },
];

/* ────────────────────────────────────────────────────
   BUILD DASHES HELPER
   Places N dashes along a straight segment, auto-spaced
──────────────────────────────────────────────────── */
function buildDashes(
  segId: string,
  x1: number, y1: number,
  x2: number, y2: number,
  items: { label: string; state: 'green' | 'red' | 'locked' }[]
): DashDef[] {
  const n = items.length;
  const dx = (x2 - x1) / (n + 1);
  const dy = (y2 - y1) / (n + 1);
  const dashLen = 22;
  const angle = Math.atan2(dy, dx);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  return items.map((item, i) => {
    const cx = x1 + dx * (i + 1);
    const cy = y1 + dy * (i + 1);
    return {
      id: `${segId}-d${i}`,
      segment: segId,
      label: item.label,
      state: item.state,
      x1: cx - (dashLen / 2) * cos,
      y1: cy - (dashLen / 2) * sin,
      x2: cx + (dashLen / 2) * cos,
      y2: cy + (dashLen / 2) * sin,
    };
  });
}

/* ────────────────────────────────────────────────────
   DASHES
──────────────────────────────────────────────────── */
const DASHES: DashDef[] = [
  /* Segment 1: Python → Math  (top horizontal, left-to-right) */
  ...buildDashes('pm', 90, 72, 810, 72, [
    { label: 'Variables',  state: 'green'  },
    { label: 'Functions',  state: 'green'  },
    { label: 'OOP',        state: 'green'  },
    { label: 'Libraries',  state: 'green'  },
    { label: 'Pandas',     state: 'green'  },
    { label: 'NumPy',      state: 'green'  },
    { label: 'Matplotlib', state: 'green'  },
  ]),

  /* Segment 2: Math → Supervised  (right vertical, top-to-mid) */
  ...buildDashes('ms', 810, 72, 810, 192, [
    { label: 'Lin.Algebra', state: 'green'  },
    { label: 'Statistics',  state: 'red'    },
    { label: 'Probability', state: 'red'    },
    { label: 'Calculus',    state: 'green'  },
    { label: 'Derivatives', state: 'green'  },
  ]),

  /* Segment 3: Supervised → Unsupervised  (mid horizontal, right-to-left) */
  ...buildDashes('su', 810, 192, 90, 192, [
    { label: 'KNN',          state: 'locked' },
    { label: 'Overfitting',  state: 'locked' },
    { label: 'SVM',          state: 'locked' },
    { label: 'Decision Tree',state: 'locked' },
    { label: 'Regression',   state: 'locked' },
    { label: 'Naive Bayes',  state: 'locked' },
    { label: 'Boosting',     state: 'locked' },
  ]),

  /* Segment 4: Unsupervised → Reinforcement  (left vertical, mid-to-bot) */
  ...buildDashes('ur', 90, 192, 90, 312, [
    { label: 'K-Means',  state: 'locked' },
    { label: 'PCA',      state: 'locked' },
    { label: 'DBSCAN',   state: 'locked' },
    { label: 'AutoEnc',  state: 'locked' },
    { label: 'GMM',      state: 'locked' },
  ]),

  /* Segment 5: Reinforcement → Trophy  (bot horizontal, left-to-right) */
  ...buildDashes('rt', 90, 312, 810, 312, [
    { label: 'Q-Learning', state: 'locked' },
    { label: 'Policy Grad',state: 'locked' },
    { label: 'DQN',        state: 'locked' },
    { label: 'PPO',        state: 'locked' },
    { label: 'SAC',        state: 'locked' },
    { label: 'Rewards',    state: 'locked' },
    { label: 'Agents',     state: 'locked' },
  ]),
];

/* ────────────────────────────────────────────────────
   CURVE CONNECTORS (decorative arcs between segments)
──────────────────────────────────────────────────── */
// Right side curve: Math(810,72) → Supervised(810,192)  — already straight, just visual
// Left side curve: Unsupervised(90,192) → Reinforcement(90,312)
const CURVES = [
  { d: `M810,72 C840,130 840,132 810,192`, color: '#22c55e' },  // right: completed → locked
  { d: `M90,192 C60,250 60,254 90,312`,   color: '#6b7280'  },  // left: locked
];

/* ────────────────────────────────────────────────────
   COLOUR MAP
──────────────────────────────────────────────────── */
const DASH_COLOR = { green: '#22c55e', red: '#ef4444', locked: '#374151' };
const DASH_GLOW  = { green: '#22c55e66', red: '#ef444466', locked: 'none' };

const STATION_COLOR: Record<StationState, { fill: string; stroke: string; glow: string; icon: string }> = {
  completed: { fill: '#14532d', stroke: '#22c55e', glow: '#22c55e55', icon: '#4ade80' },
  failed:    { fill: '#450a0a', stroke: '#ef4444', glow: '#ef444455', icon: '#f87171' },
  locked:    { fill: '#111827', stroke: '#374151', glow: 'none',      icon: '#6b7280' },
};

/* ────────────────────────────────────────────────────
   MAP PIN SVG (custom shape)
──────────────────────────────────────────────────── */
function MapPin({ cx, cy, state, isSelected }: {
  cx: number; cy: number; state: StationState; isSelected: boolean;
}) {
  const c = STATION_COLOR[state];
  const r = 22;
  // pin shape: circle on top + teardrop point at bottom
  const tipY = cy + r + 12;

  return (
    <g>
      {/* Outer glow ring */}
      {c.glow !== 'none' && (
        <circle cx={cx} cy={cy} r={r + 8} fill={c.glow} />
      )}
      {/* Selected ring */}
      {isSelected && (
        <circle cx={cx} cy={cy} r={r + 12} fill="none" stroke="#f59e0b"
          strokeWidth={2} strokeDasharray="5 3" opacity={0.9} />
      )}
      {/* Pin body */}
      <path
        d={`M${cx - r},${cy} A${r},${r} 0 1 1 ${cx + r},${cy} L${cx},${tipY} Z`}
        fill={c.fill} stroke={c.stroke} strokeWidth={2}
      />
      {/* Inner circle */}
      <circle cx={cx} cy={cy - 4} r={r * 0.45} fill={c.stroke} opacity={0.25} />
    </g>
  );
}

/* ────────────────────────────────────────────────────
   STATION NODE (pin + icon + label)
──────────────────────────────────────────────────── */
function StationNode({ st, isSelected, onClick }: {
  st: StationDef; isSelected: boolean; onClick: () => void;
}) {
  const c = STATION_COLOR[st.state];
  const disabled = st.state === 'locked';
  const lines = st.label.split(' ');
  const labelY = st.cy + 46;

  return (
    <g onClick={!disabled ? onClick : undefined}
      style={{ cursor: disabled ? 'default' : 'pointer' }}>
      <MapPin cx={st.cx} cy={st.cy} state={st.state} isSelected={isSelected} />

      {/* Icon overlay */}
      <foreignObject x={st.cx - 14} y={st.cy - 22} width={28} height={28} style={{ pointerEvents: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
          {st.state === 'locked'
            ? <Lock size={14} color={c.icon} strokeWidth={2.5} />
            : st.id === 'trophy'
            ? <Trophy size={14} color={c.icon} strokeWidth={2.5} />
            : <Zap size={14} color={c.icon} strokeWidth={2.5} />
          }
        </div>
      </foreignObject>

      {/* Label */}
      {lines.map((word, i) => (
        <text key={i} x={st.cx} y={labelY + i * 14}
          textAnchor="middle" fontSize={10.5} fontWeight="700"
          fontFamily="Inter, system-ui, sans-serif"
          fill={st.state === 'locked' ? '#6b7280' : st.state === 'completed' ? '#4ade80' : '#f87171'}>
          {word}
        </text>
      ))}
    </g>
  );
}

/* ────────────────────────────────────────────────────
   MAIN PAGE
──────────────────────────────────────────────────── */
export function GamifiedRoadmapPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ dash: DashDef } | null>(null);
  const [weakItems, setWeakItems] = useState<WeakItem[]>([
    { id: 'knn',        label: 'KNN',        open: false },
    { id: 'overfitting',label: 'Overfitting', open: false },
  ]);

  const toggleWeak = (id: string) =>
    setWeakItems(prev => prev.map(w => w.id === id ? { ...w, open: !w.open } : w));

  const showPanel = selectedId !== null;

  return (
    <div className="min-h-screen" style={{ background: '#080c14' }}>
      <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">

        {/* ── HEADER ─────────────────────────────── */}
        <motion.div initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider"
            style={{ background: '#1a2235', color: '#818cf8', border: '1px solid #312e81' }}>
            <Zap size={13} /> PERSONALIZED LEARNING PATH
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Machine Learning Roadmap
          </h1>
          <p style={{ color: '#64748b' }} className="text-sm">
            Click any station or segment to analyse your knowledge gaps
          </p>
        </motion.div>

        {/* ── PROGRESS ───────────────────────────── */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          className="rounded-2xl p-5" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
          <div className="flex justify-between text-sm mb-2">
            <span className="font-semibold text-slate-300">Overall Progress</span>
            <span className="font-bold text-green-400">33%</span>
          </div>
          <div className="w-full h-2.5 rounded-full" style={{ background: '#1e293b' }}>
            <motion.div initial={{ width: 0 }} animate={{ width: '33%' }}
              transition={{ duration: 1.3, delay: 0.3, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg,#22c55e,#4ade80,#f59e0b)' }} />
          </div>
          <div className="flex flex-wrap gap-4 mt-3 text-xs" style={{ color: '#475569' }}>
            {[['#22c55e','Completed'],['#ef4444','Needs Review'],['#374151','Locked']].map(([c,l]) => (
              <span key={l} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />{l}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ── GAME MAP ─────────────────────────────── */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="rounded-2xl overflow-x-auto relative"
          style={{ background: '#0f172a', border: '1px solid #1e293b', padding: '24px 16px 36px' }}>

          {/* subtle grid */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{ backgroundImage: 'linear-gradient(#94a3b8 1px,transparent 1px),linear-gradient(90deg,#94a3b8 1px,transparent 1px)', backgroundSize: '48px 48px' }} />

          <div style={{ minWidth: W, position: 'relative' }}>
            <svg width={W} height={H + 80} viewBox={`0 0 ${W} ${H + 80}`} className="overflow-visible">

              <defs>
                <filter id="glow-green" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <filter id="glow-red" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <filter id="glow-gold">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>

              {/* Background S-path trace */}
              <path d={`M90,72 L810,72 L810,192 L90,192 L90,312 L810,312`}
                fill="none" stroke="#1e293b" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />

              {/* Decorative curve connectors */}
              {CURVES.map(c => (
                <path key={c.d} d={c.d} fill="none" stroke={c.color}
                  strokeWidth={3} strokeDasharray="6 4" strokeLinecap="round" opacity={0.4} />
              ))}

              {/* DASHES */}
              {DASHES.map(dash => {
                const color = DASH_COLOR[dash.state];
                const glow  = DASH_GLOW[dash.state];
                const isHov = tooltip?.dash.id === dash.id;
                const filterAttr = dash.state === 'green' ? 'url(#glow-green)' : dash.state === 'red' ? 'url(#glow-red)' : undefined;

                return (
                  <g key={dash.id}>
                    {/* Hit area */}
                    <line x1={dash.x1} y1={dash.y1} x2={dash.x2} y2={dash.y2}
                      stroke="transparent" strokeWidth={18} style={{ cursor: dash.state === 'locked' ? 'default' : 'pointer' }}
                      onMouseEnter={() => dash.state !== 'locked' && setTooltip({ dash })}
                      onMouseLeave={() => setTooltip(null)}
                      onClick={() => { if (dash.state !== 'locked') setSelectedId(dash.segment); }}
                    />
                    {/* Glow halo */}
                    {glow !== 'none' && (
                      <line x1={dash.x1} y1={dash.y1} x2={dash.x2} y2={dash.y2}
                        stroke={glow} strokeWidth={10} strokeLinecap="round" filter={filterAttr} />
                    )}
                    {/* Dash */}
                    <line x1={dash.x1} y1={dash.y1} x2={dash.x2} y2={dash.y2}
                      stroke={isHov ? '#f59e0b' : color}
                      strokeWidth={isHov ? 6 : 4.5}
                      strokeLinecap="round"
                      filter={isHov ? 'url(#glow-gold)' : filterAttr}
                      style={{ cursor: dash.state === 'locked' ? 'default' : 'pointer', transition: 'stroke 0.15s' }}
                      onMouseEnter={() => dash.state !== 'locked' && setTooltip({ dash })}
                      onMouseLeave={() => setTooltip(null)}
                      onClick={() => { if (dash.state !== 'locked') setSelectedId(dash.segment); }}
                    />
                  </g>
                );
              })}

              {/* TOOLTIP */}
              {tooltip && (() => {
                const d = tooltip.dash;
                const tx = (d.x1 + d.x2) / 2;
                const ty = Math.min(d.y1, d.y2) - 38;
                const tw = Math.max(d.label.length * 7.5 + 24, 72);
                return (
                  <g style={{ pointerEvents: 'none' }}>
                    {/* shadow */}
                    <rect x={tx - tw / 2 + 2} y={ty - 14 + 2} width={tw} height={26} rx={7} fill="#00000055" />
                    {/* bubble */}
                    <rect x={tx - tw / 2} y={ty - 14} width={tw} height={26} rx={7}
                      fill="#1d4ed8" stroke="#3b82f6" strokeWidth={1.5} />
                    {/* tail */}
                    <polygon points={`${tx - 7},${ty + 12} ${tx + 7},${ty + 12} ${tx},${ty + 22}`} fill="#1d4ed8" />
                    {/* cursor dot */}
                    <circle cx={tx} cy={ty + 24} r={3} fill="#60a5fa" />
                    <text x={tx} y={ty + 2} textAnchor="middle" fontSize={11}
                      fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fill="white">
                      [{d.label}]
                    </text>
                  </g>
                );
              })()}

              {/* STATIONS */}
              {STATIONS.map(st => (
                <StationNode key={st.id} st={st} isSelected={selectedId === st.id || selectedId?.startsWith(st.id.substring(0,2))}
                  onClick={() => setSelectedId(st.id)} />
              ))}

            </svg>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-5 justify-center mt-2 text-xs" style={{ color: '#475569' }}>
            {[
              { color: '#22c55e', label: 'Knowledge Mastered' },
              { color: '#ef4444', label: 'Knowledge Gap' },
              { color: '#374151', label: 'Locked / Not Reached' },
              { color: '#f59e0b', label: 'Hover Highlight' },
            ].map(l => (
              <span key={l.label} className="flex items-center gap-1.5">
                <span className="inline-block rounded" style={{ width: 26, height: 5, background: l.color }} />
                {l.label}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ── DETAILS PANEL ───────────────────────── */}
        <AnimatePresence>
          {showPanel && (
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              className="rounded-2xl overflow-hidden"
              style={{ border: '2px solid #22c55e', background: '#0a1a0f' }}
            >
              {/* Card header */}
              <div className="px-6 py-4 flex items-start justify-between"
                style={{ borderBottom: '1px solid #14532d' }}>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Phase 1: Python —{' '}
                    <span style={{ color: '#4ade80' }}>Complete</span>
                  </h3>
                  <p className="text-sm mt-1" style={{ color: '#86efac' }}>
                    State: complete · Overall performance: <strong style={{ color: '#4ade80' }}>Excellent</strong> · Identified{' '}
                    <strong style={{ color: '#fbbf24' }}>2</strong> knowledge mismatches.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
                  style={{ background: '#14532d', color: '#4ade80', border: '1px solid #22c55e', flexShrink: 0 }}>
                  ✓ Completed
                </div>
              </div>

              {/* Weak areas */}
              <div className="px-6 py-5">
                <p className="text-sm font-bold mb-4" style={{ color: '#cbd5e1' }}>
                  Identified Mismatches / Gap Analysis:
                </p>
                <div className="space-y-3">
                  {weakItems.map(item => (
                    <div key={item.id} className="rounded-xl overflow-hidden"
                      style={{ border: '1.5px solid #7f1d1d' }}>
                      <button
                        onClick={() => toggleWeak(item.id)}
                        className="w-full flex items-center justify-between px-4 py-3 transition-colors"
                        style={{ background: item.open ? '#2d0a0a' : '#1c0a0a' }}
                        onMouseEnter={e => (e.currentTarget.style.background = '#2d0a0a')}
                        onMouseLeave={e => (e.currentTarget.style.background = item.open ? '#2d0a0a' : '#1c0a0a')}
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                          <span className="font-semibold text-sm" style={{ color: '#fca5a5' }}>{item.label}</span>
                        </div>
                        {item.open
                          ? <ChevronUp size={16} color="#f87171" />
                          : <ChevronDown size={16} color="#f87171" />
                        }
                      </button>
                      <AnimatePresence>
                        {item.open && (
                          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                            className="overflow-hidden">
                            <div className="px-4 py-3" style={{ background: '#120606', borderTop: '1px solid #7f1d1d' }}>
                              <p className="text-xs mb-2" style={{ color: '#94a3b8' }}>
                                This concept has a detected knowledge mismatch. Your responses indicate gaps in understanding. Review the related study materials and complete the practice exercises.
                              </p>
                              <button className="text-xs font-semibold flex items-center gap-1.5"
                                style={{ color: '#818cf8' }}>
                                <Zap size={11} /> Start Targeted Practice Session →
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── STATS ROW ───────────────────────────── */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}
          className="grid grid-cols-3 gap-4">
          {[
            { value: '2', label: 'Topics Completed',  color: '#4ade80', bg: '#0a1f0a', border: '#14532d' },
            { value: '2', label: 'Gaps Identified',   color: '#f87171', bg: '#1c0a0a', border: '#7f1d1d' },
            { value: '4', label: 'Topics Locked',     color: '#6b7280', bg: '#0f172a', border: '#1e293b' },
          ].map(s => (
            <div key={s.label} className="rounded-2xl p-5 text-center"
              style={{ background: s.bg, border: `1.5px solid ${s.border}` }}>
              <div className="text-3xl font-extrabold" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs mt-1 font-medium" style={{ color: '#475569' }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
