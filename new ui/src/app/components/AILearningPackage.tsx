import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Brain, Play, Clock, BookOpen, Target, CheckCircle,
  Zap, Star, ArrowDown, TrendingUp, Package, Sparkles,
  BadgeCheck, ChevronRight, Users, BarChart3,
} from 'lucide-react';

/* ═══════════════════════════════════════════
   DATA
═══════════════════════════════════════════ */
const COURSES = [
  {
    id: 1,
    title: 'Deep Learning Specialization',
    instructor: 'Andrew Ng',
    duration: '3 أشهر · 72 ساعة',
    level: 'متقدم',
    originalPrice: 280,
    thumbnail: 'DL',
    color: '#7c3aed',
    aiReason: 'تحتاج أساساً قوياً في الشبكات العصبية وBackpropagation قبل الانتقال لـ Computer Vision وNLP.',
    fixes: 'فجوة Backpropagation والتعلم العميق',
    badge: 'الأكثر أهمية',
    badgeColor: '#ef4444',
  },
  {
    id: 2,
    title: 'Mathematics for Machine Learning',
    instructor: 'Imperial College London',
    duration: '6 أسابيع · 28 ساعة',
    level: 'متوسط',
    originalPrice: 180,
    thumbnail: 'MA',
    color: '#f59e0b',
    aiReason: 'الإحصاء البيزي والجبر الخطي هما الثغرات الأساسية التي تحدّ من تقدمك في التعلم العميق.',
    fixes: 'ضعف الإحصاء البيزي والتوزيعات',
    badge: 'حرج',
    badgeColor: '#f97316',
  },
  {
    id: 3,
    title: 'Computer Vision with Python',
    instructor: 'PyImageSearch University',
    duration: '2 شهر · 40 ساعة',
    level: 'متقدم',
    originalPrice: 240,
    thumbnail: 'CV',
    color: '#0ea5e9',
    aiReason: 'مجال رؤية الحاسوب ضعيف جداً، هذه الدورة تغطي OpenCV وYOLO وSegmentation بالترتيب الصحيح.',
    fixes: 'فجوة كاملة في رؤية الحاسوب',
    badge: 'عالي الأولوية',
    badgeColor: '#f97316',
  },
  {
    id: 4,
    title: 'Natural Language Processing – Hugging Face',
    instructor: 'Hugging Face Team',
    duration: '4 أسابيع · 20 ساعة',
    level: 'متوسط',
    originalPrice: 200,
    thumbnail: 'NL',
    color: '#22c55e',
    aiReason: 'Word Embeddings وSeq2Seq هما نقطتا الضعف اللتان تمنعانك من فهم Transformers.',
    fixes: 'ضعف Word Embeddings والـ NLP التطبيقي',
    badge: 'موصى به',
    badgeColor: '#22c55e',
  },
];

