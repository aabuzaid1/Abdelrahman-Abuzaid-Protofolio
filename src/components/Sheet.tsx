'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { getText, uiText } from '@/lib/content';
import { setScrollLocked } from './motion/SmoothScroll';
import { EASE } from './motion/primitives';
import { CutButton, Ripped } from './paper/Paper';

const noop = () => () => {};

/** A sheet that rises from the bottom edge. Used for project and reel stories. */
export default function Sheet({
  open,
  onClose,
  labelledBy,
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: React.ReactNode;
}) {
  const { language } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);
  // Rendered on <body>: inside <main> it would be stacked under the nav and the ruler.
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  useEffect(() => {
    if (!open) return;
    setScrollLocked(true);
    const prevFocus = document.activeElement as HTMLElement | null;
    const t = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true, focusVisible: false } as FocusOptions), 400);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      setScrollLocked(false);
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[55]" initial="hidden" animate="shown" exit="hidden">
          <motion.div
            className="absolute inset-0 bg-night/75"
            variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
            transition={{ duration: 0.5 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            className="ripped on-ivory absolute! inset-x-0 bottom-0 top-[5svh] md:inset-x-[max(1.5rem,calc((100vw-1180px)/2))] md:top-[7svh]"
            variants={{ hidden: { y: '104%' }, shown: { y: '0%' } }}
            transition={{ duration: 0.85, ease: EASE }}
          >
            <Ripped stock="ivory" edge="b" />
            <div data-lenis-prevent className="h-full overflow-y-auto overscroll-contain">
              <div className="sticky top-0 z-10 flex justify-end px-5 pt-5 pb-4 sm:px-8">
                <CutButton small ref={closeRef} onClick={onClose}>
                  {getText(uiText.cta.closeModal, language)}
                </CutButton>
              </div>
              <div className="px-5 pb-16 sm:px-10 md:px-14">{children}</div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
