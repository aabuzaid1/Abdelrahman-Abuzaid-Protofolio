'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { common, formatAmmanTime, getText, uiText } from '@/lib/content';
import { contactCopy } from '@/lib/story';
import Sheet from './Sheet';
import { EASE, Magnetic, MaskWords } from './motion/primitives';
import { scrollToId } from './motion/SmoothScroll';
import { Cloud, CutButton, CutLink, Stamp, Tape } from './paper/Paper';

/**
 * Motion: the page lifts away along a torn edge and a sheet of gold paper is already
 * waiting underneath it.
 */
export default function Contact() {
  const { language } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [writing, setWriting] = useState(false);
  const [time, setTime] = useState('');
  const close = useCallback(() => setWriting(false), []);

  useEffect(() => {
    const tick = () => setTime(formatAmmanTime(language));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [language]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(common.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${common.email}`;
    }
  };

  return (
    <>
      <div
        id="contact"
        className="relative md:h-[100svh] md:[clip-path:polygon(0%_0,100%_0%,100%_100%,0_100%)]"
      >
        <footer className="on-gold stock-gold relative flex min-h-[100svh] flex-col overflow-hidden md:fixed md:bottom-0 md:h-[100svh] md:w-full">
          <Cloud id="foot-a" className="absolute -end-[5vw] top-[10%] w-[min(34vw,420px)] md:end-[2vw]" />
          <Cloud id="foot-b" className="absolute -end-[8vw] bottom-[26%] hidden w-[24vw] md:block" />
          <Tape id="foot" stock="velvet" hole="#cfa769" className="absolute! -inset-x-[4vw] bottom-[19%] hidden rotate-[-3deg] md:block" />
          <Stamp className="absolute end-[12vw] top-[36%] hidden h-[190px] w-[156px] rotate-[8deg] md:block">
            <span className="display text-[64px] leading-none text-gold" dir="ltr">A.</span>
            <span className="tnum mt-3 text-[13px] text-ivory" dir="ltr">AMM 2026</span>
          </Stamp>
          <div className="wrap relative flex flex-1 flex-col pt-28 pb-8 md:pt-32">
            <p className="text-[14px] text-ink-2">
              {getText(contactCopy.local, language)} <span className="tnum text-ivory">{time}</span>
            </p>

            <MaskWords
              as="h2"
              key={language}
              text={getText(contactCopy.title, language)}
              className="display mt-8 max-w-[14ch] text-[clamp(3rem,8vw,8rem)] text-ivory"
            />
            <p className="mt-6 max-w-[40ch] text-[1.0625rem] text-ink-2">{getText(contactCopy.body, language)}</p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a href={`mailto:${common.email}`} className="ink-link whitespace-nowrap text-[1.0625rem] font-medium text-ivory sm:text-[clamp(1.25rem,2.4vw,2rem)]" dir="ltr">
                {common.email}
              </a>
              <button onClick={copy} className="relative h-10 overflow-hidden text-[14px] text-ink-2 hover:text-ivory" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'y' : 'n'}
                    className="block"
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    {getText(copied ? contactCopy.copied : contactCopy.copy, language)}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic>
                <CutButton stock="velvet" onClick={() => setWriting(true)}>
                  {getText(contactCopy.write, language)}
                </CutButton>
              </Magnetic>
              <CutLink stock="ivory" href={common.cvUrl} download>
                {getText(contactCopy.cv, language)}
              </CutLink>
            </div>

            <div className="mt-auto flex flex-wrap items-end justify-between gap-6 border-t border-rule pt-6 text-[14px]">
              <div className="flex flex-wrap gap-x-7 gap-y-2">
                <a className="ink-link" href={common.linkedInUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a className="ink-link" href={common.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a className="ink-link" href={common.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
                <a className="ink-link tnum" href={`tel:${common.phone.replace(/\s/g, '')}`} dir="ltr">{common.phone}</a>
              </div>
              <div className="flex items-center gap-7 text-ink-2">
                <span>{getText(contactCopy.rights, language)}</span>
                <button onClick={() => scrollToId('top')} className="ink-link text-ivory">
                  {language === 'ar' ? 'إلى الأعلى' : 'Back to top'}
                </button>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <Sheet open={writing} onClose={close} labelledBy="write-title">
        <MessageForm />
      </Sheet>
    </>
  );
}

function MessageForm() {
  const { language } = useLanguage();
  const [data, setData] = useState({ name: '', email: '', message: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch('https://formspree.io/f/mbddykpv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: `Portfolio message from ${data.name}` }),
      });
      if (!res.ok) throw new Error();
      setData({ name: '', email: '', message: '' });
      setState('sent');
    } catch {
      setState('error');
    }
  };

  const field =
    'w-full border-b border-rule bg-transparent py-3 text-[1.0625rem] text-ivory placeholder:text-ink-3 outline-none transition-colors focus:border-gold';

  return (
    <div className="mx-auto max-w-[720px]">
      <h2 id="write-title" className="display text-[clamp(2.2rem,5vw,3.8rem)] text-ivory">
        {getText(contactCopy.write, language)}
      </h2>
      <form onSubmit={submit} className="mt-10 space-y-8">
        <label className="block">
          <span className="text-[13px] text-gold">{getText(uiText.form.name, language)}</span>
          <input required className={field} value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} placeholder={getText(uiText.form.namePlaceholder, language)} autoComplete="name" />
        </label>
        <label className="block">
          <span className="text-[13px] text-gold">{getText(uiText.form.email, language)}</span>
          <input required type="email" dir="ltr" className={`${field} rtl:text-right`} value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} placeholder="you@domain.com" autoComplete="email" />
        </label>
        <label className="block">
          <span className="text-[13px] text-gold">{getText(uiText.form.message, language)}</span>
          <textarea required rows={5} className={`${field} resize-none`} value={data.message} onChange={(e) => setData({ ...data, message: e.target.value })} placeholder={getText(uiText.form.messagePlaceholder, language)} />
        </label>
        <div className="flex flex-wrap items-center gap-6">
          <CutButton type="submit" disabled={state === 'sending'}>
            {getText(state === 'sending' ? uiText.form.sending : uiText.form.send, language)}
          </CutButton>
          {state === 'sent' && <p className="text-ivory">{getText(uiText.form.success, language)}</p>}
          {state === 'error' && <p className="font-medium text-rose">{getText(uiText.form.error, language)}</p>}
        </div>
      </form>
    </div>
  );
}
