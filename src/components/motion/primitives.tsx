'use client';

import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ElementType } from 'react';
import { animate, AnimatePresence, motion, useInView, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';

export const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * True while the element is on screen (or close to it) and the tab is visible.
 * Endless loops and timers use it to rest while nobody can see them.
 */
export function useOnScreen(ref: React.RefObject<Element | null>, margin = '120px') {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let inView = false;
    const sync = () => setOn(inView && !document.hidden);
    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        sync();
      },
      { rootMargin: margin },
    );
    io.observe(el);
    document.addEventListener('visibilitychange', sync);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [ref, margin]);
  return on;
}

/** Shared by an illustration with its parts: whether its endless loops may run right now. */
export const OnScreenContext = createContext(true);

/** An endless loop runs only once its scene has started and while it can be seen. */
export function useLoop(play: boolean) {
  const onScreen = useContext(OnScreenContext);
  return play && onScreen;
}

/**
 * Words rise out of a mask. Used for headings only, so the effect stays rare.
 * `play` lets a parent choreograph the timing (hero load); otherwise it plays on view.
 */
export function MaskWords({
  text,
  as: Tag = 'span',
  className,
  delay = 0,
  stagger = 0.045,
  play,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  play?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const reduce = useReducedMotion();
  const show = play ?? inView;
  const words = text.split(' ');

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden="true" className="inline-block overflow-hidden align-top pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '108%' }}
            animate={show || reduce ? { y: '0%' } : { y: '108%' }}
            transition={{ duration: 1.1, ease: EASE, delay: delay + i * stagger }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  );
}

/** Number that counts up once when it scrolls into view. */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: Math.min(2.2, 0.9 + value / 160),
      ease: EASE,
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={`tnum ${className ?? ''}`}>
      {reduce ? value : n}
    </span>
  );
}

/** Scroll progress of an element across the viewport, smoothed slightly. */
export function useSectionProgress(
  ref: React.RefObject<HTMLElement | null>,
  offset: NonNullable<Parameters<typeof useScroll>[0]>['offset'] = ['start end', 'end start'],
) {
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return scrollYProgress;
}

export function useSmooth(v: MotionValue<number>, stiffness = 120) {
  return useSpring(v, { stiffness, damping: 30, mass: 0.4 });
}

/**
 * A quiet hint for elements marked data-cursor="Label".
 * The native cursor stays. Over such an element a thin ring settles around the pointer
 * and a small caption sits beside it, saying what a click will do.
 */
export function CursorLabel() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const rx = useSpring(x, { stiffness: 900, damping: 50, mass: 0.3 });
  const ry = useSpring(y, { stiffness: 900, damping: 50, mass: 0.3 });
  const lx = useSpring(x, { stiffness: 380, damping: 36, mass: 0.5 });
  const ly = useSpring(y, { stiffness: 380, damping: 36, mass: 0.5 });
  const [label, setLabel] = useState<string | null>(null);
  const [down, setDown] = useState(false);
  const fine = useMediaQuery('(pointer: fine)');

  useEffect(() => {
    if (!fine) return;
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]');
      setLabel(el ? el.dataset.cursor ?? null : null);
    };
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);
    const onLeave = () => setLabel(null);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [fine, x, y]);

  if (!fine) return null;
  const on = !!label;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      {/* ring around the pointer */}
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry }}>
        <motion.span
          className="absolute block h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-leaf"
          initial={false}
          animate={{ scale: on ? (down ? 0.7 : 1) : 0.3, opacity: on ? 1 : 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        />
      </motion.div>

      {/* caption beside it */}
      <motion.div className="absolute left-0 top-0" style={{ x: lx, y: ly }}>
        <AnimatePresence>
          {on && (
            <motion.span
              key={label}
              className="absolute start-6 top-5 flex items-center gap-2 whitespace-nowrap stock-ivory torn tear-chip-a py-2 ps-3.5 pe-4 text-[12.5px] font-medium text-ink rtl:start-auto rtl:end-6"
              initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: 4, transition: { duration: 0.15 } }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <svg width="9" height="9" viewBox="0 0 9 9" fill="none" className="rtl:-scale-x-100">
                <path d="M1.5 7.5 7.5 1.5M3 1.5h4.5V6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/** Pulls its child gently toward the pointer. Pointer devices only. */
export function Magnetic({ children, strength = 0.28 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.6 });

  return (
    <motion.div
      ref={ref}
      className="inline-block"
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Small helper to map a progress value into a range only between a and b. */
export function useRange(p: MotionValue<number>, a: number, b: number, from = 0, to = 1) {
  return useTransform(p, [a, b], [from, to], { clamp: true });
}

/**
 * Which layout is live: true on md and up, false below, null before hydration.
 * Sections that keep a desktop and a mobile version mount only the live one once
 * the page has hydrated, so the hidden copy stops animating in the background.
 */
export function useIsDesktop(): boolean | null {
  return useSyncExternalStore<boolean | null>(
    (cb) => {
      const mq = window.matchMedia('(min-width: 768px)');
      mq.addEventListener('change', cb);
      return () => mq.removeEventListener('change', cb);
    },
    () => window.matchMedia('(min-width: 768px)').matches,
    () => null,
  );
}

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', cb);
      return () => mq.removeEventListener('change', cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * Framer's own hook answers on the first client render, which no longer matches the
 * server's HTML. This one hydrates with the server's answer, then switches.
 */
export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
