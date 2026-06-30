import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain, ChevronDown, ChevronUp, AlertTriangle, CheckCircle,
  BookOpen, Code2, ArrowRight, Zap, Target, TrendingUp,
  Star, Clock, Play, Hammer, Activity, ChevronRight, Sparkles,
} from 'lucide-react';

/* ═══════════════════════════════════════════
   TYPES
═══════════════════════════════════════════ */
type Priority = 'critical' | 'high' | 'medium' | 'low';
type GapStatus = 'weak' | 'partial' | 'not_assessed' | 'not_selected';

interface Phase {
  num: number;
  topic: string;
  concept: string;
  priority: Priority;
  status: GapStatus;
  gapType: string;
  wrongBelief: string;
  correctUnderstanding: string;
  whyItMatters: string;
  firstStep: string;
  specificAction: string;
  readyWhen: string;
  course: string;
  project: string;
}

interface CourseRec {
  name: string;
  difficulty: string;
  time: string;
}

interface ProjectRec {
  name: string;
  goal: string;
  skills: string[];
}

interface WhatsNextItem {
  topic: string;
  description: string;
  priority: Priority;
}

/* ═══════════════════════════════════════════
   STATIC AI ANALYSIS DATA
═══════════════════════════════════════════ */
const ANALYSIS = {
  headline:
    'فهمك لتعلم الآلة قوي، لكن أسسك الرياضية تُحدّ من تقدمك في التعلم العميق. ركّز على تعزيز فجواتك في الإحصاء والاحتمالات قبل المضي قدماً — هذا هو مفتاح قفل المرحلة التالية.',

  phases: [
    {
      num: 1, topic: 'التعلم العميق', concept: 'الانتشار العكسي (Backpropagation)',
      priority: 'critical' as Priority, status: 'weak' as GapStatus,
      gapType: 'فجوة مفاهيمية عميقة',
      wrongBelief: 'الانتشار العكسي هو مجرد "خوارزمية تدريب" يقوم بها المكتبة تلقائياً.',
      correctUnderstanding: 'الانتشار العكسي هو حساب تدرجات الخطأ بالنسبة لكل وزن في الشبكة باستخدام قاعدة السلسلة (Chain Rule)، وهو أساس كل تحسين في الشبكات العصبية.',
      whyItMatters: 'بدون فهم Backprop، لن تستطيع تشخيص مشاكل التدريب مثل Vanishing Gradient أو تصميم بنى شبكية مخصصة.',
      firstStep: 'اشرح خطوات Backprop يدوياً لشبكة بسيطة (طبقتان، 3 أوزان) على ورقة.',
      specificAction: 'نفّذ Backpropagation من الصفر بـ NumPy على MNIST بدون استخدام PyTorch أو TensorFlow.',
      readyWhen: 'تستطيع اشتقاق معادلات التدرج لأي دالة خسارة شائعة بدون الرجوع لمصادر.',
      course: 'Deep Learning Specialization – Andrew Ng (Coursera)',
      project: 'Neural Network from Scratch – MNIST Digit Classifier',
    },
    {
      num: 2, topic: 'الإحصاء والرياضيات', concept: 'الإحصاء البيزي (Bayesian Statistics)',
      priority: 'high' as Priority, status: 'partial' as GapStatus,
      gapType: 'فجوة تطبيقية',
      wrongBelief: 'الاحتمال يعني دائماً "تكرار التجربة كثيراً ورصد النسبة".',
      correctUnderstanding: 'الاحتمال البيزي يمثل درجة اليقين بناءً على الأدلة المتاحة، ويتحدّث مع تراكم البيانات الجديدة.',
      whyItMatters: 'فهم Bayesian Inference ضروري لتصميم نماذج احتمالية، Bayesian Optimization، وتفسير نتائج النماذج بشكل صحيح.',
      firstStep: 'اقرأ الفصل الأول من كتاب "Think Bayes" (مجاني إلكترونياً) مع تطبيق الأمثلة.',
      specificAction: 'حلّ مسألة Monty Hall وفسّرها بيزياً، ثم نفّذ Naive Bayes Classifier من الصفر.',
      readyWhen: 'تستطيع تطبيق Bayes\' Theorem على مسائل حقيقية وتفسير النتائج.',
      course: 'Bayesian Statistics – Duke University (Coursera)',
      project: 'Spam Classifier using Naive Bayes from Scratch',
    },
    {
      num: 3, topic: 'رؤية الحاسوب', concept: 'اكتشاف الأشياء (Object Detection)',
      priority: 'high' as Priority, status: 'weak' as GapStatus,
      gapType: 'فجوة معرفية كاملة',
      wrongBelief: 'تصنيف الصور واكتشاف الأشياء هما نفس المهمة، فقط بدقة مختلفة.',
      correctUnderstanding: 'Object Detection تتطلب توقع مربعات الإحاطة (Bounding Boxes) وتصنيفها معاً، وهي مسألة متعددة الأهداف مختلفة جوهرياً عن Image Classification.',
      whyItMatters: 'Object Detection أساس معظم تطبيقات Computer Vision الحقيقية: السيارات ذاتية القيادة، المراقبة الأمنية، الطب.',
      firstStep: 'طبّق OpenCV لاكتشاف الوجوه باستخدام Haar Cascades لفهم مفهوم Sliding Window.',
      specificAction: 'استخدم YOLOv8 pretrained للكشف عن الأشياء في فيديو حقيقي.',
      readyWhen: 'تستطيع شرح الفرق بين YOLO وFaster R-CNN وSSD وتبرير اختيار كل منها.',
      course: 'Computer Vision with Python – PyImageSearch University',
      project: 'Real-time Object Counter using Webcam + YOLO',
    },
    {
      num: 4, topic: 'معالجة اللغة الطبيعية', concept: 'تمثيل الكلمات (Word Embeddings)',
      priority: 'medium' as Priority, status: 'partial' as GapStatus,
      gapType: 'فجوة تطبيقية',
      wrongBelief: 'Word2Vec مجرد طريقة لتحويل كلمات إلى أرقام.',
      correctUnderstanding: 'Word Embeddings تلتقط علاقات دلالية وسياقية — "الملك − رجل + امرأة ≈ ملكة" — وهي الأساس لكل نماذج NLP الحديثة.',
      whyItMatters: 'فهم Embeddings ضروري لفهم Transformers وLLMs، لأنها اللغة التي "يفكر" بها النموذج.',
      firstStep: 'تصوّر Word Embeddings بـ t-SNE على مجموعة كلمات بسيطة.',
      specificAction: 'درّب Word2Vec على مجموعة نصوص عربية صغيرة واستكشف العلاقات الدلالية.',
      readyWhen: 'تستطيع شرح لماذا Embedding Dimension مهم وكيف تختار قيمته.',
      course: 'Natural Language Processing with Python – Hugging Face Course',
      project: 'Arabic Sentiment Analyzer with GloVe Embeddings',
    },
    {
      num: 5, topic: 'تعلم الآلة', concept: 'منع الإفراط في التعلم (Overfitting)',
      priority: 'medium' as Priority, status: 'partial' as GapStatus,
      gapType: 'فجوة تطبيقية',
      wrongBelief: 'Overfitting يحدث فقط عندما يكون النموذج كبيراً جداً.',
      correctUnderstanding: 'Overfitting هو عدم التوازن بين تعقيد النموذج وحجم البيانات. يمكن معالجته بـ Regularization أو Dropout أو زيادة البيانات.',
      whyItMatters: 'نماذج ذات Overfitting تفشل في بيئة الإنتاج تماماً رغم دقتها العالية في التدريب.',
      firstStep: 'ارسم منحنيات التدريب والتحقق لنموذجك الحالي وحدّد نقطة Overfitting.',
      specificAction: 'طبّق L1/L2 Regularization ثم Dropout وقارن النتائج على نفس Dataset.',
      readyWhen: 'تستطيع تشخيص Overfitting/Underfitting من منحنيات التعلم فقط.',
      course: 'Improving Deep Neural Networks – Andrew Ng (Coursera)',
      project: 'Bias-Variance Tradeoff Interactive Dashboard',
    },
  ] as Phase[],

  courses: [
    { name: 'Deep Learning Specialization – Andrew Ng',   difficulty: 'متقدم',   time: '3 أشهر' },
    { name: 'Mathematics for Machine Learning – Coursera', difficulty: 'متوسط',   time: '6 أسابيع' },
    { name: 'Computer Vision with Python – PyImageSearch', difficulty: 'متقدم',   time: '2 شهر' },
    { name: 'Hugging Face NLP Course (Free)',              difficulty: 'متوسط',   time: '4 أسابيع' },
    { name: 'Bayesian Statistics – Duke University',       difficulty: 'متوسط',   time: '5 أسابيع' },
  ] as CourseRec[],

  projects: [
    { name: 'Neural Network from Scratch',      goal: 'ترسيخ Backpropagation',         skills: ['NumPy','Calculus','Optimization'] },
    { name: 'Arabic Sentiment Analyzer',        goal: 'تطبيق NLP على العربية',          skills: ['NLP','Word2Vec','Sklearn'] },
    { name: 'Real-time Object Detector',        goal: 'Computer Vision تطبيقي',         skills: ['OpenCV','YOLO','Python'] },
    { name: 'Overfitting Diagnosis Dashboard',  goal: 'فهم Bias-Variance Tradeoff',     skills: ['Matplotlib','Sklearn','Pandas'] },
    { name: 'Spam Classifier from Scratch',     goal: 'Bayesian Inference تطبيقي',      skills: ['Probability','NLP','Python'] },
  ] as ProjectRec[],

  confirmedStrengths: [
    'Python Programming', 'Linear Regression', 'Data Preprocessing',
    'Cross-Validation', 'Feature Engineering', 'Pandas & NumPy',
    'Scikit-learn Pipelines', 'Classification Metrics', 'Exploratory Data Analysis',
  ],

  criticalPath: [
    'Probability Theory', 'Linear Algebra', 'Backpropagation', 'Gradient Descent', 'Neural Network Architecture',
  ],

  whatsNext: [
    { topic: 'رؤية الحاسوب',       description: 'ابنِ على أسس CNN لأتمتة مهام البصرية',       priority: 'high'     as Priority },
    { topic: 'عمليات الذكاء الاصطناعي (MLOps)', description: 'انشر نماذجك في بيئات الإنتاج',   priority: 'medium'   as Priority },
    { topic: 'هندسة LLMs',          description: 'اضبط نماذج اللغة الكبيرة على بياناتك',        priority: 'low'      as Priority },
    { topic: 'وكلاء الذكاء الاصطناعي', description: 'ابنِ أنظمة ذكاء اصطناعي تعمل باستقلالية', priority: 'low'      as Priority },
  ] as WhatsNextItem[],

  aiReport: { calls: 68, cost: '$2.24', model: 'GPT-4o', generatedBy: 'AI Learning Agent v2.1' },
};

