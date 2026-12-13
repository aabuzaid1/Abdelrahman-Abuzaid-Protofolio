'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { getText } from '@/lib/content';
import { method, methodIntro } from '@/lib/story';
import { MaskWords } from './motion/primitives';
import MethodArt from './MethodArt';
import type { MethodArtKind } from '@/lib/story';

/**
 * Motion: vertical scroll becomes a horizontal journey through four steps.
 * The light of the room shifts from plum to velvet as you enter.
 */
export default function Method() {
  const { language, isRTL } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  const { scrollYProgress: pin } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ['start end', 'end start'] });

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
  const bg = useTransform(pass, [0, 0.16, 0.84, 1], ['#151012', '#301A20', '#301A20', '#151012']);
  const rail = useTransform(pin, [0.04, 0.96], [0, 1]);

  return (
    <motion.section id="method" ref={ref} style={{ backgroundColor: bg }} className="relative h-[520vh] md:h-[460vh]">
      {/* Pinned horizontal journey, on every screen size */}
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div className="flex flex-1 items-center">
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
          <div className="relative h-px bg-rule">
            <motion.div className="absolute inset-0 origin-left bg-gold rtl:origin-right" style={{ scaleX: rail }} />
            {method.map((_, i) => (
              <Dot key={i} p={rail} at={(i + 1) / (method.length + 0.4)} />
            ))}
          </div>
        </div>
      </div>

    </motion.section>
  );
}

function Panel({ i, p, title, body, art }: { i: number; p: MotionValue<number>; title: string; body: string; art: MethodArtKind }) {
  const n = method.length;
  // Window in which this panel crosses the screen
  const start = Math.max(0, (i - 0.2) / n);
  const end = Math.min(1, (i + 1.6) / n);
  const clip = useTransform(p, [start, start + 0.12], ['inset(10% 8% 10% 8% round 6px)', 'inset(0% 0% 0% 0% round 6px)']);
  const plateY = useTransform(p, [start, end], ['4%', '-4%']);
  const numY = useTransform(p, [start, end], ['30%', '-30%']);

  return (
    <article className="flex w-[86vw] shrink-0 flex-col gap-4 md:grid md:w-[min(66vw,1000px)] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-[3vw]">
      <div className="flex flex-col justify-between">
        <motion.span style={{ y: numY }} className="display tnum hidden text-[clamp(6rem,11vw,11rem)] leading-none text-gold md:block">
          {i + 1}
        </motion.span>
        <div>
          <h3 className="flex items-baseline gap-3 text-[clamp(1.25rem,1.9vw,1.9rem)] font-medium leading-snug text-ivory">
            <span className="display tnum text-[2.2rem] leading-none text-gold md:hidden">{i + 1}</span>
            {title}
          </h3>
          <p className="mt-2 max-w-[38ch] text-[14.5px] leading-relaxed text-ink-2 md:mt-4 md:text-base">{body}</p>
        </div>
      </div>
      <motion.div style={{ clipPath: clip, y: plateY }} className="relative min-h-0 flex-1">
        <MethodArt kind={art} />
      </motion.div>
    </article>
  );
}

function Dot({ p, at }: { p: MotionValue<number>; at: number }) {
  const on = useTransform(p, (v): number => (v >= at ? 1 : 0));
  const bg = useTransform(on, [0, 1], ['#301A20', '#CFA766']);
  const scale = useTransform(on, [0, 1], [1, 1.35]);
  return (
    <motion.span
      className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-gold"
      style={{ insetInlineStart: `${at * 100}%`, backgroundColor: bg, scale }}
    />
  );
}
