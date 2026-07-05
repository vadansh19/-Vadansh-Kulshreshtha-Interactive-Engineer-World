import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { useGameStore } from '@/store/useGameStore';

/**
 * Animates a number from 0 → `end` with a GSAP ease-out tween. Respects the
 * reduced-motion preference (snaps straight to the value) and restarts whenever
 * `active` flips to true, so counters replay each time a panel opens.
 */
export function useCountUp(end: number, active = true, duration = 1.2): number {
  const [value, setValue] = useState(0);
  const reduced = useGameStore((s) => s.reducedMotion);

  useEffect(() => {
    if (!active) {
      setValue(0);
      return;
    }
    if (reduced) {
      setValue(end);
      return;
    }

    const proxy = { n: 0 };
    const tween = gsap.to(proxy, {
      n: end,
      duration,
      ease: 'power3.out',
      onUpdate: () => setValue(proxy.n),
    });
    return () => {
      tween.kill();
    };
  }, [end, active, duration, reduced]);

  return value;
}
