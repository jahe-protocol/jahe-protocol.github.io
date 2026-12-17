import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translations, UN_LANGUAGES } from '../data/translations';

const LanguageContext = createContext(null);
const VALID_CODES = new Set(UN_LANGUAGES.map((l) => l.code));
const STORAGE_KEY = 'jahe_lang';

function detectClientLanguage() {
  if (typeof window === 'undefined') return 'en';

  // 1. Explicit URL query param (?lang=zh / en / fr / es / ru / ar)
  const params = new URLSearchParams(window.location.search);
  const urlLang = (params.get('lang') || '').toLowerCase().slice(0, 2);
  if (VALID_CODES.has(urlLang)) return urlLang;

  // 2. Saved manual preference
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && VALID_CODES.has(saved)) return saved;
  } catch {
    // ignore storage restrictions
  }

  // 3. Automatic browser language detection (e.g., zh-CN / zh-TW -> zh)
  const browserLangs = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || 'en'];

  for (const raw of browserLangs) {
    const code = String(raw || '').toLowerCase().slice(0, 2);
    if (VALID_CODES.has(code)) return code;
  }

  return 'en';
}

export function LanguageProvider({ children }) {
  // Always start with 'en' during SSR/SSG & initial hydration to guarantee zero hydration mismatch
  const [lang, setLangState] = useState('en');

  // Auto-detect on client mount
  useEffect(() => {
    const detected = detectClientLanguage();
    if (detected !== 'en') {
      setLangState(detected);
    }
  }, []);

  const setLang = useCallback((nextCode) => {
    if (!VALID_CODES.has(nextCode)) return;
    setLangState(nextCode);
    try {
      localStorage.setItem(STORAGE_KEY, nextCode);
    } catch {
      // ignore
    }
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', nextCode);
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  const t = translations[lang] || translations.en;
  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    if (t?.metaTitle) {
      document.title = t.metaTitle;
    }
  }, [lang, isRtl, t]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isRtl, languages: UN_LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
