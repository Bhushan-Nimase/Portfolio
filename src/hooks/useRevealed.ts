import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

/**
 * Reveal-on-scroll without IntersectionObserver blind spots. An element counts
 * as seen once its top passes the fold, or once it is above the fold already —
 * so restoring scroll, jumping to an anchor or resizing never hides content.
 */
export function useRevealed(ref: RefObject<HTMLElement | null>, edge = 0.94) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (revealed) return;
    const node = ref.current;
    if (!node) return;

    let frame = 0;

    const measure = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * edge) setRevealed(true);
    };

    const schedule = () => {
      if (frame !== 0) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('orientationchange', schedule);

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('orientationchange', schedule);
    };
  }, [ref, edge, revealed]);

  return revealed;
}
