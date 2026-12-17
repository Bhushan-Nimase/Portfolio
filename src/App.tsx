import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import type { SectionId } from './types';

const SECTION_IDS: SectionId[] = [
  'hero',
  'about',
  'projects',
  'skills',
  'certifications',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const reduce = useReducedMotion();
  const progressRef = useRef<HTMLDivElement>(null);

  const scrollToSection = useCallback(
    (id: SectionId) => {
      const element = document.getElementById(id);
      if (!element) return;

      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    },
    [reduce],
  );

  /* Scroll spy: one observer per section, updates the nav only. */
  useEffect(() => {
    const observers = SECTION_IDS.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(id);
          });
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );

      observer.observe(element);
      return { observer, element };
    });

    return () => {
      observers.forEach((entry) => {
        if (entry) entry.observer.unobserve(entry.element);
      });
    };
  }, []);

  /* Progress is a transform, so it never triggers layout. */
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    let frame = 0;

    const paint = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${value})`;
    };

    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[8px] focus:border-2 focus:border-ink focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>

      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-accent"
        style={{ transform: 'scaleX(0)' }}
      />

      <Navbar activeSection={activeSection} scrollToSection={scrollToSection} />

      <main id="main" className="flex flex-col">
        <Hero scrollToSection={scrollToSection} />
        <About />
        <Projects />
        <Skills />
        <Certifications />
        <Contact scrollToSection={scrollToSection} />
      </main>
    </div>
  );
}
