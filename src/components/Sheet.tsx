'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { getText, uiText } from '@/lib/content';
import { setScrollLocked } from './motion/SmoothScroll';
import { EASE } from './motion/primitives';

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

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[55]" initial="hidden" animate="shown" exit="hidden">
          <motion.div
            className="absolute inset-0 bg-plum/70 backdrop-blur-sm"
            variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
            transition={{ duration: 0.5 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            data-lenis-prevent
            className="absolute inset-x-0 bottom-0 top-[4svh] overflow-y-auto overscroll-contain rounded-t-[28px] bg-wine shadow-[0_-30px_80px_rgba(0,0,0,0.5)] md:inset-x-[max(1.5rem,calc((100vw-1180px)/2))] md:top-[6svh]"
            variants={{ hidden: { y: '104%' }, shown: { y: '0%' } }}
            transition={{ duration: 0.85, ease: EASE }}
          >
            <div className="sticky top-0 z-10 flex justify-end bg-gradient-to-b from-wine via-wine/90 to-transparent px-5 pt-5 pb-6 sm:px-8">
              <button
                ref={closeRef}
                onClick={onClose}
                className="h-10 rounded-full border border-rule px-5 text-[14px] text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                {getText(uiText.cta.closeModal, language)}
              </button>
            </div>
            <div className="px-5 pb-16 sm:px-10 md:px-14">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
