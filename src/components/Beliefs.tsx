'use client';

import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { getText } from '@/lib/content';
import { beliefs, tools } from '@/lib/story';
import { useOnScreen } from './motion/primitives';

/**
 * Motion: sentences are read into existence. Each word brightens
 * exactly as far as you have scrolled through it.
 * Below, the tool belt drifts and speeds up with your scroll.
 */
export default function Beliefs() {
  const { language } = useLanguage();

  return (
    <section className="relative bg-velvet py-32 md:py-48" aria-label={language === 'ar' ? 'ما أؤمن به' : 'What I believe'}>
      <div className="wrap space-y-20 md:space-y-32">
        {beliefs.map((b, i) => (
          <Sentence key={`${i}-${language}`} text={getText(b, language)} align={i % 2 ? 'end' : 'start'} />
        ))}
      </div>
      <div className="mt-32 space-y-4 md:mt-48" dir="ltr">
        <Belt items={tools[0]} base={-1} />
        <Belt items={tools[1]} base={1} />
      </div>
    </section>
  );
}

function Sentence({ text, align }: { text: string; align: 'start' | 'end' }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = text.split(' ');

  return (
    <p
      ref={ref}
      className={`display max-w-[22ch] text-[clamp(2.2rem,5vw,5.2rem)] text-ivory ${align === 'end' ? 'ms-auto text-end' : ''}`}
      aria-label={text}
    >
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}

function Word({ p, range, children }: { p: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(p, range, [0.16, 1]);
  return (
    <motion.span aria-hidden="true" style={{ opacity }} className="inline">
      {children}{' '}
    </motion.span>
  );
}

function Belt({ items, base }: { items: string[]; base: 1 | -1 }) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(box, '0px');
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const boost = useTransform(velocity, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const dirRef = useRef<number>(base);

  useAnimationFrame((_, delta) => {
    if (reduce || !onScreen) return;
    const b = boost.get();
    if (b < -0.05) dirRef.current = -base;
    else if (b > 0.05) dirRef.current = base;
    let next = x.get() + dirRef.current * (1.6 + Math.abs(b) * 3) * (delta / 1000) * -1;
    // keep inside one copy width (-50%..0) in percent space
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    x.set(next);
  });

  const tx = useTransform(x, (v) => `${v}%`);
  const row = [...items, ...items];

  return (
    <div ref={box} className="overflow-hidden whitespace-nowrap" aria-hidden="true">
      <motion.div style={{ x: tx }} className="inline-flex">
        {[0, 1].map((copy) => (
          <span key={copy} className="inline-flex">
            {row.map((t, i) => (
              <span key={`${copy}-${i}`} className="display flex items-center text-[clamp(2.4rem,5vw,4.6rem)] text-ivory/90">
                <span className="px-8">{t}</span>
                <span className="h-2 w-2 rotate-45 bg-gold" />
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
