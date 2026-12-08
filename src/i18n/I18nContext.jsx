// src/i18n/I18nContext.jsx
import { useEffect } from 'react';
import { I18nContext, translations, useI18nState } from './store.js';

export function I18nProvider({ children }) {
  const value = useI18nState();
  const { lang } = value;

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.documentElement.classList.remove('lang-en', 'lang-ar', 'dir-ltr', 'dir-rtl');
    document.documentElement.classList.add(`lang-${lang}`, `dir-${dir}`);
    document.title = translations[lang].meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', translations[lang].meta.description);
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
