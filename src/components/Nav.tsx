'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { common, getText } from '@/lib/content';
import { navCopy, hero } from '@/lib/story';
import { scrollToId, setScrollLocked } from './motion/SmoothScroll';
import { EASE } from './motion/primitives';
import { Cloud, CutButton, Sun } from './paper/Paper';

export default function Nav() {
  const { language, toggleLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > prev && y > 400 && !open);
  });

  useEffect(() => {
    setScrollLocked(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToId(id), open ? 450 : 0);
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? '-140%' : '0%' }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div
          className={`transition-colors duration-500 ${
            solid && !open ? 'stock-velvet shadow-[0_8px_18px_rgba(15,5,8,0.45)]' : 'bg-transparent'
          }`}
        >
          <div className="wrap flex h-[72px] items-center justify-between">
            <button
              onClick={() => go('top')}
              className="text-[15px] font-medium tracking-tight text-ivory"
            >
              {getText(common.name, language)}
            </button>

            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={toggleLanguage}
                className="h-10 px-3 text-[14px] text-ink-2 hover:text-ivory transition-colors"
                aria-label={language === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
                lang={language === 'en' ? 'ar' : 'en'}
              >
                {language === 'en' ? 'العربية' : 'English'}
              </button>
              <button
                onClick={() => go('contact')}
                className="hidden sm:inline-flex h-10 items-center px-3 text-[14px] text-ink-2 hover:text-ivory transition-colors"
              >
                {getText(hero.talk, language)}
              </button>
              <CutButton small stock="ivory" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="site-menu" className="ms-2 gap-2.5">
                <span>{getText(open ? navCopy.close : navCopy.menu, language)}</span>
                <span className="relative block h-[10px] w-[18px]" aria-hidden="true">
                  <motion.span
                    className="absolute inset-x-0 top-0 h-px bg-current"
                    animate={open ? { top: 5, rotate: 45 } : { top: 0, rotate: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                  <motion.span
                    className="absolute inset-x-0 bottom-0 h-px bg-current"
                    animate={open ? { bottom: 4, rotate: -45 } : { bottom: 0, rotate: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                </span>
              </CutButton>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            className="stock-dark fixed inset-0 z-40 overflow-hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute bottom-[19svh] -end-[42vw] w-[84vw] md:-bottom-[30vh] md:-end-[12vw] md:w-[min(56vw,95svh)]">
              <Sun className="w-full" />
              <Cloud id="menu" className="absolute start-[-8%] top-[22%] w-[42%]" />
            </div>
            <div className="wrap relative flex h-full flex-col justify-between gap-8 overflow-y-auto pt-24 pb-8 sm:pt-28 sm:pb-10" data-lenis-prevent>
              <nav aria-label="Primary">
                <ol className="grid gap-y-[clamp(0.1rem,0.8svh,0.5rem)] md:grid-flow-col md:grid-rows-4 md:gap-x-16">
                  {navCopy.items.map((item, i) => (
                    <li key={item.id} className="overflow-hidden">
                      <motion.button
                        onClick={() => go(item.id)}
                        className="group flex items-start gap-4 py-[0.15em] text-start sm:gap-5"
                        initial={{ y: '110%' }}
                        animate={{ y: '0%' }}
                        exit={{ y: '110%', transition: { duration: 0.35, ease: EASE } }}
                        transition={{ duration: 0.9, ease: EASE, delay: 0.18 + i * 0.05 }}
                      >
                        <span className="tnum mt-[0.9em] w-5 shrink-0 text-[12px] text-ink-3 transition-colors group-hover:text-gold">{String(i + 1).padStart(2, '0')}</span>
                        <span className="display text-[min(clamp(2.2rem,9vw,4.6rem),8.4svh)] leading-[1.08] text-ivory transition-[color,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-2 group-hover:text-gold rtl:group-hover:-translate-x-2 rtl:leading-[1.45]">
                          {getText(item.label, language)}
                        </span>
                      </motion.button>
                    </li>
                  ))}
                </ol>
              </nav>

              <motion.div
                className="flex flex-wrap items-end gap-x-12 gap-y-6 border-t border-rule pt-6 text-[14px] text-ink-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.5, duration: 0.6 } }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
              >
                <a href={`mailto:${common.email}`} className="ink-link text-ivory">
                  {common.email}
                </a>
                <div className="flex gap-6 text-ivory">
                  <a href={common.linkedInUrl} target="_blank" rel="noopener noreferrer" className="ink-link">LinkedIn</a>
                  <a href={common.githubUrl} target="_blank" rel="noopener noreferrer" className="ink-link">GitHub</a>
                  <a href={common.instagramUrl} target="_blank" rel="noopener noreferrer" className="ink-link">Instagram</a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
