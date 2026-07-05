import { useEffect, useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { TOTAL_ZONES } from '@/config/achievements';
import { Icon } from '../Icon';

function fmt(ms: number): string {
  const total = Math.max(0, ms) / 1000;
  const m = Math.floor(total / 60);
  const s = Math.floor(total % 60);
  const cs = Math.floor((total * 100) % 100);
  return `${m}:${s.toString().padStart(2, '0')}.${cs.toString().padStart(2, '0')}`;
}

/** Top-centre pill: live speedrun timer + zones-discovered progress. */
export function RunStatus() {
  const runStartedAt = useGameStore((s) => s.runStartedAt);
  const runFinishedMs = useGameStore((s) => s.runFinishedMs);
  const visited = useGameStore((s) => Object.keys(s.visitedZones).length);
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (runFinishedMs != null || runStartedAt == null) return;
    const id = window.setInterval(() => setNow(performance.now()), 83);
    return () => window.clearInterval(id);
  }, [runStartedAt, runFinishedMs]);

  const elapsed = runFinishedMs ?? (runStartedAt != null ? now - runStartedAt : 0);
  const finished = runFinishedMs != null;

  return (
    <div className="pointer-events-none absolute inset-x-0 top-3 flex justify-center sm:top-4">
      <div
        className={`glass flex items-center gap-3 rounded-full px-4 py-1.5 font-mono text-xs ${
          finished ? 'text-neon-lime shadow-glow' : 'text-slate-200'
        }`}
      >
        <span className="flex items-center gap-1.5">
          <Icon name="timer" size={14} />
          <span className="tabular-nums">{fmt(elapsed)}</span>
        </span>
        <span className="h-3 w-px bg-white/15" />
        <span className="flex items-center gap-1.5">
          <Icon name="compass" size={14} />
          {visited}/{TOTAL_ZONES}
        </span>
        {finished && <span className="hidden sm:inline">· cleared!</span>}
      </div>
    </div>
  );
}
