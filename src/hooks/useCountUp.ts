import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useMediaQuery';

/** Animates a number from 0 to target once it scrolls into view. */
export function useCountUp(target: number, { duration = 1100, decimals = 0 } = {}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const [value, setValue] = useState(reduced ? target : 0);
  useEffect(() => {
    if (reduced) { setValue(target); return; }
    const el = ref.current;
    let raf = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - start) / duration);
        const e = 1 - Math.pow(1 - k, 4);
        setValue(target * e);
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (!el || !('IntersectionObserver' in window)) { run(); return () => cancelAnimationFrame(raf); }
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { run(); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [target, duration, reduced]);
  return { ref, text: value.toFixed(decimals) };
}
