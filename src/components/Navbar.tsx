import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { ScrollToSection, SectionId } from '../types';

const NAV_ITEMS: Array<{ id: SectionId; label: string }> = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
];

interface NavbarProps {
  activeSection: SectionId;
  scrollToSection: ScrollToSection;
}

export default function Navbar({ activeSection, scrollToSection }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Partial<Record<SectionId, HTMLAnchorElement | null>>>({});
  const [tick, setTick] = useState({ left: 0, width: 0, visible: false });

  /* One tick slides between the section links instead of four separate
     underlines. Hero and Contact have no link, so it fades out there. */
  const measureTick = useCallback(() => {
    const link = linkRefs.current[activeSection];
    if (!link) {
      setTick((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    setTick({ left: link.offsetLeft, width: link.offsetWidth, visible: true });
  }, [activeSection]);

  useEffect(() => {
    measureTick();
    document.fonts?.ready.then(measureTick).catch(() => {});
    const nav = navRef.current;
    if (!nav) return;

    const observer = new ResizeObserver(measureTick);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [measureTick]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (id: SectionId) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-line bg-paper md:h-20">
        <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-6 md:px-10">
          <a
            href="#hero"
            onClick={(event) => {
              event.preventDefault();
              go('hero');
            }}
            className="rounded-[6px] border-2 border-ink bg-accent px-2.5 py-1 font-display text-[16px] font-semibold leading-tight text-ink transition-colors hover:bg-accent-hover"
          >
            BN.dev
          </a>

          <nav ref={navRef} aria-label="Sections" className="relative hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                ref={(element) => {
                  linkRefs.current[item.id] = element;
                }}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? 'true' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  go(item.id);
                }}
                className="nav-link"
              >
                {item.label}
              </a>
            ))}

            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{
                x: tick.left,
                scaleX: tick.visible ? tick.width : 0,
                opacity: tick.visible ? 1 : 0,
              }}
              transition={
                reduce ? { duration: 0.01 } : { duration: 0.34, ease: [0.16, 1, 0.3, 1] }
              }
              style={{ width: 1, transformOrigin: 'left center', bottom: 0 }}
              className="pointer-events-none absolute left-0 h-[3px] rounded-[2px] bg-accent-ink"
            />
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => go('contact')}
              className="btn btn-secondary btn-sm max-md:hidden!"
            >
              Contact
              <ArrowUpRight size={16} aria-hidden="true" className="btn-arrow" />
            </button>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-10 w-10 place-items-center rounded-[8px] border border-line-strong bg-paper-raised text-ink md:hidden"
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              className="fixed inset-0 top-16 z-30 bg-ink/30 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setOpen(false)}
            />

            <motion.nav
              id="mobile-menu"
              aria-label="Sections"
              className="fixed inset-x-0 top-16 z-30 max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-line bg-paper px-6 pb-4 pt-2 md:hidden"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={active ? 'true' : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      go(item.id);
                    }}
                    className={`flex h-11 items-center justify-between border-b border-line text-[15px] transition-colors last:border-b-0 ${
                      active ? 'font-medium text-ink' : 'text-ink-2'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />}
                  </a>
                );
              })}

              <button
                type="button"
                onClick={() => go('contact')}
                className="btn btn-primary mt-4 w-full"
              >
                Contact
                <ArrowUpRight size={16} aria-hidden="true" className="btn-arrow" />
              </button>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
