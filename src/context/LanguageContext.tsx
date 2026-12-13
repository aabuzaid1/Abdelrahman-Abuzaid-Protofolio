'use client';

import React, { createContext, useContext, useCallback, useEffect, useSyncExternalStore, ReactNode } from 'react';
import type { Language } from '@/lib/content';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  dir: 'ltr' | 'rtl';
  locale: string;
  isRTL: boolean;
}

const STORAGE_KEY = 'abuzaid-portfolio-lang';
const LANG_EVENT = 'abuzaid-lang-change';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getSnapshot(defaultLang: Language): Language {
  if (typeof window === 'undefined') return defaultLang;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'ar' || saved === 'en' ? saved : defaultLang;
}

interface LanguageProviderProps {
  children: ReactNode;
  defaultLanguage?: Language;
}

export function LanguageProvider({ children, defaultLanguage = 'en' }: LanguageProviderProps) {
  const language = useSyncExternalStore(
    subscribe,
    () => getSnapshot(defaultLanguage),
    () => defaultLanguage
  );

  const dir = language === 'ar' ? 'rtl' : 'ltr';
  const locale = language === 'ar' ? 'ar-JO' : 'en-US';
  const isRTL = language === 'ar';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language, dir]);

  const setLanguage = useCallback((lang: Language) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, lang);
      window.dispatchEvent(new Event(LANG_EVENT));
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    const current = getSnapshot(defaultLanguage);
    setLanguage(current === 'en' ? 'ar' : 'en');
  }, [defaultLanguage, setLanguage]);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage, dir, locale, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
