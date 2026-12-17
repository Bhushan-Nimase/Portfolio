import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { FormEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy, Send } from 'lucide-react';

import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { GithubMark, LinkedinMark } from './BrandIcons';
import type { ScrollToSection } from '../types';

const EMAIL = 'nimasebhushan20@gmail.com';

const SOCIALS = [
  {
    label: 'GitHub',
    handle: '@Bhushan-Nimase',
    href: 'https://github.com/Bhushan-Nimase',
    Icon: GithubMark,
  },
  {
    label: 'LinkedIn',
    handle: '/bhushan-nimase',
    href: 'https://linkedin.com/in/bhushan-nimase',
    Icon: LinkedinMark,
  },
];

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard can be blocked; the address is still visible below. */
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Email copied' : 'Copy email address'}
        className={`mono inline-flex h-9 min-w-[86px] shrink-0 items-center justify-center gap-1.5 rounded-[8px] border px-2.5 text-[12px] transition-colors ${
          copied
            ? 'border-accent text-accent'
            : 'border-white/15 text-night-muted hover:border-accent hover:text-accent'
        }`}
      >
        {copied ? (
          <Check size={16} aria-hidden="true" />
        ) : (
          <Copy size={16} aria-hidden="true" />
        )}
        {copied ? 'Copied' : 'Copy'}
      </button>
      <span role="status" className="sr-only">
        {copied ? 'Email copied to clipboard' : ''}
      </span>
    </>
  );
}

function TerminalRow({
  status,
  label,
}: {
  status: 'live' | 'muted';
  label: string;
}) {
  return (
    <li className="flex items-start gap-2.5 text-[15px] text-night-text/85">
      <Check
        size={16}
        aria-hidden="true"
        className={`mt-0.5 ${status === 'live' ? 'text-live' : 'text-night-muted'}`}
      />
      {label}
    </li>
  );
}

interface ContactProps {
  scrollToSection: ScrollToSection;
}

export default function Contact({ scrollToSection }: ContactProps) {
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      if (successTimer.current) window.clearTimeout(successTimer.current);
    },
    [],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current) return;

    const data = new FormData(formRef.current);
    const subject = encodeURIComponent(
      `Portfolio contact: ${String(data.get('subject') ?? 'Hello')}`,
    );
    const body = encodeURIComponent(
      `Name: ${String(data.get('name') ?? '')}\nEmail: ${String(data.get('email') ?? '')}\n\n${String(
        data.get('message') ?? '',
      )}`,
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    formRef.current.reset();
    setSent(true);
    if (successTimer.current) window.clearTimeout(successTimer.current);
    successTimer.current = window.setTimeout(() => setSent(false), 4500);
  };

  return (
    <section id="contact" className="on-dark">
      <SectionHeading
        index="06"
        title="Contact"
        meta="Dombivli · IST"
        tone="dark"
        subtitle="Open to internship offers and freelance work. Email is the fastest route"
      />

      <div className="mx-auto max-w-[1600px] px-6 pb-16 md:px-10 md:pb-24">
        <Reveal className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          {/* Terminal panel */}
          <div className="overflow-hidden rounded-[14px] border border-white/10 bg-night-2">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-white/20" aria-hidden="true" />
              <span className="h-2 w-2 rounded-full bg-white/20" aria-hidden="true" />
              <span className="h-2 w-2 rounded-full bg-white/20" aria-hidden="true" />
              <span className="mono ml-2 text-[12px] text-night-muted">contact.sh</span>
            </div>

            <div className="space-y-5 px-4 py-5">
              <div>
                <p className="mono text-[12px] text-accent/80">$ whoami</p>
                <p className="mono mt-1 text-[14px] text-night-text">
                  bhushan-nimase · full-stack developer
                </p>
              </div>

              <div>
                <p className="mono text-[12px] text-accent/80">$ availability</p>
                <ul className="mt-2 space-y-2">
                  <TerminalRow status="live" label="Open to internship offers now" />
                  <TerminalRow status="live" label="Open to freelance projects" />
                  <TerminalRow status="muted" label="Based in Dombivli, Maharashtra" />
                </ul>
              </div>

              <div>
                <p className="mono text-[12px] text-accent/80">$ email</p>
                <div className="mt-2 flex items-center gap-2">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="mono break-all text-[14px] text-night-text underline decoration-accent decoration-2 underline-offset-4"
                  >
                    {EMAIL}
                  </a>
                  <CopyEmail />
                </div>
              </div>

              <div>
                <p className="mono text-[12px] text-accent/80">$ socials</p>
                <ul className="mt-2 space-y-1">
                  {SOCIALS.map(({ label, handle, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 rounded-[8px] px-1 py-2 transition-colors hover:bg-white/[0.04]"
                      >
                        <Icon size={18} aria-hidden="true" className="text-night-muted" />
                        <span className="text-[14px] text-night-text">{label}</span>
                        <span className="mono ml-auto text-[12px] text-night-muted">{handle}</span>
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="text-night-muted transition-colors group-hover:text-accent"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Message form */}
          <div>
            <h3 className="text-[20px] text-night-text">Send a message</h3>
            <p className="mt-1 text-[15px] text-night-muted">
              This opens your mail client with the draft filled in
            </p>

            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="sent"
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 flex flex-col items-start gap-3 rounded-[14px] border border-accent/40 bg-accent/[0.06] p-6"
                >
                  <CheckCircle2 size={18} aria-hidden="true" className="text-accent" />
                  <p className="font-display text-[20px] text-night-text">Message ready</p>
                  <p className="text-[15px] text-night-muted">
                    Your mail client should open with the draft.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  onSubmit={handleSubmit}
                  initial={false}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 flex flex-col gap-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[13px] text-night-muted">Name</span>
                      <input
                        name="name"
                        required
                        autoComplete="name"
                        placeholder="Your name"
                        className="field"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-[13px] text-night-muted">Email</span>
                      <input
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        className="field"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] text-night-muted">Subject</span>
                    <input
                      name="subject"
                      placeholder="What is this about?"
                      className="field"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] text-night-muted">Message</span>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell me about the project, the role, or the idea"
                      className="field resize-none"
                    />
                  </label>

                  <button type="submit" className="btn btn-primary mt-1 w-full">
                    <Send size={18} aria-hidden="true" className="btn-arrow-x" />
                    Send message
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="btn btn-secondary btn-sm"
          >
            Back to top
            <ArrowUpRight size={16} aria-hidden="true" className="btn-arrow" />
          </button>

          <div className="text-[13px] text-night-muted sm:text-right">
            <p>© {new Date().getFullYear()} Bhushan Nimase</p>
            <p className="mt-0.5">Dombivli, Maharashtra, India</p>
          </div>
        </div>
      </div>
    </section>
  );
}
