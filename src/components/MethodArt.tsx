'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import type { Language } from '@/lib/content';
import type { MethodArtKind } from '@/lib/story';
import { EASE, OnScreenContext, useLoop, useOnScreen, useReducedMotion } from './motion/primitives';
import { Paper, type Tear } from './paper/Paper';

const SHEET: Record<MethodArtKind, Tear> = { listen: 'sheet-a', map: 'sheet-b', ship: 'sheet-a', handover: 'sheet-b' };

type L = { en: string; ar: string };
const t = (v: L, lang: Language) => v[lang];

/**
 * Evidence plates for the method section. Each one plays once when it scrolls
 * into view and shows a real artefact from the Fed3 project, built in code.
 */
export default function MethodArt({ kind }: { kind: MethodArtKind }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.45, once: true });
  const onScreen = useOnScreen(ref);
  const reduce = useReducedMotion();
  const play = Boolean(seen || reduce);
  const { language } = useLanguage();

  return (
    <div ref={ref} className="h-full w-full">
      <Paper tear={SHEET[kind]} lift={2} className="h-full w-full p-[clamp(1.1rem,2vw,1.75rem)]">
      <OnScreenContext.Provider value={onScreen}>
        {kind === 'listen' && <Listen play={play} lang={language} />}
        {kind === 'map' && <PlatformMap play={play} lang={language} />}
        {kind === 'ship' && <Versions play={play} lang={language} />}
        {kind === 'handover' && <Handover play={play} lang={language} />}
      </OnScreenContext.Provider>
      </Paper>
    </div>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return <p className="text-[13px] text-ink-3">{children}</p>;
}

/* 1. Survey: 17 of 30 accepted the terms without reading */
function Listen({ play, lang }: { play: boolean; lang: Language }) {
  const dots = Array.from({ length: 30 });
  return (
    <div className="flex h-full flex-col">
      <Caption>{t({ en: 'Field survey, 30 young people in Amman', ar: 'استبيان ميداني، 30 شاباً وشابة في عمّان' }, lang)}</Caption>
      <div className="mt-5 flex min-h-0 flex-1 items-center gap-[clamp(1rem,2.5vw,2rem)]">
        <div className="min-w-0 flex-1">
        <div className="grid max-w-[300px] grid-cols-10 gap-[clamp(5px,0.6vw,8px)]">
          {dots.map((_, i) => {
            const hit = i < 17;
            return (
              <motion.span
                key={i}
                className={`aspect-square rounded-full border ${hit ? 'border-leaf shadow-[0_2px_3px_rgba(15,5,8,0.4)]' : 'border-ink-3/60'}`}
                initial={{ scale: 2.4, opacity: 0, backgroundColor: 'rgba(207,167,105,0)' }}
                animate={play ? { scale: 1, opacity: 1, backgroundColor: hit ? 'rgba(207,167,105,1)' : 'rgba(207,167,105,0)' } : undefined}
                transition={{ duration: 0.45, ease: EASE, delay: 0.15 + i * 0.035 + (hit ? 0.5 : 0) }}
              />
            );
          })}
        </div>
        </div>
        <TermsPhone play={play} lang={lang} />
      </div>
      <Stat play={play} value="17/30">
        {t({ en: 'accepted an app’s terms right away, without reading them', ar: 'وافقوا على شروط التطبيق فوراً، دون أن يقرؤوها' }, lang)}
      </Stat>
      <Evidence
        play={play}
        lang={lang}
        rows={[
          { icon: 'mic', text: { en: 'Interview with a digital security expert (Tor Project)', ar: 'مقابلة مع خبيرة أمن رقمي (Tor Project)' } },
          { icon: 'scale', text: { en: 'Interview with a lawyer (Justice Center for Legal Aid)', ar: 'مقابلة مع محامٍ (مركز العدل للمساعدة القانونية)' } },
        ]}
      />
    </div>
  );
}

