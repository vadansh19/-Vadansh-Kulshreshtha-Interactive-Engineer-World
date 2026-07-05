import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import { getZone } from '@/config/world';
import { useIsMobile } from '@/hooks/useIsMobile';

/** Bottom-centre "Press E to enter …" prompt shown near an interactable zone. */
export function InteractionPrompt() {
  const nearestZoneId = useGameStore((s) => s.nearestZoneId);
  const activeZone = useGameStore((s) => s.activeZone);
  const isMobile = useIsMobile();

  const zone = nearestZoneId ? getZone(nearestZoneId) : undefined;
  const show = Boolean(zone) && !activeZone;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-24 flex justify-center sm:bottom-28">
      <AnimatePresence>
        {show && zone && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="glass-strong flex items-center gap-3 rounded-full px-4 py-2"
            style={{ borderColor: `${zone.color}66` }}
          >
            {!isMobile && <span className="kbd">E</span>}
            <span className="text-sm text-slate-100">
              {isMobile ? 'Tap Enter to explore' : 'Enter'}{' '}
              <span className="font-semibold" style={{ color: zone.color }}>
                {zone.title}
              </span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
