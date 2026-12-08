// src/i18n/store.js
// Non-component i18n internals, kept separate from I18nContext.jsx so that
// file only exports the provider component (required for React Fast Refresh).
import { createContext, useCallback, useContext, useState } from 'react';
import en from './en.js';
import ar from './ar.js';

export const translations = { en, ar };
export const LOCALES = Object.keys(translations);

export const I18nContext = createContext(null);

export function getInitialLang() {
  try {
    const saved = localStorage.getItem('site_lang');
    if (saved && LOCALES.includes(saved)) return saved;
  } catch {
    /* localStorage unavailable (private mode, etc.) */
  }
  const navLang = (typeof navigator !== 'undefined' && (navigator.languages?.[0] || navigator.language)) || 'en';
  return navLang.toLowerCase().startsWith('ar') ? 'ar' : 'en';
}

export function useI18nState() {
  const [lang, setLangRaw] = useState(getInitialLang);

  const setLang = useCallback((next) => {
    if (!LOCALES.includes(next)) return;
    setLangRaw(next);
    try {
      localStorage.setItem('site_lang', next);
    } catch {
      /* ignore */
    }
  }, []);

  const t = useCallback(
    (keyPath) => {
      const parts = keyPath.split('.');
      let node = translations[lang];
      for (const p of parts) {
        node = node?.[p];
        if (node === undefined) break;
      }
      if (node !== undefined) return node;
      let fallback = translations.en;
      for (const p of parts) fallback = fallback?.[p];
      return typeof fallback === 'string' ? fallback : keyPath;
    },
    [lang]
  );

  return { lang, setLang, t };
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}

/** Pick a localized field off a content item that stores { i18n: { en: {...}, ar: {...} } }. */
export function localize(item, lang, field) {
  return item?.i18n?.[lang]?.[field] ?? item?.i18n?.en?.[field] ?? '';
}
