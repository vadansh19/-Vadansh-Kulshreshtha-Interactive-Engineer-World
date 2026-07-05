import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import { portfolio } from '@/data/portfolio';

const TIPS = [
  "console.log('here') is a legitimate debugging strategy.",
  'It works on my machine. 🤷',
  'Optimizing OCR from 1.5s → 200ms… patience loading.',
  "git commit -m 'final_final_v2_REAL'",
  'Compiling C++ templates… please hold.',
  '99 little bugs in the code, take one down… 127 bugs in the code.',
  'Warming up the RAG pipeline…',
  'Allocating neon. Deallocating boredom.',
  'Reticulating splines and threading the mutexes.',
  'There are 10 kinds of people: those who read binary and those who don’t.',
];

const MIN_DURATION = 2200; // ms — keeps the animated logo on screen long enough

/**
 * Full-screen loading experience: animated robot logo, a real+simulated
 * progress bar, and rotating developer tips. Transitions to the intro once
 * assets are ready and the minimum display time has elapsed.
 */
export function LoadingScreen() {
  const setPhase = useGameStore((s) => s.setPhase);
  const storeProgress = useGameStore((s) => s.loadingProgress);
  const [progress, setProgress] = useState(0);
  const [tip, setTip] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const startRef = useRef(performance.now());
  const doneRef = useRef(false);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const elapsed = performance.now() - startRef.current;
      const simulated = Math.min(98, (elapsed / MIN_DURATION) * 100);
      const target = Math.max(simulated, storeProgress);
      setProgress((p) => Math.min(100, p + (target - p) * 0.12));

      if (!doneRef.current && elapsed >= MIN_DURATION && target >= 98) {
        doneRef.current = true;
        setProgress(100);
        setLeaving(true);
        window.setTimeout(() => setPhase('intro'), 650);
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [setPhase, storeProgress]);

  useEffect(() => {
    const id = window.setInterval(() => setTip((t) => (t + 1) % TIPS.length), 1700);
    return () => window.clearInterval(id);
  }, []);

  const pct = Math.round(progress);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-ink-900 px-6"
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Loading the interactive world"
    >
      {/* Animated logo */}
      <div className="relative flex h-32 w-32 items-center justify-center">
        <motion.span
          className="absolute inset-0 rounded-3xl border border-neon-cyan/40"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="grid h-24 w-24 place-items-center rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-violet text-ink-900 shadow-glow-lg"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <RobotGlyph />
        </motion.div>
      </div>

      <div className="text-center">
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">{portfolio.name}</h1>
        <p className="mt-1 font-mono text-sm text-neon-cyan">{portfolio.title}</p>
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-md">
        <div className="mb-2 flex justify-between font-mono text-xs text-slate-400">
          <span>Booting engineer world…</span>
          <span className="text-neon-cyan">{pct}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-violet transition-[width] duration-150"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Rotating tip */}
      <motion.p
        key={tip}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="h-6 max-w-md text-center font-mono text-xs text-slate-400"
      >
        {'// '}
        {TIPS[tip]}
      </motion.p>
    </motion.div>
  );
}

function RobotGlyph() {
  return (
    <svg width="52" height="52" viewBox="0 0 64 64" fill="none">
      <rect x="16" y="20" width="32" height="26" rx="7" fill="currentColor" opacity="0.15" />
      <rect x="16" y="20" width="32" height="26" rx="7" stroke="currentColor" strokeWidth="3" />
      <circle cx="26" cy="32" r="3.5" fill="currentColor" />
      <circle cx="38" cy="32" r="3.5" fill="currentColor" />
      <path d="M25 40h14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 12v8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="11" r="3" fill="currentColor" />
    </svg>
  );
}
