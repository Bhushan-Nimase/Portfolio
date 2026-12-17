import { useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useRevealed } from '../hooks/useRevealed';

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  meta?: string;
  tone?: 'light' | 'dark';
}

/**
 * Shared section header. Index and meta sit on one rule, the title wipes in
 * once from the left. No trackers, no uppercase labels.
 */
export default function SectionHeading({
  index,
  title,
  subtitle,
  meta,
  tone = 'light',
}: SectionHeadingProps) {
  const reduce = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const near = useRevealed(boxRef, 0.98);
  const revealed = Boolean(reduce) || near;
  const dark = tone === 'dark';

  return (
    <div className="mx-auto max-w-[1600px] px-6 md:px-10 pt-16 md:pt-24">
      <div className="flex items-center gap-4">
        <span
          className={`mono text-[13px] leading-none ${dark ? 'text-night-muted' : 'text-ink-3'}`}
          aria-hidden="true"
        >
          {index}
        </span>
        <span
          className={`h-px flex-1 ${dark ? 'bg-white/15' : 'bg-line'}`}
          aria-hidden="true"
        />
        {meta && (
          <span className={`mono text-[13px] leading-none ${dark ? 'text-night-muted' : 'text-ink-3'}`}>
            {meta}
          </span>
        )}
      </div>

      <div ref={boxRef} className="mt-6 overflow-hidden pb-1">
        <h2
          className={`section-wipe ${revealed ? 'is-visible' : ''} text-[clamp(2.25rem,5.2vw,4.25rem)] ${
            dark ? 'text-night-text' : 'text-ink'
          }`}
        >
          {title}
        </h2>
      </div>

      {subtitle && (
        <p
          className={`mt-4 max-w-[62ch] text-[17px] leading-relaxed ${
            dark ? 'text-night-muted' : 'text-ink-2'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