/** A phone showing endless terms; a tap lands on "I agree" before anyone could read them. */
function TermsPhone({ play, lang }: { play: boolean; lang: Language }) {
  const loop = useLoop(play);
  const lines = [92, 78, 85, 60, 88, 72, 90, 66, 84, 70, 93, 58, 81, 76, 89, 64, 86, 74, 91, 62, 83, 77, 88, 69];
  return (
    <PhoneFrame play={play} lang={lang}>
        <div className="mx-auto mb-[8%] h-1.5 w-1/3 rounded-full bg-ivory/20" />
        <p className="text-[10px] font-semibold text-ivory">{t({ en: 'Terms of Service', ar: 'شروط الاستخدام' }, lang)}</p>
        <p className="text-[8px] text-ink-3">{t({ en: 'Page 1 of 37', ar: 'صفحة 1 من 37' }, lang)}</p>
        <div className="relative mt-[8%] h-[58%] overflow-hidden">
          <motion.div
            className="space-y-[5px]"
            animate={loop ? { y: ['0%', '-55%'] } : undefined}
            transition={{ duration: 2.2, ease: 'easeIn', repeat: Infinity, repeatDelay: 1.6, delay: 1 }}
          >
            {lines.concat(lines).map((w, i) => (
              <span key={i} className="block h-[3px] rounded-full bg-ink-3/45" style={{ width: `${w}%` }} />
            ))}
          </motion.div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-velvet to-transparent" />
        </div>
        <div className="absolute inset-x-[8%] bottom-[6%]">
          <motion.div
            className="relative rounded-full bg-leaf py-[6px] text-center text-[10px] font-semibold text-ink"
            animate={loop ? { scale: [1, 1, 0.9, 1] } : undefined}
            transition={{ duration: 3.8, times: [0, 0.82, 0.88, 1], repeat: Infinity, delay: 1 }}
          >
            {t({ en: 'I agree', ar: 'أوافق' }, lang)}
          </motion.div>
          {/* the tap */}
          <motion.span
            className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-fibre"
            initial={{ opacity: 0, scale: 0.3 }}
            animate={loop ? { opacity: [0, 0, 1, 0], scale: [0.3, 0.3, 0.8, 1.9] } : undefined}
            transition={{ duration: 3.8, times: [0, 0.82, 0.88, 1], repeat: Infinity, delay: 1 }}
          />
        </div>
    </PhoneFrame>
  );
}


/* ---------- shared pieces, so every plate reads the same way ---------- */

type IconName = 'mic' | 'scale' | 'globe' | 'code' | 'commit' | 'chat' | 'people' | 'sliders';

const ICONS: Record<IconName, string> = {
  mic: 'M8 2.5a2 2 0 0 1 2 2v3a2 2 0 0 1-4 0v-3a2 2 0 0 1 2-2zM4.5 7.5a3.5 3.5 0 0 0 7 0M8 11v2.5',
  scale: 'M8 2.5v11M4 13.5h8M3 5.5h10M3 5.5l-1.5 4h3zM13 5.5l-1.5 4h3z',
  globe: 'M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM2 8h12M8 2c1.8 1.7 2.6 3.7 2.6 6S9.8 12.3 8 14M8 2C6.2 3.7 5.4 5.7 5.4 8s.8 4.3 2.6 6',
  code: 'M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5M9 3l-2 10',
  commit: 'M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM1.5 8h4M10.5 8h4',
  chat: 'M2.5 4.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v4.5a2 2 0 0 1-2 2H7l-3 2.5v-2.5h0a2 2 0 0 1-1.5-2z',
  people: 'M6 7a2.2 2.2 0 1 0 0-4.4A2.2 2.2 0 0 0 6 7zM1.8 13.5c.4-2.4 2-3.8 4.2-3.8s3.8 1.4 4.2 3.8M11 3a2 2 0 0 1 0 4M12.3 9.9c1.1.5 1.8 1.7 2 3.6',
  sliders: 'M3 4.5h10M3 8h10M3 11.5h10M6 3v3M10.5 6.5v3M5 10v3',
};

/** The big number and what it means, under the main drawing. */
function Stat({ play, value, children }: { play: boolean; value: string; children: React.ReactNode }) {
  return (
    <motion.div
      className="mt-5 flex items-baseline gap-3"
      initial={{ opacity: 0, y: 10 }}
      animate={play ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, ease: EASE, delay: 1.5 }}
    >
      <span className="display tnum shrink-0 text-[clamp(2.6rem,4vw,3.6rem)] leading-none text-ivory">
        {/* Bodoni draws its slash as a hairline that disappears on paper */}
        {value.split('/').map((part, i) => (
          <span key={i}>
            {i > 0 && <span className="mx-[0.06em] font-sans text-[0.82em] font-light">/</span>}
            {part}
          </span>
        ))}
      </span>
      <span className="max-w-[28ch] text-[15px] leading-snug text-ivory">{children}</span>
    </motion.div>
  );
}

/** Two rows of proof at the foot of a plate. */
function Evidence({ play, lang, rows, compact }: { play: boolean; lang: Language; rows: { icon: IconName; text: L }[]; compact?: boolean }) {
  return (
    <div className="mt-auto space-y-2 pt-5">
      {rows.map((row, i) => (
        <motion.p
          key={i}
          className={`items-center gap-3 border-t border-rule pt-2 text-[14px] text-ink-2 ${compact && i > 0 ? 'hidden sm:flex' : 'flex'}`}
          initial={{ opacity: 0 }}
          animate={play ? { opacity: 1 } : undefined}
          transition={{ duration: 0.6, delay: 1.9 + i * 0.2 }}
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf text-ink" aria-hidden="true">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d={ICONS[row.icon]} />
            </svg>
          </span>
          {t(row.text, lang)}
        </motion.p>
      ))}
    </div>
  );
}

