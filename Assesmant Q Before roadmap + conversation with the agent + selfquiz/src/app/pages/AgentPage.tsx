import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Target,
  BookOpen,
  MessageSquare,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Send,
  Mic,
  Paperclip,
  RotateCcw,
  Plus,
  Bookmark,
  History,
  Brain,
  Sparkles,
  CheckCircle2,
  XCircle,
  Trophy,
  RefreshCw,
  Zap,
  Code2,
  List,
  ImageIcon,
  X,
  Loader2,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type View = "landing" | "roadmap" | "quiz" | "chat";
type RoadmapStep = "identity" | "topics" | "assessment" | "generating" | "result";
type QuizStep = "create" | "questions" | "result";

// ─── Track → Topics mapping (fuzzy-matched against typed track name) ──────────
const TRACK_TOPICS: { keywords: string[]; topics: string[] }[] = [
  { keywords: ["ai engineer", "ai ", "artificial intelligence", "machine learning", "ml engineer"], topics: ["Python", "Statistics", "Machine Learning", "Deep Learning", "Computer Vision", "NLP", "LLMs", "Data Engineering", "MLOps"] },
  { keywords: ["data science", "data scientist", "data analyst"], topics: ["Python", "Statistics", "SQL", "Data Wrangling", "Visualization", "Machine Learning", "Feature Engineering", "Probability"] },
  { keywords: ["frontend", "front end", "front-end", "ui engineer", "web design"], topics: ["HTML/CSS", "JavaScript", "TypeScript", "React", "Vue", "Next.js", "Accessibility", "Web Performance", "Testing"] },
  { keywords: ["backend", "back end", "back-end", "server", "node"], topics: ["Node.js", "Python", "Databases", "REST APIs", "Authentication", "Caching", "Microservices", "Docker", "SQL"] },
  { keywords: ["cyber", "security", "hacking", "penetration"], topics: ["Networking", "Linux", "Ethical Hacking", "Cryptography", "Web Security", "Forensics", "Incident Response", "OSINT"] },
  { keywords: ["cloud", "aws", "azure", "devops", "infrastructure", "sre"], topics: ["Linux", "Networking", "Docker", "Kubernetes", "CI/CD", "AWS", "Terraform", "Monitoring"] },
  { keywords: ["game", "unity", "unreal", "gamedev"], topics: ["C#", "C++", "Game Physics", "3D Math", "Unity", "Unreal Engine", "Shaders", "AI for Games"] },
  { keywords: ["mobile", "android", "ios", "flutter", "react native"], topics: ["Swift/Kotlin", "React Native", "Flutter", "State Management", "APIs", "Push Notifications", "App Store Publishing"] },
  { keywords: ["blockchain", "web3", "crypto", "solidity"], topics: ["Solidity", "Ethereum", "Smart Contracts", "DeFi", "Web3.js", "Cryptography", "Consensus Mechanisms"] },
];

const GENERIC_TOPICS = ["Programming Fundamentals", "Data Structures", "Algorithms", "Version Control (Git)", "Problem Solving", "System Design", "Testing", "Documentation"];

function getTopicsForTrack(track: string): string[] {
  const lower = track.toLowerCase();
  for (const entry of TRACK_TOPICS) {
    if (entry.keywords.some((k) => lower.includes(k.toLowerCase()))) return entry.topics;
  }
  return GENERIC_TOPICS;
}

// ─── Per-topic assessment question bank ───────────────────────────────────────
const TOPIC_QUESTIONS: Record<string, { text: string; type: "mcq" | "multi" | "text"; options?: string[] }[]> = {
  Python: [
    { text: "Which keyword is used to define a function in Python?", type: "mcq", options: ["function", "def", "fn", "define"] },
    { text: "What is the output of `len([1, 2, 3])`?", type: "mcq", options: ["2", "3", "4", "Error"] },
  ],
  Statistics: [
    { text: "What does standard deviation measure?", type: "mcq", options: ["Central tendency", "Spread of data", "Sample size", "Correlation"] },
    { text: "Mean, median, and mode are all measures of:", type: "mcq", options: ["Dispersion", "Central tendency", "Skewness", "Variance"] },
  ],
  "Machine Learning": [
    { text: "Which best describes supervised learning?", type: "mcq", options: ["Learning from unlabeled data", "Learning from labeled input-output pairs", "Reinforcement via rewards", "Dimensionality reduction"] },
    { text: "Select all supervised learning algorithms:", type: "multi", options: ["Linear Regression", "K-Means", "Random Forest", "PCA", "SVM"] },
    { text: "What is overfitting and how can it be mitigated?", type: "text" },
  ],
  "Deep Learning": [
    { text: "Which activation function is most common in hidden layers of deep networks?", type: "mcq", options: ["Sigmoid", "Tanh", "ReLU", "Softmax"] },
    { text: "What is the role of a loss function in neural network training?", type: "text" },
  ],
  "Computer Vision": [
    { text: "CNNs primarily operate on:", type: "mcq", options: ["Sequential text", "Tabular data", "Grid-structured data (images)", "Audio waveforms"] },
    { text: "What is the purpose of pooling layers in CNNs?", type: "mcq", options: ["Increase resolution", "Add nonlinearity", "Reduce spatial dimensions", "Apply batch normalization"] },
  ],
  NLP: [
    { text: "What does tokenization do in NLP?", type: "mcq", options: ["Removes stop words", "Splits text into tokens", "Converts text to embeddings", "Translates text"] },
    { text: "Briefly explain the attention mechanism in Transformers.", type: "text" },
  ],
  LLMs: [
    { text: "What does 'fine-tuning' an LLM mean?", type: "mcq", options: ["Training from scratch", "Adjusting model weights on a specific dataset", "Compressing the model", "Adding new layers"] },
    { text: "Select all techniques used to align LLMs with human preferences:", type: "multi", options: ["RLHF", "LoRA", "Backpropagation", "PEFT", "Dropout"] },
  ],
  "HTML/CSS": [
    { text: "Which property controls space between an element's content and its border?", type: "mcq", options: ["margin", "spacing", "padding", "gap"] },
    { text: "What does `display: flex` do?", type: "mcq", options: ["Creates a grid", "Enables flexbox on the container", "Hides the element", "Positions element absolutely"] },
  ],
  JavaScript: [
    { text: "What is a closure in JavaScript?", type: "text" },
    { text: "Select all falsy values in JavaScript:", type: "multi", options: ["0", '""', "null", "undefined", "1", '"false"'] },
  ],
  TypeScript: [
    { text: "The main advantage of TypeScript over JavaScript is:", type: "mcq", options: ["Faster runtime", "Static type checking", "Better browser support", "Smaller bundle size"] },
    { text: "What does the `interface` keyword define?", type: "mcq", options: ["A class", "A contract for object shapes", "A function signature", "A module"] },
  ],
  React: [
    { text: "What is the purpose of `useEffect` in React?", type: "mcq", options: ["Manage local state", "Perform side effects after render", "Memoize values", "Handle routing"] },
    { text: "Explain the difference between controlled and uncontrolled components.", type: "text" },
  ],
  "Node.js": [
    { text: "Node.js is primarily known for:", type: "mcq", options: ["Frontend framework", "Non-blocking I/O runtime", "Database system", "CSS processor"] },
    { text: "What is the Node.js event loop?", type: "text" },
  ],
  SQL: [
    { text: "Which SQL clause filters results?", type: "mcq", options: ["ORDER BY", "GROUP BY", "WHERE", "HAVING"] },
    { text: "What is the difference between INNER JOIN and LEFT JOIN?", type: "text" },
  ],
  Networking: [
    { text: "Which protocol is used for secure web communication?", type: "mcq", options: ["HTTP", "FTP", "HTTPS", "SMTP"] },
    { text: "What does DNS stand for?", type: "mcq", options: ["Dynamic Node System", "Domain Name System", "Data Network Service", "Digital Name Server"] },
  ],
  Linux: [
    { text: "Which command lists files in a directory?", type: "mcq", options: ["dir", "ls", "list", "show"] },
    { text: "What does `chmod 755 file.sh` do?", type: "text" },
  ],
};

const FALLBACK_QUESTIONS: { text: string; type: "mcq" | "multi" | "text"; options?: string[] }[] = [
  { text: "What is the most important concept you associate with this topic?", type: "text" },
  { text: "How comfortable are you applying this topic in real projects?", type: "mcq", options: ["Not yet comfortable", "Somewhat familiar", "Comfortable", "Expert level"] },
];

function buildAssessmentQuestions(topics: string[]): { text: string; type: "mcq" | "multi" | "text"; options?: string[]; topic: string }[] {
  const out: { text: string; type: "mcq" | "multi" | "text"; options?: string[]; topic: string }[] = [];
  for (const topic of topics) {
    const pool = TOPIC_QUESTIONS[topic] ?? FALLBACK_QUESTIONS;
    pool.slice(0, 2).forEach((q) => out.push({ ...q, topic }));
  }
  return out;
}

const CAREER_GOALS = ["Get My First Job", "Become AI Engineer", "Prepare For Internship", "Switch Career", "Freelancing", "Master The Field", "Other"];

