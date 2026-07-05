import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore, type Toast } from '@/store/useGameStore';
import { audio } from '@/audio/AudioManager';
import { Icon, type IconName } from './Icon';

/** Stacked achievement-unlock toasts (top-right). Auto-dismiss after a few seconds. */
export function AchievementToasts() {
  const toasts = useGameStore((s) => s.toasts);

  return (
    <div className="pointer-events-none fixed right-3 top-16 z-50 flex w-72 flex-col gap-2 sm:right-4 sm:top-20">
      <AnimatePresence>
        {toasts.map((t) => (
          <ToastCard key={t.key} toast={t} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastCard({ toast }: { toast: Toast }) {
  const dismissToast = useGameStore((s) => s.dismissToast);

  useEffect(() => {
    audio.play('achievement');
    const id = window.setTimeout(() => dismissToast(toast.key), 4400);
    return () => window.clearTimeout(id);
  }, [toast.key, dismissToast]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 80, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 80, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      className="glass-strong pointer-events-auto relative overflow-hidden rounded-xl p-3"
    >
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg bg-gradient-to-br from-neon-amber to-neon-pink text-ink-900">
          <Icon name={toast.icon as IconName} size={20} />
        </span>
        <div className="min-w-0">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-neon-amber">
            Achievement unlocked
          </div>
          <div className="truncate text-sm font-semibold text-white">{toast.title}</div>
          <div className="truncate text-xs text-slate-400">{toast.description}</div>
        </div>
      </div>
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-neon-amber"
        initial={{ width: '100%' }}
        animate={{ width: '0%' }}
        transition={{ duration: 4.4, ease: 'linear' }}
      />
    </motion.div>
  );
}
