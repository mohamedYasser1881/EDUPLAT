import { useEffect, useState } from 'react';
import { assessment, type RoadmapData } from '../../lib/api';
import { CheckCircle, AlertCircle, Lock, Trophy, Brain, Target } from 'lucide-react';

interface RoadmapNode {
  id: number;
  label: string;
  status: 'done' | 'weak' | 'locked';
  progress: number;
}

function buildNodes(roadmap: RoadmapData | null): RoadmapNode[] {
  if (!roadmap) return FALLBACK_NODES;
  const strong = roadmap.strong_topics ?? [];
  const weak   = roadmap.weak_topics   ?? [];
  // Use recommended_order if available, otherwise combine strong + weak topics
  let order = roadmap.recommended_order ?? [];
  if (order.length === 0) {
    const seen = new Set<string>();
    [...strong, ...weak].forEach(t => { if (t && !seen.has(t)) { seen.add(t); order.push(t); } });
  }
  if (order.length === 0) return FALLBACK_NODES;
  const strongSet = new Set(strong);
  const weakSet   = new Set(weak);
  return order.map((topic, i) => ({
    id: i + 1,
    label: topic,
    status: strongSet.has(topic) ? 'done' : weakSet.has(topic) ? 'weak' : 'locked',
    progress: strongSet.has(topic) ? 85 + Math.floor(Math.random() * 15)
            : weakSet.has(topic)   ? 25 + Math.floor(Math.random() * 40)
            : 0,
  }));
}

const FALLBACK_NODES: RoadmapNode[] = [
  { id: 1, label: 'Python Basics',         status: 'done',   progress: 88 },
  { id: 2, label: 'Math & Statistics',     status: 'done',   progress: 76 },
  { id: 3, label: 'Deep Learning',         status: 'weak',   progress: 41 },
  { id: 4, label: 'Programming Basics',    status: 'done',   progress: 95 },
  { id: 5, label: 'Computer Vision',       status: 'weak',   progress: 29 },
  { id: 6, label: 'NLP',                   status: 'weak',   progress: 35 },
  { id: 7, label: 'Data Processing',       status: 'locked', progress: 0  },
  { id: 8, label: 'Large Language Models', status: 'locked', progress: 0  },
  { id: 9, label: 'Transformers',          status: 'locked', progress: 0  },
  { id: 10, label: 'MLOps',               status: 'locked', progress: 0  },
  { id: 11, label: 'Model Deployment',    status: 'locked', progress: 0  },
  { id: 12, label: 'Capstone Project',    status: 'locked', progress: 0  },
];

const STATUS_COLORS = {
  done:   { ring: '#22c55e', bg: '#14532d', text: '#4ade80', dot: '#22c55e' },
  weak:   { ring: '#f97316', bg: '#431407', text: '#fb923c', dot: '#f97316' },
  locked: { ring: '#334155', bg: '#1e293b', text: '#64748b', dot: '#334155' },
};

const STATUS_LABELS = {
  done:   'Mastered',
  weak:   'Needs Work',
  locked: 'Locked',
};

function NodeCard({ node, index }: { node: RoadmapNode; index: number }) {
  const c = STATUS_COLORS[node.status];
  const Icon = node.status === 'done' ? CheckCircle : node.status === 'weak' ? AlertCircle : Lock;

  return (
    <div className="flex flex-col items-center gap-2" style={{ minWidth: 130 }}>
      {/* Circle */}
      <div
        className="relative flex items-center justify-center rounded-full font-bold text-xl transition-transform hover:scale-105 cursor-default"
        style={{
          width: 72, height: 72,
          background: c.bg,
          border: `3px solid ${c.ring}`,
          boxShadow: `0 0 18px ${c.ring}55`,
          color: c.text,
        }}
      >
        {node.status === 'locked' ? <Lock size={22} style={{ color: c.text }} /> : node.id}
        {/* Status icon badge */}
        <div
          className="absolute -top-1 -right-1 rounded-full flex items-center justify-center"
          style={{ width: 22, height: 22, background: '#0f172a', border: `2px solid ${c.ring}` }}
        >
          <Icon size={12} style={{ color: c.ring }} />
        </div>
      </div>

      {/* Label card */}
      <div
        className="rounded-xl px-3 py-2 text-center w-full"
        style={{ background: '#1e293b', border: `1px solid ${c.ring}44` }}
      >
        <div className="text-xs font-medium mb-1" style={{ color: c.text }}>{STATUS_LABELS[node.status]}</div>
        <div className="text-xs font-semibold text-slate-200 leading-tight">{node.label}</div>
        {/* Progress bar */}
        <div className="mt-2 h-1.5 rounded-full bg-slate-700 overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${node.progress}%`, background: c.ring }}
          />
        </div>
        <div className="text-[10px] mt-0.5" style={{ color: c.text }}>{node.progress}%</div>
      </div>
    </div>
  );
}