// ─── Roadmap Background (parallax + abstract 3D elements) ────────────────────
function RoadmapBg({ children }: { children: React.ReactNode }) {
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const layer3Ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 100;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 100;
    if (layer1Ref.current) layer1Ref.current.style.transform = `translate(${dx * 0.06}px,${dy * 0.06}px)`;
    if (layer2Ref.current) layer2Ref.current.style.transform = `translate(${dx * -0.04}px,${dy * -0.04}px)`;
    if (layer3Ref.current) layer3Ref.current.style.transform = `translate(${dx * 0.025}px,${dy * 0.025}px)`;
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ background: "linear-gradient(145deg,#060612 0%,#0b0920 50%,#080c1a 100%)" }}
      onMouseMove={handleMouseMove}
    >
      {/* Layer 4 — ambient gradient wash */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[700px] h-[700px] rounded-full" style={{ background: "radial-gradient(circle,rgba(88,28,235,0.16) 0%,transparent 68%)", filter: "blur(70px)" }} />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full" style={{ background: "radial-gradient(circle,rgba(124,58,237,0.12) 0%,transparent 65%)", filter: "blur(55px)" }} />
        <div className="absolute top-1/2 -right-32 w-[400px] h-[400px] rounded-full" style={{ background: "radial-gradient(circle,rgba(99,102,241,0.1) 0%,transparent 65%)", filter: "blur(45px)" }} />
      </div>

      {/* Layer 3 — large blurred 3D shapes */}
      <div ref={layer3Ref} className="absolute inset-0 pointer-events-none" style={{ transition: "transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94)" }}>
        {/* Giant glass sphere top-left */}
        <div className="absolute -top-28 -left-28 w-[360px] h-[360px] rounded-full" style={{ background: "radial-gradient(circle at 32% 28%,rgba(255,255,255,0.07) 0%,rgba(139,92,246,0.05) 40%,transparent 72%)", border: "1px solid rgba(139,92,246,0.08)", filter: "blur(4px)", opacity: 0.9 }} />
        {/* Giant glass sphere bottom-right */}
        <div className="absolute -bottom-36 -right-24 w-[440px] h-[440px] rounded-full" style={{ background: "radial-gradient(circle at 28% 22%,rgba(255,255,255,0.06) 0%,rgba(99,102,241,0.04) 45%,transparent 68%)", border: "1px solid rgba(99,102,241,0.07)", filter: "blur(5px)", opacity: 0.85 }} />
        {/* Wireframe double ring — top right */}
        <div className="absolute top-12 right-10 opacity-[0.07]" style={{ width: 200, height: 200 }}>
          <div className="absolute inset-0 rounded-full" style={{ border: "1.5px solid rgba(139,92,246,0.7)", filter: "blur(1px)", transform: "rotateX(65deg) rotateZ(15deg)" }} />
          <div className="absolute inset-[28px] rounded-full" style={{ border: "1px solid rgba(167,139,250,0.5)", filter: "blur(1px)", transform: "rotateX(65deg) rotateZ(15deg)" }} />
        </div>
      </div>

      {/* Layer 2 — mid-ground animated abstractions */}
      <div ref={layer2Ref} className="absolute inset-0 pointer-events-none" style={{ transition: "transform 0.55s cubic-bezier(0.25,0.46,0.45,0.94)" }}>
        {/* Floating gradient blob 1 */}
        <motion.div animate={{ y: [-20,20,-20], x: [-8,8,-8] }} transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-[28%] w-[220px] h-[220px] rounded-full"
          style={{ background: "radial-gradient(circle,rgba(124,58,237,0.22) 0%,transparent 70%)", filter: "blur(35px)", opacity: 0.7 }} />
        {/* Floating gradient blob 2 */}
        <motion.div animate={{ y: [16,-16,16], x: [10,-10,10] }} transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute bottom-[28%] left-[18%] w-[170px] h-[170px] rounded-full"
          style={{ background: "radial-gradient(circle,rgba(99,102,241,0.18) 0%,transparent 70%)", filter: "blur(28px)", opacity: 0.65 }} />
        {/* Neural network node cluster — left (CSS animated) */}
        <motion.div
          animate={{ opacity: [0.06, 0.13, 0.06] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-[4%] w-[130px] h-[110px] -translate-y-1/2"
        >
          <svg viewBox="0 0 130 110" className="w-full h-full">
            <line x1="12" y1="55" x2="55" y2="22" stroke="rgba(167,139,250,1)" strokeWidth="0.8" />
            <line x1="55" y1="22" x2="98" y2="44" stroke="rgba(167,139,250,1)" strokeWidth="0.8" />
            <line x1="98" y1="44" x2="118" y2="88" stroke="rgba(167,139,250,1)" strokeWidth="0.8" />
            <line x1="55" y1="22" x2="75" y2="78" stroke="rgba(139,92,246,0.8)" strokeWidth="0.8" />
            <line x1="12" y1="55" x2="75" y2="78" stroke="rgba(139,92,246,0.7)" strokeWidth="0.8" />
            <line x1="98" y1="44" x2="75" y2="78" stroke="rgba(139,92,246,0.6)" strokeWidth="0.8" />
            <circle cx="12" cy="55" r="3.5" fill="rgba(167,139,250,0.9)" />
            <circle cx="55" cy="22" r="3.5" fill="rgba(167,139,250,0.9)" />
            <circle cx="98" cy="44" r="3.5" fill="rgba(167,139,250,0.9)" />
            <circle cx="75" cy="78" r="3.5" fill="rgba(167,139,250,0.9)" />
            <circle cx="118" cy="88" r="3.5" fill="rgba(167,139,250,0.9)" />
          </svg>
        </motion.div>
        {/* Rotating wireframe hexagon — bottom right (CSS animated) */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[20%] right-[5%] w-[80px] h-[80px]"
          style={{ opacity: 0.09 }}
        >
          <svg viewBox="0 0 80 80" className="w-full h-full">
            <polygon points="40,4 72,22 72,58 40,76 8,58 8,22" fill="none" stroke="rgba(139,92,246,0.9)" strokeWidth="1" />
            <polygon points="40,16 62,28 62,52 40,64 18,52 18,28" fill="none" stroke="rgba(99,102,241,0.6)" strokeWidth="0.7" />
          </svg>
        </motion.div>
        {/* Small glass sphere mid-left */}
        <motion.div animate={{ y:[-12,12,-12], opacity:[0.07,0.12,0.07] }} transition={{ duration:9, repeat:Infinity, ease:"easeInOut", delay:2 }}
          className="absolute top-[60%] left-[7%] w-[65px] h-[65px] rounded-full"
          style={{ background: "radial-gradient(circle at 30% 25%,rgba(255,255,255,0.4) 0%,rgba(139,92,246,0.15) 50%,transparent 75%)", border:"0.5px solid rgba(167,139,250,0.2)", filter:"blur(1.5px)" }} />
        {/* Soft glowing ring mid-right */}
        <motion.div animate={{ scale:[1,1.07,1], opacity:[0.06,0.11,0.06] }} transition={{ duration:7, repeat:Infinity, ease:"easeInOut" }}
          className="absolute top-[35%] right-[9%] w-[90px] h-[90px] rounded-full"
          style={{ border:"2px solid rgba(139,92,246,0.6)", filter:"blur(2.5px)", boxShadow:"0 0 18px rgba(139,92,246,0.1) inset" }} />
        {/* Abstract learning path arc — decorative (CSS animated) */}
        <motion.div
          className="absolute bottom-[10%] left-[30%] w-[160px] h-[60px]"
          style={{ opacity: 0.06 }}
          animate={{ x: [-4, 4, -4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 160 60" className="w-full h-full">
            <path d="M0 50 C40 10, 120 50, 160 10" fill="none" stroke="rgba(139,92,246,0.9)" strokeWidth="1.5" strokeDasharray="6 4" />
          </svg>
        </motion.div>
      </div>

      {/* Layer 1 — foreground micro particles */}
      <div ref={layer1Ref} className="absolute inset-0 pointer-events-none" style={{ transition: "transform 0.4s cubic-bezier(0.25,0.46,0.45,0.94)" }}>
        {[{x:"14%",y:"28%",s:3},{x:"73%",y:"16%",s:2},{x:"87%",y:"52%",s:2.5},{x:"41%",y:"76%",s:2},{x:"61%",y:"84%",s:3},{x:"26%",y:"61%",s:2},{x:"79%",y:"70%",s:2.5},{x:"50%",y:"10%",s:2}].map((p,i)=>(
          <motion.div key={i} className="absolute rounded-full" style={{ left:p.x, top:p.y, width:p.s, height:p.s, background:"rgba(167,139,250,0.7)", filter:"blur(0.5px)" }}
            animate={{ opacity:[0.15,0.65,0.15], scale:[0.8,1.4,0.8] }} transition={{ duration:3.5+i*0.6, repeat:Infinity, delay:i*0.55 }} />
        ))}
      </div>

      {/* Main content sits above all layers */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

// ─── Step Indicator ───────────────────────────────────────────────────────────
const ROADMAP_STEPS = [
  { label: "Identity" },
  { label: "Known Topics" },
  { label: "Assessment" },
  { label: "Generating" },
  { label: "Roadmap" },
];

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center mb-10">
      {ROADMAP_STEPS.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={s.label} className="flex items-center">
            <div className="flex flex-col items-center">
              {/* Circle */}
              <div className="relative flex items-center justify-center">
                {/* Pulse ring on active */}
                {active && (
                  <motion.div
                    className="absolute w-10 h-10 rounded-full border border-purple-500/60"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
                <div className={`relative w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-500 ${
                  done
                    ? "bg-purple-600 border-purple-500 text-white shadow-[0_0_10px_rgba(124,58,237,0.5)]"
                    : active
                    ? "bg-purple-600/20 border-purple-500 text-purple-300 shadow-[0_0_16px_rgba(124,58,237,0.55)]"
                    : "bg-slate-800/80 border-slate-700 text-slate-600"
                }`}
                  style={active ? { boxShadow: "0 0 0 3px rgba(124,58,237,0.15), 0 0 16px rgba(124,58,237,0.4)" } : undefined}
                >
                  {done
                    ? <CheckCircle2 className="w-4 h-4" />
                    : <span>{i + 1}</span>}
                </div>
              </div>
              <span className={`text-[10px] mt-2 font-medium whitespace-nowrap transition-colors duration-300 ${active ? "text-purple-400" : done ? "text-slate-400" : "text-slate-700"}`}>
                {s.label}
              </span>
            </div>
            {/* Connector line */}
            {i < ROADMAP_STEPS.length - 1 && (
              <div className="relative h-px w-10 md:w-14 mb-5 mx-1 bg-slate-800 overflow-hidden rounded-full">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{ background: "linear-gradient(90deg,#7c3aed,#a78bfa)" }}
                  initial={{ width: 0 }}
                  animate={{ width: done ? "100%" : "0%" }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const QUIZ_QUESTIONS_POOL: Record<string, { text: string; type: "mcq" | "tf" | "multi" | "short"; options?: string[]; answer?: string | string[] }[]> = {
  default: [
    { text: "What does API stand for?", type: "mcq", options: ["Application Program Interface", "Automated Process Integration", "Advanced Programming Interface", "Application Protocol Interface"], answer: "Application Program Interface" },
    { text: "Python is a statically typed language.", type: "tf", options: ["True", "False"], answer: "False" },
    { text: "Which of the following are JavaScript frameworks?", type: "multi", options: ["React", "Django", "Vue", "Angular", "Laravel"], answer: ["React", "Vue", "Angular"] },
    { text: "What is the time complexity of binary search?", type: "mcq", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], answer: "O(log n)" },
    { text: "Name one principle of SOLID design.", type: "short" },
    { text: "Git is a version control system.", type: "tf", options: ["True", "False"], answer: "True" },
    { text: "What does CSS stand for?", type: "mcq", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Coded Style Syntax"], answer: "Cascading Style Sheets" },
    { text: "Which sorting algorithm has O(n log n) average time?", type: "mcq", options: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Selection Sort"], answer: "Merge Sort" },
    { text: "Select all valid HTTP methods.", type: "multi", options: ["GET", "POST", "FETCH", "DELETE", "SEND", "PUT"], answer: ["GET", "POST", "DELETE", "PUT"] },
    { text: "Explain what a closure is in programming.", type: "short" },
  ],
};

const CHAT_SUGGESTIONS = ["Explain Neural Networks", "What is React Context?", "Teach me Statistics", "Explain OOP principles", "Compare CNN vs Transformer"];


// ─── Glow Card ────────────────────────────────────────────────────────────────
function GlowCard({ children, className = "", glowColor = "purple", onClick }: { children: React.ReactNode; className?: string; glowColor?: "purple" | "amber" | "blue"; onClick?: () => void }) {
  const glows = { purple: "hover:shadow-[0_0_40px_rgba(124,58,237,0.3)]", amber: "hover:shadow-[0_0_40px_rgba(245,158,11,0.3)]", blue: "hover:shadow-[0_0_40px_rgba(59,130,246,0.3)]" };
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`bg-slate-900/80 border border-slate-700/60 rounded-2xl backdrop-blur-sm transition-all duration-300 ${glows[glowColor]} cursor-pointer ${className}`}
    >
      {children}
    </motion.div>
  );
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────
function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="w-full bg-slate-800 rounded-full h-1.5">
      <motion.div
        className="h-1.5 rounded-full bg-gradient-to-r from-purple-600 to-amber-500"
        initial={{ width: 0 }}
        animate={{ width: `${(current / total) * 100}%` }}
        transition={{ duration: 0.4 }}
      />
    </div>
  );
}

// ─── Robot SVG Mascot ─────────────────────────────────────────────────────────
function RobotMascot() {
  return (
    <svg viewBox="0 0 100 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Antenna */}
      <rect x="47" y="2" width="6" height="14" rx="3" fill="#a78bfa" />
      <circle cx="50" cy="2" r="5" fill="#c4b5fd" />
      {/* Head */}
      <rect x="18" y="14" width="64" height="50" rx="16" fill="white" />
      {/* Face visor */}
      <rect x="24" y="22" width="52" height="30" rx="10" fill="#1e1b4b" />
      {/* Eyes glow */}
      <ellipse cx="37" cy="37" rx="8" ry="8" fill="#6366f1" />
      <ellipse cx="63" cy="37" rx="8" ry="8" fill="#6366f1" />
      <ellipse cx="37" cy="37" rx="5" ry="5" fill="#a5b4fc" />
      <ellipse cx="63" cy="37" rx="5" ry="5" fill="#a5b4fc" />
      <circle cx="39" cy="35" r="2" fill="white" />
      <circle cx="65" cy="35" r="2" fill="white" />
      {/* Smile */}
      <path d="M38 46 Q50 54 62 46" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Ears */}
      <rect x="10" y="28" width="10" height="18" rx="5" fill="#e2e8f0" />
      <rect x="80" y="28" width="10" height="18" rx="5" fill="#e2e8f0" />
      {/* Neck */}
      <rect x="43" y="64" width="14" height="8" rx="4" fill="#cbd5e1" />
      {/* Body */}
      <rect x="22" y="72" width="56" height="34" rx="14" fill="#dde4f0" />
      {/* Chest plate */}
      <rect x="30" y="79" width="40" height="18" rx="8" fill="#c7d2fe" />
      <circle cx="50" cy="88" r="6" fill="#818cf8" />
      <circle cx="50" cy="88" r="3" fill="#4f46e5" />
    </svg>
  );
}

// ─── Landing Page ─────────────────────────────────────────────────────────────
function AgentLanding({ onSelect }: { onSelect: (v: View) => void }) {
  const cards = [
    {
      num: "01",
      view: "roadmap" as View,
      icon: Target,
      title: "Personalized Roadmap",
      description: "Generate a personalized learning roadmap based on your knowledge level and career goals.",
      cta: "Start Assessment",
      accent: "purple" as const,
      iconGradient: "from-purple-600 to-violet-700",
      btnClass: "bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white shadow-[0_4px_24px_rgba(124,58,237,0.45)] hover:shadow-[0_4px_32px_rgba(124,58,237,0.65)]",
      borderClass: "border-purple-500/20 hover:border-purple-500/50",
      glowClass: "hover:shadow-[0_0_48px_rgba(124,58,237,0.2)]",
    },
    {
      num: "02",
      view: "quiz" as View,
      icon: BookOpen,
      title: "Self Quiz",
      description: "Generate a custom quiz on any topic and instantly test your knowledge with AI.",
      cta: "Create Quiz",
      accent: "amber" as const,
      iconGradient: "from-amber-500 to-orange-600",
      btnClass: "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white shadow-[0_4px_24px_rgba(245,158,11,0.45)] hover:shadow-[0_4px_32px_rgba(245,158,11,0.65)]",
      borderClass: "border-amber-500/30 hover:border-amber-400/60",
      glowClass: "hover:shadow-[0_0_48px_rgba(245,158,11,0.2)]",
    },
    {
      num: "03",
      view: "chat" as View,
      icon: MessageSquare,
      title: "Chatting & Explanation",
      description: "Ask questions, explore concepts and learn through AI-powered conversations.",
      cta: "Start Chat",
      accent: "blue" as const,
      iconGradient: "from-blue-500 to-indigo-600",
      btnClass: "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-[0_4px_24px_rgba(59,130,246,0.45)] hover:shadow-[0_4px_32px_rgba(59,130,246,0.65)]",
      borderClass: "border-blue-500/20 hover:border-blue-500/50",
      glowClass: "hover:shadow-[0_0_48px_rgba(59,130,246,0.2)]",
    },
  ];

  const features = [
    { icon: Zap, label: "AI Powered", sub: "Driven by intelligent models" },
    { icon: Target, label: "Personalized", sub: "Tailors to your learning journey" },
    { icon: Sparkles, label: "Accurate & Fast", sub: "Precise and ready when you need it" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col" style={{ background: "linear-gradient(135deg, #04030f 0%, #0d0820 40%, #110c2a 70%, #0a0718 100%)" }}>

      {/* ── Space background: stars ── */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          [12, 15], [28, 8], [45, 22], [67, 6], [83, 18], [91, 35], [74, 45],
          [55, 52], [37, 65], [19, 72], [8, 55], [94, 68], [62, 78], [46, 88],
          [80, 82], [25, 90], [70, 12], [33, 40], [58, 30], [15, 45],
        ].map(([x, y], i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{ left: `${x}%`, top: `${y}%`, width: i % 3 === 0 ? 2 : 1, height: i % 3 === 0 ? 2 : 1 }}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 2 + (i % 4), repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </div>

      {/* ── Large planet orb — LEFT ── */}
      <div className="absolute -left-40 top-1/2 -translate-y-1/2 w-[420px] h-[420px] pointer-events-none">
        <div className="w-full h-full rounded-full" style={{ background: "radial-gradient(circle at 35% 35%, #7c3aed 0%, #4c1d95 45%, #1e1035 80%, transparent 100%)", filter: "blur(2px)", boxShadow: "0 0 80px 20px rgba(124,58,237,0.25)" }} />
        <div className="absolute inset-0 rounded-full border border-purple-500/10" />
        {/* Ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[100px] border-2 border-purple-500/15 rounded-full" style={{ transform: "translate(-50%,-50%) rotateX(75deg)" }} />
      </div>

      {/* ── Large planet orb — RIGHT ── */}
      <div className="absolute -right-44 top-1/2 -translate-y-1/2 w-[460px] h-[460px] pointer-events-none">
        <div className="w-full h-full rounded-full" style={{ background: "radial-gradient(circle at 35% 35%, #6d28d9 0%, #3b0764 50%, #150c2a 85%, transparent 100%)", filter: "blur(2px)", boxShadow: "0 0 100px 24px rgba(109,40,217,0.22)" }} />
        {/* Ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[110px] border-2 border-violet-500/12 rounded-full" style={{ transform: "translate(-50%,-50%) rotateX(75deg)" }} />
      </div>

      {/* ── Central purple radial glow ── */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 42%, rgba(109,40,217,0.18) 0%, transparent 70%)" }} />

      {/* ── Small floating orbs ── */}
      {[
        { size: 12, x: "22%", y: "20%", color: "rgba(124,58,237,0.6)" },
        { size: 8,  x: "75%", y: "15%", color: "rgba(139,92,246,0.5)" },
        { size: 6,  x: "60%", y: "70%", color: "rgba(245,158,11,0.4)" },
        { size: 10, x: "35%", y: "78%", color: "rgba(99,102,241,0.5)" },
      ].map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{ width: orb.size, height: orb.size, left: orb.x, top: orb.y, background: orb.color, filter: "blur(1px)" }}
          animate={{ y: [-6, 6, -6], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* ── Main content ── */}
      <div className="relative z-10 flex flex-col items-center flex-1 px-6 pt-10 pb-8">

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="text-center mb-10 max-w-3xl w-full">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium mb-7" style={{ background: "rgba(109,40,217,0.18)", borderColor: "rgba(139,92,246,0.35)", color: "#c4b5fd" }}>
            <Brain className="w-4 h-4" />
            Your AI Learning Companion
          </div>

          {/* Heading + Robot side by side */}
          <div className="flex items-center justify-center gap-4 mb-5">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-center">
              <span className="text-white">Welcome to </span>
              <span className="text-white">EduPlat</span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-violet-300 to-indigo-400 bg-clip-text text-transparent">
                Smart Agent
              </span>
            </h1>
            {/* Robot mascot */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden md:block flex-shrink-0 w-24 h-24 drop-shadow-[0_0_18px_rgba(139,92,246,0.7)]"
            >
              <RobotMascot />
            </motion.div>
          </div>

          {/* Subtitle */}
          <div className="flex items-center justify-center gap-2 text-slate-400 text-base">
            <span className="text-purple-400 text-lg">✦</span>
            <span>What do you plan to do today?</span>
            <span className="text-purple-400 text-lg">✦</span>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl w-full mb-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.view}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.12 + 0.25 }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(card.view)}
              className={`relative flex flex-col p-6 rounded-2xl border cursor-pointer transition-all duration-300 ${card.borderClass} ${card.glowClass}`}
              style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(12px)" }}
            >
              {/* Card number */}
              <span className="text-xs font-bold tracking-widest mb-4" style={{ color: "rgba(167,139,250,0.5)" }}>
                {card.num}
              </span>

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl mb-5 flex items-center justify-center bg-gradient-to-br ${card.iconGradient} shadow-lg`}>
                <card.icon className="w-5 h-5 text-white" />
              </div>

              {/* Text */}
              <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-5">{card.description}</p>

              {/* CTA Button */}
              <button className={`w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${card.btnClass}`}>
                {card.cta}
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Subtle inner glow at top */}
              <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl" style={{ background: card.accent === "purple" ? "linear-gradient(90deg,transparent,rgba(139,92,246,0.5),transparent)" : card.accent === "amber" ? "linear-gradient(90deg,transparent,rgba(245,158,11,0.5),transparent)" : "linear-gradient(90deg,transparent,rgba(99,102,241,0.5),transparent)" }} />
            </motion.div>
          ))}
        </div>

        {/* Feature pills */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }} className="flex flex-wrap items-center justify-center gap-4">
          {features.map((f) => (
            <div key={f.label} className="flex items-center gap-3 px-5 py-2.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,92,246,0.2)" }}>
              <div className="w-7 h-7 rounded-full bg-purple-600/30 flex items-center justify-center flex-shrink-0">
                <f.icon className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white leading-tight">{f.label}</p>
                <p className="text-[10px] text-slate-500 leading-tight">{f.sub}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// ─── Roadmap Flow ─────────────────────────────────────────────────────────────
function RoadmapFlow({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState<RoadmapStep>("identity");
  const [studentName, setStudentName] = useState("");
  const [trackInput, setTrackInput] = useState("");
  const [availableTopics, setAvailableTopics] = useState<string[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedGoal, setSelectedGoal] = useState("");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({});
  const [loadingMsg, setLoadingMsg] = useState(0);
  const [assessmentQuestions, setAssessmentQuestions] = useState<ReturnType<typeof buildAssessmentQuestions>>([]);

  const STEP_INDEX: Record<RoadmapStep, number> = { identity: 0, topics: 1, assessment: 2, generating: 3, result: 4 };

  const loadingMessages = [
    "Analyzing your knowledge profile...",
    "Identifying strengths and weaknesses...",
    "Generating personalized roadmap...",
    "Selecting recommended courses...",
    "Building learning journey...",
  ];

  useEffect(() => {
    if (step === "generating") {
      setLoadingMsg(0);
      const interval = setInterval(() => {
        setLoadingMsg((prev) => {
          if (prev >= loadingMessages.length - 1) {
            clearInterval(interval);
            setTimeout(() => setStep("result"), 800);
            return prev;
          }
          return prev + 1;
        });
      }, 1100);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleIdentityContinue = () => {
    if (!studentName.trim() || !trackInput.trim()) return;
    const topics = getTopicsForTrack(trackInput);
    setAvailableTopics(topics);
    setSelectedTopics([]);
    setStep("topics");
  };

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) => prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]);
  };

  const handleTopicsContinue = () => {
    const qs = buildAssessmentQuestions(selectedTopics);
    setAssessmentQuestions(qs);
    setCurrentQ(0);
    setAnswers({});
    setStep("assessment");
  };

  const currentQuestion = assessmentQuestions[currentQ];

  // Derive roadmap phases from track + unselected topics (knowledge gaps)
  const unknownTopics = availableTopics.filter((t) => !selectedTopics.includes(t));
  const knownTopics = selectedTopics;
  const roadmapPhases = [
    { phase: "Phase 1", title: "Reinforce Your Foundations", duration: "2–3 weeks", topics: knownTopics.slice(0, 3), note: "Deepen existing knowledge", status: "current" },
    { phase: "Phase 2", title: "Bridge the Gaps", duration: "4–6 weeks", topics: unknownTopics.slice(0, 4), note: "Core gaps to close", status: "upcoming" },
    { phase: "Phase 3", title: "Advanced Topics", duration: "6–8 weeks", topics: unknownTopics.slice(4, 8), note: "Build expertise", status: unknownTopics.length > 4 ? "upcoming" : "locked" },
    { phase: "Phase 4", title: "Specialization & Projects", duration: "4–6 weeks", topics: ["Capstone Project", "Portfolio Building", "Interview Preparation"], note: "Apply everything", status: "locked" },
  ];

  // ── Step 1: Identity ──────────────────────────────────────────────────────
  if (step === "identity") return (
    <RoadmapBg>
      <div className="min-h-screen px-6 py-10">
        <div className="max-w-xl mx-auto">
          <motion.button
            onClick={onBack}
            whileHover={{ x: -3 }}
            className="flex items-center gap-2 text-slate-500 hover:text-white mb-10 transition-colors text-sm group"
          >
            <ChevronLeft className="w-4 h-4 group-hover:text-purple-400 transition-colors" /> Back to Agent
          </motion.button>

          <StepIndicator current={0} />

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-purple-400 text-xs font-medium mb-6" style={{ background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.3)" }}>
              <Target className="w-3.5 h-3.5" /> Personalized Roadmap
            </div>
            <h2 className="text-3xl font-bold text-white mb-1">Let's get started</h2>
            <p className="text-slate-500 mb-8 text-sm">Tell us who you are and what you want to learn.</p>

            {/* Glass form card */}
            <div
              className="rounded-2xl p-7 space-y-6"
              style={{
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(124,58,237,0.2)",
                boxShadow: "0 0 0 1px rgba(124,58,237,0.06) inset, 0 24px 64px rgba(0,0,0,0.4), 0 0 40px rgba(124,58,237,0.08)",
              }}
            >
              {/* Top edge glow */}
              <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl" style={{ background: "linear-gradient(90deg,transparent,rgba(139,92,246,0.4),transparent)" }} />

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Student Name</label>
                <input
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter your full name..."
                  className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all duration-300"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: studentName ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.08)",
                    boxShadow: studentName ? "0 0 0 3px rgba(124,58,237,0.12), 0 0 16px rgba(124,58,237,0.12)" : "none",
                  }}
                  onFocus={e => { e.currentTarget.style.border = "1px solid rgba(124,58,237,0.55)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(124,58,237,0.14), 0 0 18px rgba(124,58,237,0.14)"; }}
                  onBlur={e => { e.currentTarget.style.border = studentName ? "1px solid rgba(124,58,237,0.4)" : "1px solid rgba(255,255,255,0.08)"; e.currentTarget.style.boxShadow = studentName ? "0 0 0 3px rgba(124,58,237,0.1)" : "none"; }}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1">Desired Learning Track</label>
                <p className="text-xs text-slate-600 mb-2.5">Type any track — we will find the right topics for you.</p>
                <input
                  value={trackInput}
                  onChange={(e) => setTrackInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleIdentityContinue()}
                  placeholder="e.g. AI Engineer, Frontend, Cybersecurity..."
                  className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all duration-300"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: trackInput ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.08)",
                    boxShadow: trackInput ? "0 0 0 3px rgba(124,58,237,0.12), 0 0 16px rgba(124,58,237,0.12)" : "none",
                  }}
                  onFocus={e => { e.currentTarget.style.border = "1px solid rgba(124,58,237,0.55)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(124,58,237,0.14), 0 0 18px rgba(124,58,237,0.14)"; }}
                  onBlur={e => { e.currentTarget.style.border = trackInput ? "1px solid rgba(124,58,237,0.4)" : "1px solid rgba(255,255,255,0.08)"; e.currentTarget.style.boxShadow = trackInput ? "0 0 0 3px rgba(124,58,237,0.1)" : "none"; }}
                />
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {["AI Engineer", "Machine Learning", "Frontend", "Backend", "Cybersecurity", "Data Science", "Cloud Engineering", "Game Development"].map((t) => (
                    <motion.button
                      key={t}
                      whileHover={{ scale: 1.04, y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setTrackInput(t)}
                      className="px-2.5 py-1 text-xs rounded-lg transition-all duration-200"
                      style={{
                        background: trackInput === t ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.04)",
                        border: trackInput === t ? "1px solid rgba(124,58,237,0.45)" : "1px solid rgba(255,255,255,0.07)",
                        color: trackInput === t ? "#c4b5fd" : "#64748b",
                        boxShadow: trackInput === t ? "0 0 10px rgba(124,58,237,0.2)" : "none",
                      }}
                    >
                      {t}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ y: -2, boxShadow: "0 8px 32px rgba(124,58,237,0.55), 0 0 0 1px rgba(139,92,246,0.3)" }}
              whileTap={{ scale: 0.97, y: 0 }}
              onClick={handleIdentityContinue}
              disabled={!studentName.trim() || !trackInput.trim()}
              className="w-full mt-5 flex items-center justify-center gap-2 py-4 font-semibold rounded-xl transition-all duration-300 disabled:cursor-not-allowed text-sm"
              style={{
                background: (studentName.trim() && trackInput.trim()) ? "linear-gradient(135deg,#7c3aed,#6d28d9)" : "rgba(30,27,75,0.5)",
                color: (studentName.trim() && trackInput.trim()) ? "white" : "#475569",
                boxShadow: (studentName.trim() && trackInput.trim()) ? "0 4px 20px rgba(124,58,237,0.4)" : "none",
                border: "1px solid rgba(124,58,237,0.2)",
              }}
            >
              Continue <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </RoadmapBg>
  );

  // ── Step 2: Known Topics + Career Goal ───────────────────────────────────
  if (step === "topics") return (
    <RoadmapBg>
      <div className="min-h-screen px-6 py-10">
        <div className="max-w-2xl mx-auto">
          <motion.button
            onClick={() => setStep("identity")}
            whileHover={{ x: -3 }}
            className="flex items-center gap-2 text-slate-500 hover:text-white mb-10 transition-colors text-sm group"
          >
            <ChevronLeft className="w-4 h-4 group-hover:text-purple-400 transition-colors" /> Back
          </motion.button>

          <StepIndicator current={1} />

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs text-slate-600">Track:</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(124,58,237,0.35)", color: "#c4b5fd" }}>{trackInput}</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-1">Map your knowledge</h2>
            <p className="text-slate-500 mb-7 text-sm">Select only topics you are <span className="text-slate-300 font-medium">already familiar with</span>. The rest will be part of your roadmap.</p>

            {/* Topic chip card */}
            <div
              className="relative rounded-2xl p-6 mb-4"
              style={{
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(124,58,237,0.18)",
                boxShadow: "0 0 0 1px rgba(124,58,237,0.05) inset, 0 20px 60px rgba(0,0,0,0.38), 0 0 30px rgba(124,58,237,0.07)",
              }}
            >
              <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl" style={{ background: "linear-gradient(90deg,transparent,rgba(139,92,246,0.35),transparent)" }} />
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-slate-200">Which topics are you already familiar with?</p>
                <AnimatePresence>
                  {selectedTopics.length > 0 && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="px-2.5 py-0.5 text-xs font-semibold rounded-full"
                      style={{ background: "rgba(124,58,237,0.2)", color: "#c4b5fd", border: "1px solid rgba(124,58,237,0.3)" }}
                    >
                      {selectedTopics.length} selected
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <div className="flex flex-wrap gap-2">
                {availableTopics.map((topic) => {
                  const isSel = selectedTopics.includes(topic);
                  return (
                    <motion.button
                      key={topic}
                      onClick={() => toggleTopic(topic)}
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      animate={isSel ? { scale: [1, 1.06, 1] } : {}}
                      transition={{ duration: 0.2 }}
                      className="relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-250 overflow-hidden"
                      style={isSel ? {
                        background: "rgba(124,58,237,0.22)",
                        border: "1px solid rgba(139,92,246,0.6)",
                        color: "#c4b5fd",
                        boxShadow: "0 0 14px rgba(124,58,237,0.28), 0 0 0 1px rgba(139,92,246,0.1) inset",
                      } : {
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.07)",
                        color: "#94a3b8",
                      }}
                    >
                      <span className="flex items-center gap-1.5">
                        <AnimatePresence mode="wait">
                          {isSel && (
                            <motion.span
                              key="check"
                              initial={{ opacity: 0, scale: 0, width: 0 }}
                              animate={{ opacity: 1, scale: 1, width: "auto" }}
                              exit={{ opacity: 0, scale: 0, width: 0 }}
                              className="inline-block"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                            </motion.span>
                          )}
                        </AnimatePresence>
                        {topic}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
              {selectedTopics.length === 0 && (
                <p className="text-xs text-slate-700 mt-4 italic">No topics selected — all topics will be treated as knowledge gaps and covered in your roadmap.</p>
              )}
            </div>

            {/* Knowledge gap preview */}
            <AnimatePresence>
              {selectedTopics.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                  animate={{ opacity: 1, height: "auto", marginBottom: 16 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  className="rounded-xl p-4 overflow-hidden"
                  style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.18)" }}
                >
                  <p className="text-xs font-semibold text-amber-400 mb-2">Knowledge gaps — will be covered in your roadmap</p>
                  <div className="flex flex-wrap gap-1.5">
                    {availableTopics.filter((t) => !selectedTopics.includes(t)).map((t) => (
                      <span key={t} className="px-2 py-0.5 text-xs rounded-lg" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "#64748b" }}>{t}</span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Career goal card */}
            <div
              className="relative rounded-2xl p-6"
              style={{
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(124,58,237,0.15)",
                boxShadow: "0 0 0 1px rgba(124,58,237,0.04) inset, 0 16px 48px rgba(0,0,0,0.34)",
              }}
            >
              <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl" style={{ background: "linear-gradient(90deg,transparent,rgba(139,92,246,0.25),transparent)" }} />
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-slate-200">Career goal <span className="font-normal text-slate-600 text-xs">(optional)</span></p>
                <AnimatePresence>
                  {selectedGoal && (
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setSelectedGoal("")}
                      className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
                    >
                      Clear
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {CAREER_GOALS.map((goal) => {
                  const isSel = selectedGoal === goal;
                  return (
                    <motion.button
                      key={goal}
                      onClick={() => setSelectedGoal(isSel ? "" : goal)}
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      className="px-4 py-3 rounded-xl text-sm font-medium text-left transition-all duration-250"
                      style={isSel ? {
                        background: "rgba(245,158,11,0.16)",
                        border: "1px solid rgba(245,158,11,0.45)",
                        color: "#fcd34d",
                        boxShadow: "0 0 14px rgba(245,158,11,0.18)",
                      } : {
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.07)",
                        color: "#94a3b8",
                      }}
                    >
                      {goal}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-5">
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleTopicsContinue}
                className="px-5 py-3 text-sm font-medium rounded-xl transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#64748b" }}
              >
                Skip goal
              </motion.button>
              <motion.button
                whileHover={{ y: -2, boxShadow: "0 8px 32px rgba(124,58,237,0.55), 0 0 0 1px rgba(139,92,246,0.3)" }}
                whileTap={{ scale: 0.97, y: 0 }}
                onClick={handleTopicsContinue}
                className="flex-1 flex items-center justify-center gap-2 py-3 font-semibold rounded-xl transition-all duration-300 text-sm text-white"
                style={{ background: "linear-gradient(135deg,#7c3aed,#6d28d9)", boxShadow: "0 4px 20px rgba(124,58,237,0.4)", border: "1px solid rgba(124,58,237,0.3)" }}
              >
                <Brain className="w-4 h-4" />
                {selectedTopics.length > 0 ? `Start Assessment (${selectedTopics.length} topic${selectedTopics.length > 1 ? "s" : ""})` : "Continue to Roadmap"}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </RoadmapBg>
  );

  // ── Step 3: Assessment (only selected topics) ────────────────────────────
  if (step === "assessment") {
    if (assessmentQuestions.length === 0) {
      setStep("generating");
      return null;
    }

    return (
      <RoadmapBg>
        <div className="min-h-screen px-6 py-10">
          <div className="max-w-2xl mx-auto">
            <motion.button
              onClick={() => setStep("topics")}
              whileHover={{ x: -3 }}
              className="flex items-center gap-2 text-slate-500 hover:text-white mb-10 transition-colors text-sm group"
            >
              <ChevronLeft className="w-4 h-4 group-hover:text-purple-400 transition-colors" /> Back
            </motion.button>

            <StepIndicator current={2} />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Header meta */}
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-slate-600">Assessing:</span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(124,58,237,0.35)", color: "#c4b5fd" }}>{currentQuestion?.topic}</span>
                    </div>
                    <p className="text-slate-400 text-sm">Question <span className="text-white font-bold">{currentQ + 1}</span> of {assessmentQuestions.length}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-600">Est. remaining</p>
                    <p className="text-slate-300 text-sm font-medium">{(assessmentQuestions.length - currentQ) * 2} min</p>
                  </div>
                </div>

                <ProgressBar current={currentQ + 1} total={assessmentQuestions.length} />

                {/* Question glass card */}
                <div
                  className="relative mt-6 rounded-2xl p-7"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(124,58,237,0.2)",
                    boxShadow: "0 0 0 1px rgba(124,58,237,0.06) inset, 0 24px 64px rgba(0,0,0,0.4), 0 0 40px rgba(124,58,237,0.08)",
                  }}
                >
                  <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl" style={{ background: "linear-gradient(90deg,transparent,rgba(139,92,246,0.4),transparent)" }} />
                  <p className="text-base text-white font-medium mb-6 leading-relaxed">{currentQuestion?.text}</p>

                  {currentQuestion?.type === "mcq" && (
                    <div className="space-y-2.5">
                      {currentQuestion.options?.map((opt) => {
                        const isSel = answers[currentQ] === opt;
                        return (
                          <motion.button
                            key={opt}
                            onClick={() => setAnswers((prev) => ({ ...prev, [currentQ]: opt }))}
                            whileHover={{ x: 4 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full text-left px-4 py-3 rounded-xl text-sm transition-all duration-200"
                            style={isSel ? {
                              background: "rgba(124,58,237,0.2)",
                              border: "1px solid rgba(139,92,246,0.55)",
                              color: "#c4b5fd",
                              boxShadow: "0 0 12px rgba(124,58,237,0.2)",
                            } : {
                              background: "rgba(255,255,255,0.04)",
                              border: "1px solid rgba(255,255,255,0.07)",
                              color: "#94a3b8",
                            }}
                          >
                            {opt}
                          </motion.button>
                        );
                      })}
                    </div>
                  )}

                  {currentQuestion?.type === "multi" && (
                    <div className="space-y-2.5">
                      {currentQuestion.options?.map((opt) => {
                        const sel = Array.isArray(answers[currentQ]) && (answers[currentQ] as string[]).includes(opt);
                        const toggle = () => {
                          const prev = (answers[currentQ] as string[]) || [];
                          setAnswers((a) => ({ ...a, [currentQ]: sel ? prev.filter((x) => x !== opt) : [...prev, opt] }));
                        };
                        return (
                          <motion.button key={opt} onClick={toggle} whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}
                            className="w-full text-left px-4 py-3 rounded-xl text-sm flex items-center gap-3 transition-all duration-200"
                            style={sel ? { background: "rgba(124,58,237,0.2)", border: "1px solid rgba(139,92,246,0.55)", color: "#c4b5fd", boxShadow: "0 0 12px rgba(124,58,237,0.2)" } : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "#94a3b8" }}
                          >
                            <div className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0 transition-all duration-200"
                              style={sel ? { background: "#7c3aed", border: "1px solid #8b5cf6" } : { border: "1px solid rgba(255,255,255,0.15)" }}>
                              {sel && <CheckCircle2 className="w-3 h-3 text-white" />}
                            </div>
                            {opt}
                          </motion.button>
                        );
                      })}
                    </div>
                  )}

                  {currentQuestion?.type === "text" && (
                    <textarea
                      value={(answers[currentQ] as string) || ""}
                      onChange={(e) => setAnswers((prev) => ({ ...prev, [currentQ]: e.target.value }))}
                      placeholder="Write your answer here..."
                      rows={4}
                      className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none resize-none transition-all duration-300"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                      onFocus={e => { e.currentTarget.style.border = "1px solid rgba(124,58,237,0.55)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(124,58,237,0.12)"; }}
                      onBlur={e => { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.08)"; e.currentTarget.style.boxShadow = "none"; }}
                    />
                  )}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-5">
                  <motion.button
                    onClick={() => setCurrentQ((p) => Math.max(0, p - 1))}
                    disabled={currentQ === 0}
                    whileHover={{ x: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-xl disabled:opacity-30 transition-all duration-200"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8" }}
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous
                  </motion.button>

                  {currentQ < assessmentQuestions.length - 1 ? (
                    <motion.button
                      onClick={() => setCurrentQ((p) => p + 1)}
                      whileHover={{ y: -2, boxShadow: "0 6px 24px rgba(124,58,237,0.45)" }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-xl transition-all duration-200"
                      style={{ background: "linear-gradient(135deg,#7c3aed,#6d28d9)", boxShadow: "0 4px 16px rgba(124,58,237,0.35)", border: "1px solid rgba(124,58,237,0.3)" }}
                    >
                      Next <ChevronRight className="w-4 h-4" />
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ y: -2, boxShadow: "0 8px 32px rgba(124,58,237,0.6)" }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setStep("generating")}
                      className="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white rounded-xl transition-all duration-200"
                      style={{ background: "linear-gradient(135deg,#7c3aed,#6d28d9)", boxShadow: "0 4px 20px rgba(124,58,237,0.4)", border: "1px solid rgba(124,58,237,0.3)" }}
                    >
                      <Sparkles className="w-4 h-4" /> Submit & Generate
                    </motion.button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </RoadmapBg>
    );
  }

  // ── Step 4: Generating ───────────────────────────────────────────────────
  if (step === "generating") return (
    <RoadmapBg>
      <div className="min-h-screen flex flex-col items-center justify-center px-6 py-10">
        <div className="w-full max-w-sm mx-auto mb-10">
          <StepIndicator current={3} />
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: [0.22,1,0.36,1] }} className="text-center">
          <div className="relative w-32 h-32 mx-auto mb-10">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="absolute inset-0 rounded-full border-2 border-transparent" style={{ borderTopColor: "#7c3aed", borderRightColor: "#f59e0b" }} />
            <motion.div animate={{ rotate: -360 }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} className="absolute inset-2 rounded-full border border-transparent" style={{ borderBottomColor: "rgba(139,92,246,0.5)" }} />
            <div className="absolute inset-4 rounded-full flex items-center justify-center" style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(139,92,246,0.3)", backdropFilter: "blur(8px)", boxShadow: "0 0 30px rgba(124,58,237,0.25) inset" }}>
              <Brain className="w-10 h-10 text-purple-400" />
            </div>
            {[...Array(6)].map((_, i) => (
              <motion.div key={i} className="absolute w-1.5 h-1.5 rounded-full bg-purple-400" animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.35 }} style={{ top: `${50 + 45 * Math.sin((i * Math.PI * 2) / 6)}%`, left: `${50 + 45 * Math.cos((i * Math.PI * 2) / 6)}%`, transform: "translate(-50%,-50%)" }} />
            ))}
          </div>

          <h2 className="text-2xl font-bold text-white mb-8">Building Your Roadmap</h2>

          <div className="space-y-3 text-left max-w-sm mx-auto">
            {loadingMessages.map((msg, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: i <= loadingMsg ? 1 : 0.2, x: 0 }} transition={{ delay: i * 0.08 }} className="flex items-center gap-3">
                {i < loadingMsg
                  ? <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                  : i === loadingMsg
                  ? <Loader2 className="w-4 h-4 text-purple-400 animate-spin flex-shrink-0" />
                  : <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ border: "1px solid rgba(255,255,255,0.1)" }} />}
                <span className={`text-sm ${i <= loadingMsg ? "text-slate-300" : "text-slate-700"}`}>{msg}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </RoadmapBg>
  );

  // ── Step 5: Result ───────────────────────────────────────────────────────
  return (
    <RoadmapBg>
    <div className="min-h-screen px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <motion.button onClick={onBack} whileHover={{ x: -3 }} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm">
            <ChevronLeft className="w-4 h-4" /> Back to Agent
          </motion.button>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-500/15 border border-green-500/30 rounded-full text-green-400 text-xs font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" /> Roadmap Generated
          </div>
        </div>

        <StepIndicator current={4} />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-3xl font-bold text-white mb-1">Your Learning Roadmap</h2>
          <p className="text-slate-400 mb-2 text-sm">
            Personalized for <span className="text-purple-400 font-medium">{studentName}</span>
            {" — "}<span className="text-amber-400">{trackInput}</span>
            {selectedGoal && <> — Goal: <span className="text-amber-300">{selectedGoal}</span></>}
          </p>

          {/* Knowledge summary */}
          <div className="flex flex-wrap gap-3 mb-7 mt-4">
            <div className="flex items-center gap-2 px-3 py-2 bg-purple-600/15 border border-purple-500/25 rounded-xl">
              <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-xs text-slate-300"><span className="text-purple-400 font-bold">{knownTopics.length}</span> topics you know</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-amber-500/10 border border-amber-500/20 rounded-xl">
              <Brain className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-xs text-slate-300"><span className="text-amber-400 font-bold">{unknownTopics.length}</span> topics to learn</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: "Est. Duration", value: `${Math.max(8, unknownTopics.length * 2)} wks`, icon: "⏱" },
              { label: "Topics Covered", value: availableTopics.length, icon: "📚" },
              { label: "Match Score", value: "96%", icon: "🎯" },
            ].map((stat) => (
              <div key={stat.label} className="bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 text-center">
                <div className="text-xl mb-1">{stat.icon}</div>
                <div className="text-xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Phases */}
          <div className="space-y-4">
            {roadmapPhases.map((phase, i) => (
              <motion.div key={phase.phase} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                className={`bg-slate-900/80 border rounded-2xl p-6 ${phase.status === "current" ? "border-purple-500/50 shadow-[0_0_20px_rgba(124,58,237,0.12)]" : phase.status === "locked" ? "border-slate-800 opacity-55" : "border-slate-700/60"}`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${phase.status === "current" ? "bg-purple-600 text-white" : phase.status === "locked" ? "bg-slate-800 text-slate-500" : "bg-slate-700 text-slate-300"}`}>{i + 1}</div>
                    <div>
                      <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{phase.phase}</p>
                      <h3 className="font-bold text-white text-sm">{phase.title}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{phase.note}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs text-slate-500">{phase.duration}</span>
                    {phase.status === "current" && <span className="px-2 py-0.5 bg-purple-600/20 border border-purple-500/30 text-purple-400 text-xs rounded-full">Start Here</span>}
                    {phase.status === "locked" && <span className="text-slate-600 text-xs">🔒</span>}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {phase.topics.length > 0
                    ? phase.topics.map((t) => <span key={t} className="px-2.5 py-1 bg-slate-800 rounded-lg text-xs text-slate-400">{t}</span>)
                    : <span className="text-xs text-slate-600 italic">No topics in this phase</span>
                  }
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 flex gap-3">
            <motion.button
              whileHover={{ y: -2, boxShadow: "0 8px 28px rgba(124,58,237,0.55)" }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { setStep("identity"); setStudentName(""); setTrackInput(""); setAvailableTopics([]); setSelectedTopics([]); setSelectedGoal(""); setCurrentQ(0); setAnswers({}); setLoadingMsg(0); setAssessmentQuestions([]); }}
              className="flex-1 flex items-center justify-center gap-2 py-3 text-white font-semibold rounded-xl text-sm transition-all duration-300"
              style={{ background: "linear-gradient(135deg,#7c3aed,#6d28d9)", boxShadow: "0 4px 20px rgba(124,58,237,0.4)", border: "1px solid rgba(124,58,237,0.3)" }}
            >
              <RefreshCw className="w-4 h-4" /> Generate New Roadmap
            </motion.button>
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBack}
              className="px-6 py-3 text-sm font-medium rounded-xl transition-all duration-200"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8" }}
            >
              Back to Agent
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
    </RoadmapBg>
  );
}

// ─── Quiz Flow ────────────────────────────────────────────────────────────────
function QuizFlow({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState<QuizStep>("create");
  const [topic, setTopic] = useState("");
  const [questionCount, setQuestionCount] = useState(10);
  const [difficulty, setDifficulty] = useState("");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({});

  const questions = QUIZ_QUESTIONS_POOL.default.slice(0, questionCount);
  const q = questions[currentQ];

  const calcScore = () => {
    let correct = 0;
    questions.forEach((question, i) => {
      if (!question.answer) return;
      const ans = answers[i];
      if (Array.isArray(question.answer)) {
        if (Array.isArray(ans) && JSON.stringify([...ans].sort()) === JSON.stringify([...(question.answer as string[])].sort())) correct++;
      } else if (ans === question.answer) correct++;
    });
    return correct;
  };

  const difficultyOptions = ["Easy", "Medium", "Hard", "Mixed"];

  // ── Step 1: Create ────────────────────────────────────────────────────────
  if (step === "create") return (
    <RoadmapBg>
      <div className="min-h-screen px-6 py-10">
        <div className="max-w-xl mx-auto">
          <motion.button
            onClick={onBack}
            whileHover={{ x: -3 }}
            className="flex items-center gap-2 text-slate-500 hover:text-white mb-10 transition-colors text-sm group"
          >
            <ChevronLeft className="w-4 h-4 group-hover:text-amber-400 transition-colors" /> Back to Agent
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-amber-400 text-xs font-medium mb-6" style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.3)" }}>
              <BookOpen className="w-3.5 h-3.5" /> Self Quiz Generator
            </div>
            <h2 className="text-3xl font-bold text-white mb-1">Create Your Quiz</h2>
            <p className="text-slate-500 mb-8 text-sm">Configure your quiz and let AI generate the questions.</p>

            {/* Glass form card */}
            <div
              className="relative rounded-2xl p-7 space-y-7"
              style={{
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(245,158,11,0.18)",
                boxShadow: "0 0 0 1px rgba(245,158,11,0.05) inset, 0 24px 64px rgba(0,0,0,0.4), 0 0 40px rgba(245,158,11,0.06)",
              }}
            >
              <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl" style={{ background: "linear-gradient(90deg,transparent,rgba(245,158,11,0.45),transparent)" }} />

              {/* Topic input */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1">What topic would you like to be tested on?</label>
                <p className="text-xs text-slate-600 mb-2.5">Type any topic or pick a suggestion below.</p>
                <input
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Machine Learning, Python, React..."
                  className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all duration-300"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: topic ? "1px solid rgba(245,158,11,0.5)" : "1px solid rgba(255,255,255,0.08)",
                    boxShadow: topic ? "0 0 0 3px rgba(245,158,11,0.1), 0 0 14px rgba(245,158,11,0.1)" : "none",
                  }}
                  onFocus={(e) => { e.currentTarget.style.border = "1px solid rgba(245,158,11,0.55)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(245,158,11,0.12), 0 0 16px rgba(245,158,11,0.12)"; }}
                  onBlur={(e) => { e.currentTarget.style.border = topic ? "1px solid rgba(245,158,11,0.45)" : "1px solid rgba(255,255,255,0.08)"; e.currentTarget.style.boxShadow = topic ? "0 0 0 3px rgba(245,158,11,0.08)" : "none"; }}
                />
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {["Machine Learning", "Python", "React", "Statistics", "Neural Networks", "SQL", "TypeScript"].map((t) => (
                    <motion.button
                      key={t}
                      whileHover={{ scale: 1.04, y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setTopic(t)}
                      className="px-2.5 py-1 text-xs rounded-lg transition-all duration-200"
                      style={{
                        background: topic === t ? "rgba(245,158,11,0.18)" : "rgba(255,255,255,0.04)",
                        border: topic === t ? "1px solid rgba(245,158,11,0.45)" : "1px solid rgba(255,255,255,0.07)",
                        color: topic === t ? "#fcd34d" : "#64748b",
                        boxShadow: topic === t ? "0 0 10px rgba(245,158,11,0.18)" : "none",
                      }}
                    >
                      {t}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Question count */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-3">How many questions do you want?</label>
                <div className="flex gap-2">
                  {[5, 10, 15, 20, 25].map((n) => (
                    <motion.button
                      key={n}
                      whileHover={{ scale: 1.06, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => setQuestionCount(n)}
                      className="flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all duration-250"
                      style={questionCount === n ? {
                        background: "rgba(245,158,11,0.2)",
                        border: "1px solid rgba(245,158,11,0.55)",
                        color: "#fcd34d",
                        boxShadow: "0 0 14px rgba(245,158,11,0.25)",
                      } : {
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.07)",
                        color: "#94a3b8",
                      }}
                    >
                      {n}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Difficulty */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-3">Difficulty Level</label>
                <div className="grid grid-cols-4 gap-2">
                  {difficultyOptions.map((d) => (
                    <motion.button
                      key={d}
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setDifficulty(d)}
                      className="py-2.5 rounded-xl text-sm font-medium transition-all duration-250"
                      style={difficulty === d ? {
                        background: "rgba(245,158,11,0.2)",
                        border: "1px solid rgba(245,158,11,0.55)",
                        color: "#fcd34d",
                        boxShadow: "0 0 14px rgba(245,158,11,0.22)",
                      } : {
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.07)",
                        color: "#94a3b8",
                      }}
                    >
                      {d}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ y: -2, boxShadow: "0 8px 32px rgba(245,158,11,0.55), 0 0 0 1px rgba(245,158,11,0.3)" }}
              whileTap={{ scale: 0.97, y: 0 }}
              onClick={() => topic && difficulty && setStep("questions")}
              disabled={!topic || !difficulty}
              className="w-full mt-5 flex items-center justify-center gap-2 py-4 font-bold rounded-xl transition-all duration-300 disabled:cursor-not-allowed text-sm"
              style={{
                background: (topic && difficulty) ? "linear-gradient(135deg,#f59e0b,#d97706)" : "rgba(30,27,20,0.5)",
                color: (topic && difficulty) ? "#000" : "#475569",
                boxShadow: (topic && difficulty) ? "0 4px 20px rgba(245,158,11,0.4)" : "none",
                border: "1px solid rgba(245,158,11,0.2)",
              }}
            >
              <Zap className="w-4 h-4" /> Generate Quiz
            </motion.button>
          </motion.div>
        </div>
      </div>
    </RoadmapBg>
  );

  // ── Step 2: Questions ─────────────────────────────────────────────────────
  if (step === "questions") return (
    <RoadmapBg>
      <div className="min-h-screen px-6 py-10 flex items-center justify-center">
        <div className="max-w-2xl w-full">

          {/* Header meta */}
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-bold text-white text-base">{topic} Quiz</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)", color: "#fcd34d" }}>{difficulty}</span>
                <span className="text-xs text-slate-600">{questions.length} questions total</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-white font-bold text-lg">{currentQ + 1}</span>
              <span className="text-slate-600 text-sm">/{questions.length}</span>
            </div>
          </div>

          <ProgressBar current={currentQ + 1} total={questions.length} />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentQ}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Question glass card */}
              <div
                className="relative mt-5 rounded-2xl p-7"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(245,158,11,0.18)",
                  boxShadow: "0 0 0 1px rgba(245,158,11,0.05) inset, 0 20px 56px rgba(0,0,0,0.4), 0 0 30px rgba(245,158,11,0.06)",
                }}
              >
                <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl" style={{ background: "linear-gradient(90deg,transparent,rgba(245,158,11,0.4),transparent)" }} />
                <p className="text-base text-white font-medium mb-6 leading-relaxed">{q.text}</p>

                {(q.type === "mcq" || q.type === "tf") && (
                  <div className="space-y-2.5">
                    {q.options?.map((opt) => {
                      const isSel = answers[currentQ] === opt;
                      return (
                        <motion.button
                          key={opt}
                          onClick={() => setAnswers((prev) => ({ ...prev, [currentQ]: opt }))}
                          whileHover={{ x: 4 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full text-left px-4 py-3 rounded-xl text-sm transition-all duration-200"
                          style={isSel ? {
                            background: "rgba(245,158,11,0.18)",
                            border: "1px solid rgba(245,158,11,0.55)",
                            color: "#fcd34d",
                            boxShadow: "0 0 12px rgba(245,158,11,0.18)",
                          } : {
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.07)",
                            color: "#94a3b8",
                          }}
                        >
                          {opt}
                        </motion.button>
                      );
                    })}
                  </div>
                )}

                {q.type === "multi" && (
                  <div className="space-y-2.5">
                    {q.options?.map((opt) => {
                      const sel = Array.isArray(answers[currentQ]) && (answers[currentQ] as string[]).includes(opt);
                      const toggle = () => {
                        const prev = (answers[currentQ] as string[]) || [];
                        setAnswers((a) => ({ ...a, [currentQ]: sel ? prev.filter((x) => x !== opt) : [...prev, opt] }));
                      };
                      return (
                        <motion.button
                          key={opt}
                          onClick={toggle}
                          whileHover={{ x: 4 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full text-left px-4 py-3 rounded-xl text-sm flex items-center gap-3 transition-all duration-200"
                          style={sel ? {
                            background: "rgba(245,158,11,0.18)",
                            border: "1px solid rgba(245,158,11,0.55)",
                            color: "#fcd34d",
                            boxShadow: "0 0 12px rgba(245,158,11,0.18)",
                          } : {
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.07)",
                            color: "#94a3b8",
                          }}
                        >
                          <div
                            className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0 transition-all duration-200"
                            style={sel ? { background: "#f59e0b", border: "1px solid #fbbf24" } : { border: "1px solid rgba(255,255,255,0.15)" }}
                          >
                            {sel && <CheckCircle2 className="w-3 h-3 text-black" />}
                          </div>
                          {opt}
                        </motion.button>
                      );
                    })}
                  </div>
                )}

                {q.type === "short" && (
                  <textarea
                    value={(answers[currentQ] as string) || ""}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [currentQ]: e.target.value }))}
                    placeholder="Write your answer..."
                    rows={3}
                    className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none resize-none transition-all duration-300"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                    onFocus={(e) => { e.currentTarget.style.border = "1px solid rgba(245,158,11,0.5)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(245,158,11,0.1)"; }}
                    onBlur={(e) => { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.08)"; e.currentTarget.style.boxShadow = "none"; }}
                  />
                )}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-5">
                <motion.button
                  onClick={() => setCurrentQ((p) => Math.max(0, p - 1))}
                  disabled={currentQ === 0}
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-xl disabled:opacity-30 transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8" }}
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </motion.button>

                {currentQ < questions.length - 1 ? (
                  <motion.button
                    onClick={() => setCurrentQ((p) => p + 1)}
                    whileHover={{ y: -2, boxShadow: "0 6px 24px rgba(245,158,11,0.45)" }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-black rounded-xl transition-all duration-200"
                    style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)", boxShadow: "0 4px 16px rgba(245,158,11,0.35)", border: "1px solid rgba(245,158,11,0.3)" }}
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ y: -2, boxShadow: "0 8px 32px rgba(245,158,11,0.6)" }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setStep("result")}
                    className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-black rounded-xl transition-all duration-200"
                    style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)", boxShadow: "0 4px 20px rgba(245,158,11,0.4)", border: "1px solid rgba(245,158,11,0.3)" }}
                  >
                    <Trophy className="w-4 h-4" /> Submit Quiz
                  </motion.button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </RoadmapBg>
  );

  // ── Step 3: Result ────────────────────────────────────────────────────────
  const score = calcScore();
  const total = questions.filter((question) => question.answer).length;
  const pct = Math.round((score / Math.max(total, 1)) * 100);
  const passed = pct >= 60;

  return (
    <RoadmapBg>
      <div className="min-h-screen flex items-center justify-center px-6 py-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md w-full text-center"
        >
          {/* Achievement icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 220, delay: 0.2 }}
            className="w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-6"
            style={passed ? {
              background: "rgba(245,158,11,0.15)",
              boxShadow: "0 0 0 1px rgba(245,158,11,0.25), 0 0 50px rgba(245,158,11,0.35)",
            } : {
              background: "rgba(239,68,68,0.12)",
              boxShadow: "0 0 0 1px rgba(239,68,68,0.2), 0 0 40px rgba(239,68,68,0.25)",
            }}
          >
            {passed ? <Trophy className="w-12 h-12 text-amber-400" /> : <XCircle className="w-12 h-12 text-red-400" />}
          </motion.div>

          <h2 className="text-3xl font-bold text-white mb-1">{passed ? "Great Job!" : "Keep Practicing"}</h2>
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium mt-2 mb-8"
            style={passed ? {
              background: "rgba(34,197,94,0.12)",
              border: "1px solid rgba(34,197,94,0.3)",
              color: "#4ade80",
            } : {
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.25)",
              color: "#f87171",
            }}
          >
            {passed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
            {passed ? "Passed" : "Failed"}
          </div>

          {/* Score card */}
          <div
            className="relative rounded-2xl p-8 mb-5"
            style={{
              background: "rgba(255,255,255,0.03)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(245,158,11,0.15)",
              boxShadow: "0 0 0 1px rgba(245,158,11,0.04) inset, 0 20px 56px rgba(0,0,0,0.4)",
            }}
          >
            <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl" style={{ background: "linear-gradient(90deg,transparent,rgba(245,158,11,0.35),transparent)" }} />
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 180 }}
              className="text-6xl font-black mb-1"
              style={{ color: passed ? "#fcd34d" : "#f87171" }}
            >
              {pct}%
            </motion.div>
            <p className="text-slate-500 text-sm mb-6">Success Rate</p>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl p-4" style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.18)" }}>
                <div className="text-2xl font-bold text-green-400">{score}</div>
                <div className="text-xs text-slate-600 mt-0.5">Correct</div>
              </div>
              <div className="rounded-xl p-4" style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.18)" }}>
                <div className="text-2xl font-bold text-red-400">{total - score}</div>
                <div className="text-xs text-slate-600 mt-0.5">Wrong</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { setStep("questions"); setCurrentQ(0); setAnswers({}); }}
              className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium rounded-xl transition-all duration-200"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8" }}
            >
              <RotateCcw className="w-4 h-4" /> Retake
            </motion.button>
            <motion.button
              whileHover={{ y: -2, boxShadow: "0 8px 28px rgba(245,158,11,0.55)" }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { setStep("create"); setTopic(""); setDifficulty(""); setCurrentQ(0); setAnswers({}); }}
              className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold text-black rounded-xl transition-all duration-300"
              style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)", boxShadow: "0 4px 20px rgba(245,158,11,0.38)", border: "1px solid rgba(245,158,11,0.3)" }}
            >
              <Plus className="w-4 h-4" /> New Quiz
            </motion.button>
          </div>
        </motion.div>
      </div>
    </RoadmapBg>
  );
}

