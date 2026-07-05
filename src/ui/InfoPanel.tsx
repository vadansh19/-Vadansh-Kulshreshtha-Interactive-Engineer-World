import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import { audio } from '@/audio/AudioManager';
import { Icon, type IconName } from './Icon';
import { PanelContent } from './panels/PanelContent';

/**
 * Sliding drawer that presents a zone's résumé content. Opens when a zone is
 * entered; closes on backdrop click, the ✕ button, or Escape.
 */
export function InfoPanel() {
  const activeZone = useGameStore((s) => s.activeZone);
  const closeZone = useGameStore((s) => s.closeZone);

  const close = () => {
    audio.play('close');
    closeZone();
  };

  return (
    <AnimatePresence>
      {activeZone && (
        <div className="fixed inset-0 z-40">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            key={activeZone.id}
            role="dialog"
            aria-modal="true"
            aria-label={activeZone.title}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className="glass-strong absolute right-0 top-0 flex h-full w-full max-w-2xl flex-col"
          >
            {/* Header */}
            <div
              className="flex items-center gap-4 border-b border-white/10 p-5"
              style={{ background: `linear-gradient(90deg, ${activeZone.color}18, transparent)` }}
            >
              <span
                className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-2xl"
                style={{ background: `${activeZone.color}22`, color: activeZone.color }}
              >
                <Icon name={activeZone.icon as IconName} size={24} />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="truncate font-display text-xl font-bold text-white">
                  {activeZone.title}
                </h2>
                <p className="truncate text-sm text-slate-400">{activeZone.subtitle}</p>
              </div>
              <button
                aria-label="Close panel (Esc)"
                onClick={close}
                onPointerEnter={() => audio.play('hover')}
                className="glass grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl text-slate-300 hover:text-white"
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="scroll-slim flex-1 overflow-y-auto p-5">
              <PanelContent zone={activeZone} />
            </div>

            {/* Footer hint */}
            <div className="border-t border-white/10 p-3 text-center text-[11px] text-slate-500">
              Press <span className="kbd">Esc</span> or tap outside to return to the world
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