function ConnectorDots({ color }: { color: string }) {
  return (
    <div className="flex items-center gap-1 px-1" style={{ flex: 1, minWidth: 40 }}>
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="rounded-full"
          style={{
            width: 6, height: 6, flexShrink: 0,
            background: i % 3 === 0 ? color : i % 3 === 1 ? '#334155' : '#f59e0b44',
            opacity: 0.8,
          }}
        />
      ))}
    </div>
  );
}

function TurnConnector({ direction }: { direction: 'left' | 'right' }) {
  return (
    <div className="flex justify-center my-2" style={{ height: 40 }}>
      <svg width="120" height="40" viewBox="0 0 120 40">
        <path
          d={direction === 'left'
            ? 'M 100 0 Q 100 40 20 40'
            : 'M 20 0 Q 20 40 100 40'}
          stroke="#334155" strokeWidth="2" fill="none" strokeDasharray="6,4"
        />
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
          const x = direction === 'left'
            ? 100 + (20 - 100) * t
            : 20 + (100 - 20) * t;
          const y = 40 * Math.sin(t * Math.PI / 2);
          return <circle key={i} cx={x} cy={y} r="3" fill="#475569" />;
        })}
      </svg>
    </div>
  );
}

export function AIRoadmapPage() {
  const [roadmap, setRoadmap] = useState<RoadmapData | null>(null);
  const [nodes, setNodes] = useState<RoadmapNode[]>(FALLBACK_NODES);
  const [studentName, setStudentName] = useState('');

  useEffect(() => {
    const sid = localStorage.getItem('eduplat_student_id') || '';
    const user = localStorage.getItem('eduplat_user');
    if (user) {
      try { setStudentName(JSON.parse(user).fullName || ''); } catch {}
    }
    // Try cached roadmap first (set by AssessmentPage on completion)
    const cached = localStorage.getItem('eduplat_last_roadmap');
    if (cached) {
      try {
        const r = JSON.parse(cached) as RoadmapData;
        setRoadmap(r);
        setNodes(buildNodes(r));
        return; // no need to hit API
      } catch {}
    }
    // Fallback: fetch from API
    if (sid) {
      assessment.roadmap(sid).then(r => {
        setRoadmap(r);
        setNodes(buildNodes(r));
      }).catch(() => {});
    }
  }, []);

  const done   = nodes.filter(n => n.status === 'done').length;
  const weak   = nodes.filter(n => n.status === 'weak').length;
  const locked = nodes.filter(n => n.status === 'locked').length;
  const progress = nodes.length ? Math.round((done / nodes.length) * 100) : 0;

  // Snake layout: rows of 4
  const row1 = nodes.slice(0, 4).reverse();   // right→left
  const row2 = nodes.slice(4, 8);             // left→right
  const row3 = nodes.slice(8, 12).reverse();  // right→left

  return (
    <div className="min-h-screen py-8 px-4" style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #0f172a 50%, #1a0a2e 100%)' }}>
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Brain className="text-purple-400" size={28} />
            <h1 className="text-3xl font-bold text-white">Learning Journey Map</h1>
          </div>
          <p className="text-slate-400 text-sm">
            {roadmap
              ? `AI-generated roadmap for ${roadmap.track} — based on your assessment results`
              : 'Complete an AI Assessment to generate your personalized roadmap'}
          </p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Mastered', value: done,   color: '#22c55e', icon: CheckCircle },
            { label: 'Needs Work', value: weak,  color: '#f97316', icon: AlertCircle },
            { label: 'Locked',   value: locked, color: '#64748b', icon: Lock },
            { label: 'Progress', value: `${progress}%`, color: '#a855f7', icon: Target },
          ].map(s => (
            <div key={s.label}
              className="rounded-2xl p-4 text-center"
              style={{ background: '#1e293b', border: `1px solid ${s.color}33` }}
            >
              <s.icon size={20} style={{ color: s.color, margin: '0 auto 6px' }} />
              <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Overall progress bar */}
        <div className="mb-8 p-4 rounded-2xl" style={{ background: '#1e293b' }}>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-300 font-medium">Overall Progress</span>
            <span className="text-purple-400 font-bold">{progress}%</span>
          </div>
          <div className="h-3 rounded-full bg-slate-700 overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #22c55e, #a855f7, #f97316)',
              }}
            />
          </div>
          <div className="flex gap-4 mt-3 text-xs text-slate-400">
            <span><span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-1" />Mastered</span>
            <span><span className="inline-block w-2 h-2 rounded-full bg-orange-500 mr-1" />Needs Work</span>
            <span><span className="inline-block w-2 h-2 rounded-full bg-slate-600 mr-1" />Locked</span>
          </div>
        </div>

        {/* Roadmap snake */}
        <div className="rounded-3xl p-8" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>

          {/* Row 1 (right→left) */}
          <div className="flex items-start justify-center gap-2 flex-wrap">
            {row1.map((node, i) => (
              <div key={node.id} className="flex items-center gap-2">
                <NodeCard node={node} index={i} />
                {i < row1.length - 1 && (
                  <ConnectorDots color={STATUS_COLORS[row1[i + 1].status].dot} />
                )}
              </div>
            ))}
          </div>

          {/* Turn connector left→ */}
          <TurnConnector direction="left" />

          {/* Row 2 (left→right) */}
          <div className="flex items-start justify-center gap-2 flex-wrap">
            {row2.map((node, i) => (
              <div key={node.id} className="flex items-center gap-2">
                <NodeCard node={node} index={i} />
                {i < row2.length - 1 && (
                  <ConnectorDots color={STATUS_COLORS[row2[i + 1].status].dot} />
                )}
              </div>
            ))}
          </div>

          {/* Turn connector →right */}
          <TurnConnector direction="right" />

          {/* Row 3 (right→left) */}
          <div className="flex items-start justify-center gap-2 flex-wrap">
            {row3.map((node, i) => (
              <div key={node.id} className="flex items-center gap-2">
                <NodeCard node={node} index={i} />
                {i < row3.length - 1 && (
                  <ConnectorDots color={STATUS_COLORS[row3[i + 1].status].dot} />
                )}
              </div>
            ))}
          </div>

          {/* Trophy at end */}
          <div className="flex justify-start mt-6 pl-4">
            <div className="flex flex-col items-center gap-2">
              <div className="rounded-full flex items-center justify-center"
                style={{ width: 64, height: 64, background: '#fef08a22', border: '3px solid #eab308', boxShadow: '0 0 20px #eab30855' }}>
                <Trophy size={28} style={{ color: '#eab308' }} />
              </div>
              <span className="text-xs text-yellow-400 font-semibold">Goal!</span>
            </div>
          </div>
        </div>

        {/* CTA if no roadmap */}
        {!roadmap && (
          <div className="mt-6 text-center p-6 rounded-2xl" style={{ background: '#1e293b', border: '1px dashed #334155' }}>
            <p className="text-slate-300 text-sm mb-3">
              Complete the <strong className="text-purple-400">AI Assessment</strong> to get a personalized roadmap based on your knowledge gaps.
            </p>
            <a href="/assessment" className="inline-block px-6 py-2 rounded-xl text-sm font-semibold text-white"
              style={{ background: 'linear-gradient(90deg, #7c3aed, #f59e0b)' }}>
              Start Assessment →
            </a>
          </div>
        )}

      </div>
    </div>
  );
}

export default AIRoadmapPage;
