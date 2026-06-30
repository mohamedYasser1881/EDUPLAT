/**
 * QAPage — Ask the Mentor
 * Lives inside RootLayout (TopNavBar + Footer already provided).
 * Uses a sticky input bar at the bottom of the window.
 */
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageCircle, Send, Loader2, AlertCircle, ArrowLeft,
  Bot, User, ChevronRight, RotateCcw, Sparkles,
} from 'lucide-react';
import { chat, type ChatAskResponse } from '../../lib/api';

const STARTERS = [
  'What is backpropagation and how does it work?',
  'Explain overfitting vs underfitting with examples.',
  'What is the attention mechanism in transformers?',
  'How does gradient descent find the minimum?',
];

interface Message { role: 'user' | 'assistant'; content: string; concept?: string; }

function renderMarkdown(text: string) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.*?)`/g, '<code class="bg-muted px-1 py-0.5 rounded text-xs font-mono">$1</code>')
    .replace(/\n/g, '<br/>');
}

export function QAPage() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<'setup' | 'chat'>('setup');
  const [track, setTrack] = useState('');
  const [sessionId, setSessionId] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [used, setUsed] = useState(0);
  const [maxR, setMaxR] = useState(20);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [ended, setEnded] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);
  useEffect(() => { if (phase === 'chat') setTimeout(() => inputRef.current?.focus(), 100); }, [phase]);

  const studentId = () => {
    let id = localStorage.getItem('eduplat_student_id');
    if (!id) { id = `s_${Date.now()}`; localStorage.setItem('eduplat_student_id', id); }
    return id;
  };

  const startChat = async () => {
    if (!track) return;
    setLoading(true); setError('');
    try {
      const res = await chat.start(studentId(), track);
      setSessionId(res.session_id); setUsed(res.requests_used); setMaxR(res.max_requests);
      setMessages([{
        role: 'assistant',
        content: `Hi! I'm your AI mentor for **${track}**. Ask me anything — I'll explain concepts clearly and guide you step by step. You have **${res.max_requests} questions** this session.`,
      }]);
      setPhase('chat');
    } catch (e: any) { setError(e.message || 'Failed to start. Is the AI backend running?'); }
    finally { setLoading(false); }
  };

  const sendMessage = async (text?: string) => {
    const q = (text ?? input).trim();
    if (!q || loading || ended || !sessionId) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: q }]);
    setLoading(true); setError('');
    try {
      const res: ChatAskResponse = await chat.ask(sessionId, q);
      setUsed(res.requests_used); setMaxR(res.max_requests);
      setMessages(prev => [...prev, { role: 'assistant', content: res.answer, concept: res.concept_used }]);
      if (res.session_ended) setEnded(true);
    } catch (e: any) {
      setError(e.message || 'Failed to get response.');
      setMessages(prev => prev.slice(0, -1));
      setInput(q);
    } finally { setLoading(false); }
  };

  const newSession = () => {
    setPhase('setup'); setMessages([]); setEnded(false); setUsed(0); setSessionId(''); setError('');
  };

  /* ── SETUP ── */
  if (phase === 'setup') return (
    <div className="min-h-screen bg-background py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <button onClick={() => navigate('/agent')} className="flex items-center gap-1.5 text-muted-foreground text-sm mb-8 hover:text-foreground transition-colors">
          <ArrowLeft size={15} /> Back to AI Agent
        </button>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-600 to-amber-500 flex items-center justify-center shadow-md shadow-purple-500/30">
            <MessageCircle size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Ask the Mentor</h1>
            <p className="text-sm text-muted-foreground">Socratic AI tutor · 20 questions / session</p>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-foreground mb-1">What do you want to learn?</h3>
            <p className="text-xs text-muted-foreground mb-4">Type any topic or track — the mentor will guide you on it</p>
            <input
              type="text"
              value={track}
              onChange={e => setTrack(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && track.trim()) startChat(); }}
              placeholder="e.g. Machine Learning, React, Cybersecurity…"
              className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/20 transition-all"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2.5 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm">
              <AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}
            </div>
          )}

          <button onClick={startChat} disabled={!track || loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-amber-500 text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity shadow-md shadow-purple-500/20">
            {loading ? <><Loader2 size={16} className="animate-spin" /> Starting…</> : <>Start Chat <ChevronRight size={16} /></>}
          </button>
        </motion.div>
      </div>
    </div>
  );

  /* ── CHAT ── */
  return (
    <div className="flex flex-col bg-background" style={{ minHeight: 'calc(100vh - 73px)' }}>

      {/* Chat sub-header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card/80 backdrop-blur sticky top-[73px] z-10">
        <div className="flex items-center gap-2.5">
          <button onClick={() => navigate('/agent')} className="p-1.5 rounded-lg hover:bg-muted transition-colors mr-1">
            <ArrowLeft size={16} className="text-muted-foreground" />
          </button>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-amber-500 flex items-center justify-center">
            <Bot size={16} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold text-foreground">{track} Mentor</div>
            <div className="text-xs text-muted-foreground">{ended ? 'Session ended' : 'Online'}</div>
          </div>
        </div>

        {/* Token counter */}
        <div className="flex items-center gap-2.5">
          <span className="text-xs text-muted-foreground">{used}/{maxR}</span>
          <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${used / maxR > 0.8 ? 'bg-destructive' : used / maxR > 0.5 ? 'bg-amber-500' : 'bg-purple-500'}`}
              style={{ width: `${(used / maxR) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4 pb-32">

        {/* Starter prompts (only before first user message) */}
        {messages.length === 1 && !ended && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
            {STARTERS.map(q => (
              <button key={q} onClick={() => sendMessage(q)}
                className="text-left text-xs p-3 rounded-xl border border-border text-muted-foreground hover:border-purple-500/30 hover:text-foreground hover:bg-purple-500/5 transition-all">
                {q}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'assistant' ? 'bg-gradient-to-br from-purple-600 to-amber-500' : 'bg-muted'}`}>
                {msg.role === 'assistant' ? <Bot size={15} className="text-white" /> : <User size={15} className="text-muted-foreground" />}
              </div>
              <div className={`max-w-[80%] flex flex-col gap-1 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                {typeof msg.concept === 'string' && msg.concept && (
                  <span className="text-xs text-purple-500 dark:text-purple-400 px-1">{msg.concept}</span>
                )}
                <div
                  className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'assistant'
                      ? 'bg-card border border-border text-foreground rounded-tl-sm'
                      : 'bg-gradient-to-br from-purple-600 to-purple-500 text-white rounded-tr-sm'
                  }`}
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }}
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-amber-500 flex items-center justify-center shrink-0">
              <Bot size={15} className="text-white" />
            </div>
            <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
              {[0, 150, 300].map(d => (
                <div key={d} className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: `${d}ms` }} />
              ))}
            </div>
          </motion.div>
        )}

        {/* Session ended */}
        {ended && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-3 py-6">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
              <Sparkles size={22} className="text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-sm text-center">
              You've used all {maxR} questions for this session.
            </p>
            <button onClick={newSession}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-amber-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-md">
              <RotateCcw size={14} className="inline mr-1.5" />
              Start New Session
            </button>
          </motion.div>
        )}

        {error && (
          <div className="flex items-start gap-2.5 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm mx-1">
            <AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Sticky input */}
      {!ended && (
        <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-card/95 backdrop-blur px-4 py-3 z-10">
          <div className="max-w-3xl mx-auto flex gap-2 items-end">
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={`Ask anything about ${track}…`}
              rows={1}
              style={{ resize: 'none' }}
              className="flex-1 bg-background border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/40 transition-all max-h-32 overflow-y-auto"
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-amber-500 flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity shrink-0 shadow-md shadow-purple-500/20"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
            </button>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-1.5">
            {maxR - used} questions left · Enter to send · Shift+Enter for new line
          </p>
        </div>
      )}
    </div>
  );
}
