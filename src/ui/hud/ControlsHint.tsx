import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ROWS: [string, string][] = [
  ['WASD / ↑↓←→', 'Move'],
  ['Space', 'Jump'],
  ['Shift', 'Sprint'],
  ['E', 'Enter zone'],
  ['Drag', 'Look'],
  ['Scroll', 'Zoom'],
];

/** Compact controls cheatsheet (desktop). Auto-collapses after a while. */
export function ControlsHint() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const id = window.setTimeout(() => setOpen(false), 12_000);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="pointer-events-auto absolute bottom-4 left-4">
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="glass rounded-2xl p-3"
          >
            <div className="mb-2 flex items-center justify-between gap-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Controls
              </span>
              <button
                onClick={() => setOpen(false)}
                className="text-[10px] text-slate-500 hover:text-white"
              >
                hide
              </button>
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-xs">
              {ROWS.map(([k, v]) => (
                <div key={k} className="contents">
                  <span className="kbd justify-self-start whitespace-nowrap">{k}</span>
                  <span className="self-center text-slate-300">{v}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="pill"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setOpen(true)}
            className="glass rounded-full px-3 py-1.5 text-xs text-slate-300 hover:text-white"
          >
            Controls
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