/** A tilted phone that rises into place. */
function PhoneFrame({ play, lang, children, className = '' }: { play: boolean; lang: Language; children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={`relative w-[76px] shrink-0 md:w-[clamp(92px,10vw,142px)] ${className}`}
      initial={{ opacity: 0, y: 70, rotate: -12, scale: 1.12 }}
      animate={play ? { opacity: 1, y: 0, scale: 1, rotate: lang === 'ar' ? -4 : 4 } : undefined}
      transition={{ duration: 1, ease: EASE, delay: 0.4 }}
      aria-hidden="true"
    >
      <div className="on-velvet stock-velvet relative aspect-[9/18.5] overflow-hidden rounded-[22px] border-[5px] border-fibre p-[7%] shadow-[0_12px_16px_rgba(15,5,8,0.45)]">
        {children}
      </div>
    </motion.div>
  );
}

/** Steps through 0..n-1 on a timer once the plate is in view. Holds still under reduced motion. */
function useStep(n: number, ms: number, play: boolean, still = 0) {
  const reduce = useReducedMotion();
  const run = useLoop(play);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!run || reduce) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => window.clearInterval(id);
  }, [run, reduce, n, ms]);
  return reduce ? still : i;
}

/** A tap ring that plays each time it mounts. */
function Tap() {
  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-fibre"
      initial={{ opacity: 0, scale: 0.3 }}
      animate={{ opacity: [0, 1, 0], scale: [0.3, 0.8, 1.8] }}
      transition={{ duration: 0.9, ease: 'easeOut', delay: 0.15 }}
    />
  );
}

/* ---------- 2. Draw it before coding it ---------- */

const DOORS: { name: L; act: L; short: L; icon: string }[] = [
  {
    name: { en: '15 alternatives', ar: '15 بديلاً' },
    act: { en: 'switch one app', ar: 'بدّل تطبيقاً واحداً' },
    short: { en: 'Alternatives', ar: 'البدائل' },
    icon: 'M3 5h8l-2-2M13 11H5l2 2',
  },
  {
    name: { en: 'Exposed, 3D game', ar: 'مكشوف، لعبة 3D' },
    act: { en: 'share your result', ar: 'شارك نتيجتك' },
    short: { en: 'Exposed', ar: 'مكشوف' },
    icon: 'M8 2 13.5 5v6L8 14 2.5 11V5zM8 8l5.5-3M8 8v6M8 8 2.5 5',
  },
  {
    name: { en: 'Home cloud', ar: 'السحابة المحلية' },
    act: { en: 'host your own files', ar: 'استضف ملفاتك بنفسك' },
    short: { en: 'Home cloud', ar: 'السحابة' },
    icon: 'M4.5 12a3 3 0 0 1-.4-6A4 4 0 0 1 11.8 5a3.5 3.5 0 0 1 .2 7z',
  },
  {
    name: { en: 'Signal community', ar: 'مجتمع Signal' },
    act: { en: 'join the group', ar: 'انضم للمجموعة' },
    short: { en: 'Signal', ar: 'Signal' },
    icon: ICONS.chat,
  },
];