/* ═══════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════ */
const PRIORITY_CFG = {
  critical: { label: 'حرج',    bg:'#450a0a', border:'#ef4444', text:'#f87171', dot:'#ef4444' },
  high:     { label: 'عالي',   bg:'#431407', border:'#f97316', text:'#fb923c', dot:'#f97316' },
  medium:   { label: 'متوسط',  bg:'#422006', border:'#f59e0b', text:'#fbbf24', dot:'#f59e0b' },
  low:      { label: 'منخفض',  bg:'#0c1a3a', border:'#3b82f6', text:'#60a5fa', dot:'#3b82f6' },
};

const STATUS_CFG = {
  weak:         { label:'ضعيف',           color:'#ef4444', bg:'#450a0a' },
  partial:      { label:'جزئي',           color:'#f97316', bg:'#431407' },
  not_assessed: { label:'غير مُقيَّم',    color:'#94a3b8', bg:'#1e293b' },
  not_selected: { label:'غير مختار',     color:'#64748b', bg:'#0f172a' },
};

const card = {
  borderRadius: 20,
  background: 'rgba(10,18,32,0.85)',
  border: '1px solid #1e293b',
  backdropFilter: 'blur(12px)',
  padding: '24px',
} as React.CSSProperties;

const label = (txt: string, color = '#64748b') => (
  <span style={{ fontSize: 11, fontWeight: 700, color, textTransform: 'uppercase' as const, letterSpacing: 1 }}>{txt}</span>
);

