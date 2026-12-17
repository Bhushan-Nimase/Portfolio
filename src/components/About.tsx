import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { animate } from 'animejs/animation';
import {
  ArrowUpRight,
  Blocks,
  Clock,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { GithubMark, LinkedinMark } from './BrandIcons';

const GithubBoard = lazy(() => import('./GithubBoard'));

const GITHUB_USER = 'Bhushan-Nimase';
const GITHUB_URL = `https://github.com/${GITHUB_USER}`;

const STATS: Array<{ value: number; suffix?: string; label: string }> = [
  { value: 5, label: 'Featured projects' },
  { value: 27, label: 'Skills listed' },
  { value: 2, label: 'Certifications' },
  { value: 3, suffix: '+', label: 'Years coding' },
];

const FOCUS = [
  {
    index: '01',
    Icon: Code2,
    title: 'Full-stack development',
    body: 'React and Vite on the front, ASP.NET Core services on the back.',
  },
  {
    index: '02',
    Icon: Blocks,
    title: 'Backend architecture',
    body: 'Clean Architecture services in C#, with the seams where they belong.',
  },
  {
    index: '03',
    Icon: Database,
    title: 'Database design',
    body: 'Schemas, stored procedures and query tuning in SQL Server and PostgreSQL.',
  },
  {
    index: '04',
    Icon: Cpu,
    title: 'AI integration',
    body: 'LLM pipelines, retrieval and Semantic Kernel wired into real products.',
  },
];

const LINKS = [
  {
    label: 'GitHub',
    handle: `@${GITHUB_USER}`,
    href: GITHUB_URL,
    Icon: GithubMark,
  },
  {
    label: 'LinkedIn',
    handle: '/bhushan-nimase',
    href: 'https://linkedin.com/in/bhushan-nimase',
    Icon: LinkedinMark,
  },
];

function StatValue({ value, suffix = '' }: { value: number; suffix?: string }) {
  return (
    <span data-count={value} data-suffix={suffix} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

function istTime() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

/* A real clock, not a ticking decoration: it refreshes once a minute. */
function LocalTime() {
  const [time, setTime] = useState(istTime);

  useEffect(() => {
    const id = window.setInterval(() => setTime(istTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums" aria-label="Local time in India">
      {time} IST
    </span>
  );
}

function ProfileRow({
  Icon,
  label,
  children,
}: {
  Icon: typeof MapPin;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1 px-5 py-4">
      <Icon size={18} aria-hidden="true" className="row-span-2 mt-0.5 text-ink-3" />
      <dt className="mono text-[12px] leading-none text-ink-3">{label}</dt>
      <dd className="text-[15px] leading-snug text-ink">{children}</dd>
    </div>
  );
}

export default function About() {
  const reduce = useReducedMotion();
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-40px' });
  const frameRef = useRef<HTMLDivElement>(null);
  const frameInView = useInView(frameRef, { once: true, margin: '-60px' });
  const frameDrawn = Boolean(reduce) || frameInView;

  /* One count-up for the whole row, so all four numbers finish together. */
  useEffect(() => {
    if (!statsInView || reduce) return;
    const root = statsRef.current;
    if (!root) return;

    const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-count]'));
    if (nodes.length === 0) return;

    const progress = { value: 0 };

    const paint = (p: number) => {
      nodes.forEach((node) => {
        const target = Number(node.dataset.count ?? 0);
        node.textContent = `${Math.round(target * p)}${node.dataset.suffix ?? ''}`;
      });
    };

    let animation: { pause: () => void } | undefined;

    try {
      animation = animate(progress, {
        value: 1,
        duration: 1200,
        ease: 'outExpo',
        onUpdate: () => paint(progress.value),
        onComplete: () => paint(1),
      });
    } catch {
      paint(1);
    }

    return () => {
      animation?.pause();
      paint(1);
    };
  }, [statsInView, reduce]);

  return (
    <section id="about" className="border-b border-line">
      <SectionHeading
        index="02"
        title="About"
        meta="Dombivli, India"
        subtitle="A computer engineering student who would rather ship a working product than a polished promise"
      />

      <div className="mx-auto max-w-[1600px] px-6 pb-16 md:px-10 md:pb-24">
        <Reveal className="mt-12 grid gap-12 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-16">
          <div>
            {/* Registration brackets around the profile sheet; they draw in
                from their corners the first time the card is on screen. */}
            <div
              ref={frameRef}
              className={`crop-frame${frameDrawn ? ' is-drawn' : ''}`}
            >
              <div className="rounded-[14px] border border-line bg-paper-raised">
                <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
                  <span className="mono text-[12px] text-ink-3">Profile</span>
                  <span className="mono inline-flex items-center gap-1.5 text-[12px] text-ink-2">
                    <Clock size={16} aria-hidden="true" className="text-ink-3" />
                    <LocalTime />
                  </span>
                </div>

                <dl className="divide-y divide-line">
                  <ProfileRow Icon={GraduationCap} label="Studying">
                    B.E. Computer Engineering
                    <span className="mt-0.5 block text-[13px] text-ink-3">
                      University of Mumbai · 3rd year
                    </span>
                  </ProfileRow>
                  <ProfileRow Icon={Code2} label="Before that">
                    Diploma in Information Technology
                    <span className="mt-0.5 block text-[13px] text-ink-3">
                      Three years of coursework
                    </span>
                  </ProfileRow>
                  <ProfileRow Icon={MapPin} label="Based in">
                    Dombivli, Maharashtra
                    <span className="mt-0.5 block text-[13px] text-ink-3">
                      India Standard Time
                    </span>
                  </ProfileRow>
                </dl>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              {LINKS.map(({ label, handle, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-[10px] border border-line bg-paper-raised px-4 py-3 transition-colors hover:border-line-strong hover:bg-white"
                >
                  <Icon size={18} aria-hidden="true" className="text-ink-3" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-medium text-ink">{label}</span>
                    <span className="mono block truncate text-[12px] text-ink-3">{handle}</span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="text-ink-3 transition-colors group-hover:text-ink"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="max-w-[62ch]">
            <p className="text-[18px] leading-[1.75] text-ink-2 md:text-[19px]">
              I study computer engineering at the University of Mumbai, with a diploma in IT
              behind me. I work where AI meets the web:{' '}
              <span className="marker font-medium text-ink">
                from the API and schema up to the interface
              </span>
              .
            </p>

            <p className="mt-6 text-[16px] leading-[1.75] text-ink-2">
              I care about code another developer can pick up: modular services, clear data
              models, and components that behave the same on a phone as they do on a desk.
            </p>

            <blockquote className="mt-10 border-l-2 border-accent pl-5 font-display text-[clamp(1.35rem,2.6vw,1.75rem)] leading-snug text-ink">
              <span className="quote-mark quote-open" aria-hidden="true">
                “
              </span>
              Clean, modular, developer-friendly code
              <span className="quote-mark quote-close" aria-hidden="true">
                ”
              </span>
            </blockquote>
          </div>
        </Reveal>

        <Reveal className="mt-16" delay={0.05}>
          <div
            ref={statsRef}
            className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-4"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-paper-raised px-5 py-6">
                <span className="block font-display text-[clamp(2rem,4vw,3rem)] leading-none text-ink">
                  <StatValue value={stat.value} suffix={stat.suffix} />
                </span>
                <span className="mono mt-2 block text-[12px] text-ink-3">{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14" delay={0.05}>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-[20px] text-ink">What I work on</h3>
            <span className="mono text-[12px] text-ink-3">04 areas</span>
          </div>

          <ul className="mt-4">
            {FOCUS.map(({ index, Icon, title, body }) => (
              <li key={index}>
                <div className="group -mx-3 grid grid-cols-[24px_minmax(0,1fr)_auto] items-start gap-4 rounded-[10px] border-t border-line px-3 py-4 transition-colors hover:bg-paper-raised">
                  <Icon size={18} aria-hidden="true" className="mt-0.5 text-ink-3" />
                  <span>
                    <span className="block text-[16px] font-medium text-ink">{title}</span>
                    <span className="mt-0.5 block text-[15px] leading-relaxed text-ink-2">
                      {body}
                    </span>
                  </span>
                  <span className="mono pt-0.5 text-[12px] text-ink-3">{index}</span>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-16" delay={0.05}>
          <Suspense
            fallback={
              <div className="h-64 rounded-[14px] border border-line bg-paper-raised" aria-hidden="true" />
            }
          >
            <GithubBoard />
          </Suspense>
        </Reveal>
      </div>
    </section>
  );
}