function PlatformMap({ play, lang }: { play: boolean; lang: Language }) {
  const active = useStep(DOORS.length, 1900, play, 0);
  return (
    <div className="flex h-full flex-col">
      <Caption>{t({ en: 'fed3.ngo, version 1.1, as I drew it', ar: 'fed3.ngo، الإصدار 1.1، كما رسمته' }, lang)}</Caption>
      <div className="mt-4 flex min-h-0 flex-1 items-center gap-[clamp(0.75rem,1.6vw,1.5rem)]">
        <DoorMap play={play} lang={lang} active={active} />
        <PhoneFrame play={play} lang={lang} className="hidden w-[clamp(92px,8.5vw,122px)] sm:block">
          <div className="mx-auto mb-[9%] h-1.5 w-1/3 rounded-full bg-ivory/20" />
          <p className="text-[9px] font-semibold text-gold">fed3</p>
          <p className="mt-1 text-[10px] font-semibold leading-tight text-ivory">
            {t({ en: 'Where do you want to start?', ar: 'من أين تريد أن تبدأ؟' }, lang)}
          </p>
          <div className="mt-[10%] grid grid-cols-2 gap-[6px]">
            {DOORS.map((d, i) => {
              const on = i === active;
              return (
                <div
                  key={i}
                  className={`relative flex aspect-[1/1.05] flex-col justify-between rounded-[8px] border p-[6px] transition-colors duration-300 ${
                    on ? 'border-gold bg-gold/15' : 'border-ivory/12 bg-ivory/[0.04]'
                  }`}
                >
                  <svg viewBox="0 0 16 16" className={`h-3 w-3 ${on ? 'text-gold' : 'text-ink-3'}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d={d.icon} />
                  </svg>
                  <span className={`text-[7.5px] font-medium leading-tight ${on ? 'text-ivory' : 'text-ink-2'}`}>{t(d.short, lang)}</span>
                  {on && play && <Tap key={`tap-${active}`} />}
                </div>
              );
            })}
          </div>
          <div className="absolute inset-x-[8%] bottom-[6%] rounded-full border border-ivory/15 py-[5px] text-center text-[8px] text-ink-2">
            العربية / English
          </div>
        </PhoneFrame>
      </div>
      <Stat play={play} value="4">
        {t({ en: 'doors in, and each one ends in a small step you can take today', ar: 'أبواب للدخول، وكل باب ينتهي بخطوة صغيرة تقدر تعملها اليوم' }, lang)}
      </Stat>
      <Evidence
        play={play}
        lang={lang}
        rows={[
          { icon: 'globe', text: { en: 'Arabic and English from the first version', ar: 'بالعربية والإنجليزية من الإصدار الأول' } },
          { icon: 'code', text: { en: 'Built with Next.js, React, Supabase and WebGL', ar: 'مبنية بـ Next.js وReact وSupabase وWebGL' } },
        ]}
      />
    </div>
  );
}

/* The drawing itself: boxes laid out by CSS grid (RTL mirrors for free), lines measured from them. */
function DoorMap({ play, lang, active }: { play: boolean; lang: Language; active: number }) {
  const box = useRef<HTMLDivElement>(null);
  const visitor = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  const doorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [geo, setGeo] = useState<{ w: number; h: number; paths: string[] } | null>(null);

  useLayoutEffect(() => {
    const root = box.current;
    if (!root) return;
    const measure = () => {
      // offset* ignores the entrance scale transform, so lines land on the final boxes
      const rtl = getComputedStyle(root).direction === 'rtl';
      const end = (el: HTMLElement) => ({ x: rtl ? el.offsetLeft : el.offsetLeft + el.offsetWidth, y: el.offsetTop + el.offsetHeight / 2 });
      const start = (el: HTMLElement) => ({ x: rtl ? el.offsetLeft + el.offsetWidth : el.offsetLeft, y: el.offsetTop + el.offsetHeight / 2 });
      if (!visitor.current || !hub.current) return;
      const v = end(visitor.current);
      const hs = start(hub.current);
      const he = end(hub.current);
      const paths = [`M ${v.x} ${v.y} L ${hs.x} ${hs.y}`];
      doorRefs.current.forEach((d) => {
        if (!d) return;
        const ds = start(d);
        const mid = (he.x + ds.x) / 2;
        paths.push(`M ${he.x} ${he.y} C ${mid} ${he.y}, ${mid} ${ds.y}, ${ds.x} ${ds.y}`);
      });
      setGeo({ w: root.clientWidth, h: root.clientHeight, paths });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, [lang]);

  const travel = geo?.paths[active + 1];

  return (
    <div
      ref={box}
      className="relative grid min-w-0 flex-1 grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-x-[clamp(0.6rem,1.3vw,1.25rem)] self-stretch"
    >
      {geo && (
        <svg viewBox={`0 0 ${geo.w} ${geo.h}`} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          {geo.paths.map((d, i) => (
            <motion.path
              key={`${i}-${d}`}
              d={d}
              fill="none"
              stroke="var(--ink)"
              strokeOpacity={i === 0 || i === active + 1 ? 1 : 0.35}
              strokeWidth={i === active + 1 ? 2.6 : 1.4}
              initial={{ pathLength: 0 }}
              animate={play ? { pathLength: 1 } : undefined}
              transition={{ duration: i === 0 ? 0.6 : 0.8, ease: EASE, delay: i === 0 ? 0.3 : 1 + (i - 1) * 0.12 }}
            />
          ))}
        </svg>
      )}
      {/* a visitor travelling to the door being tapped on the phone */}
      {play && travel && (
        <motion.span
          key={`dot-${active}-${travel}`}
          aria-hidden="true"
          className="absolute left-0 top-0 h-3 w-3 rounded-full bg-leaf shadow-[0_0_0_3px_#341d23,0_4px_5px_rgba(15,5,8,0.5)]"
          style={{ offsetPath: `path("${travel}")`, offsetRotate: '0deg' }}
          initial={{ offsetDistance: '0%', opacity: 0 }}
          animate={{ offsetDistance: '100%', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
        />
      )}
      <Node ref={visitor} play={play} delay={0.1}>
        <span className="text-ivory">{t({ en: 'Visitor', ar: 'الزائر' }, lang)}</span>
      </Node>
      <Node ref={hub} play={play} delay={0.75} strong>
        <span className="block text-ivory">{t({ en: 'Start screen', ar: 'شاشة البداية' }, lang)}</span>
        <span className="block text-[12px] text-ink-3">{t({ en: 'four paths', ar: 'أربعة مسارات' }, lang)}</span>
      </Node>
      <div className="flex flex-col items-start gap-[clamp(0.5rem,1.8vh,0.9rem)]">
        {DOORS.map((d, i) => (
          <Node
            key={i}
            ref={(el) => {
              doorRefs.current[i] = el;
            }}
            play={play}
            delay={1.4 + i * 0.14}
            on={i === active}
          >
            <span className="block whitespace-nowrap text-ivory">{t(d.name, lang)}</span>
            <span className="block whitespace-nowrap text-[12px] text-gold/85">{t(d.act, lang)}</span>
          </Node>
        ))}
      </div>
    </div>
  );
}

function Node({
  children,
  play,
  delay,
  strong,
  on,
  ref,
}: {
  children: React.ReactNode;
  play: boolean;
  delay: number;
  strong?: boolean;
  on?: boolean;
  ref?: React.Ref<HTMLDivElement>;
}) {
  return (
    <motion.div
      ref={ref}
      className="relative text-[13.5px] leading-tight"
      initial={{ opacity: 0, scale: 1.5 }}
      animate={play ? { opacity: 1, scale: 1 } : undefined}
      transition={{ duration: 0.3, ease: 'easeIn', delay }}
    >
      <Paper
        stock={strong ? 'velvet' : on ? 'gold' : 'ivory'}
        tear={strong ? 'chip-a' : 'chip-b'}
        className={`px-3 py-2 transition-transform duration-300 ${on ? '-translate-y-0.5 -rotate-1 scale-[1.04]' : ''}`}
      >
        {children}
      </Paper>
    </motion.div>
  );
}

/* ---------- 3. Ship small, then improve ---------- */

const VERSIONS: { tag: L; title: L; url: string; next?: boolean }[] = [
  { tag: { en: 'Oct 2026', ar: 'أكتوبر 2026' }, title: { en: 'Prototype in two days', ar: 'نموذج أولي في يومين' }, url: 'localhost:3000' },
  { tag: { en: 'v1.0', ar: 'v1.0' }, title: { en: 'Live, with a 3D mountain', ar: 'على الإنترنت، مع جبل ثلاثي الأبعاد' }, url: 'fed3.ngo' },
  { tag: { en: 'v1.1', ar: 'v1.1' }, title: { en: 'Rebuilt around feedback', ar: 'أُعيد بناؤه حسب الملاحظات' }, url: 'fed3.ngo' },
  { tag: { en: 'Next', ar: 'التالي' }, title: { en: 'Two more organisations', ar: 'مؤسستان إضافيتان' }, url: '', next: true },
];

function Versions({ play, lang }: { play: boolean; lang: Language }) {
  const v = useStep(3, 2600, play, 2);
  return (
    <div className="flex h-full flex-col">
      <Caption>{t({ en: 'How Fed3 grew, one version at a time', ar: 'كيف كبرت Fed3، إصداراً بعد إصدار' }, lang)}</Caption>
      <div className="mt-5 flex min-h-0 flex-1 items-center gap-[clamp(1rem,2.2vw,1.75rem)]">
        {/* the version rail */}
        <ol className="relative flex w-[clamp(84px,12vw,170px)] shrink-0 flex-col gap-[clamp(0.8rem,2.6vh,1.4rem)] ps-6">
          <motion.span
            aria-hidden="true"
            className="absolute start-[5px] top-1.5 bottom-1.5 w-px origin-top bg-gold/50"
            initial={{ scaleY: 0 }}
            animate={play ? { scaleY: 1 } : undefined}
            transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
          />
          {VERSIONS.map((s, i) => {
            const on = i === v;
            return (
              <motion.li
                key={i}
                className="relative"
                initial={{ opacity: 0, x: lang === 'ar' ? -8 : 8 }}
                animate={play ? { opacity: 1, x: 0 } : undefined}
                transition={{ duration: 0.6, ease: EASE, delay: 0.4 + i * 0.25 }}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -start-6 top-[4px] h-[11px] w-[11px] rounded-full border transition-colors duration-300 ${
                    s.next ? 'border-dashed border-ink bg-fibre' : on ? 'border-ink bg-ink' : 'border-ink bg-leaf'
                  }`}
                />
                <span className={`tnum block text-[13px] transition-colors duration-300 ${on ? 'text-rose' : 'text-gold'}`}>{t(s.tag, lang)}</span>
                <span className={`hidden text-[13px] leading-snug transition-colors duration-300 sm:block ${on ? 'text-ivory' : 'text-ink-3'}`}>
                  {t(s.title, lang)}
                </span>
              </motion.li>
            );
          })}
        </ol>

        {/* the same site, version by version */}
        <motion.div
          className="min-w-0 flex-1"
          initial={{ opacity: 0, y: 24 }}
          animate={play ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1, ease: EASE, delay: 0.5 }}
          aria-hidden="true"
        >
          <Paper stock="velvet" tear="card-c" lift={2} className="p-[7px]">
            <div className="flex items-center gap-1.5 border-b border-ivory/10 px-2.5 py-1.5" dir="ltr">
              {[0, 1, 2].map((k) => (
                <span key={k} className="h-1.5 w-1.5 rounded-full bg-ivory/20" />
              ))}
              <span className="ms-2 min-w-0 flex-1 truncate rounded-full bg-ivory/[0.06] px-2 py-[2px] text-[9px] text-ink-2">{VERSIONS[v].url}</span>
              <span className="shrink-0 rounded-full bg-rose/15 px-1.5 py-[1px] text-[8.5px] text-rose">{t(VERSIONS[v].tag, lang)}</span>
            </div>
            <div className="relative aspect-[16/11]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={v}
                  className="absolute inset-0"
                  initial={{ opacity: 0, filter: 'blur(6px)', scale: 1.03 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                  exit={{ opacity: 0, filter: 'blur(6px)' }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  {v === 0 && <ScreenPrototype lang={lang} />}
                  {v === 1 && <ScreenMountain lang={lang} />}
                  {v === 2 && <ScreenDoors lang={lang} />}
                </motion.div>
              </AnimatePresence>
            </div>
          </Paper>
        </motion.div>
      </div>
      <Stat play={play} value={t({ en: '2 days', ar: 'يومان' }, lang)}>
        {t({ en: 'from the first idea to a prototype the team could click through', ar: 'من الفكرة الأولى إلى نموذج يقدر الفريق يضغط عليه ويجرّبه' }, lang)}
      </Stat>
      <Evidence
        play={play}
        lang={lang}
        rows={[
          { icon: 'commit', text: { en: '30 commits to the site between 3 Nov and 13 Dec 2026', ar: '30 تعديلاً على الموقع بين 3 نوفمبر و13 ديسمبر 2026' } },
          { icon: 'chat', text: { en: 'Version 1.1 rebuilt around what real users told us', ar: 'الإصدار 1.1 أُعيد بناؤه حسب ما قاله المستخدمون الحقيقيون' } },
        ]}
        compact
      />
    </div>
  );
}

/** Grey boxes and dashed lines: the idea, nothing more */
function ScreenPrototype({ lang }: { lang: Language }) {
  return (
    <div className="flex h-full flex-col gap-[6%] p-[6%]">
      <div className="h-[8%] w-1/3 rounded-[3px] border border-dashed border-ivory/25" />
      <div className="flex flex-1 gap-[5%]">
        <div className="flex flex-1 flex-col justify-center gap-[10%]">
          <div className="h-[14%] w-[90%] rounded-[3px] bg-ivory/15" />
          <div className="h-[14%] w-[70%] rounded-[3px] bg-ivory/10" />
          <div className="h-[16%] w-[40%] rounded-full border border-dashed border-ivory/30" />
        </div>
        <div className="flex flex-1 items-center justify-center rounded-[4px] border border-dashed border-ivory/25 text-[8px] text-ink-3">
          {t({ en: 'mountain goes here', ar: 'هنا الجبل' }, lang)}
        </div>
      </div>
    </div>
  );
}

/** Version 1.0: the 3D mountain with video stations along a trail */
function ScreenMountain({ lang }: { lang: Language }) {
  return (
    <div className="relative h-full overflow-hidden stock-dark">
      <p className="absolute start-[6%] top-[8%] max-w-[55%] text-[10px] font-semibold leading-tight text-ivory">
        {t({ en: 'Climb to take back your privacy', ar: 'اصعد لتستعيد خصوصيتك' }, lang)}
      </p>
      <svg viewBox="0 0 200 138" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[78%] w-full">
        <path d="M0 138 L0 104 L38 70 L62 84 L104 30 L130 56 L150 44 L200 92 L200 138 Z" fill="#6b4a4f" />
        <path d="M0 138 L0 118 L30 100 L70 112 L112 72 L150 98 L200 110 L200 138 Z" fill="#cfa769" />
        <path d="M104 30 L96 40 L104 37 L110 44 L114 40 Z" fill="#fbf7ef" />
        <path d="M22 122 C60 108 70 96 98 82 S140 64 150 50" fill="none" stroke="#341d23" strokeWidth="1.6" strokeDasharray="3 3" />
        {[
          [44, 106],
          [98, 82],
          [150, 50],
        ].map(([x, y], k) => (
          <motion.circle
            key={k}
            cx={x}
            cy={y}
            r="3.2"
            fill="#fbf7ef" stroke="#341d23"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 + k * 0.25, duration: 0.4, ease: EASE }}
            style={{ transformOrigin: `${x}px ${y}px` }}
          />
        ))}
      </svg>
    </div>
  );
}

