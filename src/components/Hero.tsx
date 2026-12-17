import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { animate } from 'animejs/animation';
import { stagger } from 'animejs/utils';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Database,
  Layers,
  MapPin,
  MoveVertical,
  Server,
} from 'lucide-react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import type { ScrollToSection } from '../types';

/* ── The signature element: four printed stack layers that fan open ─────── */

type StackTone = 'night' | 'accent' | 'paper' | 'sunken';

interface StackLayer {
  id: string;
  label: string;
  tech: string;
  Icon: typeof Cpu;
  tone: StackTone;
  rotate: number;
}

const STACK_LAYERS: StackLayer[] = [
  {
    id: 'ai',
    label: 'AI layer',
    tech: 'Semantic Kernel · Python',
    Icon: Cpu,
    tone: 'night',
    rotate: -2.4,
  },
  {
    id: 'frontend',
    label: 'Frontend',
    tech: 'React 19 · Vite',
    Icon: Layers,
    tone: 'accent',
    rotate: 1.6,
  },
  {
    id: 'backend',
    label: 'Backend API',
    tech: 'ASP.NET Core · C#',
    Icon: Server,
    tone: 'paper',
    rotate: -1.2,
  },
  {
    id: 'data',
    label: 'Database',
    tech: 'PostgreSQL · Redis',
    Icon: Database,
    tone: 'sunken',
    rotate: 2,
  },
];

const DECK_PRESETS = {
  short: { card: 64, open: 74, closed: 16 },
  large: { card: 84, open: 98, closed: 20 },
  base: { card: 76, open: 90, closed: 20 },
} as const;

function deckFor(isShort: boolean, isLarge: boolean) {
  if (isShort) return DECK_PRESETS.short;
  return isLarge ? DECK_PRESETS.large : DECK_PRESETS.base;
}

const TONES: Record<
  StackTone,
  { background: string; color: string; border: string; shadow: string }
> = {
  night: {
    background: 'var(--color-night)',
    color: 'var(--color-night-text)',
    border: 'var(--color-night)',
    shadow: '#0a1114',
  },
  accent: {
    background: 'var(--color-accent)',
    color: 'var(--color-ink)',
    border: 'var(--color-ink)',
    shadow: '#8fb4c9',
  },
  paper: {
    background: 'var(--color-paper-raised)',
    color: 'var(--color-ink)',
    border: 'var(--color-line-strong)',
    shadow: '#c9d0ca',
  },
  sunken: {
    background: 'var(--color-paper-sunken)',
    color: 'var(--color-ink)',
    border: 'var(--color-line-strong)',
    shadow: '#bdc5bf',
  },
};

function LayerContent({ layer, index }: { layer: StackLayer; index: number }) {
  const Icon = layer.Icon;

  return (
    <>
      <Icon size={18} aria-hidden="true" />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-display text-[16px] font-semibold leading-tight sm:text-[17px]">
          {layer.label}
        </span>
        <span className="mt-0.5 block truncate font-mono text-[12px] leading-tight opacity-70">
          {layer.tech}
        </span>
      </span>
      <span className="font-mono text-[12px] tabular-nums opacity-50" aria-hidden="true">
        0{index + 1}
      </span>
    </>
  );
}

function isKeyboardFocus(el: Element) {
  try {
    return el.matches(':focus-visible');
  } catch {
    return true;
  }
}

