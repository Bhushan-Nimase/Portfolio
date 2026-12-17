import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { GithubMark } from './BrandIcons';

const GITHUB_USERNAME = 'Bhushan-Nimase';
const API = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}`;

/* One hue for every level: paper → blueprint blue. */
const LEVELS = ['#dce0d9', '#cfe1ec', '#9dc3d8', '#5f94b3', '#27607f'];

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionsResponse {
  contributions?: ContributionDay[];
  total?: { lastYear?: number };
}

interface Tooltip {
  x: number;
  y: number;
  content: string;
}

function formatDate(dateString: string): string {
  const [year, month, day] = dateString.split('-').map(Number);
  if (!year || !month || !day) return dateString;

  const date = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function monthLabels(days: ContributionDay[], step: number) {
  const labels: Array<{ name: string; x: number }> = [];
  let lastMonth = -1;
  let lastX = -100;

  days.forEach((day, index) => {
    const column = Math.floor(index / 7);
    const [year, month] = day.date.split('-').map(Number);
    const monthIndex = month - 1;

    if (monthIndex === lastMonth) return;
    lastMonth = monthIndex;

    const x = column * step;
    if (x - lastX < 28) return;

    labels.push({
      name: new Date(Date.UTC(year, monthIndex, 1)).toLocaleDateString('en-US', {
        month: 'short',
        timeZone: 'UTC',
      }),
      x,
    });
    lastX = x;
  });

  return labels;
}

function longestStreak(days: ContributionDay[]): number {
  let best = 0;
  let run = 0;

  days.forEach((day) => {
    if (day.count > 0) {
      run += 1;
      best = Math.max(best, run);
    } else {
      run = 0;
    }
  });

  return best;
}

function number(value: number): string {
  return value.toLocaleString('en-US');
}

export default function GithubBoard() {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [tooltip, setTooltip] = useState<Tooltip | null>(null);
  const [chartWidth, setChartWidth] = useState(0);
  const chartRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const isTiny = useMediaQuery('(max-width: 374px)');
  const isNarrow = useMediaQuery('(max-width: 639px)');
  const isMedium = useMediaQuery('(max-width: 1023px)');
  const isWide = useMediaQuery('(min-width: 1200px)');

  useEffect(() => {
    const controller = new AbortController();

    const read = async (url: string): Promise<ContributionsResponse> => {
      const response = await fetch(url, {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
        mode: 'cors',
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return (await response.json()) as ContributionsResponse;
    };

    const load = async () => {
      try {
        let json: ContributionsResponse;
        try {
          json = await read(`${API}?y=last`);
        } catch {
          json = await read(API);
        }

        if (controller.signal.aborted) return;
        setDays(json.contributions ?? []);
        setTotal(json.total?.lastYear ?? 0);
        setLoading(false);
      } catch {
        if (controller.signal.aborted) return;
        setError(true);
        setLoading(false);
      }
    };

    load();
    return () => controller.abort();
  }, []);

  /* Cells size from the card, not the breakpoint: 7px left real space unused
     between 640 and 1023px. The observer watches the content box, so a cell
     change cannot feed back into the measurement. */
  useEffect(() => {
    const element = chartRef.current;
    if (!element) return;

    const update = () => setChartWidth(element.clientWidth);
    update();

    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  /* Keep the tooltip inside the right edge after its width is known. */
  useLayoutEffect(() => {
    if (!tooltip) return;
    const element = tooltipRef.current;
    if (!element) return;

    const maxX = window.innerWidth - element.offsetWidth - 8;
    if (tooltip.x > maxX) {
      setTooltip((current) => (current ? { ...current, x: Math.max(8, maxX) } : current));
    }
  }, [tooltip]);

  const stats = useMemo(() => {
    if (days.length === 0) return null;

    const activeDays = days.filter((day) => day.count > 0).length;
    const streak = longestStreak(days);
    const best = days.reduce(
      (winner, day) => (day.count > winner.count ? day : winner),
      days[0],
    );

    return { activeDays, streak, best };
  }, [days]);

  const showTooltip = (day: ContributionDay, clientX: number, clientY: number) => {
    const content =
      day.count === 0
        ? `No contributions on ${formatDate(day.date)}`
        : `${day.count} contribution${day.count === 1 ? '' : 's'} on ${formatDate(day.date)}`;

    setTooltip({ x: clientX + 12, y: Math.max(8, clientY - 44), content });
  };

  const weeks = isNarrow ? 24 : 53;
  const gap = isNarrow || isMedium ? 2 : isWide ? 4 : 3;
  /* 30px weekday labels plus the 8px flex gap. Tiny screens drop the labels. */
  const labelWidth = isTiny ? 0 : 38;
  const fallbackCell = isTiny ? 6 : isNarrow ? 8 : isMedium ? 7 : 12;
  const measuredCell =
    chartWidth > 0
      ? Math.floor((chartWidth - labelWidth - (weeks - 1) * gap - 1) / weeks)
      : fallbackCell;
  const cell = Math.min(23, Math.max(6, measuredCell));
  const step = cell + gap;
  const visible = days.slice(-weeks * 7);
  const columns = Math.max(1, Math.ceil(visible.length / 7));
  const gridWidth = columns * cell + (columns - 1) * gap;
  const labels = monthLabels(visible, step);
  /* The year fits at 640px and up; phones show the last six months. */
  const span = isNarrow ? 'Last 6 months shown' : 'Public contributions, last 12 months';

  const summary = stats
    ? `${number(total)} contributions in the last year, ${number(
        stats.activeDays,
      )} active days, a longest streak of ${number(stats.streak)} days.`
    : 'GitHub contribution chart';

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="mono text-[12px] text-ink-3">github.com/{GITHUB_USERNAME}</span>
          <h3 className="mt-2 text-[clamp(1.35rem,2.6vw,1.9rem)] text-ink">
            {loading ? 'GitHub contributions' : error ? 'GitHub contributions' : `${number(total)} contributions in the last year`}
          </h3>
        </div>

        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mono inline-flex items-center gap-1.5 text-[13px] text-ink-2 underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
        >
          View on GitHub
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="mt-5 rounded-[14px] border border-line bg-paper-raised p-4 sm:p-6">
        <div ref={chartRef}>
        {loading && (
          <div aria-busy="true" aria-label="Loading contribution data">
            <div className="flex gap-2">
              {!isTiny && <div style={{ width: 30 }} aria-hidden="true" />}
              <div
                className="grid"
                style={{
                  gridTemplateColumns: `repeat(${weeks}, ${cell}px)`,
                  gridTemplateRows: `repeat(7, ${cell}px)`,
                  gridAutoFlow: 'column',
                  gap,
                }}
                aria-hidden="true"
              >
                {Array.from({ length: weeks * 7 }).map((_, index) => (
                  <div
                    key={index}
                    style={{
                      width: cell,
                      height: cell,
                      backgroundColor: LEVELS[0],
                      borderRadius: 2,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {error && (
          <div role="status" className="flex flex-col items-start gap-2 py-6">
            <p className="text-[15px] font-medium text-signal">
              Contribution data is unavailable right now
            </p>
            <p className="text-[15px] text-ink-2">
              The public API did not answer. The profile is still on GitHub.
            </p>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mono mt-1 inline-flex items-center gap-1.5 text-[13px] text-ink underline decoration-accent decoration-2 underline-offset-4"
            >
              <GithubMark size={16} />
              Open profile
            </a>
          </div>
        )}

        {!loading && !error && days.length > 0 && (
          <>
            <p className="sr-only">{summary}</p>

            <div aria-hidden="true">
              {!isTiny && (
                <div className="mb-1 flex gap-2">
                  <div style={{ width: 30 }} />
                  <div className="relative" style={{ width: gridWidth, height: 20 }}>
                    {labels.map((label) => (
                      <span
                        key={`${label.name}-${label.x}`}
                        className="mono absolute top-0 text-[12px] text-ink-3"
                        style={{ left: label.x }}
                      >
                        {label.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                {!isTiny && (
                  <div
                    className="shrink-0"
                    style={{
                      display: 'grid',
                      gridTemplateRows: `repeat(7, ${cell}px)`,
                      gap,
                      width: 30,
                    }}
                  >
                    {Array.from({ length: 7 }).map((_, row) => {
                      const label =
                        row === 1 ? 'Mon' : row === 3 ? 'Wed' : row === 5 ? 'Fri' : '';
                      return (
                        <div
                          key={row}
                          className="mono text-right text-[12px] leading-none text-ink-3"
                          style={{ height: cell, lineHeight: `${cell}px`, paddingRight: 4 }}
                        >
                          {label}
                        </div>
                      );
                    })}
                  </div>
                )}

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${weeks}, ${cell}px)`,
                    gridTemplateRows: `repeat(7, ${cell}px)`,
                    gridAutoFlow: 'column',
                    gap,
                  }}
                >
                  {visible.map((day) => (
                    <div
                      key={day.date}
                      className="contribution-cell"
                      style={{
                        width: cell,
                        height: cell,
                        backgroundColor: LEVELS[day.level] ?? LEVELS[0],
                      }}
                      onMouseEnter={(event) => showTooltip(day, event.clientX, event.clientY)}
                      onMouseMove={(event) => {
                        setTooltip((current) =>
                          current
                            ? {
                                ...current,
                                x: event.clientX + 12,
                                y: Math.max(8, event.clientY - 44),
                              }
                            : null,
                        );
                      }}
                      onPointerDown={(event) => showTooltip(day, event.clientX, event.clientY)}
                      onMouseLeave={() => setTooltip(null)}
                    />
                  ))}
                </div>
              </div>
            </div>

            {stats && (
              <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-[10px] border border-line bg-line">
                <div className="bg-paper-raised px-4 py-3">
                  <span className="block font-display text-[22px] leading-none text-ink tabular-nums">
                    {number(stats.activeDays)}
                  </span>
                  <span className="mono mt-1.5 block text-[12px] text-ink-3">Active days</span>
                </div>
                <div className="bg-paper-raised px-4 py-3">
                  <span className="block font-display text-[22px] leading-none text-ink tabular-nums">
                    {number(stats.streak)}
                  </span>
                  <span className="mono mt-1.5 block text-[12px] text-ink-3">Longest streak</span>
                </div>
                <div className="bg-paper-raised px-4 py-3">
                  <span className="block font-display text-[22px] leading-none text-ink tabular-nums">
                    {number(stats.best.count)}
                  </span>
                  <span className="mono mt-1.5 block text-[12px] text-ink-3">Best day</span>
                </div>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <span className="mono text-[12px] text-ink-3">{span}</span>

              <div className="flex items-center gap-1.5">
                <span className="mono text-[12px] text-ink-3">Less</span>
                {LEVELS.map((color) => (
                  <span
                    key={color}
                    className="h-3 w-3 rounded-[2px]"
                    style={{ backgroundColor: color, boxShadow: 'inset 0 0 0 1px rgba(20,28,31,.08)' }}
                  />
                ))}
                <span className="mono text-[12px] text-ink-3">More</span>
              </div>
            </div>
          </>
        )}
        </div>
      </div>

      {tooltip && (
        <div
          ref={tooltipRef}
          role="status"
          className="mono pointer-events-none fixed z-[100] max-w-[calc(100vw-16px)] rounded-[6px] border border-ink bg-ink px-2.5 py-1.5 text-[12px] text-paper shadow-[2px_2px_0_rgba(0,0,0,0.2)]"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          {tooltip.content}
        </div>
      )}
    </div>
  );
}