/** Version 1.1: four doors and a share card */
function ScreenDoors({ lang }: { lang: Language }) {
  return (
    <div className="relative h-full p-[6%]">
      <p className="text-[10px] font-semibold text-ivory">{t({ en: 'Where do you want to start?', ar: 'من أين تريد أن تبدأ؟' }, lang)}</p>
      <div className="mt-[5%] grid grid-cols-4 gap-[4%]">
        {DOORS.map((d, i) => (
          <motion.div
            key={i}
            className="flex aspect-square flex-col justify-between rounded-[5px] border border-ivory/15 bg-ivory/[0.04] p-[10%]"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.08, duration: 0.4, ease: EASE }}
          >
            <svg viewBox="0 0 16 16" className="h-2.5 w-2.5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d={d.icon} />
            </svg>
            <span className="text-[6.5px] leading-tight text-ink-2">{t(d.short, lang)}</span>
          </motion.div>
        ))}
      </div>
      <motion.div
        className="absolute bottom-[7%] end-[6%] w-[46%] on-ivory stock-ivory p-[4%] shadow-[0_8px_12px_rgba(15,5,8,0.5)]"
        initial={{ opacity: 0, y: 14, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: lang === 'ar' ? 3 : -3 }}
        transition={{ delay: 0.7, duration: 0.6, ease: EASE }}
      >
        <p className="text-[6.5px] text-ink-3">{t({ en: 'Exposed, your result', ar: 'مكشوف، نتيجتك' }, lang)}</p>
        <div className="mt-[6%] h-[4px] overflow-hidden rounded-full bg-ivory/10">
          <motion.div
            className="h-full rounded-full bg-rose"
            initial={{ width: '0%' }}
            animate={{ width: '72%' }}
            transition={{ delay: 1, duration: 0.8, ease: EASE }}
          />
        </div>
        <p className="mt-[6%] text-[6.5px] font-medium text-gold">{t({ en: 'Share', ar: 'شارك' }, lang)}</p>
      </motion.div>
    </div>
  );
}