/* ═══════════════════════════════════════════
   PHASE CARD
═══════════════════════════════════════════ */
function PhaseCard({ phase, index }: { phase: Phase; index: number }) {
  const [open, setOpen] = useState(false);
  const pc = PRIORITY_CFG[phase.priority];
  const sc = STATUS_CFG[phase.status];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: index * 0.07 }}
      style={{ ...card, overflow: 'hidden', padding: 0 }}>

      {/* Header */}
      <button onClick={() => setOpen(o => !o)} style={{
        width: '100%', padding: '20px 24px', display: 'flex', alignItems: 'center',
        gap: 16, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'right' as const,
      }}>
        {/* Phase number */}
        <div style={{ width: 44, height: 44, borderRadius: '50%', background: `${pc.dot}22`,
          border: `2px solid ${pc.dot}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, fontSize: 16, fontWeight: 800, color: pc.dot }}>
          {phase.num}
        </div>

        <div style={{ flex: 1, textAlign: 'right' as const, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            <span style={{ fontSize: 16, fontWeight: 800, color: 'white' }}>{phase.topic}</span>
            <span style={{ fontSize: 12, color: '#94a3b8' }}>·</span>
            <span style={{ fontSize: 14, color: '#94a3b8' }}>{phase.concept}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, justifyContent: 'flex-end' }}>
            <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20,
              background: sc.bg, color: sc.color, border: `1px solid ${sc.color}55` }}>
              {sc.label}
            </span>
            <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20,
              background: pc.bg, color: pc.text, border: `1px solid ${pc.border}55` }}>
              {pc.label}
            </span>
            <span style={{ fontSize: 10, color: '#475569', background: '#1e293b', padding: '3px 8px', borderRadius: 20 }}>
              {phase.gapType}
            </span>
          </div>
        </div>

        <div style={{ flexShrink: 0, color: '#475569' }}>
          {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      {/* Expanded content */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
            style={{ overflow: 'hidden' }}>
            <div style={{ padding: '0 24px 24px', borderTop: '1px solid #1e293b', paddingTop: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>

              {/* Wrong Belief */}
              <div style={{ background: '#1c0505', border: '1px solid #7f1d1d', borderRadius: 12, padding: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <AlertTriangle size={14} color="#f87171" />
                  {label('المعتقد الخاطئ', '#f87171')}
                </div>
                <p style={{ fontSize: 14, color: '#fca5a5', lineHeight: 1.7, margin: 0 }}>{phase.wrongBelief}</p>
              </div>

              {/* Correct Understanding */}
              <div style={{ background: '#052e16', border: '1px solid #14532d', borderRadius: 12, padding: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <CheckCircle size={14} color="#4ade80" />
                  {label('الفهم الصحيح', '#4ade80')}
                </div>
                <p style={{ fontSize: 14, color: '#86efac', lineHeight: 1.7, margin: 0 }}>{phase.correctUnderstanding}</p>
              </div>

              {/* Why It Matters + First Step side by side */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12, padding: 14 }}>
                  <div style={{ display: 'flex', gap: 6, marginBottom: 8, alignItems: 'center' }}>
                    <Target size={13} color="#818cf8" />{label('لماذا يهم', '#818cf8')}
                  </div>
                  <p style={{ fontSize: 13, color: '#c7d2fe', lineHeight: 1.6, margin: 0 }}>{phase.whyItMatters}</p>
                </div>
                <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12, padding: 14 }}>
                  <div style={{ display: 'flex', gap: 6, marginBottom: 8, alignItems: 'center' }}>
                    <Zap size={13} color="#fbbf24" />{label('الخطوة الأولى', '#fbbf24')}
                  </div>
                  <p style={{ fontSize: 13, color: '#fde68a', lineHeight: 1.6, margin: 0 }}>{phase.firstStep}</p>
                </div>
              </div>

              {/* Specific Action */}
              <div style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid #4c1d95', borderRadius: 12, padding: 14 }}>
                <div style={{ display: 'flex', gap: 6, marginBottom: 8, alignItems: 'center' }}>
                  <Activity size={13} color="#a78bfa" />{label('الإجراء المحدد', '#a78bfa')}
                </div>
                <p style={{ fontSize: 14, color: '#ddd6fe', lineHeight: 1.6, margin: 0 }}>{phase.specificAction}</p>
              </div>

              {/* Ready When */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12, padding: 14 }}>
                <CheckCircle size={16} color="#22d3ee" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  {label('جاهز عندما', '#22d3ee')}
                  <p style={{ fontSize: 13, color: '#a5f3fc', lineHeight: 1.6, margin: '6px 0 0' }}>{phase.readyWhen}</p>
                </div>
              </div>

              {/* Course + Project */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12, padding: 14, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <BookOpen size={15} color="#818cf8" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    {label('الدورة الموصى بها', '#818cf8')}
                    <p style={{ fontSize: 12, color: '#e2e8f0', margin: '5px 0 0', lineHeight: 1.5 }}>{phase.course}</p>
                  </div>
                </div>
                <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12, padding: 14, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <Code2 size={15} color="#34d399" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    {label('المشروع الموصى به', '#34d399')}
                    <p style={{ fontSize: 12, color: '#e2e8f0', margin: '5px 0 0', lineHeight: 1.5 }}>{phase.project}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   SECTION HEADER HELPER
═══════════════════════════════════════════ */
function SectionHeader({ icon: Icon, title, subtitle, color = '#818cf8' }: {
  icon: React.ElementType; title: string; subtitle?: string; color?: string;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
      <div style={{ padding: 10, borderRadius: 12, background: `${color}22`, border: `1px solid ${color}44`, flexShrink: 0 }}>
        <Icon size={20} color={color} />
      </div>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: 'white', margin: 0, lineHeight: 1.2 }}>{title}</h2>
        {subtitle && <p style={{ fontSize: 13, color: '#64748b', margin: '3px 0 0' }}>{subtitle}</p>}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN EXPORT
═══════════════════════════════════════════ */
export function AIAnalysisSection() {
  const s = ANALYSIS;
  const base: React.CSSProperties = {
    fontFamily: 'Inter, system-ui, sans-serif',
    direction: 'rtl',
    maxWidth: 1280,
    margin: '0 auto',
    padding: '0 24px',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    gap: 48,
    paddingBottom: 60,
  };

  return (
    <div style={base}>

      {/* ── DIVIDER ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 8 }}>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(to left, #1e293b, transparent)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 20px', borderRadius: 24,
          background: 'rgba(124,58,237,0.15)', border: '1px solid #4c1d95' }}>
          <Sparkles size={14} color="#a78bfa" />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#a78bfa', letterSpacing: 1 }}>تحليل الذكاء الاصطناعي</span>
        </div>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, #1e293b, transparent)' }} />
      </div>

      {/* ══ SECTION 1: AI SUMMARY ══════════════════ */}
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div style={{ borderRadius: 24, padding: '32px', background: 'rgba(10,18,32,0.95)',
          border: '1.5px solid', borderImageSlice: 1,
          borderImageSource: 'linear-gradient(135deg, #7c3aed, #6366f1, #0ea5e9)',
          boxShadow: '0 0 60px rgba(124,58,237,0.15)',
          position: 'relative', overflow: 'hidden' }}>

          {/* Gradient background */}
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(124,58,237,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(14,165,233,0.06) 0%, transparent 60%)', pointerEvents: 'none' }} />

          <div style={{ position: 'relative', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
            <div style={{ padding: 14, borderRadius: 16, background: 'rgba(124,58,237,0.2)', border: '1px solid #7c3aed', flexShrink: 0 }}>
              <Brain size={28} color="#a78bfa" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#818cf8', letterSpacing: 1, textTransform: 'uppercase' as const }}>تقييم التعلم بالذكاء الاصطناعي</span>
                <span style={{ fontSize: 10, padding: '3px 8px', borderRadius: 20, background: 'rgba(124,58,237,0.25)', color: '#c4b5fd', border: '1px solid #7c3aed66' }}>AI Generated</span>
              </div>
              <p style={{ fontSize: 18, lineHeight: 1.8, color: '#e2e8f0', margin: 0, fontStyle: 'italic',
                borderRight: '3px solid #7c3aed', paddingRight: 20 }}>
                "{s.headline}"
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ══ SECTION 2: LEARNING PHASES ════════════ */}
      <div>
        <SectionHeader icon={TrendingUp} title="مراحل التعلم المُحددة" subtitle="تحليل مُفصَّل لكل فجوة معرفية مع خطة عمل" color="#818cf8" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {s.phases.map((phase, i) => <PhaseCard key={phase.num} phase={phase} index={i} />)}
        </div>
      </div>

      {/* ══ SECTION 3: KNOWLEDGE GAP ANALYSIS ════ */}
      <div>
        <SectionHeader icon={AlertTriangle} title="تحليل الفجوات المعرفية" subtitle="مقارنة بين ما تعتقده وما هو صحيح" color="#f87171" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {s.phases.filter(p => p.priority === 'critical' || p.priority === 'high').map((phase, i) => (
            <motion.div key={phase.num} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              style={{ ...card }}>
              <div style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#94a3b8' }}>{phase.topic}</span>
                <ArrowRight size={14} color="#475569" />
                <span style={{ fontSize: 13, fontWeight: 700, color: 'white' }}>{phase.concept}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                <div style={{ background: '#1c0505', border: '1px solid #7f1d1d', borderRadius: 12, padding: 16 }}>
                  <div style={{ display: 'flex', gap: 6, marginBottom: 10, alignItems: 'center' }}>
                    <span style={{ fontSize: 16 }}>❌</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#f87171' }}>ما يعتقده الطالب</span>
                  </div>
                  <p style={{ fontSize: 13, color: '#fca5a5', lineHeight: 1.6, margin: 0 }}>{phase.wrongBelief}</p>
                </div>
                <div style={{ background: '#052e16', border: '1px solid #14532d', borderRadius: 12, padding: 16 }}>
                  <div style={{ display: 'flex', gap: 6, marginBottom: 10, alignItems: 'center' }}>
                    <span style={{ fontSize: 16 }}>✅</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#4ade80' }}>الفهم الصحيح</span>
                  </div>
                  <p style={{ fontSize: 13, color: '#86efac', lineHeight: 1.6, margin: 0 }}>{phase.correctUnderstanding}</p>
                </div>
              </div>
              <div style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid #4c1d95', borderRadius: 10, padding: 14, display: 'flex', gap: 10 }}>
                <Target size={15} color="#a78bfa" style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ fontSize: 13, color: '#ddd6fe', lineHeight: 1.6, margin: 0 }}>
                  <strong style={{ color: '#c4b5fd' }}>لماذا يهم: </strong>{phase.whyItMatters}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ══ SECTION 4: ACTION PLAN ════════════════ */}
      <div>
        <SectionHeader icon={Zap} title="خطة العمل" subtitle="ما يجب فعله الآن — بالترتيب" color="#fbbf24" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
          {s.phases.map((phase, i) => (
            <motion.div key={phase.num} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              style={{ ...card, padding: 20, borderColor: PRIORITY_CFG[phase.priority].border + '66' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: `${PRIORITY_CFG[phase.priority].dot}22`,
                    border: `1.5px solid ${PRIORITY_CFG[phase.priority].dot}`, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: 13, fontWeight: 800, color: PRIORITY_CFG[phase.priority].dot }}>
                    {phase.num}
                  </div>
                  <div>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: 'white' }}>{phase.topic}</p>
                    <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>{phase.concept}</p>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <ArrowRight size={14} color="#fbbf24" style={{ flexShrink: 0, marginTop: 3 }} />
                  <p style={{ margin: 0, fontSize: 13, color: '#fde68a', lineHeight: 1.5 }}>{phase.firstStep}</p>
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', borderTop: '1px solid #1e293b', paddingTop: 10 }}>
                  <CheckCircle size={14} color="#34d399" style={{ flexShrink: 0, marginTop: 3 }} />
                  <p style={{ margin: 0, fontSize: 12, color: '#94a3b8', lineHeight: 1.5 }}>{phase.readyWhen}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ══ SECTION 5: COURSES & PROJECTS ════════ */}
      <div>
        <SectionHeader icon={BookOpen} title="الدورات والمشاريع الموصى بها" color="#34d399" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>

          {/* Courses */}
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#818cf8', marginBottom: 14 }}>📚 الدورات</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {s.courses.map((c, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  style={{ ...card, padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div style={{ padding: 8, borderRadius: 10, background: 'rgba(129,140,248,0.15)', border: '1px solid #4f46e522', flexShrink: 0 }}>
                    <Play size={14} color="#818cf8" />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#e2e8f0', lineHeight: 1.4 }}>{c.name}</p>
                    <div style={{ display: 'flex', gap: 8, marginTop: 5 }}>
                      <span style={{ fontSize: 10, color: '#64748b', background: '#1e293b', padding: '2px 7px', borderRadius: 20 }}>{c.difficulty}</span>
                      <span style={{ fontSize: 10, color: '#64748b', display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={10} /> {c.time}</span>
                    </div>
                  </div>
                  <button style={{ padding: '6px 12px', borderRadius: 8, background: 'rgba(129,140,248,0.2)', border: '1px solid #4f46e5',
                    color: '#a5b4fc', fontSize: 11, fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}>
                    ابدأ
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#34d399', marginBottom: 14 }}>🔨 المشاريع</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {s.projects.map((p, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  style={{ ...card, padding: '14px 16px' }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 8 }}>
                    <div style={{ padding: 8, borderRadius: 10, background: 'rgba(52,211,153,0.1)', border: '1px solid #065f4622', flexShrink: 0 }}>
                      <Hammer size={14} color="#34d399" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#e2e8f0' }}>{p.name}</p>
                      <p style={{ margin: '3px 0 0', fontSize: 12, color: '#64748b' }}>{p.goal}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {p.skills.map(sk => (
                      <span key={sk} style={{ fontSize: 10, padding: '2px 8px', borderRadius: 20,
                        background: 'rgba(52,211,153,0.1)', color: '#6ee7b7', border: '1px solid #06402022' }}>
                        {sk}
                      </span>
                    ))}
                    <button style={{ marginRight: 'auto', padding: '4px 12px', borderRadius: 8,
                      background: 'rgba(52,211,153,0.15)', border: '1px solid #065f46',
                      color: '#34d399', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
                      ابنِ المشروع
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══ SECTION 6: CONFIRMED STRENGTHS ═══════ */}
      <div>
        <SectionHeader icon={Star} title="نقاط القوة المؤكدة" subtitle="المهارات التي أتقنتها بالفعل" color="#4ade80" />
        <div style={{ ...card }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {s.confirmedStrengths.map((strength, i) => (
              <motion.div key={strength} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px',
                  background: 'rgba(34,197,94,0.08)', border: '1px solid #14532d',
                  borderRadius: 40, cursor: 'default' }}>
                <CheckCircle size={14} color="#4ade80" />
                <span style={{ fontSize: 13, fontWeight: 600, color: '#86efac' }}>{strength}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ SECTION 7: CRITICAL PATH ══════════════ */}
      <div>
        <SectionHeader icon={AlertTriangle} title="المسار الحرج" subtitle="المفاهيم الأساسية التي يجب إتقانها بالترتيب" color="#f97316" />
        <div style={{ ...card, overflowX: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 0, minWidth: 'max-content' }}>
            {s.criticalPath.map((concept, i) => (
              <div key={concept} style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
                <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  style={{ padding: '12px 20px', background: 'rgba(249,115,22,0.12)',
                    border: '1.5px solid #c2410c88', borderRadius: 12, textAlign: 'center' as const,
                    position: 'relative' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#f97316', marginBottom: 4 }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#fed7aa', whiteSpace: 'nowrap' as const }}>
                    {concept}
                  </div>
                </motion.div>
                {i < s.criticalPath.length - 1 && (
                  <ChevronRight size={20} color="#c2410c" style={{ flexShrink: 0 }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ SECTION 8: WHAT'S NEXT ════════════════ */}
      <div>
        <SectionHeader icon={TrendingUp} title="ما التالي؟" subtitle="مسارات التعلم المستقبلية الموصى بها" color="#38bdf8" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 14 }}>
          {s.whatsNext.map((item, i) => {
            const pc = PRIORITY_CFG[item.priority];
            return (
              <motion.div key={item.topic} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                style={{ ...card, cursor: 'pointer', transition: 'border-color 0.2s', borderColor: '#1e293b' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = pc.border)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = '#1e293b')}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20,
                    background: pc.bg, color: pc.text, border: `1px solid ${pc.border}55` }}>
                    {pc.label}
                  </span>
                  <ArrowRight size={16} color="#475569" />
                </div>
                <p style={{ fontSize: 16, fontWeight: 800, color: 'white', margin: '0 0 6px' }}>{item.topic}</p>
                <p style={{ fontSize: 13, color: '#64748b', margin: 0, lineHeight: 1.5 }}>{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ══ SECTION 9: AI REPORT FOOTER ══════════ */}
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        style={{ borderRadius: 16, padding: '18px 24px', background: 'rgba(8,14,26,0.6)',
          border: '1px solid #0f172a', display: 'flex', flexWrap: 'wrap', alignItems: 'center',
          justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Brain size={16} color="#475569" />
          <span style={{ fontSize: 12, color: '#475569' }}>تم إنشاؤه بواسطة {s.aiReport.generatedBy}</span>
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          {[
            { label: 'استدعاءات التحليل', value: `${s.aiReport.calls}` },
            { label: 'التكلفة الإجمالية', value: s.aiReport.cost },
            { label: 'النموذج المستخدم',  value: s.aiReport.model },
          ].map(item => (
            <div key={item.label} style={{ textAlign: 'center' as const }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#64748b' }}>{item.value}</div>
              <div style={{ fontSize: 10, color: '#334155', marginTop: 2 }}>{item.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

    </div>
  );
}
