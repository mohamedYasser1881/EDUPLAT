import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trophy, Lock, ChevronDown, ChevronUp, Zap, CheckCircle,
  XCircle, Star, Brain, Code2, Calculator, GitBranch, Target,
  BookOpen, TrendingUp, AlertTriangle,
} from 'lucide-react';

/* ─────────────────────────────────────────────
   DATA TYPES
───────────────────────────────────────────── */
type StationState = 'completed' | 'failed' | 'active' | 'locked';
type DashState    = 'ok' | 'weak' | 'locked';

interface Station {
  id: string;
  label: string;
  Icon: React.ElementType;
  state: StationState;
  /** grid column & row (1-based) */
  col: number;
  row: number;
}

interface Segment {
  id: string;
  fromStation: string;
  toStation: string;
  dashes: { id: string; label: string; state: DashState }[];
}

interface WeakArea {
  id: string;
  label: string;
  open: boolean;
}

interface PhaseDetail {
  stationId: string;
  title: string;
  statusLabel: string;
  statusColor: 'green' | 'red' | 'purple' | 'gray';
  weakAreas: WeakArea[];
}

/* ─────────────────────────────────────────────
   STATIC DATA
───────────────────────────────────────────── */
const STATIONS: Station[] = [
  { id: 'python',        label: 'Python',             Icon: Code2,      state: 'completed', col: 1, row: 1 },
  { id: 'math',          label: 'Math',               Icon: Calculator,  state: 'completed', col: 3, row: 1 },
  { id: 'supervised',    label: 'Supervised\nLearn',  Icon: Target,      state: 'failed',    col: 3, row: 2 },
  { id: 'unsupervised',  label: 'Unsupervised\nLearn',Icon: Brain,       state: 'active',    col: 1, row: 2 },
  { id: 'reinforcement', label: 'Reinforcement\nLearn',Icon: GitBranch,  state: 'locked',    col: 1, row: 3 },
  { id: 'trophy',        label: 'Final Goal',         Icon: Trophy,      state: 'locked',    col: 3, row: 3 },
];

const SEGMENTS: Segment[] = [
  {
    id: 'python-math',
    fromStation: 'python',
    toStation: 'math',
    dashes: [
      { id: 'pm1', label: 'Variables',  state: 'ok'   },
      { id: 'pm2', label: 'Functions',  state: 'weak' },
      { id: 'pm3', label: 'OOP',        state: 'ok'   },
      { id: 'pm4', label: 'Libraries',  state: 'ok'   },
      { id: 'pm5', label: 'NumPy',      state: 'ok'   },
    ],
  },
  {
    id: 'math-supervised',
    fromStation: 'math',
    toStation: 'supervised',
    dashes: [
      { id: 'ms1', label: 'Lin.Algebra', state: 'ok'   },
      { id: 'ms2', label: 'Statistics',  state: 'weak' },
      { id: 'ms3', label: 'Calculus',    state: 'ok'   },
    ],
  },
  {
    id: 'supervised-unsupervised',
    fromStation: 'supervised',
    toStation: 'unsupervised',
    dashes: [
      { id: 'su1', label: 'KNN',          state: 'weak' },
      { id: 'su2', label: 'Overfitting',  state: 'weak' },
      { id: 'su3', label: 'SVM',          state: 'ok'   },
      { id: 'su4', label: 'Decision Tree',state: 'ok'   },
      { id: 'su5', label: 'Regression',   state: 'ok'   },
    ],
  },
  {
    id: 'unsupervised-reinforcement',
    fromStation: 'unsupervised',
    toStation: 'reinforcement',
    dashes: [
      { id: 'ur1', label: 'K-Means',   state: 'locked' },
      { id: 'ur2', label: 'PCA',       state: 'locked' },
      { id: 'ur3', label: 'DBSCAN',    state: 'locked' },
    ],
  },
  {
    id: 'reinforcement-trophy',
    fromStation: 'reinforcement',
    toStation: 'trophy',
    dashes: [
      { id: 'rt1', label: 'Q-Learning', state: 'locked' },
      { id: 'rt2', label: 'Policy',     state: 'locked' },
      { id: 'rt3', label: 'Rewards',    state: 'locked' },
      { id: 'rt4', label: 'Agents',     state: 'locked' },
    ],
  },
];

