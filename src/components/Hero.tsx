'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { common, getText } from '@/lib/content';
import { hero } from '@/lib/story';
import { EASE, Magnetic, MaskWords } from './motion/primitives';
import { scrollToId } from './motion/SmoothScroll';
import Badge from './Badge';

/**
 * The one orchestrated load moment of the page.
 * The section is sticky: the next section slides over it while it recedes.
 */
export default function Hero() {
  const { language } = useLanguage();
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 120);
    return () => window.clearTimeout(t);
  }, []);

  // Progress through the first screen of scrolling, 0..1
  const vh = () => (typeof window === 'undefined' ? 900 : window.innerHeight);
  const scale = useTransform(scrollY, (y) => 1 - 0.08 * Math.min(1, y / vh()));
  const lift = useTransform(scrollY, (y) => -60 * Math.min(1, y / vh()));
  const dim = useTransform(scrollY, (y) => 0.65 * Math.min(1, y / (vh() * 0.9)));

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    animate: ready || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section id="top" className="relative top-0 min-h-[100svh] overflow-hidden md:sticky md:h-[100svh] md:min-h-[640px]">
      <motion.div
        className="relative h-full origin-top"
        style={reduce ? undefined : { scale, y: lift }}
      >
        <div className="wrap grid h-full grid-cols-12 items-end gap-x-6 pb-[clamp(2rem,6vh,4.5rem)] pt-28">
          {/* Portrait: a staff badge hanging from a lanyard, draggable */}
          <div className="relative col-span-12 row-start-1 -mt-28 h-[min(128vw,520px)] md:absolute md:inset-y-0 md:end-[var(--pad)] md:mt-0 md:h-auto md:w-[min(34vw,460px)]">
            <Badge />
          </div>

          {/* Words */}
          <div className="col-span-12 md:col-span-8 md:row-start-1 md:self-end">
            <motion.h1 {...fade(0.35)} className="mb-6 text-[15px] text-ink-2">
              {getText(common.name, language)}
              <span className="text-ink-3"> / {getText(hero.place, language)}</span>
            </motion.h1>

            <MaskWords
              key={language}
              as="p"
              text={getText(hero.headline, language)}
              play={ready}
              delay={0.45}
              stagger={0.05}
              className="display max-w-[16ch] text-[clamp(2.6rem,6.6vw,6.75rem)] text-ivory"
            />

            <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,44ch)_auto] lg:items-end lg:gap-14">
              <motion.p {...fade(1.05)} className="text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed text-ink-2">
                {getText(hero.intro, language)}
              </motion.p>

              <motion.div {...fade(1.2)} className="flex flex-wrap items-center gap-6">
                <Magnetic>
                  <button
                    onClick={() => scrollToId('work')}
                    className="h-14 rounded-full bg-gold px-8 text-[15px] font-medium text-plum transition-colors hover:bg-ivory"
                  >
                    {getText(hero.seeWork, language)}
                  </button>
                </Magnetic>
                <button
                  onClick={() => scrollToId('contact')}
                  className="ink-link text-[15px] text-ivory"
                >
                  {getText(hero.talk, language)}
                </button>
              </motion.div>
            </div>

            <motion.div
              {...fade(1.4)}
              className="mt-12 flex flex-wrap gap-x-10 gap-y-2 border-t border-rule pt-5 text-[13px] text-ink-3"
            >
              <span>{getText(hero.study, language)}</span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                {getText(hero.available, language)}
              </span>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Recedes into shadow as the next section covers it */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-plum"
        style={{ opacity: reduce ? 0 : dim }}
      />
    </section>
  );
}
