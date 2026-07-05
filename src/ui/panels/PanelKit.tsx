import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

/** Shared presentational atoms used to compose every info panel. */

export function Section({
  title,
  children,
  delay = 0,
}: {
  title?: string;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="mb-6"
    >
      {title && (
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          {title}
        </h3>
      )}
      {children}
    </motion.section>
  );
}

export function Bullets({ items, accent }: { items: string[]; accent: string }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 + i * 0.05 }}
          className="flex gap-3 text-sm leading-relaxed text-slate-300"
        >
          <span
            className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full"
            style={{ background: accent, boxShadow: `0 0 8px ${accent}` }}
          />
          <span>{item}</span>
        </motion.li>
      ))}
    </ul>
  );
}

export function Tags({ items, accent }: { items: string[]; accent: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <span
          key={t}
          className="chip"
          style={{ borderColor: `${accent}44`, color: '#e2e8f0' }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

/** A labelled progress meter (used by the Skills Tower panel). */
export function Meter({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="font-medium text-slate-200">{label}</span>
        <span className="font-mono text-slate-400">{value}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full"
          style={{ background: accent, boxShadow: `0 0 10px ${accent}` }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
