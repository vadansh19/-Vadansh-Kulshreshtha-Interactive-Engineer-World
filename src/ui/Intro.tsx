import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import { portfolio } from '@/data/portfolio';
import { audio } from '@/audio/AudioManager';
import { Icon } from './Icon';

/**
 * The title screen. Sits over the cinematic camera orbit and hands control to
 * the player on "Start". Also lets the visitor pick a quality tier up-front.
 */
export function Intro() {
  const startGame = useGameStore((s) => s.startGame);
  const quality = useGameStore((s) => s.quality);
  const setQuality = useGameStore((s) => s.setQuality);
  const navigateTo = useGameStore((s) => s.navigateTo);

  const begin = (recruiter = false) => {
    audio.play('open');
    startGame();
    if (recruiter) window.setTimeout(() => navigateTo('interview'), 400);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="pointer-events-none fixed inset-0 z-40 flex items-end justify-center p-4 sm:items-center"
    >
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.6, ease: 'easeOut' }}
        className="glass-strong pointer-events-auto w-full max-w-xl rounded-3xl p-6 sm:p-8"
      >
        <span className="chip mb-4 border-neon-cyan/40 text-neon-cyan">
          <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-neon-cyan" />
          Interactive Portfolio · v1.0
        </span>

        <h1 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
          {portfolio.name}
        </h1>
        <p className="mt-2 font-mono text-sm text-neon-cyan sm:text-base">{portfolio.title}</p>
        <p className="mt-4 text-sm leading-relaxed text-slate-300">{portfolio.tagline}</p>

        <p className="mt-4 text-xs leading-relaxed text-slate-400">
          Drive a small engineer-bot through a futuristic world. Approach any building to reveal a
          piece of the résumé. Explore freely — or let the assistant take you there.
        </p>

        {/* Quality selector */}
        <div className="mt-6 flex items-center gap-3">
          <span className="text-xs uppercase tracking-wider text-slate-500">Graphics</span>
          <div className="flex gap-1 rounded-lg border border-white/10 bg-white/5 p-1">
            {(['high', 'low'] as const).map((q) => (
              <button
                key={q}
                onClick={() => {
                  audio.play('click');
                  setQuality(q);
                }}
                className={`rounded-md px-3 py-1 text-xs font-medium capitalize transition ${
                  quality === q ? 'bg-neon-cyan text-ink-900' : 'text-slate-300 hover:text-white'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
          <span className="ml-auto hidden text-[11px] text-slate-500 sm:block">
            Tip: press <span className="kbd">H</span> anytime for controls
          </span>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button className="btn btn-primary flex-1 py-3 text-base" onClick={() => begin(false)}>
            <Icon name="play" size={18} />
            Start Exploring
          </button>
          <button className="btn flex-1 py-3" onClick={() => begin(true)}>
            <Icon name="briefcase" size={18} />
            I’m a recruiter
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