/* ---------- 4. Hand it over properly ---------- */

const HANDOVER_FILES: { name: L; kind: 'pdf' | 'doc' }[] = [
  { name: { en: 'Home cloud setup guide', ar: 'دليل تركيب السحابة المحلية' }, kind: 'pdf' },
  { name: { en: 'Framing guide', ar: 'دليل التأطير' }, kind: 'pdf' },
  { name: { en: 'Readiness form', ar: 'نموذج الجاهزية' }, kind: 'doc' },
  { name: { en: 'Privacy policy', ar: 'سياسة الخصوصية' }, kind: 'pdf' },
  { name: { en: 'Terms of use', ar: 'شروط الاستخدام' }, kind: 'pdf' },
  { name: { en: 'Legal compliance report', ar: 'تقرير الامتثال القانوني' }, kind: 'pdf' },
];

function Handover({ play, lang }: { play: boolean; lang: Language }) {
  return (
    <div className="flex h-full flex-col">
      <Caption>{t({ en: 'Handover pack, Fed3', ar: 'حزمة التسليم، Fed3' }, lang)}</Caption>
      <div className="mt-3 flex min-h-0 flex-1 items-center sm:mt-5">
        <CloudWindow play={play} lang={lang} />
      </div>
      <Stat play={play} value={`${HANDOVER_FILES.length}`}>
        {t(
          { en: 'documents left in the team’s own cloud, so the next organisation can start without me', ar: 'وثائق تركتها في سحابة الفريق نفسه، حتى تبدأ المؤسسة التالية بدوني' },
          lang,
        )}
      </Stat>
      <Evidence
        play={play}
        lang={lang}
        rows={[
          { icon: 'people', text: { en: 'Workshop 1 delivered: “Your data, your decision”', ar: 'الورشة الأولى نُفّذت: «بياناتك، قرارك!»' } },
          { icon: 'sliders', text: { en: 'An admin panel, so the team edits content without code', ar: 'لوحة إدارة يعدّل منها الفريق المحتوى دون كود' } },
        ]}
        compact
      />
    </div>
  );
}

