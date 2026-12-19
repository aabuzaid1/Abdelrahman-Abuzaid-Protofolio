'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { getText, type Language } from '@/lib/content';
import { TODAY, earlier, journeyCopy as C, softSkills, timeline, type TimelineEntry } from '@/lib/journey';
import { EASE, MaskWords } from './motion/primitives';
import { scrollToId } from './motion/SmoothScroll';
import { Paper, Ripped, Stamp } from './paper/Paper';

/**
 * Experience, told as a calendar.
 * A year chart lays every project as a strip of paper on its real dates, then a run of
 * punched tape unrolls down the entries at reading speed, and each one lights up as it arrives.
 * It ends with the soft skills the projects showed me, each tied to where it showed up.
 */

const DAY = 86_400_000;
const YEAR_START = Date.UTC(2026, 0, 1);
const YEAR_LEN = Date.UTC(2027, 0, 1) - YEAR_START;
const toMs = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const endOf = (e: TimelineEntry) => e.end ?? TODAY;

function fmtDay(iso: string, language: Language) {
  return new Intl.DateTimeFormat(language === 'ar' ? 'ar-JO-u-nu-latn' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(new Date(toMs(iso)));
}

function rangeLabel(e: TimelineEntry, language: Language) {
  const from = e.startLabel ? getText(e.startLabel, language) : `${fmtDay(e.start, language)}${e.end ? '' : ' 2026'}`;
  const to = e.end ? `${fmtDay(e.end, language)} 2026` : getText(C.now, language);
  return `${from}${language === 'ar' ? ' إلى ' : ' to '}${to}`;
}

function days(e: TimelineEntry) {
  return Math.round((toMs(endOf(e)) - toMs(e.start)) / DAY) + 1;
}

// Two rows of bits either side of the sprocket holes
const HOLES = [
  'radial-gradient(circle at 7px 8px, #341d23 2.8px, transparent 3.3px) 0 0 / 28px 48px',
  'radial-gradient(circle at 7px 24px, #341d23 2.8px, transparent 3.3px) 0 0 / 28px 80px',
  'radial-gradient(circle at 21px 8px, #341d23 2.8px, transparent 3.3px) 0 0 / 28px 64px',
  'radial-gradient(circle at 21px 40px, #341d23 2.8px, transparent 3.3px) 0 0 / 28px 112px',
  'radial-gradient(circle at 14px 8px, #341d23 1.2px, transparent 1.7px) 0 0 / 28px 16px',
].join(',');

export default function Journey() {
  const { language } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const thread = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  const unroll = useTransform(thread, (v) => `inset(0 -8px ${((1 - v) * 100).toFixed(2)}% -8px)`);

  return (
    <section id="journey" className="ripped on-velvet z-10 py-28 md:py-40">
      <Ripped stock="velvet" />
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <MaskWords
            as="h2"
            key={language}
            text={getText(C.title, language)}
            className="display text-[clamp(2.6rem,6vw,6rem)] text-ivory md:col-span-7"
          />
          <div className="md:col-span-5 md:pt-4">
            <p className="flex items-center gap-2.5 text-[13px] text-rose">
              <span className="h-1.5 w-1.5 rounded-full bg-rose" aria-hidden="true" />
              {getText(C.noteLabel, language)}
            </p>
            <p className="mt-3 max-w-[52ch] leading-relaxed text-ink-2">{getText(C.note, language)}</p>
          </div>
        </div>

        <YearChart language={language} />

        <div ref={ref} className="relative mt-24 md:mt-32">
          {/* punched tape, unrolled at reading speed */}
          <div className="absolute inset-y-0 start-[-6px] w-[28px] md:start-[calc(25%-6px)]" aria-hidden="true">
            <div className="absolute inset-y-0 left-1/2 w-px bg-rule" />
            <motion.div className="stock-ivory absolute inset-0 shadow-[0_4px_8px_rgba(15,5,8,0.45)]" style={{ clipPath: unroll }}>
              <span className="absolute inset-0 block" style={{ background: HOLES }} />
            </motion.div>
          </div>
          <ol className="space-y-24 md:space-y-32">
            {timeline.map((e, i) => (
              <Stop key={e.id} entry={e} i={i} n={timeline.length} p={scrollYProgress} language={language} />
            ))}
          </ol>
        </div>

        <Earlier language={language} />
        <SoftSkills language={language} />
      </div>
    </section>
  );
}

/* ---------- the year, drawn as bars ---------- */

function YearChart({ language }: { language: Language }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  const months = C.months[language];
  const todayAt = ((toMs(TODAY) - YEAR_START) / YEAR_LEN) * 100;

  return (
    <div ref={ref} className="mt-20 md:mt-28 md:me-14">
      <Paper tear="sheet-a" lift={2} className="-mx-2 -rotate-[0.6deg] px-5 pb-12 pt-7 md:mx-0 md:px-9">
      <p className="text-[13px] text-ink-3">{getText(C.year, language)}</p>
      <div className="relative mt-5 border-t border-rule pt-3">
        {/* month scale */}
        <div className="grid grid-cols-12 text-[11px] text-ink-3 md:ms-[260px]" aria-hidden="true">
          {months.map((m, k) => (
            <span key={k} className={`border-s border-rule ps-1.5 ${k % 2 ? 'hidden sm:block' : ''}`}>
              {m}
            </span>
          ))}
        </div>

        <ul className="relative mt-4 space-y-3 md:space-y-2.5">
          {/* today */}
          <li aria-hidden="true" className="pointer-events-none absolute inset-y-0 start-0 end-0 md:start-[260px]">
            <motion.span
              className="absolute -top-1 bottom-0 w-px bg-rose/70"
              style={{ insetInlineStart: `${todayAt}%` }}
              initial={{ scaleY: 0 }}
              animate={seen ? { scaleY: 1 } : undefined}
              transition={{ duration: 1, ease: EASE, delay: 1.2 }}
            />
            <motion.span
              className="absolute -bottom-6 -translate-x-1/2 text-[11px] text-rose rtl:translate-x-1/2"
              style={{ insetInlineStart: `${todayAt}%` }}
              initial={{ opacity: 0 }}
              animate={seen ? { opacity: 1 } : undefined}
              transition={{ delay: 1.8 }}
            >
              {getText(C.today, language)}
            </motion.span>
          </li>

          {timeline.map((e, i) => {
            const a = ((toMs(e.start) - YEAR_START) / YEAR_LEN) * 100;
            const b = ((toMs(endOf(e)) - YEAR_START) / YEAR_LEN) * 100;
            const open = !e.end;
            return (
              <li key={e.id} className="md:flex md:items-center">
                <button
                  onClick={() => scrollToId(`job-${e.id}`)}
                  className="group block w-full text-start md:flex md:items-center"
                >
                  <span className="block truncate text-[13px] text-ivory/80 transition-colors group-hover:text-gold md:w-[260px] md:shrink-0 md:pe-6">
                    {getText(e.title, language)}
                  </span>
                  <span className="relative mt-1.5 block h-4 flex-1 md:mt-0">
                    <span className="absolute inset-y-[7px] start-0 end-0 bg-rule" aria-hidden="true" />
                    <motion.span
                      className={`absolute inset-y-0 origin-left shadow-[0_3px_4px_rgba(15,5,8,0.35)] rtl:origin-right ${
                        e.id === 'fed3' ? 'stock-velvet' : 'stock-gold'
                      }`}
                      style={{
                        insetInlineStart: `${a}%`,
                        width: `${Math.max(b - a, 0.8)}%`,
                      }}
                      initial={{ scaleX: 0 }}
                      animate={seen ? { scaleX: 1 } : undefined}
                      transition={{ duration: 1.1, ease: EASE, delay: 0.15 + i * 0.09 }}
                    />
                    {open && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-[3px] border-ink bg-fibre shadow-[0_2px_3px_rgba(15,5,8,0.4)]"
                        style={{ insetInlineStart: `calc(${b}% - 8px)` }}
                        initial={{ scale: 0 }}
                        animate={seen ? { scale: 1 } : undefined}
                        transition={{ duration: 0.5, ease: EASE, delay: 1.3 + i * 0.09 }}
                      />
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      </Paper>
    </div>
  );
}

/* ---------- one stop on the thread ---------- */

function Stop({
  entry: e,
  i,
  n,
  p,
  language,
}: {
  entry: TimelineEntry;
  i: number;
  n: number;
  p: MotionValue<number>;
  language: Language;
}) {
  const at = i / (n - 0.6);
  const lit = useTransform(p, [at - 0.02, at + 0.04], [0, 1], { clamp: true });
  const drop = useTransform(lit, [0, 1], [2.2, 1]);
  const textOpacity = useTransform(lit, [0, 1], [0.35, 1]);
  const showDays = !e.startLabel && !!e.end;

  return (
    <li id={`job-${e.id}`} className="relative grid scroll-mt-28 gap-5 ps-12 md:grid-cols-4 md:gap-0 md:ps-0">
      <motion.span
        aria-hidden="true"
        className="absolute -start-[13px] -top-1 h-[50px] w-[42px] md:start-[calc(25%-13px)]"
        style={{ opacity: lit, scale: drop, rotate: i % 2 ? 6 : -6 }}
      >
        <Stamp stock={i % 2 ? 'velvet' : 'gold'} className="h-full">
          <span className="display tnum text-[19px] leading-none text-gold">{i + 1}</span>
        </Stamp>
      </motion.span>

      {/* when */}
      <motion.div style={{ opacity: textOpacity }} className="md:pe-10 md:pt-1 md:text-end">
        <p className="tnum text-[15px] text-ivory">{rangeLabel(e, language)}</p>
        <p className="mt-1.5 flex flex-wrap gap-x-3 text-[13px] text-ink-3 md:justify-end">
          {showDays && (
            <span className="tnum">
              {days(e)} {getText(C.days, language)}
            </span>
          )}
          {e.commits && (
            <span className="tnum">
              {e.commits} {getText(C.commits, language)}
            </span>
          )}
        </p>
      </motion.div>

      {/* what */}
      <motion.div style={{ opacity: textOpacity }} className="pe-5 md:col-span-3 md:ps-14 md:pe-0">
        <h3 className="display text-[clamp(1.8rem,3vw,2.8rem)] text-ivory">{getText(e.title, language)}</h3>
        <p className="mt-2 text-gold">{getText(e.context, language)}</p>
        <p className="mt-5 max-w-[62ch] leading-relaxed text-ink-2">{getText(e.body, language)}</p>

        <h4 className="mt-9 text-[13px] text-ink-3">{getText(C.gained, language)}</h4>
        {e.groups ? (
          <div className="mt-4 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {e.groups.map((g, k) => (
              <Reveal key={k} k={k}>
                <p className="border-t border-gold/40 pt-3 text-[15px] font-medium text-ivory">{getText(g.title, language)}</p>
                <ul className="mt-3 space-y-2">
                  {g.items.map((it, j) => (
                    <li key={j} className="text-[14.5px] leading-relaxed text-ink-2">
                      {getText(it, language)}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        ) : (
          <ul className="mt-4 max-w-[62ch] space-y-2.5">
            {e.gained.map((g, k) => (
              <Reveal key={k} k={k} as="li" className="flex gap-4 text-[15px] leading-relaxed text-ivory/85">
                <span className="mt-[0.8em] h-px w-4 shrink-0 bg-gold/70" aria-hidden="true" />
                <span>{getText(g, language)}</span>
              </Reveal>
            ))}
          </ul>
        )}

        <div className="mt-8 max-w-[62ch] on-ivory stock-ivory torn tear-strip-a px-6 py-5">
          <p className="text-[13px] text-rose">{getText(C.soft, language)}</p>
          <p className="mt-1.5 text-[15.5px] leading-relaxed text-ivory">{getText(e.soft, language)}</p>
        </div>

        <p className="mt-7 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-ink-3" dir="ltr">
          {e.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </p>
      </motion.div>
    </li>
  );
}

function Reveal({
  k,
  children,
  as = 'div',
  className,
}: {
  k: number;
  children: React.ReactNode;
  as?: 'div' | 'li';
  className?: string;
}) {
  const M = as === 'li' ? motion.li : motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.6, ease: EASE, delay: k * 0.07 }}
    >
      {children}
    </M>
  );
}

/* ---------- before and alongside ---------- */

function Earlier({ language }: { language: Language }) {
  return (
    <div className="mt-28 md:mt-36 md:grid md:grid-cols-4">
      <p className="text-[13px] text-ink-3 md:pe-10 md:pt-1 md:text-end">{getText(earlier.title, language)}</p>
      <div className="mt-6 grid gap-10 md:col-span-3 md:mt-0 md:grid-cols-2 md:ps-14">
        {earlier.items.map((it, k) => (
          <Reveal key={k} k={k}>
            <p className="tnum text-[13px] text-ink-3">{getText(it.when, language)}</p>
            <p className="mt-2 text-[1.15rem] font-medium text-ivory">{getText(it.title, language)}</p>
            <p className="mt-3 leading-relaxed text-ink-2">{getText(it.body, language)}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ---------- soft skills ---------- */

function SoftSkills({ language }: { language: Language }) {
  return (
    <div className="mt-32 border-t border-rule pt-16 md:mt-44 md:pt-24">
      <div className="grid gap-6 md:grid-cols-12">
        <MaskWords
          as="h3"
          key={language}
          text={getText(C.softTitle, language)}
          className="display text-[clamp(2rem,4vw,3.6rem)] text-ivory md:col-span-7"
        />
        <p className="max-w-[44ch] leading-relaxed text-ink-2 md:col-span-5 md:pt-3">{getText(C.softIntro, language)}</p>
      </div>
      <ol className="mt-14 grid gap-x-16 md:mt-20 md:grid-cols-2">
        {softSkills.map((s, k) => (
          <SoftRow key={k} k={k} name={getText(s.name, language)} proof={getText(s.proof, language)} />
        ))}
      </ol>
    </div>
  );
}

function SoftRow({ k, name, proof }: { k: number; name: string; proof: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  return (
    <li ref={ref} className="relative py-7">
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left bg-rule rtl:origin-right"
        initial={{ scaleX: 0 }}
        animate={seen ? { scaleX: 1 } : undefined}
        transition={{ duration: 1, ease: EASE, delay: (k % 2) * 0.12 }}
      />
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={seen ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease: EASE, delay: 0.15 + (k % 2) * 0.12 }}
      >
        <p className="display text-[clamp(1.5rem,2.2vw,2rem)] text-ivory">{name}</p>
        <p className="mt-3 max-w-[48ch] leading-relaxed text-ink-2">{proof}</p>
      </motion.div>
    </li>
  );
}
