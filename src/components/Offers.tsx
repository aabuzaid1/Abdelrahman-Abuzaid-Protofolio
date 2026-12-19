'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import type { Language } from '@/lib/content';
import { scrollToY } from './motion/SmoothScroll';
import { getText } from '@/lib/content';
import { offers, offersIntro } from '@/lib/story';
import OfferArt from './OfferArt';
import { EASE, MaskWords, useIsDesktop } from './motion/primitives';
import { Paper, Ripped, hash } from './paper/Paper';

type OfferT = (typeof offers)[number];

/**
 * Motion: a pinned scene. Scrolling swaps one verb at a time, slot-machine style,
 * while a working scene from a real project plays beside it. A clickable index on top
 * lets a hurried reader jump straight to the problem that sounds like theirs.
 */
export default function Offers() {
  const { language } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const desk = useIsDesktop();

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const i = Math.min(offers.length - 1, Math.max(0, Math.floor(p * offers.length * 0.999)));
    if (i !== active) {
      setDir(i > active ? 1 : -1);
      setActive(i);
    }
  });

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const run = el.offsetHeight - window.innerHeight;
    scrollToY(top + run * ((i + 0.15) / offers.length));
  };

  const offer = offers[active];

  return (
    <section
      id="offers"
      ref={ref}
      data-light=""
      className="ripped on-ivory z-10 md:h-[420vh]"
    >
      <Ripped stock="ivory" />
      {/* Desktop: pinned scene */}
      {desk !== false && (
      <div className="sticky top-0 hidden h-[100svh] overflow-hidden md:block">
        <div className="wrap flex h-full flex-col pt-24 pb-10 lg:pt-28">
          <div className="flex items-end justify-between gap-10">
            <div>
              <MaskWords as="h2" text={getText(offersIntro.title, language)} key={`t-${language}`} className="display text-[clamp(2rem,3.2vw,3.1rem)] text-ivory" />
              <p className="mt-3 max-w-[52ch] text-ink-2">{getText(offersIntro.body, language)}</p>
            </div>
          </div>

          {/* Index: always visible, doubles as progress */}
          <div className="mt-8 grid grid-cols-4 gap-4 lg:gap-6">
            {offers.map((o, i) => (
              <IndexTab key={o.kind} p={scrollYProgress} i={i} count={offers.length} on={i === active} label={getText(o.title, language)} onClick={() => jump(i)} />
            ))}
          </div>

          <div className="mt-[clamp(1rem,4vh,3rem)] grid min-h-0 flex-1 grid-cols-12 gap-x-6">
            <div className="col-span-7 flex min-h-0 flex-col">
              {/* Slot word */}
              <div className="relative h-[clamp(4.5rem,8.6vw,8.4rem)] shrink-0 overflow-hidden rtl:h-[clamp(5.6rem,10vw,9.6rem)]">
                <AnimatePresence initial={false} custom={dir} mode="popLayout">
                  <motion.div
                    key={`${active}-${language}`}
                    custom={dir}
                    variants={{
                      enter: (d: number) => ({ y: d > 0 ? '100%' : '-100%' }),
                      center: { y: '0%' },
                      exit: (d: number) => ({ y: d > 0 ? '-100%' : '100%' }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.9, ease: EASE }}
                    className="display absolute inset-0 text-ivory text-[clamp(4.2rem,8.4vw,8.2rem)] leading-none rtl:text-[clamp(3.6rem,7vw,6.8rem)] rtl:leading-[1.35]"
                  >
                    {getText(offer.word, language)}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="relative mt-[clamp(0.75rem,2.5vh,1.75rem)] min-h-0 flex-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={`${active}-${language}`} initial="hide" animate="show" exit="out" variants={{ out: { opacity: 0, transition: { duration: 0.2 } } }}>
                    <OfferBody offer={offer} language={language} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="col-span-5 flex items-center justify-center">
              <div className="relative aspect-square w-full max-w-[min(520px,56svh)]">
                <AnimatePresence mode="wait">
                  <motion.div key={offer.kind} className="absolute inset-0" exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}>
                    <OfferArt kind={offer.kind} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Mobile: the same story as a list, each drawing plays when it arrives */}
      {desk !== true && (
      <div className="wrap py-24 md:hidden">
        <h2 className="display text-[2.25rem] text-ivory">{getText(offersIntro.title, language)}</h2>
        <p className="mt-3 text-ink-2">{getText(offersIntro.body, language)}</p>
        <ol className="mt-14 space-y-24">
          {offers.map((o) => (
            <MobileOffer key={o.kind} offer={o} language={language} />
          ))}
        </ol>
      </div>
      )}
    </section>
  );
}

const rise = {
  hide: { opacity: 0, y: 10 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.12 + i * 0.07 } }),
};

