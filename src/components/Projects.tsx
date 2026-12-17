import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { GithubMark } from './BrandIcons';

interface Project {
  title: string;
  description: string;
  tags: string[];
  href: string;
  sprite: string;
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    title: 'SmartLedger AI',
    description:
      'Multi-tenant SaaS for financial document processing. Clean Architecture, retrieval over the documents, and a job queue that reports progress while it runs.',
    tags: ['.NET', 'React', 'PostgreSQL', 'Semantic Kernel'],
    href: 'https://github.com/Bhushan-Nimase?tab=repositories',
    featured: true,
    sprite: 'greninja.png',
  },
  {
    title: 'SmartHire',
    description:
      'Resume screening platform with an ASP.NET Core API and a React dashboard for recruiters',
    tags: ['ASP.NET Core', 'EF Core', 'ML.NET', 'React'],
    href: 'https://github.com/Bhushan-Nimase?tab=repositories',
    sprite: 'sceptile.png',
  },
  {
    title: 'CineVault',
    description: 'Movie discovery app built on React 19 and the TMDB API, with a noir palette',
    tags: ['React', 'Vite', 'TMDB API'],
    href: 'https://github.com/Bhushan-Nimase/Movie-Db',
    sprite: 'gengar.png',
  },
  {
    title: 'Netflix clone',
    description:
      'Responsive recreation of the Netflix home page with slider rows and hover previews',
    tags: ['HTML', 'CSS', 'JavaScript'],
    href: 'https://github.com/Bhushan-Nimase/Netflix-clone',
    sprite: 'charizard.png',
  },
  {
    title: 'CoffeeShop',
    description: 'Landing page for a local coffee shop with a product grid and menu pricing',
    tags: ['HTML', 'CSS', 'Flexbox'],
    href: 'https://github.com/Bhushan-Nimase/CoffeeShop',
    sprite: 'darkrai.png',
  },
];

/* A die-cut pocket-monster sticker that stays hidden until its own card is
   hovered or focused from the keyboard. Decorative, so it is hidden from
   assistive tech and never intercepts the link. */
function PokeSticker({ sprite }: { sprite: string }) {
  return (
    <span className="poke-sticker" aria-hidden="true">
      <img
        src={`${import.meta.env.BASE_URL}stickers/${sprite}`}
        alt=""
        width={54}
        height={54}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="poke-sprite"
      />
    </span>
  );
}

function JobQueuePreview() {
  const rows = [
    { file: 'invoice_2026_014.pdf', state: 'Extracted', time: '1.2s', tone: 'live' },
    { file: 'contract_q4.pdf', state: 'Indexing', time: '0.8s', tone: 'accent' },
    { file: 'ledger_march.csv', state: 'Queued', time: '—', tone: 'muted' },
  ] as const;

  return (
    <div className="crop rounded-[12px] border border-white/10 bg-night p-4 text-night-text">
      <div className="flex items-center justify-between gap-3">
        <span className="mono text-[12px] text-night-muted">job_queue</span>
        <span className="mono inline-flex items-center gap-1.5 text-[12px] text-night-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-live" aria-hidden="true" />
          live
        </span>
      </div>

      <ul className="mt-4 space-y-2">
        {rows.map((row) => (
          <li
            key={row.file}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 rounded-[8px] border border-white/10 bg-white/[0.04] px-3 py-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]"
          >
            <span className="mono col-span-2 truncate text-[12px] text-night-text/85 sm:col-span-1">
              {row.file}
            </span>
            <span className="mono inline-flex items-center gap-1.5 text-[12px] text-night-muted">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  row.tone === 'live'
                    ? 'bg-live'
                    : row.tone === 'accent'
                      ? 'bg-accent'
                      : 'bg-white/30'
                }`}
                aria-hidden="true"
              />
              {row.state}
            </span>
            <span className="mono w-8 text-right text-[12px] text-night-muted">{row.time}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4">
        <div className="h-1 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-3/5 rounded-full bg-accent" />
        </div>
        <div className="mono mt-2 flex justify-between text-[12px] text-night-muted">
          <span>3 of 5 processed</span>
          <span>~2.0s</span>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex h-full flex-col rounded-[14px] border border-line bg-paper-raised p-6 transition-colors hover:border-line-strong hover:bg-white"
    >
      <PokeSticker sprite={project.sprite} />

      <div className="flex items-start justify-between gap-4">
        <span className="mono text-[12px] text-ink-3">{String(index).padStart(2, '0')}</span>
        <ArrowUpRight
          size={18}
          aria-hidden="true"
          className="card-arrow"
        />
      </div>

      <h3 className="mt-6 text-[22px] text-ink">{project.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span key={tag} className="chip">
            {tag}
          </span>
        ))}
      </div>

      <span className="mt-auto pt-6 text-[14px] font-medium text-ink underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-accent">
        View project
      </span>
    </a>
  );
}

export default function Projects() {
  const [featured, ...rest] = PROJECTS;

  return (
    <section id="projects" className="border-b border-line">
      <SectionHeading
        index="03"
        title="Projects"
        meta="05 selected"
        subtitle="Five projects I designed, built and shipped, from a multi-tenant platform down to a landing page"
      />

      <div className="mx-auto max-w-[1600px] px-6 pb-16 md:px-10 md:pb-24">
        <Reveal className="mt-12">
          <a
            href={featured.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative grid gap-8 rounded-[16px] border border-line bg-paper-raised p-6 transition-colors hover:border-line-strong md:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-12"
          >
            <PokeSticker sprite={featured.sprite} />

            <div className="flex h-full flex-col">
              <div className="flex items-start justify-between gap-4">
                <span className="mono text-[12px] text-ink-3">01 · Featured</span>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="card-arrow"
                />
              </div>

              <h3 className="mt-6 text-[clamp(1.7rem,3.4vw,2.4rem)] text-ink">
                {featured.title}
              </h3>
              <p className="mt-3 max-w-[48ch] text-[16px] leading-relaxed text-ink-2">
                {featured.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {featured.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>

              <span className="mt-auto pt-8 text-[14px] font-medium text-ink underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-accent">
                View project
              </span>
            </div>

            <JobQueuePreview />
          </a>
        </Reveal>

        <Reveal className="mt-6 grid gap-6 sm:grid-cols-2" delay={0.05}>
          {rest.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index + 2} />
          ))}
        </Reveal>

        <Reveal className="mt-12 flex justify-center" delay={0.05}>
          <a
            href="https://github.com/Bhushan-Nimase?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <GithubMark size={18} />
            All repositories
            <ArrowUpRight size={18} aria-hidden="true" className="btn-arrow" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