/** The private cloud we installed at Ruwwad, receiving the handover documents one by one */
function CloudWindow({ play, lang }: { play: boolean; lang: Language }) {
  const start = 0.6;
  const each = 0.42;
  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, y: 60, rotate: 5, scale: 1.08 }}
      animate={play ? { opacity: 1, y: 0, rotate: -0.8, scale: 1 } : undefined}
      transition={{ duration: 1, ease: EASE, delay: 0.2 }}
      aria-hidden="true"
    >
      <Paper stock="velvet" tear="card-a" lift={2} className="p-[7px]">
      <div className="flex items-center gap-2 border-b border-ivory/10 px-3 py-2">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 12a3 3 0 0 1-.4-6A4 4 0 0 1 11.8 5a3.5 3.5 0 0 1 .2 7z" />
        </svg>
        <span className="truncate text-[11px] text-ivory">{t({ en: 'Nextcloud, Ruwwad IT team', ar: 'Nextcloud، فريق IT في رواد' }, lang)}</span>
        <span className="ms-auto flex shrink-0 items-center gap-1.5 text-[10px] text-ink-3">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-rose"
            animate={play ? { opacity: [1, 0.3, 1] } : undefined}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          {t({ en: 'running', ar: 'يعمل' }, lang)}
        </span>
      </div>
      <div className="flex">
        <div className="hidden w-[28%] shrink-0 space-y-1.5 border-e border-ivory/10 p-2.5 text-[10px] text-ink-3 sm:block">
          {[
            { en: 'All files', ar: 'كل الملفات' },
            { en: 'Shared with the team', ar: 'مشاركة مع الفريق' },
            { en: 'Recent', ar: 'الأحدث' },
          ].map((x, k) => (
            <p key={k} className={`rounded-[4px] px-2 py-1 ${k === 1 ? 'bg-gold/10 text-ivory' : ''}`}>
              {t(x, lang)}
            </p>
          ))}
        </div>
        <ul className="min-w-0 flex-1 p-2">
          <li className="px-2 pb-1.5 text-[10px] text-ink-3">{t({ en: 'Fed3 / Handover', ar: 'Fed3 / التسليم' }, lang)}</li>
          {HANDOVER_FILES.map((f, i) => (
            <motion.li
              key={i}
              className={`items-center gap-2.5 border-t border-ivory/[0.06] px-2 py-[clamp(4px,0.9vh,7px)] ${i >= 4 ? 'hidden sm:flex' : 'flex'}`}
              initial={{ opacity: 0, x: lang === 'ar' ? 10 : -10 }}
              animate={play ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: 0.45, ease: EASE, delay: start + i * each }}
            >
              <span
                className={`flex h-[18px] w-[15px] shrink-0 items-end justify-center rounded-[2px] pb-[2px] text-[5.5px] font-bold uppercase text-ink ${
                  f.kind === 'pdf' ? 'bg-rose' : 'bg-leaf'
                }`}
              >
                {f.kind}
              </span>
              <span className="min-w-0 flex-1 truncate text-[11.5px] text-ivory/90">{t(f.name, lang)}</span>
              {/* upload, then a tick */}
              <span className="relative h-[3px] w-[clamp(28px,5vw,56px)] shrink-0 overflow-hidden rounded-full bg-ivory/10">
                <motion.span
                  className="absolute inset-y-0 start-0 rounded-full bg-gold/70"
                  initial={{ width: '0%', opacity: 1 }}
                  animate={play ? { width: '100%', opacity: [1, 1, 0] } : undefined}
                  transition={{ duration: 0.5, delay: start + i * each + 0.15, times: [0, 0.8, 1] }}
                />
              </span>
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none">
                <motion.path
                  d="M3.5 8.5l3 3L12.5 5"
                  stroke="var(--gold)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={play ? { pathLength: 1 } : undefined}
                  transition={{ duration: 0.3, ease: EASE, delay: start + i * each + 0.6 }}
                />
              </svg>
            </motion.li>
          ))}
          <li className="border-t border-ivory/[0.06] px-2 pt-1.5 text-[10.5px] text-ink-3 sm:hidden">
            {t({ en: '+ 2 more documents', ar: '+ وثيقتان أخريان' }, lang)}
          </li>
        </ul>
      </div>
      </Paper>
    </motion.div>
  );
}
