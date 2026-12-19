'use client';

import { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { getText, motionReels, uiText, type Language, type MotionReel } from '@/lib/content';
import { motionIntro } from '@/lib/story';
import Sheet from './Sheet';
import { MaskWords, useIsDesktop } from './motion/primitives';
import { Cloud, CutLink, Paper, Ripped, Sun, Tack, hash } from './paper/Paper';

/**
 * Motion: three columns of reel covers travel against each other as you scroll,
 * like film strips running at different speeds past a still title.
 */
export default function Reels() {
  const { language } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<MotionReel | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const desk = useIsDesktop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const cols = [0, 1, 2].map((c) => motionReels.filter((_, i) => i % 3 === c));
  const label = getText(motionIntro.open, language);

  return (
    <section id="motion" ref={ref} className="ripped on-velvet z-10 pt-28 md:py-40">
      <Ripped stock="dark" edge="b" />
      {/* clipped on its own layer so the torn top edge can overhang */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Sun className="absolute -end-[14vw] top-[22%] w-[min(78vw,1100px)]" />
        <Cloud id="reels-a" className="absolute end-[46%] top-[16%] hidden w-[20vw] md:block" />
      </div>
      <div className="wrap relative grid gap-14 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <MaskWords as="h2" key={language} text={getText(motionIntro.title, language)} className="display text-[clamp(2.4rem,4.4vw,4.4rem)] text-ivory" />
            <p className="mt-6 max-w-[38ch] text-ink-2">{getText(motionIntro.body, language)}</p>
            <ol className="mt-10 border-b border-rule">
              {motionIntro.steps.map((s, i) => (
                <li key={i} className="flex gap-5 border-t border-rule py-4 text-[15px] text-ivory/90">
                  <span className="display tnum w-5 text-[1.5rem] leading-none text-gold">{i + 1}</span>
                  {getText(s, language)}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Desktop: counter-moving columns */}
        {desk !== false && (
          <div className="hidden h-[150svh] overflow-hidden px-3 [mask-image:linear-gradient(to_bottom,transparent,black_6%,black_94%,transparent)] md:col-span-8 md:pe-12 md:grid md:grid-cols-3 md:gap-5">
            {cols.map((reels, c) => (
              <Column key={c} c={c} p={scrollYProgress} reels={reels} language={language} label={label} onOpen={setOpen} />
            ))}
          </div>
        )}

      </div>

      {/* Mobile: a pinned coverflow driven by vertical scroll */}
      {desk !== true && <MobileFlow language={language} label={label} onOpen={setOpen} />}

      <Sheet open={!!open} onClose={close} labelledBy="reel-title">
        {open && <ReelStory reel={open} language={language} />}
      </Sheet>
    </section>
  );
}

function MobileFlow({ language, label, onOpen }: { language: Language; label: string; onOpen: (r: MotionReel) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { isRTL } = useLanguage();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const n = motionReels.length;
  // Card is 64vw wide with a 6vw gap; slide one card per step
  const x = useTransform(scrollYProgress, [0.05, 0.95], ['0vw', `${(isRTL ? 1 : -1) * (n - 1) * 70}vw`]);
  return (
    <div ref={ref} className="relative md:hidden" style={{ height: `${n * 60 + 40}svh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden [perspective:1000px]">
        <motion.div style={{ x }} className="flex gap-[6vw] ps-[18vw] [transform-style:preserve-3d]">
          {motionReels.map((r, i) => (
            <FlowCard key={r.id} i={i} n={n} p={scrollYProgress} isRTL={isRTL}>
              <Cover reel={r} language={language} label={label} onOpen={onOpen} className="w-full" />
            </FlowCard>
          ))}
        </motion.div>
        <FlowDots n={n} p={scrollYProgress} />
      </div>
    </div>
  );
}

function FlowCard({ i, n, p, isRTL, children }: { i: number; n: number; p: MotionValue<number>; isRTL: boolean; children: React.ReactNode }) {
  // distance of this card from the centre, in cards
  const dist = useTransform(p, (v) => (Math.min(1, Math.max(0, (v - 0.05) / 0.9)) * (n - 1)) - i);
  const scale = useTransform(dist, (d) => 1 - Math.min(1, Math.abs(d)) * 0.14);
  const rotateY = useTransform(dist, (d) => Math.max(-1, Math.min(1, d)) * (isRTL ? -28 : 28));
  const opacity = useTransform(dist, (d) => 1 - Math.min(1, Math.abs(d)) * 0.45);
  return (
    <motion.div style={{ scale, rotateY, opacity }} className="w-[64vw] shrink-0">
      {children}
    </motion.div>
  );
}

function FlowDots({ n, p }: { n: number; p: MotionValue<number> }) {
  return (
    <div className="mt-8 flex justify-center gap-2" aria-hidden="true">
      {Array.from({ length: n }).map((_, i) => (
        <FlowDot key={i} i={i} n={n} p={p} />
      ))}
    </div>
  );
}

function FlowDot({ i, n, p }: { i: number; n: number; p: MotionValue<number> }) {
  const w = useTransform(p, (v) => {
    const d = Math.abs(Math.min(1, Math.max(0, (v - 0.05) / 0.9)) * (n - 1) - i);
    return 6 + Math.max(0, 1 - d) * 18;
  });
  const bg = useTransform(p, (v) => {
    const d = Math.abs(Math.min(1, Math.max(0, (v - 0.05) / 0.9)) * (n - 1) - i);
    return d < 0.5 ? '#CFA769' : 'rgba(238,231,223,0.3)';
  });
  return <motion.span className="block h-1.5 rounded-full" style={{ width: w, backgroundColor: bg }} />;
}

const TRAVEL: [string, string][] = [
  ['6%', '-22%'],
  ['-26%', '4%'],
  ['10%', '-30%'],
];

function Column({
  c,
  p,
  reels,
  language,
  label,
  onOpen,
}: {
  c: number;
  p: MotionValue<number>;
  reels: MotionReel[];
  language: Language;
  label: string;
  onOpen: (r: MotionReel) => void;
}) {
  const y = useTransform(p, [0, 1], TRAVEL[c]);
  // Repeat covers so a column never runs out while it travels.
  const strip = [...reels, ...reels, ...reels];
  return (
    <motion.div style={{ y }} className="flex flex-col gap-7">
      {strip.map((r, i) => (
        <Cover key={`${r.id}-${i}`} reel={r} language={language} label={label} onOpen={onOpen} hiddenFromA11y={i >= reels.length} />
      ))}
    </motion.div>
  );
}

function Cover({
  reel,
  language,
  label,
  onOpen,
  className = '',
  hiddenFromA11y = false,
}: {
  reel: MotionReel;
  language: Language;
  label: string;
  onOpen: (r: MotionReel) => void;
  className?: string;
  hiddenFromA11y?: boolean;
}) {
  return (
    <button
      onClick={() => onOpen(reel)}
      data-cursor={label}
      tabIndex={hiddenFromA11y ? -1 : 0}
      aria-hidden={hiddenFromA11y || undefined}
      aria-label={`${label}: ${getText(reel.title, language)}`}
      className={`group relative block w-full ${className}`}
      style={{ rotate: `${((hash(reel.id.length * 3.3 + reel.id.charCodeAt(1)) - 0.5) * 4).toFixed(2)}deg` }}
    >
      {/* A print on ivory card: it lifts under the pointer */}
      <Paper tear={reel.id.length % 2 ? 'card-a' : 'card-c'} className="p-2.5 pb-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-2 group-hover:rotate-1">
        <span className="relative block aspect-[9/15] overflow-hidden bg-velvet">
          <Image src={reel.coverSrc} alt="" fill sizes="(max-width: 768px) 66vw, 22vw" className="object-cover" />
        </span>
        <span className="flex min-h-[56px] items-center justify-between gap-3 px-1 py-2 text-start text-[13px] leading-snug">
          <span className="font-medium text-ivory">{getText(reel.title, language)}</span>
          <span className="tnum shrink-0 text-ink-3" dir="ltr">{reel.duration}</span>
        </span>
      </Paper>
    </button>
  );
}

function ReelStory({ reel, language }: { reel: MotionReel; language: Language }) {
  const rows: [string, string][] = [
    [getText(uiText.modal.hookAngle, language), getText(reel.hookAngle, language)],
    [getText(uiText.modal.visualMotion, language), getText(reel.visualMotion, language)],
    [getText(uiText.modal.audioSpec, language), getText(reel.audioSpec, language)],
  ];
  return (
    <article className="grid gap-10 md:grid-cols-12">
      <div className="relative mx-auto aspect-[9/16] w-[62%] max-w-[320px] -rotate-2 border-[8px] border-fibre shadow-[0_14px_18px_rgba(15,5,8,0.4)] md:col-span-4 md:w-full">
        <Tack className="-top-5 left-1/2 z-10 -translate-x-1/2 rotate-3" />
        <Image src={reel.coverSrc} alt={getText(reel.title, language)} fill sizes="320px" className="object-cover" />
      </div>
      <div className="md:col-span-8">
        <p className="text-[14px] text-ink-3">
          <span dir="ltr">{reel.channel}</span>
          <span className="mx-3">/</span>
          {getText(reel.series, language)}
        </p>
        <h2 id="reel-title" className="display mt-3 text-[clamp(2rem,4vw,3.6rem)] text-ivory">
          {getText(reel.title, language)}
        </h2>
        {reel.metricBadge && <p className="mt-4 text-gold">{getText(reel.metricBadge, language)}</p>}
        <div className="mt-10 space-y-8">
          {rows.map(([h, b]) => (
            <section key={h} className="border-t border-rule pt-5">
              <h3 className="text-[13px] text-gold">{h}</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{b}</p>
            </section>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-rule pt-6">
          <p className="flex flex-wrap gap-x-5 text-[14px] text-ink-3" dir="ltr">
            {reel.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </p>
          <CutLink small href={reel.channelUrl} target="_blank" rel="noopener noreferrer">
            {language === 'ar' ? 'شاهد على إنستغرام' : 'Watch on Instagram'}
          </CutLink>
        </div>
      </div>
    </article>
  );
}
