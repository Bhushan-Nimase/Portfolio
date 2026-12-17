import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useRevealed } from '../hooks/useRevealed';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds. Keep small; this is one group, not a per-item cascade. */
  delay?: number;
  /** Pixels of rise. A few pixels is enough. */
  y?: number;
}

/**
 * Fades a whole group in once. Children never animate independently, so
 * overlapping content arrives together instead of racing itself.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
}: RevealProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const show = useRevealed(ref) || Boolean(reduce);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
