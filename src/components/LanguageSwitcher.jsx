// src/components/LanguageSwitcher.jsx
import { useI18n } from '../i18n/store.js';

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();

  return (
    <div className="lang-switcher" role="group" aria-label={t('aria.language')}>
      <button type="button" onClick={() => setLang('en')} aria-pressed={lang === 'en'}>
        {t('langSwitch.en')}
      </button>
      <button type="button" onClick={() => setLang('ar')} aria-pressed={lang === 'ar'}>
        {t('langSwitch.ar')}
      </button>
    </div>
  );
}
