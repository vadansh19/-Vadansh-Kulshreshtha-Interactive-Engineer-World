import { useCountUp } from '@/hooks/useCountUp';
import { formatNumber } from '@/utils/math';
import type { Stat } from '@/types';

interface StatCounterProps {
  stat: Stat;
  active?: boolean;
  accent?: string;
}

/** An animated statistic that counts up from zero when it becomes active. */
export function StatCounter({ stat, active = true, accent = '#22d3ee' }: StatCounterProps) {
  const value = useCountUp(stat.value, active);
  const display = stat.value >= 1000 ? formatNumber(Math.round(value)) : Math.round(value).toString();

  return (
    <div className="glass flex flex-col gap-1 rounded-xl px-4 py-3">
      <div className="font-display text-2xl font-bold sm:text-3xl" style={{ color: accent }}>
        {stat.prefix}
        {display}
        {stat.suffix}
      </div>
      <div className="text-xs leading-tight text-slate-300">{stat.label}</div>
    </div>
  );
}
