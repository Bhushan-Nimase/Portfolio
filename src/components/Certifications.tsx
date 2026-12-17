import type { CSSProperties } from 'react';
import { ShieldCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  /** Degrees of tilt for the pinned sheet. */
  tilt: number;
}

const CERTIFICATIONS: Certification[] = [
  {
    title: 'Full-stack Python development',
    issuer: 'Questech, Thane',
    date: '2025',
    credentialId: 'FSPD-2025',
    tilt: -0.9,
  },
  {
    title: 'Web development certificate',
    issuer: 'V2V EdTech',
    date: '2023',
    credentialId: 'WD-2023',
    tilt: 0.8,
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="border-b border-line">
      <SectionHeading
        index="05"
        title="Certifications"
        meta="02 earned"
        subtitle="Two checkpoints that came with coursework rather than a certificate mill"
      />

      <div className="mx-auto max-w-[1600px] px-6 pb-16 md:px-10 md:pb-24">
        <Reveal className="mt-12 grid gap-9 md:grid-cols-2 md:gap-6">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.credentialId}
              style={{ '--tilt': `${cert.tilt}deg` } as CSSProperties}
              className="cert-board group relative flex flex-col rounded-[14px] border-2 border-ink bg-paper-raised p-6 md:p-7"
            >
              <span className="cert-pin" aria-hidden="true" />
              <span className="sticker" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-ink" />
                {cert.date}
              </span>

              <span className="mono flex items-center gap-2 pr-16 text-[12px] text-ink-3">
                <ShieldCheck size={16} aria-hidden="true" className="text-accent-ink" />
                {cert.issuer}
              </span>

              <h3 className="mt-4 max-w-[24ch] text-[22px] leading-snug text-ink md:text-[24px]">
                {cert.title}
                <span className="sr-only">, issued {cert.date}</span>
              </h3>

              <div className="mt-8 flex items-end justify-between gap-4 border-t border-line pt-5">
                <div>
                  <span className="mono block text-[12px] text-ink-3">Credential</span>
                  <span className="mono mt-1 block text-[13px] text-ink">
                    {cert.credentialId}
                  </span>
                </div>

                <span className="cert-seal" aria-hidden="true">
                  <ShieldCheck size={18} />
                </span>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