const LESSONS = [
  {
    id: 1,
    title: 'Understanding Backpropagation Visually',
    source: 'Deep Learning Bootcamp',
    lesson: 'الدرس 12 — الوحدة 3',
    duration: '24 دقيقة',
    topic: 'التعلم العميق',
    goal: 'فهم كيف تتدفق التدرجات خلال الطبقات',
    reason: 'يعالج الارتباك المباشر بين Forward Pass وBackward Pass.',
    fixes: 'ضعف Backpropagation',
    supports: 'مرحلة التعلم العميق',
    color: '#7c3aed',
  },
  {
    id: 2,
    title: 'Bayesian Thinking Explained Intuitively',
    source: 'Statistics Masterclass',
    lesson: 'الدرس 8 — الوحدة 2',
    duration: '18 دقيقة',
    topic: 'الإحصاء والرياضيات',
    goal: 'بناء حدس قوي حول الاحتمال البيزي',
    reason: 'يصحح المعتقد الخاطئ أن الاحتمال = تكرار التجارب فقط.',
    fixes: 'سوء فهم الإحصاء البيزي',
    supports: 'مرحلة الإحصاء والرياضيات',
    color: '#f59e0b',
  },
  {
    id: 3,
    title: 'Overfitting vs Underfitting — Interactive Guide',
    source: 'Machine Learning A-Z',
    lesson: 'الدرس 19 — الوحدة 4',
    duration: '22 دقيقة',
    topic: 'تعلم الآلة',
    goal: 'تشخيص وعلاج مشاكل Overfitting في التطبيق الحقيقي',
    reason: 'يعالج الخلط بين Overfitting وUnderfitting من خلال تصويرات تفاعلية.',
    fixes: 'ضعف فهم Overfitting',
    supports: 'مرحلة تعلم الآلة',
    color: '#22c55e',
  },
  {
    id: 4,
    title: 'Word2Vec and Embeddings Deep Dive',
    source: 'NLP From Scratch',
    lesson: 'الدرس 5 — الوحدة 1',
    duration: '31 دقيقة',
    topic: 'معالجة اللغة الطبيعية',
    goal: 'فهم كيف تُمثّل الكلمات في الفضاء المتجهي',
    reason: 'Word Embeddings هي الأساس الذي تبنى عليه كل نماذج NLP الحديثة.',
    fixes: 'ضعف Word Embeddings',
    supports: 'مرحلة معالجة اللغة',
    color: '#0ea5e9',
  },
  {
    id: 5,
    title: 'YOLO Object Detection Practical',
    source: 'Computer Vision Bootcamp',
    lesson: 'الدرس 14 — الوحدة 3',
    duration: '45 دقيقة',
    topic: 'رؤية الحاسوب',
    goal: 'تطبيق YOLO للكشف عن الأشياء في الوقت الفعلي',
    reason: 'Object Detection يُمثّل فجوة كاملة تحتاج للتدريب العملي الفوري.',
    fixes: 'غياب مهارة Object Detection',
    supports: 'مرحلة رؤية الحاسوب',
    color: '#f97316',
  },
  {
    id: 6,
    title: 'Gradient Descent Variants Explained',
    source: 'Deep Learning Specialization',
    lesson: 'الدرس 7 — الوحدة 2',
    duration: '19 دقيقة',
    topic: 'التعلم العميق',
    goal: 'فهم الفرق بين SGD وAdam وRMSProp عملياً',
    reason: 'اختيار المُحسِّن الخاطئ هو السبب الأكثر شيوعاً لفشل تدريب الشبكات.',
    fixes: 'ضعف فهم Optimizers',
    supports: 'مرحلة التعلم العميق',
    color: '#7c3aed',
  },
  {
    id: 7,
    title: 'Convolutional Neural Networks Visualized',
    source: 'Deep Learning Bootcamp',
    lesson: 'الدرس 22 — الوحدة 5',
    duration: '28 دقيقة',
    topic: 'التعلم العميق',
    goal: 'فهم كيف تستخرج CNN الميزات من الصور',
    reason: 'CNN هي الجسر بين التعلم العميق ورؤية الحاسوب.',
    fixes: 'ضعف CNN',
    supports: 'مرحلة التعلم العميق ورؤية الحاسوب',
    color: '#7c3aed',
  },
  {
    id: 8,
    title: 'Probability Distributions Crash Course',
    source: 'Statistics for Data Science',
    lesson: 'الدرس 3 — الوحدة 1',
    duration: '16 دقيقة',
    topic: 'الإحصاء',
    goal: 'إتقان التوزيعات الاحتمالية الأكثر استخداماً في ML',
    reason: 'التوزيعات الاحتمالية أساس نماذج Bayesian والتقييم الإحصائي.',
    fixes: 'ضعف التوزيعات الاحتمالية',
    supports: 'مرحلة الإحصاء والرياضيات',
    color: '#f59e0b',
  },
];

const JOURNEY_CONNECTIONS = [
  {
    topic: 'الإحصاء والرياضيات',
    course: 'Mathematics for Machine Learning',
    lessons: ['Bayesian Thinking Explained', 'Probability Distributions Crash Course'],
    outcome: 'جاهز للتعلم العميق',
    topicColor: '#f59e0b',
    outcomeColor: '#22c55e',
  },
  {
    topic: 'التعلم العميق',
    course: 'Deep Learning Specialization',
    lessons: ['Understanding Backpropagation', 'Gradient Descent Variants', 'CNN Visualized'],
    outcome: 'جاهز لـ Computer Vision',
    topicColor: '#7c3aed',
    outcomeColor: '#22c55e',
  },
  {
    topic: 'رؤية الحاسوب',
    course: 'Computer Vision with Python',
    lessons: ['YOLO Object Detection Practical'],
    outcome: 'جاهز للـ NLP والـ Transformers',
    topicColor: '#0ea5e9',
    outcomeColor: '#22c55e',
  },
];