const PHASE_DETAILS: PhaseDetail[] = [
  {
    stationId: 'python',
    title: 'Phase 1: Python',
    statusLabel: 'Complete',
    statusColor: 'green',
    weakAreas: [
      { id: 'w1', label: 'Functions',  open: false },
      { id: 'w2', label: 'Decorators', open: false },
    ],
  },
  {
    stationId: 'math',
    title: 'Phase 2: Mathematics',
    statusLabel: 'Complete',
    statusColor: 'green',
    weakAreas: [
      { id: 'w3', label: 'Eigenvalues', open: false },
      { id: 'w4', label: 'Statistics',  open: false },
    ],
  },
  {
    stationId: 'supervised',
    title: 'Phase 3: Supervised Learning',
    statusLabel: 'Needs Review',
    statusColor: 'red',
    weakAreas: [
      { id: 'w5', label: 'KNN',        open: false },
      { id: 'w6', label: 'Overfitting',open: false },
    ],
  },
  {
    stationId: 'unsupervised',
    title: 'Phase 4: Unsupervised Learning',
    statusLabel: 'In Progress',
    statusColor: 'purple',
    weakAreas: [],
  },
  {
    stationId: 'reinforcement',
    title: 'Phase 5: Reinforcement Learning',
    statusLabel: 'Locked',
    statusColor: 'gray',
    weakAreas: [],
  },
  {
    stationId: 'trophy',
    title: 'Final Goal',
    statusLabel: 'Locked',
    statusColor: 'gray',
    weakAreas: [],
  },
];

/* ─────────────────────────────────────────────
   COLOUR HELPERS
───────────────────────────────────────────── */
const stationStyle = (state: StationState) => ({
  completed: {
    ring: 'ring-4 ring-green-200',
    bg: 'bg-gradient-to-br from-green-400 to-green-600',
    glow: 'shadow-green-400/40',
    label: 'text-green-700 dark:text-green-400',
  },
  failed: {
    ring: 'ring-4 ring-red-200',
    bg: 'bg-gradient-to-br from-red-400 to-red-600',
    glow: 'shadow-red-400/40',
    label: 'text-red-700 dark:text-red-400',
  },
  active: {
    ring: 'ring-4 ring-purple-200 animate-pulse',
    bg: 'bg-gradient-to-br from-purple-500 to-violet-600',
    glow: 'shadow-purple-500/40',
    label: 'text-purple-700 dark:text-purple-400',
  },
  locked: {
    ring: 'ring-4 ring-gray-200 dark:ring-gray-700',
    bg: 'bg-gradient-to-br from-gray-400 to-gray-600',
    glow: 'shadow-gray-400/20',
    label: 'text-gray-500 dark:text-gray-500',
  },
}[state]);

const dashColor = (state: DashState) =>
  state === 'ok'     ? '#22c55e' :
  state === 'weak'   ? '#ef4444' : '#6b7280';

