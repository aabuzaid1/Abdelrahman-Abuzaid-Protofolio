'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

let lenis: Lenis | null = null;

export function scrollToId(id: string) {
  const target = id === 'top' ? 0 : document.getElementById(id);
  if (target === null) return;
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
  } else if (target === 0) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

export function scrollToY(y: number, immediate = false) {
  if (lenis) lenis.scrollTo(y, immediate ? { immediate: true } : { duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else window.scrollTo({ top: y, behavior: immediate ? 'instant' : 'smooth' });
}

/** Freeze page scroll while an overlay is open. */
export function setScrollLocked(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, autoRaf: true });
    if (process.env.NODE_ENV !== 'production') {
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    }
    return () => {
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return null;
}
