'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { getText } from '@/lib/content';
import { method, methodIntro } from '@/lib/story';
import { MaskWords } from './motion/primitives';
import { Cloud, Paper, Ripped, Stamp, Sun, Tape } from './paper/Paper';
import MethodArt from './MethodArt';
import type { MethodArtKind } from '@/lib/story';

/**
 * Motion: vertical scroll becomes a horizontal journey through four steps.
 * The sheets slide over a gold sun that travels slower than they do, and a strip
 * of punched tape is paid out along the bottom as you go.
 */
export default function Method() {
  const { language, isRTL } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  const { scrollYProgress: pin } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDist(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [language]);

  const x = useTransform(pin, [0.04, 0.96], [0, isRTL ? dist : -dist]);
  // The backdrop travels slower than the sheets in front of it
  const far = useTransform(pin, [0, 1], ['0vw', isRTL ? '46vw' : '-46vw']);
  const rail = useTransform(pin, [0.04, 0.96], [0, 1]);
  const tape = useTransform(rail, (v) => `inset(-10px ${isRTL ? 0 : (1 - v) * 100}% -20px ${isRTL ? (1 - v) * 100 : 0}%)`);

  return (
    <section id="method" ref={ref} className="ripped on-velvet z-10 h-[520vh] md:h-[460vh]">
      <Ripped stock="dark" edge="b" />
      {/* Pinned horizontal journey, on every screen size */}
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <motion.div aria-hidden="true" style={{ x: far }} className="pointer-events-none absolute start-[88vw] top-[12svh] w-[min(70svh,120vw)] md:start-[58vw]">
          <Sun className="w-full" />
          <Cloud id="method-a" className="absolute -end-[30%] top-[64%] w-[52%]" />
        </motion.div>
        <div className="relative flex flex-1 items-center">
          <motion.div ref={track} style={{ x }} className="flex h-[min(76svh,640px)] items-stretch gap-[8vw] ps-[var(--pad)] pe-[var(--pad)] md:h-[min(68svh,620px)] md:gap-[6vw]">
            <div className="flex w-[78vw] max-w-[520px] shrink-0 flex-col justify-center md:w-[34vw] md:justify-end">
              <MaskWords as="h2" key={language} text={getText(methodIntro.title, language)} className="display text-[clamp(2.6rem,5.4vw,5.5rem)] text-ivory" />
              <p className="mt-6 max-w-[40ch] text-ink-2">{getText(methodIntro.body, language)}</p>
            </div>

            {method.map((step, i) => (
              <Panel key={i} i={i} p={pin} title={getText(step.title, language)} body={getText(step.body, language)} art={step.art} />
            ))}
          </motion.div>
        </div>

        <div className="wrap pb-8 md:pb-10">
          {/* The tape is paid out as you travel; each step is stamped on it when you reach it */}
          <div className="relative h-[44px]" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className="absolute inset-x-0 top-1/2 h-px bg-rule" />
            <motion.div className="absolute inset-0" style={{ clipPath: tape }}>
              <Tape id="method" hole="#261419" />
            </motion.div>
            {method.map((_, i) => (
              <Dot key={i} n={i + 1} p={rail} at={(i + 1) / (method.length + 0.4)} />
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}

function Panel({ i, p, title, body, art }: { i: number; p: MotionValue<number>; title: string; body: string; art: MethodArtKind }) {
  const n = method.length;
  // Window in which this panel crosses the screen
  const start = Math.max(0, (i - 0.2) / n);
  const end = Math.min(1, (i + 1.6) / n);
  // Each sheet swings in and settles flat
  const turn = useTransform(p, [start, start + 0.12], [i % 2 ? 7 : -7, i % 2 ? 0.8 : -0.8]);
  const plateY = useTransform(p, [start, end], ['4%', '-4%']);
  const numY = useTransform(p, [start, end], ['30%', '-30%']);

  return (
    <article className="flex w-[86vw] shrink-0 flex-col gap-4 md:grid md:w-[min(66vw,1000px)] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-[3vw]">
      <div className="flex flex-col justify-between">
        <motion.span style={{ y: numY }} className="display tnum hidden text-[clamp(6rem,11vw,11rem)] leading-none text-ivory md:block">
          {i + 1}
        </motion.span>
        {/* A card of its own, so the sun can pass behind the words */}
        <Paper stock="velvet" tear="card-b" className="px-4 py-3.5 md:-ms-5 md:p-6">
          <h3 className="flex items-baseline gap-3 text-[clamp(1.25rem,1.9vw,1.9rem)] font-medium leading-snug text-ivory">
            <span className="display tnum text-[2.2rem] leading-none text-gold md:hidden">{i + 1}</span>
            {title}
          </h3>
          <p className="mt-2 max-w-[38ch] text-[14.5px] leading-relaxed text-ink-2 md:mt-4 md:text-base">{body}</p>
        </Paper>
      </div>
      <motion.div style={{ rotate: turn, y: plateY }} className="relative min-h-0 flex-1">
        <MethodArt kind={art} />
      </motion.div>
    </article>
  );
}

function Dot({ p, at, n }: { p: MotionValue<number>; at: number; n: number }) {
  // A stamp hit: it comes down from above the tape as the tape reaches it
  const hit = useTransform(p, [at - 0.015, at + 0.012], [0, 1], { clamp: true });
  const scale = useTransform(hit, [0, 1], [2.2, 1]);
  return (
    <motion.span
      aria-hidden="true"
      className="absolute top-1/2 -mt-[19px] -ms-[16px] h-[38px] w-[32px]"
      style={{ insetInlineStart: `${at * 100}%`, opacity: hit, scale, rotate: n % 2 ? -5 : 4 }}
    >
      <Stamp className="h-full">
        <span className="display tnum text-[15px] leading-none text-gold">{n}</span>
      </Stamp>
    </motion.span>
  );
}
