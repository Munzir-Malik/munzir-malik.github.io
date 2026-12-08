// src/components/ThemeToggle.jsx
import { Moon, Sun } from 'lucide-react';
import { useI18n } from '../i18n/store.js';

export default function ThemeToggle({ darkMode, setDarkMode, className = '' }) {
  const { t } = useI18n();
  return (
    <button
      type="button"
      onClick={() => setDarkMode(!darkMode)}
      aria-pressed={darkMode}
      aria-label={darkMode ? t('theme.dark') : t('theme.light')}
      title={darkMode ? t('theme.dark') : t('theme.light')}
      className={`icon-btn ${className}`}
    >
      {darkMode ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
