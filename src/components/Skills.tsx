import { useState } from 'react';
import { Layers, Move3d, RotateCcw } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

interface SkillGroup {
  label: string;
  note: string;
  items: string[];
}

const GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    note: 'What the product is written in',
    items: ['C#', 'JavaScript (ES6+)', 'Python', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frontend',
    note: 'How the interface is built',
    items: ['React.js', 'Bootstrap 5', 'Axios', 'Responsive UI Design'],
  },
  {
    label: 'Backend',
    note: 'How the services are shaped',
    items: [
      'ASP.NET Core',
      'Entity Framework Core',
      'REST API Design',
      'OpenAPI',
      'JWT Auth',
      'Django',
    ],
  },
  {
    label: 'Data',
    note: 'How the records are modelled',
    items: ['SQL Server', 'MySQL', 'Schema Design', 'Stored Procedures', 'EF Migrations'],
  },
  {
    label: 'Tooling',
    note: 'What the work is done with',
    items: ['Git', 'GitHub', 'Visual Studio', 'VS Code', 'Postman', 'npm'],
  },
];

const ALL = 'All';
const TOTAL = GROUPS.reduce((sum, group) => sum + group.items.length, 0);
const TABS = [ALL, ...GROUPS.map((group) => group.label)];
const count = (n: number) => String(n).padStart(2, '0');

export default function Skills() {
  const [filter, setFilter] = useState(ALL);
  const selected = GROUPS.find((group) => group.label === filter) ?? null;

  return (
    <section id="skills" className="border-b border-line">
      <SectionHeading
        index="04"
        title="Skills"
        meta={`${TOTAL} tools`}
        subtitle="The stack I reach for, grouped by where it sits in a product"
      />

      <div className="mx-auto max-w-[1600px] px-6 pb-16 md:px-10 md:pb-24">
        <Reveal className="mt-10 grid gap-6 lg:grid-cols-[190px_minmax(0,1fr)] lg:items-start lg:gap-10">
          <div className="hidden lg:flex lg:flex-col lg:items-stretch lg:gap-2">
            {TABS.map((tab) => {
              const active = tab === filter;
              const tally =
                tab === ALL
                  ? TOTAL
                  : (GROUPS.find((group) => group.label === tab)?.items.length ?? 0);

              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(tab)}
                  className={`inline-flex h-10 items-center justify-between gap-4 rounded-[8px] border px-3 text-left text-[14px] transition-colors ${
                    active
                      ? 'border-ink bg-ink text-paper'
                      : 'border-line-strong bg-transparent text-ink-2 hover:bg-paper-raised hover:text-ink'
                  }`}
                >
                  <span>{tab}</span>
                  <span className={`mono text-[12px] ${active ? 'text-paper/60' : 'text-ink-3'}`}>
                    {tally}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="crop relative overflow-hidden rounded-[16px] border border-line bg-night p-6 text-night-text md:p-8">
            {/* Faint drafting grid so the dark sheet reads as a blueprint. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(237, 239, 236, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(237, 239, 236, 0.045) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />

            <div className="relative flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-white/10 pb-5">
              <div>
                <span className="mono flex items-center gap-1.5 text-[12px] text-night-muted">
                  <Layers size={16} aria-hidden="true" />
                  {selected
                    ? `Layer ${count(GROUPS.indexOf(selected) + 1)} of ${count(GROUPS.length)}`
                    : 'Full stack'}
                </span>
                <h3 className="mt-2 text-[24px] text-night-text">
                  {selected ? selected.label : 'By layer'}
                </h3>
              </div>

              <div className="flex items-center gap-4">
                {selected && (
                  <button
                    type="button"
                    onClick={() => setFilter(ALL)}
                    className="mono inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-white/15 px-2.5 text-[12px] text-night-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <RotateCcw size={16} aria-hidden="true" />
                    Show all
                  </button>
                )}
                <span className="mono shrink-0 text-[13px] text-night-muted">
                  {count(selected ? selected.items.length : TOTAL)} skills
                </span>
              </div>
            </div>

            {/* Layer rail: same drafting language as the hero's stack gauge.
                Every layer stays on the sheet; picking one solos it. */}
            <ol className="relative mt-6">
              {GROUPS.map((group, index) => {
                const active = filter === group.label;
                const dimmed = filter !== ALL && !active;

                return (
                  <li
                    key={group.label}
                    className="group/row relative border-l border-white/12 pb-7 pl-6 last:pb-1 md:pl-8"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[4.5px] top-[6px] h-2 w-2 rounded-full border transition-colors duration-200 ${
                        dimmed ? 'opacity-40' : ''
                      } ${
                        active
                          ? 'border-accent bg-accent ring-4 ring-accent/15'
                          : 'border-white/35 bg-night'
                      }`}
                    />

                    <div
                      className={`grid gap-2.5 transition-opacity duration-200 md:grid-cols-[190px_minmax(0,1fr)] md:gap-8 ${
                        dimmed ? 'opacity-40 group-hover/row:opacity-80' : ''
                      }`}
                    >
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => setFilter(active ? ALL : group.label)}
                        className="group/band self-start text-left outline-offset-4"
                      >
                        <span className="mono flex items-baseline gap-2 text-[12px]">
                          <span className={active ? 'text-accent' : 'text-night-muted'}>
                            {count(index + 1)}
                          </span>
                          <span
                            className={`transition-colors ${
                              active
                                ? 'text-accent'
                                : 'text-night-muted group-hover/band:text-night-text'
                            }`}
                          >
                            {group.label}
                          </span>
                        </span>
                        <span className="mt-1.5 block text-[14px] leading-snug text-night-text/80">
                          {group.note}
                        </span>
                      </button>

                      <ul className="flex flex-wrap content-start gap-2">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className={`rounded-[6px] border px-3 py-1.5 font-mono text-[13px] leading-none transition-colors duration-200 ${
                              active
                                ? 'border-accent/40 bg-accent/[0.10] text-night-text'
                                : 'border-white/12 bg-white/[0.05] text-night-text/90'
                            }`}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>

            <p className="mono relative mt-5 flex items-center gap-1.5 border-t border-white/10 pt-4 text-[12px] text-night-muted">
              <Move3d size={16} aria-hidden="true" />
              Pick a layer to solo it
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