function StackTower({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) {
  const isMobile = useMediaQuery('(max-width: 639px)');
  const isLarge = useMediaQuery('(min-width: 1024px)');
  const isShort = useMediaQuery('(max-height: 820px)');
  const [open, setOpen] = useState(false);
  const lastPointer = useRef('');

  useEffect(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  /* Short and wide screens get a tighter deck so the hero lands in one svh. */
  const deck = deckFor(isShort, isLarge);

  const cardHeight = deck.card;
  const openTotal = deck.open * (STACK_LAYERS.length - 1) + cardHeight;
  const collapsedTotal = deck.closed * (STACK_LAYERS.length - 1) + cardHeight;
  const towerHeight = openTotal + 24;

  /* Phones get the same four layers as a plain list: a fan needs hover room
     that a 390px hero does not have, and a collapsed deck hides three of them. */
  if (isMobile) {
    return (
      <ul className="flex w-full max-w-[360px] flex-col gap-1.5">
        {STACK_LAYERS.map((layer, index) => {
          const tone = TONES[layer.tone];

          return (
            <li
              key={layer.id}
              style={{
                backgroundColor: tone.background,
                color: tone.color,
                borderColor: tone.border,
                boxShadow: `3px 3px 0 ${tone.shadow}`,
              }}
              className="flex items-center gap-3 rounded-[10px] border-2 px-4 py-2.5"
            >
              <LayerContent layer={layer} index={index} />
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <div className="relative flex w-full max-w-[360px] flex-col items-center lg:max-w-[400px]">
      <button
        type="button"
        aria-expanded={open}
        onPointerDown={(event) => {
          lastPointer.current = event.pointerType;
        }}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') setOpen(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') setOpen(false);
        }}
        onFocus={(event) => {
          if (isKeyboardFocus(event.currentTarget)) setOpen(true);
        }}
        onBlur={() => setOpen(false)}
        onClick={() => {
          const pointer = lastPointer.current;
          lastPointer.current = '';
          if (pointer !== 'mouse') setOpen((value) => !value);
        }}
        style={{ height: towerHeight }}
        className="relative w-full rounded-[12px] text-left outline-offset-4"
      >
        {STACK_LAYERS.map((layer, index) => {
          const tone = TONES[layer.tone];
          const offset = open
            ? index * deck.open - openTotal / 2
            : index * deck.closed - collapsedTotal / 2;

          return (
            <motion.div
              key={layer.id}
              initial={false}
              animate={{ y: offset, rotate: open ? 0 : layer.rotate }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              style={{
                top: '50%',
                height: cardHeight,
                backgroundColor: tone.background,
                color: tone.color,
                borderColor: tone.border,
                boxShadow: `4px 4px 0 ${tone.shadow}`,
                zIndex: STACK_LAYERS.length - index,
              }}
              className="pointer-events-none absolute inset-x-0 flex items-center gap-3 rounded-[12px] border-2 px-4 sm:gap-4 sm:px-5"
            >
              <LayerContent layer={layer} index={index} />
            </motion.div>
          );
        })}
        <span className="sr-only">Show all four layers of the stack</span>
      </button>

      <p
        className={`mono pointer-events-none absolute inset-x-0 flex items-center justify-center gap-2 text-[13px] text-ink-3 transition-opacity duration-200 ${
          open ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ top: towerHeight / 2 + collapsedTotal / 2 + 20 }}
        aria-hidden="true"
      >
        <MoveVertical size={16} />
        Hover or tap to fan
      </p>
    </div>
  );
}

/* ── Hero ───────────────────────────────────────────────────────────────── */

/* A schematic of the deck that fills the column between the copy and the cards.
   The rows sit on the same offsets as the card centres, so the fan reads across
   the whole hero from one interaction. */
function StackGauge({
  open,
  openGap,
  closedGap,
}: {
  open: boolean;
  openGap: number;
  closedGap: number;
}) {
  const spacing = open ? openGap : closedGap;
  const rail = 3 * spacing + 40;
  const transition = {
    duration: 0.42,
    ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
  };

  return (
    <div className="relative h-[340px] w-full max-w-[190px]">
      <motion.span
        initial={false}
        animate={{ y: -rail / 2 - 24 }}
        transition={transition}
        style={{ top: '50%' }}
        className="mono absolute inset-x-0 text-center text-[12px] text-ink-3"
      >
        stack
      </motion.span>

      <motion.span
        initial={false}
        animate={{ height: rail }}
        transition={transition}
        className="absolute left-8 top-1/2 w-px -translate-y-1/2 bg-line-strong"
      />

      {STACK_LAYERS.map((layer, index) => (
        <motion.div
          key={layer.id}
          initial={false}
          animate={{ y: (index - 1.5) * spacing }}
          transition={{ ...transition, delay: index * 0.03 }}
          style={{ top: '50%', marginTop: -10 }}
          className="absolute inset-x-0 flex h-5 items-center gap-2"
        >
          <span className="mono w-6 text-right text-[12px] text-ink-3">0{index + 1}</span>
          <span className={`h-px flex-1 ${open ? 'bg-ink' : 'bg-ink-3'}`} />
          <span className={`h-1 w-1 rounded-full ${open ? 'bg-accent' : 'bg-line-strong'}`} />
        </motion.div>
      ))}

      <motion.span
        initial={false}
        animate={{ y: rail / 2 + 14 }}
        transition={transition}
        style={{ top: '50%' }}
        className="mono absolute inset-x-0 text-center text-[12px] text-ink-3"
      >
        04 layers
      </motion.span>
    </div>
  );
}

interface HeroProps {
  scrollToSection: ScrollToSection;
}

export default function Hero({ scrollToSection }: HeroProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [deckOpen, setDeckOpen] = useState(false);
  const isShortDeck = useMediaQuery('(max-height: 820px)');
  /* The gauge only shows at xl, where the deck always uses the large preset. */
  const gaugeDeck = isShortDeck ? DECK_PRESETS.short : DECK_PRESETS.large;

  /* One entrance for the whole hero, with a small stagger between blocks. */
  useEffect(() => {
    if (reduce) return;
    const root = sectionRef.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-item]'));
    if (items.length === 0) return;

    let animation: { pause: () => void } | undefined;

    try {
      animation = animate(items, {
        opacity: [0, 1],
        translateY: [14, 0],
        duration: 640,
        delay: stagger(70),
        ease: 'outExpo',
      });
    } catch {
      /* If motion fails, the copy still has to be readable. */
      items.forEach((item) => {
        item.style.opacity = '1';
      });
    }

    return () => {
      animation?.pause();
    };
  }, [reduce]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col border-b border-line"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 items-center px-6 pb-6 pt-[72px] md:px-10 md:pb-14 md:pt-28">
        <div className="grid w-full items-center gap-6 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-10 lg:gap-16 xl:grid-cols-[minmax(0,1fr)_minmax(160px,0.3fr)_400px]">
          <div className="min-w-0">
            <div
              data-hero-item
              style={reduce ? undefined : { opacity: 0 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              <span className="chip">
                <span className="h-2 w-2 rounded-full bg-live" aria-hidden="true" />
                Open to internship offers now
              </span>
            </div>

            <p
              data-hero-item
              style={reduce ? undefined : { opacity: 0 }}
              className="mono mt-5 text-[13px] text-ink-3 md:mt-6"
            >
              Full-stack developer · .NET, React, Python
            </p>

            <h1
              data-hero-item
              style={reduce ? undefined : { opacity: 0 }}
              className="mt-3 text-[clamp(2.75rem,6.8vw,5.75rem)] leading-[0.96] text-ink"
            >
              <span className="name-shine">Bhushan</span>
              <br />
              <span className="marker">
                <span className="name-shine">Nimase</span>
              </span>
            </h1>

            <p
              data-hero-item
              style={reduce ? undefined : { opacity: 0 }}
              className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-ink-2 md:mt-6 md:text-[18px]"
            >
              I build full-stack web products with .NET, React and Python. Typed APIs, a
              database that holds up, and an interface that stays out of the way.
            </p>

            <div
              data-hero-item
              style={reduce ? undefined : { opacity: 0 }}
              className="mt-5 flex flex-wrap items-center gap-3 md:mt-6"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="btn btn-primary"
              >
                View projects
                <ArrowRight size={18} aria-hidden="true" className="btn-arrow-x" />
              </button>

              <a href="mailto:nimasebhushan20@gmail.com" className="btn btn-secondary">
                Email me
                <ArrowUpRight size={18} aria-hidden="true" className="btn-arrow" />
              </a>
            </div>
          </div>

          <div
            data-hero-item
            aria-hidden="true"
            style={reduce ? undefined : { opacity: 0 }}
            className="hidden xl:flex xl:items-center xl:justify-center"
          >
            <StackGauge
              open={deckOpen}
              openGap={gaugeDeck.open}
              closedGap={gaugeDeck.closed}
            />
          </div>

          <div
            data-hero-item
            style={reduce ? undefined : { opacity: 0 }}
            className="flex justify-center md:justify-end"
          >
            <StackTower onOpenChange={setDeckOpen} />
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto grid max-w-[1600px] grid-cols-3 divide-x divide-line px-6 md:px-10">
          <HeroFact label="Projects" count={5} unit="shipped" />
          <HeroFact label="Stack" count={4} unit="layers" />
          <HeroFact label="Based" text="Dombivli, India" Icon={MapPin} />
        </div>
      </div>
    </section>
  );
}

/* Numbers tick up once as the hero lands, on the same out-expo curve as the
   count-up in About, then rest. Reduced motion gets the final number. */
function CountUp({ to }: { to: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (reduce) {
      node.textContent = String(to);
      return;
    }

    const state = { value: 0 };
    let animation: { pause: () => void } | undefined;

    try {
      animation = animate(state, {
        value: 1,
        duration: 900,
        delay: 500,
        ease: 'outExpo',
        onUpdate: () => {
          node.textContent = String(Math.round(to * state.value));
        },
        onComplete: () => {
          node.textContent = String(to);
        },
      });
    } catch {
      node.textContent = String(to);
    }

    return () => {
      animation?.pause();
      node.textContent = String(to);
    };
  }, [reduce, to]);

  /* Starts at zero in the markup, so there is no flash of the final number. */
  return (
    <span ref={ref} className="tabular-nums">
      {reduce ? to : 0}
    </span>
  );
}

function HeroFact({
  label,
  count,
  unit,
  text,
  Icon,
}: {
  label: string;
  count?: number;
  unit?: string;
  text?: string;
  Icon?: typeof Cpu;
}) {
  return (
    <div className="py-2 pr-2.5 pl-2.5 first:pl-0 last:pr-0 sm:px-6 sm:py-3.5 sm:first:pl-0">
      <span className="mono block text-[12px] text-ink-3">{label}</span>
      <span className="mt-0.5 flex items-baseline gap-2 text-[13px] leading-snug text-ink sm:mt-1 sm:text-[15px]">
        {Icon && (
          <Icon
            size={16}
            aria-hidden="true"
            className="hidden shrink-0 self-center text-ink-3 sm:block"
          />
        )}
        {count !== undefined ? (
          <>
            <span className="font-display text-[20px] font-semibold leading-none text-ink sm:text-[22px]">
              <CountUp to={count} />
            </span>
            <span className="text-[13px] text-ink-2 sm:text-[14px]">{unit}</span>
          </>
        ) : (
          text
        )}
      </span>
    </div>
  );
}
