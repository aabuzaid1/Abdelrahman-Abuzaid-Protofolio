'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import type { Language } from '@/lib/content';
import type { OfferKind } from '@/lib/story';
import { EASE, OnScreenContext, useLoop, useOnScreen, useReducedMotion } from './motion/primitives';
import { Cloud, Paper, Sun, Tape, type Stock, type Tear } from './paper/Paper';

type L = { en: string; ar: string };
const t = (v: L, lang: Language) => v[lang];

/**
 * One working scene per offer, built from the real projects behind it:
 * real screenshots in real device frames, and a small interaction that keeps
 * repeating so the visitor sees the thing being used, not described.
 * Every scene is laid out on a fixed 480 x 480 stage and scaled to fit.
 */
export default function OfferArt({ kind, play = true }: { kind: OfferKind; play?: boolean }) {
  const { language } = useLanguage();
  const reduce = useReducedMotion();
  const on = Boolean(play || reduce);
  return (
    <Stage>
      <Backdrop play={on} kind={kind} />
      {kind === 'build' && <BuildScene play={on} lang={language} />}
      {kind === 'automate' && <AutomateScene play={on} lang={language} />}
      {kind === 'motion' && <MotionScene play={on} lang={language} />}
      {kind === 'infra' && <InfraScene play={on} lang={language} />}
    </Stage>
  );
}

/* ---------- shared ---------- */

const SIZE = 480;

function Stage({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(ref);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / SIZE);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative h-full w-full" aria-hidden="true">
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: SIZE, height: SIZE, transform: `scale(${scale})` }}>
        <OnScreenContext.Provider value={onScreen}>{children}</OnScreenContext.Provider>
      </div>
    </div>
  );
}

/** Steps 0..n-1 on a timer while playing and on screen; holds `still` under reduced motion. */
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