/* ─────────────────────────────────────────────
   STATION NODE COMPONENT
───────────────────────────────────────────── */
function StationNode({
  station, selected, onClick,
}: { station: Station; selected: boolean; onClick: () => void }) {
  const s = stationStyle(station.state);
  const disabled = station.state === 'locked';
  const Icon = station.Icon;
  const lines = station.label.split('\n');

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.button
        whileHover={!disabled ? { scale: 1.08 } : {}}
        whileTap={!disabled ? { scale: 0.95 } : {}}
        onClick={!disabled ? onClick : undefined}
        className={`relative w-16 h-16 rounded-full flex items-center justify-center shadow-xl ${s.bg} ${s.ring} ${s.glow} ${disabled ? 'cursor-default' : 'cursor-pointer'} transition-all duration-200`}
      >
        {/* Selected glow ring */}
        {selected && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-amber-400"
            animate={{ scale: [1, 1.25, 1], opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
          />
        )}
        {station.state === 'locked' ? (
          <Lock className="w-7 h-7 text-white/80" />
        ) : station.id === 'trophy' ? (
          <Trophy className="w-7 h-7 text-white drop-shadow" />
        ) : (
          <Icon className="w-7 h-7 text-white drop-shadow" />
        )}

        {/* Completion badge */}
        {station.state === 'completed' && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow">
            <CheckCircle className="w-4 h-4 text-green-500" />
          </span>
        )}
        {station.state === 'failed' && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow">
            <XCircle className="w-4 h-4 text-red-500" />
          </span>
        )}
        {station.state === 'active' && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow">
            <Star className="w-4 h-4 text-purple-500 fill-purple-500" />
          </span>
        )}
      </motion.button>
      <div className="text-center">
        {lines.map((line, i) => (
          <p key={i} className={`text-xs font-bold leading-tight ${s.label}`}>{line}</p>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   DASHES TRACK COMPONENT
───────────────────────────────────────────── */
function DashTrack({
  segment,
  direction = 'horizontal',
  onDashClick,
  onDashHover,
  hoveredDash,
}: {
  segment: Segment;
  direction?: 'horizontal' | 'vertical';
  onDashClick: (segId: string, dashId: string) => void;
  onDashHover: (dash: { id: string; label: string } | null) => void;
  hoveredDash: string | null;
}) {
  return (
    <div className={`flex ${direction === 'horizontal' ? 'flex-row items-center' : 'flex-col justify-center'} gap-1.5 flex-1`}>
      {segment.dashes.map(dash => {
        const color = dashColor(dash.state);
        const isHovered = hoveredDash === dash.id;
        return (
          <div key={dash.id} className="relative group">
            {/* Tooltip */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: direction === 'horizontal' ? 6 : 0, x: direction === 'vertical' ? 6 : 0 }}
                  animate={{ opacity: 1, y: direction === 'horizontal' ? 0 : 0, x: 0 }}
                  exit={{ opacity: 0 }}
                  className={`absolute z-20 pointer-events-none ${direction === 'horizontal' ? '-top-9 left-1/2 -translate-x-1/2' : '-left-28 top-1/2 -translate-y-1/2'}`}
                >
                  <div className="relative bg-blue-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg whitespace-nowrap shadow-lg">
                    [{dash.label}]
                    {direction === 'horizontal' && (
                      <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 border-4 border-transparent border-t-blue-600" />
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            {/* Dash pill */}
            <motion.button
              whileHover={{ scale: 1.3 }}
              onClick={() => onDashClick(segment.id, dash.id)}
              onMouseEnter={() => onDashHover({ id: dash.id, label: dash.label })}
              onMouseLeave={() => onDashHover(null)}
              disabled={dash.state === 'locked'}
              className={`transition-all rounded-full ${dash.state === 'locked' ? 'cursor-default' : 'cursor-pointer'}`}
              style={{
                width: direction === 'horizontal' ? 28 : 8,
                height: direction === 'horizontal' ? 8 : 28,
                backgroundColor: isHovered ? '#f59e0b' : color,
                boxShadow: isHovered ? `0 0 8px #f59e0b` : dash.state === 'weak' ? `0 0 6px ${color}88` : 'none',
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

/* ─────────────────────────────────────────────
   PHASE DETAIL CARD
───────────────────────────────────────────── */
const statusStyles = {
  green:  { border: 'border-green-400', badge: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', dot: 'bg-green-500' },
  red:    { border: 'border-red-400',   badge: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',         dot: 'bg-red-500'   },
  purple: { border: 'border-purple-400',badge: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',dot:'bg-purple-500'},
  gray:   { border: 'border-gray-300 dark:border-gray-600', badge: 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400', dot: 'bg-gray-400' },
};

function PhaseCard({
  detail,
  weakAreas,
  onToggle,
}: {
  detail: PhaseDetail;
  weakAreas: WeakArea[];
  onToggle: (id: string) => void;
}) {
  const ss = statusStyles[detail.statusColor];
  return (
    <motion.div
      key={detail.stationId}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.22 }}
      className={`bg-white dark:bg-gray-900 rounded-2xl border-2 ${ss.border} shadow-sm overflow-hidden`}
    >
      {/* Card header */}
      <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-tight">{detail.title}</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm text-gray-500 dark:text-gray-400">State:</span>
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${ss.badge}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${ss.dot}`} />
              {detail.statusLabel}
            </span>
          </div>
        </div>
        <div className={`p-3 rounded-xl ${ss.badge}`}>
          {detail.statusColor === 'green'  && <CheckCircle className="w-6 h-6" />}
          {detail.statusColor === 'red'    && <AlertTriangle className="w-6 h-6" />}
          {detail.statusColor === 'purple' && <Zap className="w-6 h-6" />}
          {detail.statusColor === 'gray'   && <Lock className="w-6 h-6" />}
        </div>
      </div>

      {/* Weak areas */}
      <div className="px-6 py-4">
        {weakAreas.length > 0 ? (
          <>
            <p className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-red-500" />
              Weak Areas:
            </p>
            <div className="space-y-2">
              {weakAreas.map(area => (
                <div key={area.id} className="overflow-hidden rounded-xl border border-red-200 dark:border-red-800">
                  <button
                    onClick={() => onToggle(area.id)}
                    className="w-full flex items-center justify-between px-4 py-3 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-sm font-semibold text-red-800 dark:text-red-300">{area.label}</span>
                    </div>
                    {area.open
                      ? <ChevronUp  className="w-4 h-4 text-red-500" />
                      : <ChevronDown className="w-4 h-4 text-red-500" />
                    }
                  </button>
                  <AnimatePresence>
                    {area.open && (
                      <motion.div
                        initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 py-3 bg-white dark:bg-gray-900 border-t border-red-100 dark:border-red-900">
                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                            This concept needs additional practice. Review the related course materials and attempt exercises to strengthen your understanding.
                          </p>
                          <button className="text-xs font-semibold text-purple-600 dark:text-purple-400 flex items-center gap-1 hover:underline">
                            <Zap className="w-3 h-3" /> Start Practice Session →
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="flex items-center gap-3 py-2 text-sm text-gray-500 dark:text-gray-400">
            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
            {detail.statusColor === 'gray'
              ? 'Complete previous phases to unlock this topic.'
              : 'No weak areas detected — you\'re doing great!'
            }
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export function MLRoadmapPage() {
  const [selectedStationId, setSelectedStationId] = useState<string>('python');
  const [hoveredDash, setHoveredDash] = useState<{ id: string; label: string } | null>(null);
  const [weakAreaMap, setWeakAreaMap] = useState<Record<string, WeakArea[]>>(
    Object.fromEntries(PHASE_DETAILS.map(p => [p.stationId, p.weakAreas.map(a => ({ ...a }))]))
  );

  const handleDashClick = (segId: string) => {
    const seg = SEGMENTS.find(s => s.id === segId);
    if (seg) setSelectedStationId(seg.fromStation);
  };

  const toggleWeak = (stationId: string, areaId: string) => {
    setWeakAreaMap(prev => ({
      ...prev,
      [stationId]: prev[stationId].map(a => a.id === areaId ? { ...a, open: !a.open } : a),
    }));
  };

  const activeDetail = PHASE_DETAILS.find(p => p.stationId === selectedStationId)!;
  const activeWeakAreas = weakAreaMap[selectedStationId] || [];

  const seg = (id: string) => SEGMENTS.find(s => s.id === id)!;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* ── HEADER ─────────────────────────────── */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-semibold mb-3">
            <Brain className="w-4 h-4" />
            Personalized Learning Path
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">Machine Learning Roadmap</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Click any station or dash to explore your progress</p>
        </motion.div>

        {/* ── PROGRESS BAR ───────────────────────── */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800"
        >
          <div className="flex justify-between text-sm mb-2">
            <span className="font-semibold text-gray-700 dark:text-gray-300">Overall Progress</span>
            <span className="font-bold text-purple-600">42%</span>
          </div>
          <div className="w-full h-3 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }} animate={{ width: '42%' }}
              transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-purple-500 via-violet-500 to-amber-400"
            />
          </div>
          <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-500 dark:text-gray-400">
            {[
              { color: 'bg-green-500',  label: 'Completed' },
              { color: 'bg-red-500',    label: 'Needs Review' },
              { color: 'bg-purple-500', label: 'In Progress' },
              { color: 'bg-gray-400',   label: 'Locked' },
            ].map(l => (
              <span key={l.label} className="flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${l.color}`} />{l.label}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ── ROADMAP MAP ─────────────────────────── */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-8 overflow-x-auto"
        >
          {/*
            Layout (3-col grid):
            Row 1:  Python ──dashes──> Math
            Row 2:  Unsupervised <──dashes── Supervised
            Row 3:  Reinforcement ──dashes──> Trophy

            Connectors: Math↓ , Supervised↓ on left becomes Unsupervised, Unsupervised↓ Reinforcement
          */}
          <div className="grid" style={{ gridTemplateColumns: 'auto 1fr auto', gridTemplateRows: 'auto 56px auto 56px auto', gap: '0', minWidth: 600 }}>

            {/* ── ROW 1: Python → Math ── */}
            <div style={{ gridColumn: 1, gridRow: 1 }}>
              <StationNode station={STATIONS[0]} selected={selectedStationId === 'python'} onClick={() => setSelectedStationId('python')} />
            </div>
            <div style={{ gridColumn: 2, gridRow: 1 }} className="flex items-center px-3">
              <DashTrack segment={seg('python-math')} direction="horizontal"
                onDashClick={handleDashClick} onDashHover={setHoveredDash} hoveredDash={hoveredDash?.id || null} />
            </div>
            <div style={{ gridColumn: 3, gridRow: 1 }}>
              <StationNode station={STATIONS[1]} selected={selectedStationId === 'math'} onClick={() => setSelectedStationId('math')} />
            </div>

            {/* ── CONNECTOR ROW A: Math curves down (right side) & Python side blank ── */}
            <div style={{ gridColumn: 1, gridRow: 2 }} />
            <div style={{ gridColumn: 2, gridRow: 2 }} />
            <div style={{ gridColumn: 3, gridRow: 2 }} className="flex items-center justify-center">
              <div className="w-[3px] h-full bg-gradient-to-b from-green-400 to-red-400 rounded-full mx-auto" />
            </div>

            {/* ── ROW 2: Unsupervised <── Supervised (reversed) ── */}
            <div style={{ gridColumn: 1, gridRow: 3 }}>
              <StationNode station={STATIONS[3]} selected={selectedStationId === 'unsupervised'} onClick={() => setSelectedStationId('unsupervised')} />
            </div>
            <div style={{ gridColumn: 2, gridRow: 3 }} className="flex items-center px-3">
              {/* Dashes go RIGHT-TO-LEFT visually — just reverse render */}
              <DashTrack segment={seg('supervised-unsupervised')} direction="horizontal"
                onDashClick={handleDashClick} onDashHover={setHoveredDash} hoveredDash={hoveredDash?.id || null} />
            </div>
            <div style={{ gridColumn: 3, gridRow: 3 }}>
              <StationNode station={STATIONS[2]} selected={selectedStationId === 'supervised'} onClick={() => setSelectedStationId('supervised')} />
            </div>

            {/* ── CONNECTOR ROW B: Unsupervised curves down (left side) ── */}
            <div style={{ gridColumn: 1, gridRow: 4 }} className="flex items-center justify-center">
              <div className="w-[3px] h-full bg-gradient-to-b from-purple-400 to-gray-400 rounded-full mx-auto" />
            </div>
            <div style={{ gridColumn: 2, gridRow: 4 }} />
            <div style={{ gridColumn: 3, gridRow: 4 }} />

            {/* ── ROW 3: Reinforcement → Trophy ── */}
            <div style={{ gridColumn: 1, gridRow: 5 }}>
              <StationNode station={STATIONS[4]} selected={selectedStationId === 'reinforcement'} onClick={() => setSelectedStationId('reinforcement')} />
            </div>
            <div style={{ gridColumn: 2, gridRow: 5 }} className="flex items-center px-3">
              <DashTrack segment={seg('reinforcement-trophy')} direction="horizontal"
                onDashClick={handleDashClick} onDashHover={setHoveredDash} hoveredDash={hoveredDash?.id || null} />
            </div>
            <div style={{ gridColumn: 3, gridRow: 5 }}>
              <StationNode station={STATIONS[5]} selected={selectedStationId === 'trophy'} onClick={() => setSelectedStationId('trophy')} />
            </div>

          </div>

          {/* Math→Supervised and Unsupervised connectors hint */}
          <div className="mt-4 flex flex-wrap gap-3 justify-center text-xs text-gray-400 dark:text-gray-600">
            <span className="flex items-center gap-1.5">
              <span className="w-6 h-1.5 rounded bg-green-400 inline-block" /> Good grasp
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-6 h-1.5 rounded bg-red-400 inline-block" /> Knowledge gap
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-6 h-1.5 rounded bg-gray-300 dark:bg-gray-700 inline-block" /> Not yet reached
            </span>
          </div>
        </motion.div>

        {/* ── DETAILS PANEL ───────────────────────── */}
        <AnimatePresence mode="wait">
          <PhaseCard
            key={selectedStationId}
            detail={activeDetail}
            weakAreas={activeWeakAreas}
            onToggle={(areaId) => toggleWeak(selectedStationId, areaId)}
          />
        </AnimatePresence>

        {/* ── STATS ROW ───────────────────────────── */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Completed',     value: '2', Icon: CheckCircle,  color: 'text-green-600',  bg: 'bg-green-50 dark:bg-green-900/20  border-green-100 dark:border-green-900' },
            { label: 'Needs Review',  value: '1', Icon: AlertTriangle,color: 'text-red-600',    bg: 'bg-red-50 dark:bg-red-900/20    border-red-100 dark:border-red-900'   },
            { label: 'In Progress',   value: '1', Icon: Zap,          color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20 border-purple-100 dark:border-purple-900'},
            { label: 'Locked',        value: '2', Icon: Lock,         color: 'text-gray-500',   bg: 'bg-gray-50 dark:bg-gray-800/50   border-gray-100 dark:border-gray-800' },
          ].map((s, i) => (
            <div key={i} className={`rounded-2xl p-4 border ${s.bg} flex items-center gap-3`}>
              <s.Icon className={`w-7 h-7 ${s.color} flex-shrink-0`} />
              <div>
                <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">{s.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
