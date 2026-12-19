'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { getText, type Language } from '@/lib/content';
import { allCertificates, certificateGroups, certificatesCopy as C, type Certificate } from '@/lib/certificates';
import { CountUp, EASE, MaskWords } from './motion/primitives';
import { setScrollLocked } from './motion/SmoothScroll';
import { CutButton, Paper, Ripped, Tack } from './paper/Paper';

/**
 * Certificates, taped to the desk like prints.
 * Grouped by where they came from; each print opens a full-size viewer
 * that steps through all of them with the arrow keys.
 */
export default function Certificates() {
  const { language } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="recognition" className="ripped on-velvet z-10 py-28 md:py-40">
      <Ripped stock="dark" edge="b" />
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-7">
            <p className="flex items-center gap-2.5 text-[13px] text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf" aria-hidden="true" />
              {getText(C.eyebrow, language)}
            </p>
            <MaskWords
              as="h2"
              key={language}
              text={getText(C.title, language)}
              className="display mt-5 text-[clamp(2.6rem,6vw,6rem)] text-ivory"
            />
          </div>
          <div className="md:col-span-5 md:pt-12">
            <p className="max-w-[46ch] leading-relaxed text-ink-2">{getText(C.note, language)}</p>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-rule pt-6">
              {C.stats.map((s, k) => (
                <div key={k}>
                  <dt className="sr-only">{getText(s.label, language)}</dt>
                  <dd>
                    <CountUp value={s.value} className="display tnum block text-[clamp(2rem,3.4vw,3rem)] leading-none text-ivory" />
                    <span className="mt-2 block text-[13px] text-ink-3">{getText(s.label, language)}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-24 space-y-20 md:mt-32 md:space-y-28">
          {certificateGroups.map((g) => (
            <div key={g.id} className="md:grid md:grid-cols-4">
              <div className="md:pe-10 md:pt-1">
                <p className="text-[1.15rem] font-medium text-ivory">{getText(g.label, language)}</p>
                <p className="mt-2 max-w-[26ch] text-[14px] leading-relaxed text-ink-3">{getText(g.note, language)}</p>
                <p className="tnum mt-4 text-[13px] text-gold">
                  {String(g.items.length).padStart(2, '0')}
                </p>
              </div>
              <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:col-span-3 md:mt-0 lg:grid-cols-3">
                {g.items.map((c) => (
                  <Frame
                    key={c.id}
                    c={c}
                    k={g.items.indexOf(c)}
                    language={language}
                    onOpen={() => setOpen(allCertificates.findIndex((x) => x.id === c.id))}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <Viewer index={open} setIndex={setOpen} onClose={close} language={language} />
    </section>
  );
}

function Frame({ c, k, language, onOpen }: { c: Certificate; k: number; language: Language; onOpen: () => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 50, rotate: k % 2 ? 10 : -10, scale: 1.1 }}
      animate={seen ? { opacity: 1, y: 0, rotate: 0, scale: 1 } : undefined}
      transition={{ duration: 0.8, ease: EASE, delay: k * 0.1 }}
    >
      <button
        type="button"
        onClick={onOpen}
        data-cursor={getText(C.view, language)}
        aria-label={`${getText(C.view, language)}: ${getText(c.title, language)}`}
        className="group block w-full text-start"
      >
        <span
          className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:rotate-0!"
          style={{ transform: `rotate(${[-1.8, 1.2, -0.7, 2][(k + c.id.length) % 4]}deg)` }}
        >
          <Paper tear={(['card-a', 'card-b', 'card-c'] as const)[k % 3]} lift={2} className="p-3">
          <Tack className="-top-3 left-1/2 z-10 -translate-x-1/2 -rotate-2" />
          <span className="relative block aspect-[4/3] overflow-hidden bg-fibre">
            <Image
              src={c.src}
              alt={getText(c.title, language)}
              fill
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 360px"
              className={`object-cover ${c.ratio < 1 ? 'object-top' : 'object-center'}`}
            />
          </span>
          </Paper>
        </span>
        <span className="mt-6 block px-1">
          <span className="tnum block text-[13px] text-gold">{getText(c.when, language)}</span>
          <span className="mt-2 block text-[1.08rem] font-medium leading-snug text-ivory">{getText(c.title, language)}</span>
          <span className="mt-1.5 block text-[13px] leading-relaxed text-ink-3">{getText(c.issuer, language)}</span>
          <span className="mt-3 block text-[14px] leading-relaxed text-ink-2">{getText(c.detail, language)}</span>
        </span>
      </button>
    </motion.li>
  );
}

function Viewer({
  index,
  setIndex,
  onClose,
  language,
}: {
  index: number | null;
  setIndex: (i: number) => void;
  onClose: () => void;
  language: Language;
}) {
  const n = allCertificates.length;
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;
  const rtl = language === 'ar';

  const step = useCallback(
    (d: number) => {
      if (index === null) return;
      setIndex((index + d + n) % n);
    },
    [index, n, setIndex],
  );

  useEffect(() => {
    if (!isOpen) return;
    setScrollLocked(true);
    const prevFocus = document.activeElement as HTMLElement | null;
    const t = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 300);
    return () => {
      window.clearTimeout(t);
      setScrollLocked(false);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') step(rtl ? -1 : 1);
      else if (e.key === 'ArrowLeft') step(rtl ? 1 : -1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, step, rtl]);

  const c = index !== null ? allCertificates[index] : null;
  // <main> is its own stacking layer, so the viewer is portalled to <body> to sit above the nav and rail
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {c && index !== null && (
        <motion.div
          className="fixed inset-0 z-[65] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={getText(c.title, language)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          data-lenis-prevent
        >
          <div className="absolute inset-0 stock-dark opacity-[0.97]" onClick={onClose} aria-hidden="true" />

          <div className="relative z-10 flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
            <p className="tnum text-[13px] text-ink-3">
              {String(index + 1).padStart(2, '0')} {getText(C.of, language)} {String(n).padStart(2, '0')}
            </p>
            <CutButton small stock="ivory" ref={closeRef} type="button" onClick={onClose} className="gap-2">
              {getText(C.close, language)}
              <span aria-hidden="true" className="text-[18px] leading-none">×</span>
            </CutButton>
          </div>

          <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center gap-3 px-3 py-6 sm:gap-6 sm:px-8">
            <Arrow dir="prev" rtl={rtl} label={getText(C.prev, language)} onClick={() => step(-1)} />
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={c.id}
                className="flex h-full min-h-0 max-w-[1100px] flex-1 flex-col items-center justify-center"
                initial={{ opacity: 0, y: 40, rotate: -4, scale: 1.05 }}
                animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, x: rtl ? 120 : -120, rotate: rtl ? 5 : -5 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <div
                  className="relative min-h-0 w-full flex-1"
                  style={{ maxWidth: c.ratio < 1 ? 'min(100%, calc((100svh - 260px) * 0.75))' : undefined }}
                >
                  <Image
                    src={c.src}
                    alt={getText(c.title, language)}
                    fill
                    sizes="(max-width: 1100px) 94vw, 1100px"
                    className="object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)]"
                    priority
                  />
                </div>
                <figcaption className="mt-6 max-w-[70ch] text-center">
                  <p className="text-[1.1rem] font-medium text-ivory">{getText(c.title, language)}</p>
                  <p className="mt-1 text-[13px] text-ink-3">
                    {getText(c.issuer, language)} · <span className="tnum text-gold">{getText(c.when, language)}</span>
                  </p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <Arrow dir="next" rtl={rtl} label={getText(C.next, language)} onClick={() => step(1)} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

const noop = () => () => {};

function Arrow({ dir, rtl, label, onClick }: { dir: 'prev' | 'next'; rtl: boolean; label: string; onClick: () => void }) {
  // in Arabic, "next" sits on the left and points left
  const pointsLeft = (dir === 'prev') !== rtl;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="hidden h-12 w-12 shrink-0 items-center justify-center stock-gold rounded-full text-ink shadow-[0_6px_10px_rgba(15,5,8,0.5)] transition-transform duration-300 hover:scale-110 sm:flex"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" style={{ transform: pointsLeft ? undefined : 'scaleX(-1)' }}>
        <path d="M11 3.5 5.5 9l5.5 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
