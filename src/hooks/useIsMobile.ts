import { useEffect, useState } from 'react';

/**
 * Detects touch-first / small-viewport devices so the UI can show a joystick
 * and simplified controls. Updates on resize / orientation change.
 */
export function useIsMobile(breakpoint = 820): boolean {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    return coarse || window.innerWidth < breakpoint;
  });

  useEffect(() => {
    const check = () => {
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      setIsMobile(coarse || window.innerWidth < breakpoint);
    };
    window.addEventListener('resize', check);
    window.addEventListener('orientationchange', check);
    return () => {
      window.removeEventListener('resize', check);
      window.removeEventListener('orientationchange', check);
    };
  }, [breakpoint]);

  return isMobile;
}