/** Laid on the desk by hand: drops from just above it with a little turn, then lies flat. */
function Rise({
  play,
  delay = 0,
  turn = 0,
  className = '',
  style,
  children,
}: {
  play: boolean;
  delay?: number;
  /** resting angle, degrees */
  turn?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const off = { opacity: 0, y: 70, rotate: turn + (turn > 0 ? 12 : -12), scale: 1.12 };
  return (
    <motion.div
      className={`absolute ${className}`}
      style={style}
      initial={off}
      animate={play ? { opacity: 1, y: 0, rotate: turn, scale: 1 } : off}
      transition={{ duration: 0.8, ease: EASE, delay, opacity: { duration: 0.15, delay } }}
    >
      {children}
    </motion.div>
  );
}

/** The sun and cloud every scene is pasted on. */
function Backdrop({ play, kind }: { play: boolean; kind: OfferKind }) {
  return (
    <>
      <motion.div
        className="absolute -inset-[26px]"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={play ? { scale: 1, opacity: 1 } : undefined}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <Sun className="w-full" ring="#a87a36" />
      </motion.div>
      <motion.div
        className="absolute -right-[46px] -top-[14px] w-[190px]"
        initial={{ x: 140, opacity: 0 }}
        animate={play ? { x: 0, opacity: 1 } : undefined}
        transition={{ duration: 1.3, ease: EASE, delay: 0.15 }}
      >
        <Cloud id={`offer-${kind}`} className="w-full" />
      </motion.div>
    </>
  );
}

/** A window or device cut from paper. */
function Cut({ stock = 'velvet', tear = 'card-a', className = '', style, children }: { stock?: Stock; tear?: Tear; className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  return (
    <Paper stock={stock} tear={tear} lift={2} className={className} style={style}>
      {children}
    </Paper>
  );
}

function Icon({ d, className = 'h-3.5 w-3.5', stroke = 1.5 }: { d: string; className?: string; stroke?: number }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const I = {
  lock: 'M4.5 7.5V5.5a3.5 3.5 0 0 1 7 0v2M3.5 7.5h9v6h-9z',
  check: 'M3.5 8.5l3 3 6-6.5',
  spark: 'M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3M3.8 3.8l2 2M10.2 10.2l2 2M12.2 3.8l-2 2M5.8 10.2l-2 2',
  doc: 'M4 1.5h5.5L12.5 4.5v10h-8.5zM9.5 1.5v3h3M6 8h4.5M6 10.5h4.5',
  send: 'M2 8 14 2.5 10.5 14 7.5 9zM7.5 9 14 2.5',
  wa: 'M8 2a6 6 0 0 0-5.2 9l-.8 3 3.1-.8A6 6 0 1 0 8 2zM6 5.5c0 2.5 2 4.5 4.5 4.5l.8-1-1.5-.7-.6.6a3 3 0 0 1-1.6-1.6l.6-.6-.7-1.5z',
  mail: 'M2 4h12v8.5H2zM2 4.5l6 4.5 6-4.5',
  web: 'M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM2 8h12M8 2c1.8 1.7 2.6 3.7 2.6 6S9.8 12.3 8 14M8 2C6.2 3.7 5.4 5.7 5.4 8s.8 4.3 2.6 6',
  form: 'M3.5 2h9v12h-9zM5.5 5h5M5.5 8h5M5.5 11h3',
  sheet: 'M2.5 2.5h11v11h-11zM2.5 6.5h11M2.5 10h11M6.5 2.5v11',
  bell: 'M4 11V7.5a4 4 0 0 1 8 0V11l1.2 1.5H2.8zM6.5 13.5a1.6 1.6 0 0 0 3 0',
  eye: 'M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8zM8 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  heart: 'M8 13.5S2 10 2 6a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 4-6 7.5-6 7.5z',
  chat: 'M2.5 4.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v4.5a2 2 0 0 1-2 2H7l-3 2.5v-2.5a2 2 0 0 1-1.5-2z',
  share: 'M14 2 7 9M14 2l-4.5 12-2.5-5-5-2.5z',
};

/* ---------- 1. Build: websites and apps ---------- */

const SITES = [
  {
    url: 'fed3.ngo',
    desk: '/projects/fed3-home.webp',
    phone: '/projects/fed3-home-mobile.webp',
    name: { en: 'Fed3, digital privacy platform', ar: 'Fed3، منصة الخصوصية الرقمية' },
    stack: ['Next.js', 'Supabase', 'WebGL'],
    fact: { en: 'Arabic and English, live', ar: 'بالعربية والإنجليزية، على الإنترنت' },
  },
  {
    url: 'mutatawi.com',
    desk: '/projects/mutatawi-home.webp',
    phone: '/projects/mutatawi-home-mobile.webp',
    name: { en: 'Mutatawi, volunteering platform', ar: 'متطوع، منصة التطوع' },
    stack: ['Next.js', 'Firebase', 'Expo'],
    fact: { en: '148 commits, website and app', ar: '148 تعديلاً، موقع وتطبيق' },
  },
];

function BuildScene({ play, lang }: { play: boolean; lang: Language }) {
  const i = useStep(SITES.length, 4600, play);
  const site = SITES[i];
  return (
    <>
      {/* desktop browser */}
      <Rise play={play} delay={0.1} turn={-2} className="left-[-6px] top-[40px] w-[376px]">
        <Cut tear="card-a" className="p-[7px]">
          <div className="flex h-[26px] items-center gap-1.5 border-b border-ivory/10 px-2.5" dir="ltr">
            {[0, 1, 2].map((k) => (
              <span key={k} className="h-[7px] w-[7px] rounded-full bg-ivory/20" />
            ))}
            <span className="relative ms-2 flex h-[16px] flex-1 items-center gap-1 overflow-hidden rounded-full bg-ivory/[0.07] px-2 text-[9.5px] text-ink-2">
              <Icon d={I.lock} className="h-2.5 w-2.5 text-gold" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={site.url} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: 0.35 }}>
                  {site.url}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="flex items-center gap-1 rounded-full bg-rose/15 px-1.5 py-[2px] text-[8.5px] text-rose">
              <motion.span className="h-[5px] w-[5px] rounded-full bg-rose" animate={play ? { opacity: [1, 0.25, 1] } : undefined} transition={{ duration: 1.6, repeat: Infinity }} />
              Live
            </span>
          </div>
          <div className="relative h-[235px] overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.div
                key={site.desk}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <Image src={site.desk} alt="" fill sizes="380px" className="object-cover object-top" />
              </motion.div>
            </AnimatePresence>
          </div>
        </Cut>
      </Rise>

      {/* the same site on a phone */}
      <Rise play={play} delay={0.45} className="left-[332px] top-[150px] w-[132px]">
        <motion.div
          className="relative rounded-[26px] border-[5px] border-fibre bg-ink p-[5px] shadow-[0_18px_22px_rgba(15,5,8,0.5)]"
          animate={play ? { rotate: lang === 'ar' ? -3 : 3 } : undefined}
          transition={{ duration: 1, ease: EASE, delay: 0.5 }}
        >
          <div className="relative h-[262px] overflow-hidden rounded-[19px] bg-black">
            <AnimatePresence initial={false}>
              <motion.div key={site.phone} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
                <Image src={site.phone} alt="" fill sizes="130px" className="object-cover object-top" />
              </motion.div>
            </AnimatePresence>
            <span className="absolute left-1/2 top-[5px] h-[5px] w-[34px] -translate-x-1/2 rounded-full bg-black/80" />
          </div>
          <motion.span
            className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-leaf text-ink shadow-[0_0_0_4px_#fbf7ef,0_6px_8px_rgba(15,5,8,0.5)]"
            initial={{ scale: 2.4, opacity: 0, rotate: -30 }}
            animate={play ? { scale: 1, opacity: 1, rotate: 0 } : undefined}
            transition={{ duration: 0.28, ease: 'easeIn', delay: 1.2 }}
          >
            <Icon d={I.check} className="h-3.5 w-3.5" stroke={2.2} />
          </motion.span>
        </motion.div>
      </Rise>

      {/* project card */}
      <Rise play={play} delay={0.8} turn={1.4} className="left-[6px] top-[330px] w-[304px]">
        <Cut stock="ivory" tear="card-b" className="p-3">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={site.url} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35 }}>
              <p className="pe-[96px] text-[13px] font-medium text-ivory">{t(site.name, lang)}</p>
              <p className="mt-0.5 text-[11px] text-ink-3">{t(site.fact, lang)}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5" dir="ltr">
                {site.stack.map((s) => (
                  <span key={s} className="rounded-full border border-gold/35 px-2 py-[2px] text-[10px] text-gold">
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
          {/* language switch, tapped by the cursor each round */}
          <div className="absolute end-3 top-3">
            <LangSwitch play={play} />
          </div>
        </Cut>
      </Rise>
    </>
  );
}

function LangSwitch({ play }: { play: boolean }) {
  const ar = useStep(2, 2300, play, 0) === 1;
  return (
    <div className="relative flex h-[28px] w-[86px] items-center rounded-full bg-ink p-[3px] text-[10.5px]" dir="ltr">
      <motion.span className="absolute top-[3px] h-[20px] w-[39px] rounded-full bg-leaf" animate={{ left: ar ? 42 : 3 }} transition={{ duration: 0.45, ease: EASE }} />
      <span className={`relative z-10 w-1/2 text-center transition-colors ${ar ? 'text-fibre' : 'text-ink'}`}>EN</span>
      <span className={`relative z-10 w-1/2 text-center transition-colors ${ar ? 'text-ink' : 'text-fibre'}`}>ع</span>
      {play && (
        <motion.svg
          key={String(ar)}
          viewBox="0 0 16 16"
          className="absolute h-5 w-5 text-fibre drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]"
          initial={{ left: ar ? 20 : 62, top: 30, scale: 1 }}
          animate={{ left: ar ? 58 : 18, top: [30, 12, 12], scale: [1, 1, 0.82, 1] }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <path d="M3 2v11l3-3 2 4.5 1.8-.8-2-4.4H12z" fill="currentColor" stroke="#341d23" strokeWidth="1" strokeLinejoin="round" />
        </motion.svg>
      )}
    </div>
  );
}

/* ---------- 2. Automate: one inbox, AI drafts from your own documents ---------- */

const CONVOS: { ch: 'wa' | 'mail' | 'web'; who: L; msg: L; reply: L; source: string }[] = [
  {
    ch: 'wa',
    who: { en: 'Lina', ar: 'لينا' },
    msg: { en: 'Hi, are you open this Saturday?', ar: 'مرحبا، هل أنتم مفتوحون يوم السبت؟' },
    reply: { en: 'Yes, on Saturday we are open from 10 am to 4 pm.', ar: 'نعم، نحن مفتوحون يوم السبت من 10 صباحاً حتى 4 مساءً.' },
    source: 'opening-hours.pdf',
  },
  {
    ch: 'mail',
    who: { en: 'Omar', ar: 'عمر' },
    msg: { en: 'How can I volunteer with you?', ar: 'كيف أستطيع التطوع معكم؟' },
    reply: { en: 'Fill in the form on our website and the team will call you.', ar: 'عبّئ النموذج على موقعنا وسيتصل بك الفريق.' },
    source: 'volunteering.pdf',
  },
  {
    ch: 'web',
    who: { en: 'Website visitor', ar: 'زائر الموقع' },
    msg: { en: 'Is the workshop free?', ar: 'هل الورشة مجانية؟' },
    reply: { en: 'Yes, it is free. Seats are limited, so book early.', ar: 'نعم، مجانية. المقاعد محدودة، فاحجز مبكراً.' },
    source: 'workshops.pdf',
  },
];

const CH: Record<'wa' | 'mail' | 'web', { icon: string; name: L }> = {
  wa: { icon: I.wa, name: { en: 'WhatsApp', ar: 'واتساب' } },
  mail: { icon: I.mail, name: { en: 'Email', ar: 'البريد' } },
  web: { icon: I.web, name: { en: 'Website chat', ar: 'محادثة الموقع' } },
};

function AutomateScene({ play, lang }: { play: boolean; lang: Language }) {
  const i = useStep(CONVOS.length, 4800, play);
  const c = CONVOS[i];
  return (
    <>
      <Rise play={play} delay={0.1} turn={-1} className="left-[6px] top-[28px] w-[468px]">
        <Cut tear="card-c" className="p-[7px]">
          {/* title bar */}
          <div className="flex h-[30px] items-center gap-2 border-b border-ivory/10 px-3">
            <span className="flex h-[16px] w-[16px] items-center justify-center rounded-[4px] bg-leaf text-[9px] font-bold text-ink">O</span>
            <span className="text-[11px] text-ivory">Omini Desk</span>
            <span className="text-[10px] text-ink-3">{t({ en: 'Inbox', ar: 'صندوق الوارد' }, lang)}</span>
            <span className="ms-auto rounded-full bg-gold/12 px-2 py-[2px] text-[9px] text-gold">{t({ en: '3 channels, 1 inbox', ar: '3 قنوات، صندوق واحد' }, lang)}</span>
          </div>
          <div className="flex h-[262px]">
            {/* conversation list */}
            <div className="w-[176px] shrink-0 border-e border-ivory/10 p-1.5">
              {CONVOS.map((x, k) => {
                const on = k === i;
                const done = k < i;
                return (
                  <div
                    key={k}
                    className={`relative mb-1 rounded-[7px] border px-2 py-[7px] transition-colors duration-300 ${on ? 'border-gold/50 bg-gold/10' : 'border-transparent'}`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ${on ? 'bg-leaf text-ink' : 'bg-ivory/10 text-ink-2'}`}>
                        <Icon d={CH[x.ch].icon} className="h-[11px] w-[11px]" />
                      </span>
                      <span className="truncate text-[11px] font-medium text-ivory">{t(x.who, lang)}</span>
                      <span className="ms-auto shrink-0">
                        {done ? (
                          <Icon d={I.check} className="h-3 w-3 text-gold" stroke={2} />
                        ) : (
                          !on && <span className="block h-[6px] w-[6px] rounded-full bg-rose" />
                        )}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-[10px] text-ink-3">{t(x.msg, lang)}</p>
                  </div>
                );
              })}
              <p className="mt-2 px-2 text-[9.5px] leading-snug text-ink-3">
                {t({ en: 'WhatsApp, email and the website, all in one list', ar: 'واتساب والبريد والموقع، كلها في قائمة واحدة' }, lang)}
              </p>
            </div>

            {/* open conversation */}
            <div className="relative min-w-0 flex-1 p-3">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={i} className="flex h-full flex-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <div className="flex items-center gap-1.5 text-[10px] text-ink-3">
                    <Icon d={CH[c.ch].icon} className="h-3 w-3 text-gold" />
                    {t(CH[c.ch].name, lang)}
                  </div>
                  <motion.p
                    className="mt-2 max-w-[86%] self-start rounded-[10px] rounded-ss-[3px] bg-ivory/[0.08] px-2.5 py-1.5 text-[11.5px] leading-snug text-ivory"
                    initial={{ opacity: 0, y: 8 }}
                    animate={play ? { opacity: 1, y: 0 } : undefined}
                    transition={{ duration: 0.4, ease: EASE, delay: 0.2 }}
                  >
                    {t(c.msg, lang)}
                  </motion.p>

                  <motion.div
                    className="mt-auto rounded-[9px] border border-gold/40 bg-gold/[0.06] p-2.5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={play ? { opacity: 1, y: 0 } : undefined}
                    transition={{ duration: 0.45, ease: EASE, delay: 0.7 }}
                  >
                    <div className="flex items-center gap-1.5 text-[9.5px] text-gold">
                      <Icon d={I.spark} className="h-3 w-3" />
                      {t({ en: 'AI draft', ar: 'مسودة الذكاء الاصطناعي' }, lang)}
                    </div>
                    <p className="mt-1.5 min-h-[30px] text-[11.5px] leading-snug text-ivory">
                      {play && <Typing text={t(c.reply, lang)} delay={1} ms={1300} />}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <motion.span
                        className="flex items-center gap-1 rounded-full bg-ivory/[0.07] px-2 py-[2px] text-[9px] text-ink-2"
                        dir="ltr"
                        initial={{ opacity: 0 }}
                        animate={play ? { opacity: 1 } : undefined}
                        transition={{ delay: 2.4, duration: 0.3 }}
                      >
                        <Icon d={I.doc} className="h-2.5 w-2.5 text-gold" />
                        {c.source}
                      </motion.span>
                      <motion.span
                        className="ms-auto flex items-center gap-1 rounded-full bg-leaf px-2.5 py-[3px] text-[10px] font-medium text-ink"
                        initial={{ scale: 1 }}
                        animate={play ? { scale: [1, 1, 0.88, 1] } : undefined}
                        transition={{ delay: 2.9, duration: 0.4, times: [0, 0.3, 0.6, 1] }}
                      >
                        <Icon d={I.send} className="h-2.5 w-2.5" />
                        {t({ en: 'Send', ar: 'إرسال' }, lang)}
                      </motion.span>
                    </div>
                  </motion.div>
                  <motion.p
                    className="mt-1.5 flex items-center gap-1 self-end text-[9.5px] text-gold"
                    initial={{ opacity: 0 }}
                    animate={play ? { opacity: 1 } : undefined}
                    transition={{ delay: 3.3, duration: 0.3 }}
                  >
                    <Icon d={I.check} className="h-3 w-3" stroke={2} />
                    {t({ en: 'Sent, checked by a person', ar: 'أُرسل بعد مراجعة موظف' }, lang)}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Cut>
      </Rise>

      {/* an automation that moves data between tools */}
      <Rise play={play} delay={0.6} className="left-[6px] top-[352px] w-[468px]">
        <p className="mb-3 text-[11px] font-medium text-ink">{t({ en: 'An automation, running on its own', ar: 'أتمتة تعمل وحدها' }, lang)}</p>
        <Flow play={play} lang={lang} />
      </Rise>
    </>
  );
}

function Typing({ text, delay, ms }: { text: string; delay: number; ms: number }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) return;
    let tick = 0;
    const start = window.setTimeout(() => {
      tick = window.setInterval(() => {
        setN((v) => {
          if (v >= text.length) {
            window.clearInterval(tick);
            return v;
          }
          return v + 1;
        });
      }, Math.max(12, ms / text.length));
    }, delay * 1000);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(tick);
    };
  }, [text, delay, ms, reduce]);
  const shown = reduce ? text.length : n;
  return (
    <>
      {text.slice(0, shown)}
      {shown < text.length && <span className="ms-[1px] inline-block h-[11px] w-[1.5px] translate-y-[2px] animate-pulse bg-leaf" />}
    </>
  );
}

function Flow({ play, lang }: { play: boolean; lang: Language }) {
  const loop = useLoop(play);
  const nodes: { icon: string; name: L; sub: L }[] = [
    { icon: I.form, name: { en: 'Form sent', ar: 'نموذج جديد' }, sub: { en: 'on the website', ar: 'من الموقع' } },
    { icon: I.sheet, name: { en: 'Saved to a sheet', ar: 'يُحفظ في جدول' }, sub: { en: 'one row per person', ar: 'سطر لكل شخص' } },
    { icon: I.bell, name: { en: 'Team alerted', ar: 'تنبيه للفريق' }, sub: { en: 'in their group chat', ar: 'في مجموعة الفريق' } },
  ];
  return (
    <div className="relative mt-2 flex items-center justify-between">
      {/* a run of punched tape carries the record from tool to tool */}
      <motion.div
        className="absolute inset-x-[-14px] top-1/2 -mt-[22px] origin-left rtl:origin-right"
        initial={{ scaleX: 0 }}
        animate={play ? { scaleX: 1 } : undefined}
        transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
      >
        <Tape id="flow" stock="velvet" hole="#eee7df" />
      </motion.div>
      {loop && (
        <motion.span
          className="absolute top-1/2 z-20 -mt-[15px] h-[30px] w-[24px] bg-fibre shadow-[0_4px_5px_rgba(15,5,8,0.5)]"
          initial={{ left: lang === 'ar' ? 394 : 70, opacity: 0 }}
          animate={{ left: lang === 'ar' ? [394, 70] : [50, 394], opacity: [0, 1, 1, 0], rotate: [-8, 6, -4, 8] }}
          transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.6, ease: 'easeInOut', delay: 1.6 }}
        />
      )}
      {nodes.map((n, k) => (
        <motion.div
          key={k}
          className="relative z-10 w-[140px]"
          initial={{ opacity: 0, scale: 1.5, rotate: -10 }}
          animate={play ? { opacity: 1, scale: 1, rotate: [-1.5, 1.2, -0.8][k] } : undefined}
          transition={{ duration: 0.35, ease: 'easeIn', delay: 1 + k * 0.18 }}
        >
          <Cut stock="ivory" tear={k % 2 ? 'card-a' : 'card-c'} className="flex items-center gap-2 px-2.5 py-2.5">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf text-ink">
            <Icon d={n.icon} className="h-3.5 w-3.5" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[10.5px] text-ivory">{t(n.name, lang)}</span>
            <span className="block truncate text-[9px] text-ink-3">{t(n.sub, lang)}</span>
          </span>
          </Cut>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- 3. Explain: motion video ---------- */

const REELS: { img: string; handle: string; views?: string }[] = [
  { img: '/motion/binary-search-cover.png', handle: '@a.abuzaid06' },
  { img: '/motion/fed3-reel2-cover.jpg', handle: '@fed3.ngo', views: '1,078' },
  { img: '/motion/it-after-ai-cover.png', handle: '@a.abuzaid06' },
];

const REEL_MS = 4500;
const WORDS = [30, 22, 38, 18, 26, 34, 20, 28, 24, 32];
const WAVE = Array.from({ length: 46 }, (_, k) => Math.round((3 + Math.abs(Math.sin(k * 1.7) * 7 + Math.sin(k * 0.6) * 4)) * 1.1));

function MotionScene({ play, lang }: { play: boolean; lang: Language }) {
  const r = useStep(REELS.length, REEL_MS, play, 1);
  const reel = REELS[r];
  const word = useStep(WORDS.length, REEL_MS / WORDS.length, play, 3);
  return (
    <>
      {/* the reel on a phone */}
      <Rise play={play} delay={0.15} className="left-[24px] top-[22px] w-[204px]">
        <motion.div
          className="relative rounded-[32px] border-[6px] border-fibre bg-ink p-[6px] shadow-[0_18px_22px_rgba(15,5,8,0.5)]"
          animate={play ? { rotate: lang === 'ar' ? 3 : -3 } : undefined}
          transition={{ duration: 1, ease: EASE, delay: 0.4 }}
        >
          <div className="relative h-[340px] overflow-hidden rounded-[24px] bg-black">
            <AnimatePresence initial={false}>
              <motion.div key={reel.img} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                <motion.div className="absolute inset-0" initial={{ scale: 1 }} animate={play ? { scale: 1.07 } : undefined} transition={{ duration: REEL_MS / 1000 + 0.6, ease: 'linear' }}>
                  <Image src={reel.img} alt="" fill sizes="200px" className="object-cover" />
                </motion.div>
              </motion.div>
            </AnimatePresence>
            {/* story-style progress */}
            <div className="absolute inset-x-2.5 top-2.5 flex gap-1">
              {REELS.map((_, k) => (
                <span key={k} className="h-[2.5px] flex-1 overflow-hidden rounded-full bg-ivory/30">
                  {k < r && <span className="block h-full w-full bg-ivory" />}
                  {k === r && play && (
                    <motion.span key={`p-${r}`} className="block h-full bg-ivory" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: REEL_MS / 1000, ease: 'linear' }} />
                  )}
                </span>
              ))}
            </div>
            {/* side actions */}
            <div className="absolute bottom-14 end-2 flex flex-col items-center gap-3 text-ivory">
              {[I.heart, I.chat, I.share].map((d, k) => (
                <Icon key={k} d={d} className="h-[18px] w-[18px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]" stroke={1.6} />
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-3 pt-10">
              <p className="text-[11px] font-semibold text-ivory" dir="ltr">
                {reel.handle}
              </p>
              <AnimatePresence mode="wait" initial={false}>
                {reel.views ? (
                  <motion.p key="v" className="mt-1 flex items-center gap-1 text-[10px] text-gold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Icon d={I.eye} className="h-3 w-3" />
                    {t({ en: `${reel.views} views`, ar: `${reel.views} مشاهدة` }, lang)}
                  </motion.p>
                ) : (
                  <motion.p key="n" className="mt-1 text-[10px] text-ivory/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    {t({ en: 'Original audio', ar: 'صوت أصلي' }, lang)}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </Rise>

      {/* the edit behind it */}
      <Rise play={play} delay={0.55} turn={1.6} className="left-[246px] top-[96px] w-[228px]">
        <Cut tear="card-b" className="p-[7px]">
          <div className="flex h-[26px] items-center gap-2 border-b border-ivory/10 px-2.5 text-[10px]">
            <span className="text-ivory">{t({ en: 'Timeline', ar: 'الخط الزمني' }, lang)}</span>
            <span className="tnum ms-auto text-ink-3" dir="ltr">
              1080 × 1920, 30 fps
            </span>
          </div>
          <div className="relative space-y-[6px] p-2.5 ps-[62px]">
            {/* playhead */}
            {play && (
              <motion.span
                key={`ph-${r}`}
                className="absolute bottom-1 top-1 z-10 w-[1.5px] bg-rose"
                style={{ insetInlineStart: 62 }}
                initial={{ x: 0 }}
                animate={{ x: lang === 'ar' ? -150 : 150 }}
                transition={{ duration: REEL_MS / 1000, ease: 'linear' }}
              >
                <span className="absolute -top-0.5 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-rose" />
              </motion.span>
            )}
            <Track label={{ en: 'Video', ar: 'فيديو' }} lang={lang}>
              {[52, 58, 40].map((w, k) => (
                <span key={k} className={`h-full rounded-[3px] ${k === r ? 'bg-gold/70' : 'bg-gold/25'}`} style={{ width: w }} />
              ))}
            </Track>
            <Track label={{ en: 'Captions', ar: 'كابشن' }} lang={lang}>
              {WORDS.map((w, k) => (
                <span key={k} className={`h-[60%] rounded-[2px] transition-colors duration-150 ${k === word ? 'bg-leaf' : 'bg-ivory/20'}`} style={{ width: w * 0.42 }} />
              ))}
            </Track>
            <Track label={{ en: 'Voice', ar: 'الصوت' }} lang={lang}>
              <span className="flex h-full items-center gap-[1.4px]">
                {WAVE.map((h, k) => (
                  <span key={k} className="w-[1.8px] rounded-full bg-rose/70" style={{ height: h }} />
                ))}
              </span>
            </Track>
            <Track label={{ en: 'Sound', ar: 'مؤثرات' }} lang={lang}>
              {[8, 46, 30, 36].map((gap, k) => (
                <span key={k} className="h-[9px] w-[9px] shrink-0 rotate-45 rounded-[2px] bg-rose/70" style={{ marginInlineStart: gap }} />
              ))}
            </Track>
          </div>
        </Cut>
      </Rise>

      {/* what makes it watchable */}
      <Rise play={play} delay={0.9} className="left-[246px] top-[288px] w-[228px]">
        <div className="space-y-1.5">
          {[
            { en: 'A hook in the first second', ar: 'هوك من الثانية الأولى' },
            { en: 'Captions timed word by word', ar: 'كابشن متزامن كلمة بكلمة' },
            { en: 'Voice cleaned, sound designed', ar: 'صوت نظيف ومؤثرات مدروسة' },
          ].map((x, k) => (
            <motion.p
              key={k}
              className="on-ivory stock-ivory torn tear-chip-a flex items-center gap-2 px-3 py-[8px] text-[11px]"
              initial={{ opacity: 0, x: lang === 'ar' ? -60 : 60, rotate: 6 }}
              animate={play ? { opacity: 1, x: 0, rotate: [-1, 0.8, -0.6][k] } : undefined}
              transition={{ duration: 0.5, ease: EASE, delay: 1.1 + k * 0.15 }}
            >
              <Icon d={I.check} className="h-3 w-3 shrink-0 text-gold" stroke={2} />
              {t(x, lang)}
            </motion.p>
          ))}
        </div>
      </Rise>

      <Rise play={play} delay={1.2} className="left-[246px] top-[420px] w-[228px]">
        <div className="flex flex-wrap gap-1.5" dir="ltr">
          {['Remotion', 'FFmpeg', 'WhisperX'].map((s) => (
            <span key={s} className="stock-velvet torn tear-chip-b px-2.5 py-[5px] text-[10px] text-leaf">
              {s}
            </span>
          ))}
        </div>
      </Rise>
    </>
  );
}

function Track({ label, lang, children }: { label: L; lang: Language; children: React.ReactNode }) {
  return (
    <div className="relative flex h-[20px] items-center gap-[3px]">
      <span className="absolute -start-[54px] w-[48px] truncate text-[9px] text-ink-3">{t(label, lang)}</span>
      {children}
    </div>
  );
}

/* ---------- 4. Fix: IT support and a private cloud ---------- */

const TICKETS: L[] = [
  { en: 'Laptop can’t join the Wi-Fi', ar: 'لابتوب لا يتصل بالشبكة' },
  { en: 'Shared folder not syncing', ar: 'مجلد مشترك لا يتزامن' },
  { en: 'Account for a new colleague', ar: 'حساب لزميل جديد' },
  { en: 'Weekly backup check', ar: 'فحص النسخة الاحتياطية' },
];

function InfraScene({ play, lang }: { play: boolean; lang: Language }) {
  const s = useStep(TICKETS.length + 1, 1500, play, TICKETS.length);
  return (
    <>
      {/* the support desk */}
      <Rise play={play} delay={0.1} turn={-1.6} className="left-[-4px] top-[24px] w-[282px]">
        <Cut tear="card-a" className="p-[7px]">
          <div className="flex h-[28px] items-center gap-2 border-b border-ivory/10 px-3 text-[10.5px]">
            <span className="text-ivory">{t({ en: 'IT desk', ar: 'مكتب الدعم الفني' }, lang)}</span>
            <span className="text-ink-3">{t({ en: 'today', ar: 'اليوم' }, lang)}</span>
            <span className="tnum ms-auto text-gold">
              {Math.min(s, TICKETS.length)}/{TICKETS.length} {t({ en: 'fixed', ar: 'تم حلّها' }, lang)}
            </span>
          </div>
          <ul className="p-1.5">
            {TICKETS.map((x, k) => {
              const fixed = k < s;
              const now = k === s;
              return (
                <li key={k} className={`flex items-center gap-2 rounded-[6px] px-2 py-[8px] transition-colors duration-300 ${now ? 'bg-ivory/[0.05]' : ''}`}>
                  <span className={`h-[7px] w-[7px] shrink-0 rounded-full transition-colors duration-300 ${fixed ? 'bg-leaf' : 'bg-rose'}`} />
                  <span className={`min-w-0 flex-1 truncate text-[11px] transition-colors duration-300 ${fixed ? 'text-ink-2' : 'text-ivory'}`}>{t(x, lang)}</span>
                  <span
                    className={`shrink-0 rounded-full px-1.5 py-[1px] text-[9px] transition-colors duration-300 ${fixed ? 'bg-gold/15 text-gold' : 'bg-rose/15 text-rose'}`}
                  >
                    {fixed ? t({ en: 'Fixed', ar: 'تم' }, lang) : t({ en: 'Open', ar: 'مفتوح' }, lang)}
                  </span>
                  <span className={`shrink-0 transition-opacity duration-300 ${fixed ? 'opacity-100' : 'opacity-0'}`}>
                    <Icon d={I.doc} className="h-3 w-3 text-gold/80" />
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="flex items-center gap-1.5 border-t border-ivory/10 px-3 py-2 text-[9.5px] text-ink-3">
            <Icon d={I.doc} className="h-3 w-3 text-gold/80" />
            {t({ en: 'Every fix is written down for the team', ar: 'كل حل يُوثّق للفريق' }, lang)}
          </p>
        </Cut>
      </Rise>

      {/* the cloud's settings */}
      <Rise play={play} delay={0.35} turn={2.2} className="left-[300px] top-[40px] w-[170px]">
        <Cut stock="ivory" tear="card-b" className="p-3">
          <p className="flex items-center gap-1.5 text-[11px] text-ivory">
            <Icon d={I.lock} className="h-3.5 w-3.5 text-gold" />
            {t({ en: 'Your own cloud', ar: 'سحابتك الخاصة' }, lang)}
          </p>
          <p className="mt-1 text-[9.5px] leading-snug text-ink-3">{t({ en: 'Files stay on hardware you own', ar: 'الملفات تبقى على أجهزة تملكها' }, lang)}</p>
          <div className="mt-2.5 space-y-2">
            {[
              { en: 'Sync', ar: 'المزامنة' },
              { en: 'Backups', ar: 'النسخ الاحتياطي' },
              { en: 'Team accounts', ar: 'حسابات الفريق' },
            ].map((x, k) => (
              <div key={k} className="flex items-center justify-between text-[10px] text-ink-2">
                {t(x, lang)}
                <motion.span
                  className="relative h-[14px] w-[24px] rounded-full"
                  dir="ltr"
                  initial={{ backgroundColor: 'rgba(52,29,35,0.25)' }}
                  animate={play ? { backgroundColor: '#cfa769' } : undefined}
                  transition={{ duration: 0.35, delay: 1.2 + k * 0.25 }}
                >
                  <motion.span
                    className="absolute top-[2px] h-[10px] w-[10px] rounded-full"
                    initial={{ left: 2, backgroundColor: '#eee7df' }}
                    animate={play ? { left: 12, backgroundColor: '#341d23' } : undefined}
                    transition={{ duration: 0.35, ease: EASE, delay: 1.2 + k * 0.25 }}
                  />
                </motion.span>
              </div>
            ))}
          </div>
        </Cut>
      </Rise>

      <Network play={play} lang={lang} />
    </>
  );
}

const LAPTOPS = [
  { x: 22, y: 286 },
  { x: 40, y: 392 },
  { x: 172, y: 404 },
];
const SERVER = { x: 300, y: 262, w: 164, h: 116 };

function Network({ play, lang }: { play: boolean; lang: Language }) {
  const loop = useLoop(play);
  const paths = LAPTOPS.map(({ x, y }) => {
    const sx = x + 76;
    const sy = y + 22;
    const ex = SERVER.x;
    const ey = SERVER.y + SERVER.h / 2;
    const mx = (sx + ex) / 2;
    return `M ${sx} ${sy} C ${mx} ${sy}, ${mx} ${ey}, ${ex} ${ey}`;
  });
  return (
    <>
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${SIZE} ${SIZE}`}>
        {paths.map((d, k) => (
          <motion.path
            key={k}
            d={d}
            fill="none"
            stroke="#341d23"
            strokeWidth="2"
            strokeDasharray="5 5"
            initial={{ opacity: 0 }}
            animate={play ? { opacity: 0.8 } : undefined}
            transition={{ duration: 0.4, delay: 0.9 + k * 0.15 }}
          />
        ))}
      </svg>
      {loop &&
        paths.map((d, k) => (
          <motion.span
            key={`f-${k}`}
            className="absolute left-0 top-0 flex h-[20px] w-[16px] items-center justify-center bg-fibre shadow-[0_3px_4px_rgba(15,5,8,0.5)]"
            style={{ offsetPath: `path("${d}")`, offsetRotate: '0deg' }}
            initial={{ offsetDistance: '0%', opacity: 0 }}
            animate={{ offsetDistance: '100%', opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity, repeatDelay: 1.4, delay: 1.8 + k * 0.7 }}
          />
        ))}

      {LAPTOPS.map((p, k) => (
        <Rise key={k} play={play} delay={0.6 + k * 0.12} style={{ left: p.x, top: p.y }}>
          <Laptop />
        </Rise>
      ))}

      {/* a small server, the kind already sitting in an office */}
      <Rise play={play} delay={0.5} style={{ left: SERVER.x, top: SERVER.y, width: SERVER.w }}>
        <Cut tear="card-c" className="p-3" style={{ height: SERVER.h }}>
          <div className="flex items-center justify-between" dir="ltr">
            <span className="text-[10.5px] font-medium text-ivory">Nextcloud</span>
            <span className="flex gap-1">
              {[0, 1, 2].map((k) => (
                <motion.span
                  key={k}
                  className={`h-[5px] w-[5px] rounded-full ${k === 2 ? 'bg-rose' : 'bg-leaf'}`}
                  animate={play ? { opacity: [1, 0.2, 1] } : undefined}
                  transition={{ duration: 0.9 + k * 0.35, repeat: Infinity }}
                />
              ))}
            </span>
          </div>
          <p className="mt-0.5 text-[9px] text-ink-3">{t({ en: 'on the office’s own machine', ar: 'على جهاز المكتب نفسه' }, lang)}</p>
          <div className="mt-2 space-y-[5px]">
            {[0, 1, 2].map((k) => (
              <div key={k} className="flex h-[10px] items-center gap-1.5 rounded-[2px] bg-black/40 px-1.5" dir="ltr">
                <span className="h-[3px] w-[3px] rounded-full bg-gold/80" />
                <span className="h-[2px] flex-1 rounded-full bg-ivory/10" />
              </div>
            ))}
          </div>
        </Cut>
      </Rise>
    </>
  );
}

function Laptop() {
  return (
    <div className="w-[76px]">
      <div className="h-[44px] rounded-t-[6px] border-[3px] border-fibre bg-ink p-[3px] shadow-[0_6px_8px_rgba(15,5,8,0.4)]">
        <div className="h-full rounded-[2px] stock-velvet">
          <div className="flex gap-[3px] p-[4px]">
            <span className="h-[5px] w-[5px] rounded-[1px] bg-gold/70" />
            <span className="h-[5px] flex-1 rounded-[1px] bg-fibre/40" />
          </div>
        </div>
      </div>
      <div className="-mx-[6px] h-[7px] rounded-b-[4px] bg-fibre shadow-[0_5px_6px_rgba(15,5,8,0.35)]" />
    </div>
  );
}