// ─── Chat Flow ────────────────────────────────────────────────────────────────
interface ChatMessage {
  id: number;
  role: "user" | "ai";
  text: string;
  hasCode?: boolean;
  hasList?: boolean;
}

function ChatFlow({ onBack }: { onBack: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      role: "ai",
      text: "Hello! I'm your EduPlat Smart Agent. What would you like to learn today? I can explain concepts, answer questions, provide code examples, and guide you through complex topics step by step.",
      hasList: false,
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [savedTopics] = useState(["Neural Networks", "React Hooks", "SQL Joins", "Big O Notation"]);
  const [conversations] = useState(["Understanding Transformers", "Python Data Structures", "REST API Design"]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: Date.now(), role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const isCode = text.toLowerCase().includes("code") || text.toLowerCase().includes("example") || text.toLowerCase().includes("function");
      const aiMsg: ChatMessage = {
        id: Date.now() + 1,
        role: "ai",
        text: isCode
          ? `Great question about **${text}**! Here's a clear explanation with a code example:\n\nThis is a fundamental concept that powers many modern applications. Let me walk you through it step by step.`
          : `Let me explain **${text}** in detail.\n\nThis is a core concept you'll encounter frequently. Here's what you need to know:\n\n• First, understand the underlying principle\n• Then, see how it connects to what you already know\n• Finally, practice with real-world examples\n\nThe key insight is that most complex ideas are just combinations of simpler concepts you've already mastered.`,
        hasCode: isCode,
        hasList: !isCode,
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, aiMsg]);
    }, 1500 + Math.random() * 800);
  };

  return (
    <div className="h-screen bg-[#0a0a0f] flex overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 260, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex-shrink-0 bg-slate-950 border-r border-slate-800/80 flex flex-col overflow-hidden"
          >
            <div className="p-4 border-b border-slate-800">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-slate-400 hover:text-white text-sm transition-colors mb-4"
              >
                <ChevronLeft className="w-4 h-4" /> Agent Home
              </button>
              <button className="w-full flex items-center gap-2 px-4 py-2.5 bg-purple-600/20 border border-purple-500/40 text-purple-400 rounded-xl hover:bg-purple-600/30 transition-all text-sm font-medium">
                <Plus className="w-4 h-4" /> New Chat
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              <div>
                <p className="text-xs text-slate-600 font-medium uppercase tracking-wider mb-2 flex items-center gap-1.5"><History className="w-3 h-3" /> Recent</p>
                <div className="space-y-1">
                  {conversations.map((c) => (
                    <button key={c} className="w-full text-left px-3 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all truncate">
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-600 font-medium uppercase tracking-wider mb-2 flex items-center gap-1.5"><Bookmark className="w-3 h-3" /> Saved Topics</p>
                <div className="flex flex-wrap gap-1.5">
                  {savedTopics.map((t) => (
                    <button key={t} onClick={() => sendMessage(`Explain ${t}`)} className="px-2.5 py-1 bg-slate-800 border border-slate-700 text-slate-400 text-xs rounded-lg hover:border-purple-500/50 hover:text-purple-400 transition-all">
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main chat */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat header */}
        <div className="flex items-center gap-3 px-5 py-3 border-b border-slate-800/80 bg-slate-950/50 backdrop-blur-sm flex-shrink-0">
          <button onClick={() => setSidebarOpen((p) => !p)} className="p-1.5 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
            {sidebarOpen ? <X className="w-4 h-4" /> : <List className="w-4 h-4" />}
          </button>

          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-violet-800 flex items-center justify-center flex-shrink-0">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">EduPlat Smart Agent</p>
            <div className="flex items-center gap-1.5">
              <motion.div
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-green-400 rounded-full"
              />
              <span className="text-xs text-slate-500">Online</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-5">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "ai" && (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-violet-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Brain className="w-4 h-4 text-white" />
                </div>
              )}
              <div className={`max-w-[75%] space-y-3 ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col`}>
                <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-purple-600 text-white rounded-br-sm"
                    : "bg-slate-900/90 border border-slate-700/60 text-slate-200 rounded-bl-sm"
                }`}>
                  <div className="whitespace-pre-line">{msg.text}</div>
                </div>

                {msg.role === "ai" && msg.hasCode && (
                  <div className="bg-slate-950 border border-slate-700/60 rounded-xl overflow-hidden w-full">
                    <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/60 border-b border-slate-700/60">
                      <Code2 className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-xs text-slate-400 font-mono">example.py</span>
                    </div>
                    <pre className="px-4 py-3 text-xs text-green-400 font-mono overflow-x-auto">
{`def example_function(data):
    # Process the data
    result = []
    for item in data:
        processed = transform(item)
        result.append(processed)
    return result

# Usage
output = example_function(my_data)
print(f"Result: {output}")`}
                    </pre>
                  </div>
                )}

                {msg.role === "ai" && (
                  <div className="flex gap-3 text-xs text-slate-500">
                    <button className="hover:text-slate-300 flex items-center gap-1 transition-colors"><Bookmark className="w-3 h-3" /> Save</button>
                    <button className="hover:text-slate-300 flex items-center gap-1 transition-colors"><ImageIcon className="w-3 h-3" /> References</button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-violet-800 flex items-center justify-center flex-shrink-0">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <div className="bg-slate-900/90 border border-slate-700/60 rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex gap-1.5 items-center h-4">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 bg-purple-400 rounded-full"
                      animate={{ y: [-3, 0, -3] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        {messages.length === 1 && (
          <div className="px-5 py-3 flex gap-2 overflow-x-auto scrollbar-hide flex-shrink-0">
            {CHAT_SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                className="flex-shrink-0 px-3 py-1.5 bg-slate-800/80 border border-slate-700/60 text-slate-400 text-xs rounded-lg hover:border-purple-500/50 hover:text-purple-400 transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="px-5 py-4 border-t border-slate-800/80 bg-slate-950/50 flex-shrink-0">
          <div className="flex items-end gap-3 bg-slate-900/90 border border-slate-700/60 rounded-2xl px-4 py-3 focus-within:border-purple-500/50 transition-all">
            <button className="p-1 text-slate-500 hover:text-slate-300 transition-colors flex-shrink-0 mb-0.5">
              <Paperclip className="w-4 h-4" />
            </button>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
              placeholder="Ask anything you want to learn..."
              rows={1}
              className="flex-1 bg-transparent text-white placeholder-slate-500 text-sm resize-none focus:outline-none max-h-32 leading-relaxed"
              style={{ scrollbarWidth: "none" }}
            />
            <div className="flex items-center gap-2 flex-shrink-0 mb-0.5">
              <button className="p-1 text-slate-500 hover:text-slate-300 transition-colors">
                <Mic className="w-4 h-4" />
              </button>
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim()}
                className="w-8 h-8 flex items-center justify-center bg-purple-600 hover:bg-purple-500 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-xl transition-all"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`.scrollbar-hide::-webkit-scrollbar{display:none}.scrollbar-hide{-ms-overflow-style:none;scrollbar-width:none}`}</style>
    </div>
  );
}

// ─── Main Agent Page ──────────────────────────────────────────────────────────
export function AgentPage() {
  const [view, setView] = useState<View>("landing");

  return (
    <AnimatePresence mode="wait">
      {view === "landing" && (
        <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <AgentLanding onSelect={setView} />
        </motion.div>
      )}
      {view === "roadmap" && (
        <motion.div key="roadmap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <RoadmapFlow onBack={() => setView("landing")} />
        </motion.div>
      )}
      {view === "quiz" && (
        <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <QuizFlow onBack={() => setView("landing")} />
        </motion.div>
      )}
      {view === "chat" && (
        <motion.div key="chat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <ChatFlow onBack={() => setView("landing")} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