const OUTCOMES = [
  'إغلاق الفجوات المعرفية الحرجة في Backpropagation والإحصاء',
  'تحسين دقة التفكير الرياضي لدعم التعلم العميق',
  'إتقان المتطلبات الأساسية للانتقال لمراحل متقدمة',
  'الاستعداد الكامل لـ Computer Vision وNLP',
  'رفع نتيجة التقييم من 41% إلى أكثر من 75% في التعلم العميق',
  'بناء مشاريع عملية حقيقية قابلة للعرض في portfolio',
];

const totalHours = 160;
const origPrice = 900;
const discountPct = 50;
const finalPrice = origPrice * (1 - discountPct / 100);

/* ═══════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════ */
const S: React.CSSProperties = {
  fontFamily: 'Inter, system-ui, sans-serif',
  direction: 'rtl',
};

function Tag({ label, color, bg }: { label: string; color: string; bg: string }) {
  return (
    <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20,
      background: bg, color, border: `1px solid ${color}44`, whiteSpace: 'nowrap' as const }}>
      {label}
    </span>
  );
}

function SectionHead({ icon: Icon, color, title, subtitle }: {
  icon: React.ElementType; color: string; title: string; subtitle?: string;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
      <div style={{ padding: 10, borderRadius: 12, background: `${color}18`, border: `1px solid ${color}44`, flexShrink: 0 }}>
        <Icon size={20} color={color} />
      </div>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--foreground)', margin: 0 }}>{title}</h2>
        {subtitle && <p style={{ fontSize: 13, color: 'var(--muted-foreground)', margin: '3px 0 0' }}>{subtitle}</p>}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════ */
export function AILearningPackage() {
  const [activeTab, setActiveTab] = useState<'courses' | 'lessons'>('courses');

  return (
    /* ── Page-level wrapper: just controls max-width & outer spacing ── */
    <div style={{ ...S, maxWidth: 1280, margin: '0 auto', padding: '0 24px 80px' }}>

      {/* divider label */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(to left, rgba(245,158,11,0.4), transparent)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 20px', borderRadius: 24,
          background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.5)' }}>
          <Package size={14} color="#f59e0b" />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#f59e0b', letterSpacing: 1 }}>حزمة التعلم الشخصية</span>
        </div>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, rgba(245,158,11,0.4), transparent)' }} />
      </div>

      {/* ════════════════════════════════════════════════
          ONE UNIFIED PARENT CONTAINER
      ════════════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        style={{
          position: 'relative',
          borderRadius: 28,
          border: '1.5px solid rgba(245,158,11,0.4)',
          background: 'var(--card)',
          boxShadow: '0 0 80px rgba(245,158,11,0.07), 0 0 60px rgba(124,58,237,0.07), 0 12px 60px rgba(0,0,0,0.18)',
          backdropFilter: 'blur(20px)',
          overflow: 'hidden',
        }}
      >

        {/* Ambient glow blobs — purely decorative */}
        <div style={{ position: 'absolute', top: -100, right: -80, width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.09) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -80, left: -60, width: 340, height: 340, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 65%)', pointerEvents: 'none' }} />

        {/* ── Container title bar ── */}
        <div style={{ padding: '28px 36px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ padding: 10, borderRadius: 14, background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.4)', flexShrink: 0 }}>
            <Package size={22} color="#fbbf24" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: 22, fontWeight: 900, color: 'var(--foreground)', margin: 0 }}>
                🎯 حزمتك التعليمية الشخصية
              </h2>
              <span style={{ fontSize: 10, padding: '3px 9px', borderRadius: 20, background: 'rgba(124,58,237,0.2)', color: '#a78bfa', border: '1px solid rgba(124,58,237,0.4)', fontWeight: 700 }}>AI Generated</span>
              <span style={{ fontSize: 10, padding: '3px 9px', borderRadius: 20, background: 'rgba(245,158,11,0.15)', color: '#fbbf24', border: '1px solid rgba(245,158,11,0.4)', fontWeight: 700 }}>خصم 50%</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--muted-foreground)', margin: '4px 0 0' }}>
              تحليل كامل لرحلتك · {COURSES.length} دورات · {LESSONS.length} دروس مختارة · خطة عمل متكاملة
            </p>
          </div>
        </div>

        {/* ══ § 1 HERO CARD ══════════════════════════════════════ */}
        <div style={{ padding: '36px 36px 32px', position: 'relative', overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(28,10,55,0.85) 0%, rgba(45,20,75,0.8) 50%, rgba(15,35,15,0.75) 100%)' }}>

          {/* Glow orbs */}
          <div style={{ position: 'absolute', top: -60, right: -60, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -40, left: -40, width: 240, height: 240, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.2) 0%, transparent 70%)', pointerEvents: 'none' }} />

          <div style={{ position: 'relative', display: 'flex', gap: 48, alignItems: 'center', flexWrap: 'wrap' }}>

            {/* Left: Info */}
            <div style={{ flex: 1, minWidth: 280 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ padding: '6px 14px', borderRadius: 20, background: 'rgba(124,58,237,0.25)', border: '1px solid #7c3aed', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Brain size={14} color="#a78bfa" />
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#a78bfa', letterSpacing: 1 }}>AI Generated Package</span>
                </div>
                <div style={{ padding: '6px 14px', borderRadius: 20, background: 'rgba(245,158,11,0.2)', border: '1px solid #d97706' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#fbbf24' }}>50% خصم حصري</span>
                </div>
              </div>

              <h1 style={{ fontSize: 32, fontWeight: 900, color: 'white', margin: '0 0 12px', lineHeight: 1.25 }}>
                🎯 حزمتك التعليمية الشخصية
              </h1>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, margin: '0 0 28px', maxWidth: 500 }}>
                تم إنشاء هذه الحزمة تلقائياً بالذكاء الاصطناعي لمساعدتك على إغلاق فجواتك المعرفية وتسريع رحلتك نحو الهدف.
              </p>

              {/* Stats row */}
              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginBottom: 32 }}>
                {[
                  { icon: BookOpen, label: 'دورة كاملة',        value: `${COURSES.length}`,  color: '#a78bfa' },
                  { icon: Play,     label: 'درس مختار بالـ AI', value: `${LESSONS.length}`,  color: '#fbbf24' },
                  { icon: Clock,    label: 'ساعة تعليمية',      value: `${totalHours}+`,     color: '#34d399' },
                  { icon: Target,   label: 'فجوة مُعالَجة',     value: '12',                 color: '#f87171' },
                ].map(s => (
                  <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ padding: 8, borderRadius: 10, background: `${s.color}22`, border: `1px solid ${s.color}44` }}>
                      <s.icon size={16} color={s.color} />
                    </div>
                    <div>
                      <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.value}</div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', marginTop: 1 }}>{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button style={{ padding: '16px 40px', borderRadius: 14, fontWeight: 800, fontSize: 16, color: 'white', cursor: 'pointer',
                background: 'linear-gradient(135deg,#7c3aed,#5b21b6)', border: 'none',
                boxShadow: '0 8px 32px rgba(124,58,237,0.5)', letterSpacing: 0.5 }}>
                الاشتراك في الحزمة ←
              </button>
            </div>

            {/* Right: Pricing card */}
            <div style={{ flexShrink: 0, borderRadius: 20, padding: '32px 28px', minWidth: 240, textAlign: 'center' as const,
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(12px)' }}>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', textDecoration: 'line-through', marginBottom: 4 }}>
                السعر الأصلي: {origPrice} جنيه
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#fbbf24', marginBottom: 12 }}>
                خصم الذكاء الاصطناعي {discountPct}%
              </div>
              <div style={{ fontSize: 52, fontWeight: 900, color: '#fbbf24', lineHeight: 1, marginBottom: 4 }}>
                {finalPrice}
              </div>
              <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', marginBottom: 24 }}>جنيه مصري فقط</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>
                يشمل: {COURSES.length} دورات كاملة<br />
                + {LESSONS.length} دروس مختارة بالـ AI<br />
                + وصول مدى الحياة
              </div>
              <div style={{ marginTop: 20, padding: '8px 0', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: 11, color: '#4ade80', fontWeight: 700 }}>✓ ضمان استرداد 30 يوم</div>
              </div>
            </div>

          </div>
        </div>
        {/* end § 1 hero */}

        {/* divider */}
        <div style={{ height: 1, background: 'linear-gradient(to right, transparent, var(--border), transparent)' }} />

        {/* ══ § 2  COURSES & LESSONS (TABS) ═════════════════ */}
        <div style={{ padding: '32px 36px' }}>

          {/* Tab switcher */}
          <div style={{ display: 'flex', gap: 4, marginBottom: 28, background: 'var(--muted)', borderRadius: 14, padding: 4, width: 'fit-content' }}>
            {([
              { key: 'courses', label: `الدورات الكاملة (${COURSES.length})`, icon: BookOpen },
              { key: 'lessons', label: `دروس الذكاء الاصطناعي (${LESSONS.length})`, icon: Play },
            ] as const).map(tab => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 700, transition: 'all 0.2s',
                  background: activeTab === tab.key ? 'var(--primary)' : 'transparent',
                  color: activeTab === tab.key ? 'white' : 'var(--muted-foreground)' }}>
                <tab.icon size={15} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* COURSES TAB */}
          {activeTab === 'courses' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
              {COURSES.map((course, i) => (
                <motion.div key={course.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  style={{ borderRadius: 20, background: 'var(--card)', border: `1px solid var(--border)`, overflow: 'hidden',
                    boxShadow: '0 4px 24px rgba(0,0,0,0.12)', transition: 'transform 0.2s, box-shadow 0.2s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 12px 40px ${course.color}33`; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 24px rgba(0,0,0,0.12)'; }}>

                  {/* Thumbnail */}
                  <div style={{ height: 110, background: `linear-gradient(135deg, ${course.color}cc, ${course.color}55)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                    <span style={{ fontSize: 36, fontWeight: 900, color: 'rgba(255,255,255,0.3)' }}>{course.thumbnail}</span>
                    <div style={{ position: 'absolute', top: 12, right: 12 }}>
                      <Tag label={course.badge} color={course.badgeColor} bg={`${course.badgeColor}22`} />
                    </div>
                    <div style={{ position: 'absolute', bottom: 12, left: 12, display: 'flex', gap: 6 }}>
                      <Tag label={course.level} color="white" bg="rgba(0,0,0,0.35)" />
                    </div>
                  </div>

                  <div style={{ padding: '18px 20px' }}>
                    <h3 style={{ fontSize: 15, fontWeight: 800, color: 'var(--foreground)', margin: '0 0 6px', lineHeight: 1.35 }}>{course.title}</h3>
                    <p style={{ fontSize: 12, color: 'var(--muted-foreground)', margin: '0 0 14px', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Users size={12} /> {course.instructor} &nbsp;·&nbsp; <Clock size={12} /> {course.duration}
                    </p>

                    {/* AI Reason */}
                    <div style={{ borderRadius: 10, padding: '10px 12px', background: `${course.color}12`, border: `1px solid ${course.color}33`, marginBottom: 14 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
                        <Brain size={11} color={course.color} />
                        <span style={{ fontSize: 10, fontWeight: 700, color: course.color }}>لماذا اختار الـ AI هذه الدورة</span>
                      </div>
                      <p style={{ fontSize: 12, color: 'var(--muted-foreground)', margin: 0, lineHeight: 1.55 }}>{course.aiReason}</p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 10, color: '#f87171', background: '#f8717122', padding: '3px 9px', borderRadius: 20, border: '1px solid #f8717133' }}>
                        تُعالج: {course.fixes}
                      </span>
                      <span style={{ fontSize: 16, fontWeight: 800, color: course.color }}>{course.originalPrice} EGP</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* LESSONS TAB */}
          {activeTab === 'lessons' && (
            <div>
              <div style={{ borderRadius: 14, padding: '12px 18px', background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.3)', marginBottom: 20, display: 'flex', gap: 10, alignItems: 'center' }}>
                <Sparkles size={16} color="#a78bfa" />
                <p style={{ fontSize: 13, color: 'var(--muted-foreground)', margin: 0 }}>
                  <strong style={{ color: 'var(--foreground)' }}>دروس مختارة بالذكاء الاصطناعي — </strong>
                  لإصلاح فجوات معرفية محددة دون الحاجة لدورة كاملة
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 }}>
                {LESSONS.map((lesson, i) => (
                  <motion.div key={lesson.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    style={{ borderRadius: 18, background: 'var(--card)', border: `1px solid var(--border)`, padding: '18px 20px', position: 'relative', overflow: 'hidden' }}>

                    {/* Color accent strip */}
                    <div style={{ position: 'absolute', top: 0, right: 0, width: 4, height: '100%', background: lesson.color, borderRadius: '0 18px 18px 0' }} />

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <div style={{ padding: '5px 10px', borderRadius: 8, background: `${lesson.color}22`, border: `1px solid ${lesson.color}44`, display: 'flex', alignItems: 'center', gap: 5 }}>
                          <Zap size={11} color={lesson.color} />
                          <span style={{ fontSize: 9, fontWeight: 700, color: lesson.color }}>AI Selected</span>
                        </div>
                        <Tag label={lesson.topic} color="var(--muted-foreground)" bg="var(--muted)" />
                      </div>
                      <span style={{ fontSize: 11, color: 'var(--muted-foreground)', display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                        <Clock size={11} /> {lesson.duration}
                      </span>
                    </div>

                    <h3 style={{ fontSize: 14, fontWeight: 800, color: 'var(--foreground)', margin: '0 0 4px' }}>{lesson.title}</h3>
                    <p style={{ fontSize: 12, color: 'var(--muted-foreground)', margin: '0 0 12px' }}>
                      {lesson.source} — {lesson.lesson}
                    </p>

                    {/* Goal */}
                    <p style={{ fontSize: 12, color: 'var(--foreground)', lineHeight: 1.55, margin: '0 0 12px', opacity: 0.8 }}>
                      🎯 {lesson.goal}
                    </p>

                    {/* AI reason */}
                    <div style={{ borderRadius: 8, padding: '9px 12px', background: `${lesson.color}10`, border: `1px solid ${lesson.color}2a`, marginBottom: 12 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: lesson.color }}>سبب الاختيار: </span>
                      <span style={{ fontSize: 11, color: 'var(--muted-foreground)' }}>{lesson.reason}</span>
                    </div>

                    {/* Fixes + Supports */}
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 10, padding: '3px 9px', borderRadius: 20, background: '#f8717118', color: '#f87171', border: '1px solid #f8717130' }}>
                        يُصلح: {lesson.fixes}
                      </span>
                      <span style={{ fontSize: 10, padding: '3px 9px', borderRadius: 20, background: '#4ade8018', color: '#4ade80', border: '1px solid #4ade8030' }}>
                        يدعم: {lesson.supports}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

        </div>
        {/* end § 2 courses/lessons */}

        {/* divider */}
        <div style={{ height: 1, background: 'linear-gradient(to right, transparent, var(--border), transparent)' }} />

        {/* ══ § 3  LEARNING JOURNEY CONNECTION ══════════════ */}
        <div style={{ padding: '32px 36px' }}>
          <SectionHead icon={ChevronRight} color="#22c55e" title="ربط الحزمة بالخريطة التعليمية"
            subtitle="كل توصية مرتبطة بفجوة محددة في مسارك" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {JOURNEY_CONNECTIONS.map((jc, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ borderRadius: 18, background: 'var(--card)', border: '1px solid var(--border)', padding: '20px 24px',
                  display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>

                {/* Topic */}
                <div style={{ textAlign: 'center' as const, flexShrink: 0 }}>
                  <div style={{ padding: '8px 18px', borderRadius: 12, background: `${jc.topicColor}18`, border: `1.5px solid ${jc.topicColor}55` }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: jc.topicColor }}>{jc.topic}</span>
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--muted-foreground)', marginTop: 4 }}>الموضوع</div>
                </div>

                <ArrowDown size={16} color="var(--muted-foreground)" style={{ flexShrink: 0 }} />

                {/* Course */}
                <div style={{ textAlign: 'center' as const, flexShrink: 0 }}>
                  <div style={{ padding: '8px 18px', borderRadius: 12, background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.35)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <BookOpen size={13} color="#a78bfa" />
                      <span style={{ fontSize: 12, fontWeight: 700, color: '#a78bfa' }}>{jc.course}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--muted-foreground)', marginTop: 4 }}>الدورة الموصى بها</div>
                </div>

                <ArrowDown size={16} color="var(--muted-foreground)" style={{ flexShrink: 0 }} />

                {/* Lessons */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {jc.lessons.map(l => (
                      <div key={l} style={{ padding: '6px 12px', borderRadius: 8, background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', display: 'flex', alignItems: 'center', gap: 5 }}>
                        <Play size={10} color="#fbbf24" />
                        <span style={{ fontSize: 11, color: '#fbbf24' }}>{l}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--muted-foreground)', marginTop: 5 }}>الدروس المختارة</div>
                </div>

                <ArrowDown size={16} color="var(--muted-foreground)" style={{ flexShrink: 0 }} />

                {/* Outcome */}
                <div style={{ textAlign: 'center' as const, flexShrink: 0 }}>
                  <div style={{ padding: '8px 18px', borderRadius: 12, background: 'rgba(34,197,94,0.12)', border: '1.5px solid rgba(34,197,94,0.4)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <CheckCircle size={13} color="#4ade80" />
                      <span style={{ fontSize: 12, fontWeight: 700, color: '#4ade80' }}>{jc.outcome}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--muted-foreground)', marginTop: 4 }}>النتيجة المتوقعة</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        {/* end § 3 journey */}

        {/* divider */}
        <div style={{ height: 1, background: 'linear-gradient(to right, transparent, var(--border), transparent)' }} />

        {/* ══ § 4  PACKAGE VALUE BREAKDOWN ══════════════════ */}
        <div style={{ padding: '32px 36px' }}>
          <SectionHead icon={BarChart3} color="#fbbf24" title="تفصيل قيمة الحزمة" />
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ borderRadius: 22, background: 'var(--card)', border: '1px solid var(--border)', overflow: 'hidden' }}>

            {/* Header */}
            <div style={{ padding: '20px 28px', background: 'linear-gradient(135deg,rgba(245,158,11,0.15),rgba(124,58,237,0.1))', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Star size={20} color="#fbbf24" />
                <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--foreground)' }}>ما تحصل عليه</span>
              </div>
              <div style={{ padding: '8px 20px', borderRadius: 20, background: 'rgba(245,158,11,0.2)', border: '1px solid #d97706' }}>
                <span style={{ fontSize: 16, fontWeight: 900, color: '#fbbf24' }}>وفّر {discountPct}% 🎉</span>
              </div>
            </div>

            {/* Items */}
            <div style={{ padding: '20px 28px' }}>
              {[
                { label: `${COURSES.length} دورات كاملة`,       value: `${origPrice * 0.7} EGP`, icon: BookOpen,  color: '#a78bfa' },
                { label: `${LESSONS.length} درس مختار بالـ AI`, value: `${origPrice * 0.2} EGP`, icon: Zap,       color: '#fbbf24' },
                { label: `${totalHours}+ ساعة تعليمية`,         value: 'مجاناً',                 icon: Clock,     color: '#34d399' },
                { label: 'وصول مدى الحياة',                    value: 'مجاناً',                 icon: BadgeCheck, color: '#60a5fa' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: i < 3 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ padding: 8, borderRadius: 10, background: `${item.color}18`, border: `1px solid ${item.color}33` }}>
                      <item.icon size={15} color={item.color} />
                    </div>
                    <span style={{ fontSize: 14, color: 'var(--foreground)' }}>{item.label}</span>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 700, color: item.color }}>{item.value}</span>
                </div>
              ))}

              {/* Total */}
              <div style={{ marginTop: 16, padding: '16px 20px', borderRadius: 14, background: 'linear-gradient(135deg,rgba(124,58,237,0.15),rgba(245,158,11,0.1))', border: '1px solid rgba(124,58,237,0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--muted-foreground)', textDecoration: 'line-through', marginBottom: 2 }}>السعر الأصلي: {origPrice} EGP</div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: '#fbbf24' }}>السعر النهائي: {finalPrice} EGP</div>
                </div>
                <button style={{ padding: '12px 28px', borderRadius: 12, fontWeight: 800, fontSize: 14, color: 'white', cursor: 'pointer',
                  background: 'linear-gradient(135deg,#7c3aed,#5b21b6)', border: 'none', boxShadow: '0 4px 20px rgba(124,58,237,0.4)' }}>
                  اشترك الآن ←
                </button>
              </div>
            </div>
          </motion.div>
        </div>
        {/* end § 4 value breakdown */}

        {/* divider */}
        <div style={{ height: 1, background: 'linear-gradient(to right, transparent, var(--border), transparent)' }} />

        {/* ══ § 5  EXPECTED OUTCOMES ═════════════════════════ */}
        <div style={{ padding: '32px 36px' }}>
          <SectionHead icon={TrendingUp} color="#4ade80" title="ماذا ستحقق بعد الحزمة"
            subtitle="النتائج المتوقعة بناءً على تحليل الذكاء الاصطناعي" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
            {OUTCOMES.map((outcome, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                style={{ borderRadius: 14, padding: '16px 18px', background: 'var(--card)',
                  border: '1px solid rgba(34,197,94,0.3)', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ flexShrink: 0, width: 28, height: 28, borderRadius: '50%', background: 'rgba(34,197,94,0.15)', border: '1.5px solid rgba(34,197,94,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CheckCircle size={14} color="#4ade80" />
                </div>
                <p style={{ fontSize: 13, color: 'var(--foreground)', margin: 0, lineHeight: 1.6, opacity: 0.9 }}>{outcome}</p>
              </motion.div>
            ))}
          </div>
        </div>
        {/* end § 5 outcomes */}

        {/* divider */}
        <div style={{ height: 1, background: 'linear-gradient(to right, transparent, var(--border), transparent)' }} />

        {/* ══ § 6  WHY THIS PACKAGE ══════════════════════════ */}
        <div style={{ padding: '32px 36px' }}>
          <div style={{ borderRadius: 16, padding: '28px 32px', position: 'relative', overflow: 'hidden',
            background: 'linear-gradient(135deg,rgba(124,58,237,0.1),rgba(14,165,233,0.06))',
            border: '1px solid rgba(124,58,237,0.25)' }}>
            <div style={{ position: 'absolute', top: -30, left: -30, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(124,58,237,0.12) 0%,transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ position: 'relative', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
              <div style={{ padding: 14, borderRadius: 16, background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.5)', flexShrink: 0 }}>
                <Brain size={26} color="#a78bfa" />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--foreground)' }}>لماذا تم إنشاء هذه الحزمة تحديداً لك؟</span>
                  <span style={{ fontSize: 10, padding: '3px 9px', borderRadius: 20, background: 'rgba(124,58,237,0.2)', color: '#a78bfa', border: '1px solid rgba(124,58,237,0.4)' }}>AI Insight</span>
                </div>
                <p style={{ fontSize: 15, color: 'var(--muted-foreground)', lineHeight: 1.85, margin: 0, maxWidth: 700, fontStyle: 'italic' }}>
                  "تحليل خريطتك الدراسية كشف عن ضعف في <strong style={{ color: '#f87171' }}>الإحصاء والأسس الرياضية</strong>، وهذا الضعف يؤثر مباشرة على قدرتك على تعلم <strong style={{ color: '#a78bfa' }}>التعلم العميق ورؤية الحاسوب</strong>. تم تصميم هذه الحزمة لتعزيز تلك المجالات تحديداً مع تجنب الدورات غير الضرورية — كل دورة وكل درس فيها له سبب واضح مرتبط بفجوة محددة في مسارك."
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* end § 6 why this package */}

      </motion.div>
      {/* END UNIFIED OUTER CONTAINER */}

    </div>
    /* end page wrapper */
  );
}