function OfferBody({ offer, language }: { offer: OfferT; language: Language }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-y-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-x-10">
      <div>
        <motion.p variants={rise} custom={0} className="text-[14px] text-gold/80">{getText(offersIntro.needLabel, language)}</motion.p>
        <motion.p variants={rise} custom={1} className="mt-2 max-w-[40ch] text-[clamp(1.05rem,1.35vw,1.3rem)] leading-[1.5] text-ivory">
          {getText(offer.need, language)}
        </motion.p>
        <div className="mt-5">
          <motion.p variants={rise} custom={4} className="text-[14px] text-ink-3">{getText(offersIntro.proofLabel, language)}</motion.p>
          <ul className="mt-3 flex flex-wrap items-end gap-2.5">
            {offer.proof.map((pr, i) => (
              <motion.li key={pr.label} variants={deal} custom={i}>
                <a href={pr.href} target="_blank" rel="noreferrer" className="group block" data-cursor={pr.label}>
                  <span
                    className="block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-1.5 group-hover:rotate-0!"
                    style={{ transform: `rotate(${(hash(i + offer.kind.length) - 0.5) * 7}deg)` }}
                  >
                    <Paper tear={i % 2 ? 'card-a' : 'card-c'} className="p-1.5">
                      <span className={`relative block overflow-hidden ${pr.tall ? 'aspect-[9/16] h-[clamp(84px,13svh,116px)]' : 'aspect-[16/10] h-[clamp(54px,9svh,78px)]'}`}>
                        {pr.img ? <Image src={pr.img} alt="" fill sizes="180px" className="object-cover object-top" /> : <ChatThumb />}
                      </span>
                    </Paper>
                  </span>
                  <span className="mt-2 block text-[13px] text-ivory">
                    {pr.label}
                    {pr.note && <span className="block text-[12px] text-rose">{getText(pr.note, language)}</span>}
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      <div>
        <motion.p variants={rise} custom={1} className="text-[14px] text-gold/80">{getText(offersIntro.getLabel, language)}</motion.p>
        <ul className="mt-2 border-t border-rule">
          {offer.get.map((g, i) => (
            <motion.li key={i} variants={rise} custom={2 + i} className="flex gap-3 border-b border-rule py-2.5 text-[15px] leading-snug text-ink-2">
              <Tick />
              <span>{getText(g, language)}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const deal = {
  hide: (i: number) => ({ opacity: 0, y: 24, rotate: i % 2 ? 6 : -6 }),
  show: (i: number) => ({ opacity: 1, y: 0, rotate: 0, transition: { duration: 0.8, ease: EASE, delay: 0.35 + i * 0.12 } }),
};

/** A tiny drawn inbox for projects that have no public screenshot. */
function ChatThumb() {
  return (
    <span className="absolute inset-0 flex flex-col justify-center gap-1.5 stock-velvet px-2.5" aria-hidden="true">
      {[0.8, 0.55, 0.7].map((w, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${i === 1 ? 'bg-leaf' : 'bg-fibre/60'}`} />
          <span className="h-1.5 rounded-full bg-fibre/50" style={{ width: `${w * 100}%` }} />
        </span>
      ))}
    </span>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 16 16" className="mt-[3px] h-4 w-4 shrink-0 text-gold" aria-hidden="true">
      <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IndexTab({ p, i, count, on, label, onClick }: { p: MotionValue<number>; i: number; count: number; on: boolean; label: string; onClick: () => void }) {
  const fill = useTransform(p, [i / count, (i + 1) / count], [0, 1], { clamp: true });
  return (
    <button type="button" onClick={onClick} aria-current={on ? 'true' : undefined} className="group text-start focus-visible:outline-none">
      {/* A strip of gold paper is laid along the tab as its offer plays */}
      <div className="relative h-[7px] w-full bg-ivory/12">
        <motion.div className="stock-gold absolute inset-0 origin-left shadow-[0_2px_3px_rgba(15,5,8,0.35)] rtl:origin-right" style={{ scaleX: fill }} />
      </div>
      <span className={`mt-3 flex gap-2 text-[14px] transition-colors duration-500 group-focus-visible:underline ${on ? 'font-semibold text-ivory' : 'text-ink-3 group-hover:text-ivory'}`}>
        <span className="tnum">{i + 1}</span>
        <span>{label}</span>
      </span>
    </button>
  );
}

function MobileOffer({ offer, language }: { offer: OfferT; language: Language }) {
  const ref = useRef<HTMLLIElement>(null);
  const [seen, setSeen] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'start 40%'] });
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => v > 0.2 && !seen && setSeen(true));
  // Scrubbed with the finger: the drawing turns and settles, the verb slides in from the edge
  const artScale = useTransform(pass, [0, 0.35, 0.8], [0.82, 1, 0.94]);
  const artRotate = useTransform(pass, [0, 0.35, 1], [-8, 0, 4]);
  const wordX = useTransform(pass, [0, 0.4], [language === 'ar' ? '-30%' : '30%', '0%']);
  const wordO = useTransform(pass, [0.05, 0.3], [0, 1]);

  return (
    <li ref={ref}>
      <motion.div style={{ scale: artScale, rotate: artRotate }} className="mx-auto aspect-square w-full max-w-[420px]">
        <OfferArt kind={offer.kind} play={seen} />
      </motion.div>
      <div className="mt-6 overflow-hidden">
        <motion.p style={{ x: wordX, opacity: wordO }} className="display text-[3.25rem] leading-none text-ivory rtl:leading-[1.4]">
          {getText(offer.word, language)}
        </motion.p>
      </div>
      <h3 className="mt-3 text-[1.2rem] font-medium text-ivory">{getText(offer.title, language)}</h3>
      <motion.div initial="hide" animate={seen ? 'show' : 'hide'} className="mt-5">
        <OfferBody offer={offer} language={language} />
      </motion.div>
    </li>
  );
}
