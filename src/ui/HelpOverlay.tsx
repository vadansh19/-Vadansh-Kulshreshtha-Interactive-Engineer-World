import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import { achievements } from '@/config/achievements';
import { audio } from '@/audio/AudioManager';
import { Icon, type IconName } from './Icon';

const CONTROLS: { keys: string[]; action: string }[] = [
  { keys: ['W', 'A', 'S', 'D'], action: 'Move (or arrow keys)' },
  { keys: ['Space'], action: 'Jump' },
  { keys: ['Shift'], action: 'Sprint' },
  { keys: ['E'], action: 'Enter a nearby zone' },
  { keys: ['Drag'], action: 'Orbit the camera' },
  { keys: ['Scroll'], action: 'Zoom in / out' },
];

const SHORTCUTS: { keys: string[]; action: string }[] = [
  { keys: ['/'], action: 'Open the assistant' },
  { keys: ['M'], action: 'Mute / unmute' },
  { keys: ['N'], action: 'Toggle day / night' },
  { keys: ['H'], action: 'This help panel' },
  { keys: ['Esc'], action: 'Close panels' },
];

/** Full controls + keyboard shortcuts + achievement checklist. */
export function HelpOverlay() {
  const open = useGameStore((s) => s.showHelp);
  const toggleHelp = useGameStore((s) => s.toggleHelp);
  const unlocked = useGameStore((s) => s.unlocked);

  const close = () => {
    audio.play('close');
    toggleHelp();
  };

  const unlockedCount = achievements.filter((a) => unlocked[a.id]).length;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="glass-strong scroll-slim relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-white">How to play</h2>
              <button onClick={close} aria-label="Close help" className="text-slate-400 hover:text-white">
                <Icon name="close" size={22} />
              </button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <ControlList title="Controls" rows={CONTROLS} />
              <ControlList title="Shortcuts" rows={SHORTCUTS} />
            </div>

            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Achievements
                </h3>
                <span className="font-mono text-xs text-neon-amber">
                  {unlockedCount}/{achievements.length}
                </span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {achievements.map((a) => {
                  const has = Boolean(unlocked[a.id]);
                  return (
                    <div
                      key={a.id}
                      className={`flex items-center gap-3 rounded-lg border p-2.5 transition ${
                        has ? 'border-neon-amber/40 bg-neon-amber/5' : 'border-white/10 bg-white/[0.02] opacity-60'
                      }`}
                    >
                      <span
                        className={`grid h-8 w-8 flex-shrink-0 place-items-center rounded-md ${
                          has ? 'bg-neon-amber/20 text-neon-amber' : 'bg-white/5 text-slate-500'
                        }`}
                      >
                        <Icon name={(has ? a.icon : 'help') as IconName} size={16} />
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-white">
                          {has ? a.title : '???'}
                        </div>
                        <div className="truncate text-[11px] text-slate-400">
                          {has ? a.description : 'Keep exploring to unlock'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function ControlList({ title, rows }: { title: string; rows: { keys: string[]; action: string }[] }) {
  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{title}</h3>
      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.action} className="flex items-center justify-between gap-3">
            <div className="flex gap-1">
              {r.keys.map((k) => (
                <span key={k} className="kbd">
                  {k}
                </span>
              ))}
            </div>
            <span className="text-right text-sm text-slate-300">{r.action}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
