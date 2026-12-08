// src/components/Header.jsx
import { useEffect, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';
import { useI18n } from '../i18n/store.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { SITE_INFO } from '../data/siteInfo.js';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'gallery', 'experience', 'contact'];

export default function Header({ darkMode, setDarkMode }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  const navItems = [
    { id: 'home', label: t('nav.home') },
    { id: 'about', label: t('nav.about') },
    { id: 'skills', label: t('nav.skills') },
    { id: 'projects', label: t('nav.projects') },
    { id: 'gallery', label: t('nav.gallery') },
    { id: 'experience', label: t('nav.experience') },
    { id: 'contact', label: t('nav.contact') },
  ];

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // lock body scroll while mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a href="#home" className="brand">
            <span className="brand-mark" aria-hidden="true">MM</span>
            <span>{t('header.name')}</span>
          </a>

          <nav className="nav" aria-label={t('aria.mainNav')}>
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className={`nav-link ${active === item.id ? 'active' : ''}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <div className="header-actions-desktop">
              <a
                href={SITE_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('hero.github')}
                className="icon-btn"
              >
                <Github size={18} />
              </a>
              <LanguageSwitcher />
              <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
            </div>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setOpen((s) => !s)}
              aria-label={open ? t('menu.close') : t('menu.open')}
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Rendered as a sibling of <header>, not inside it: the header's
          backdrop-filter creates a containing block for fixed-position
          descendants, which would confine this drawer to the header's own
          height instead of the viewport. */}
      <div className={`mobile-drawer ${open ? 'open' : ''}`}>
        <button
          type="button"
          className="mobile-drawer-backdrop"
          onClick={() => setOpen(false)}
          aria-label={t('menu.close')}
        />
        <div className="mobile-drawer-inner" role="dialog" aria-modal="true" aria-label={t('aria.mobileMenu')}>
          <div className="mobile-drawer-header">
            <span className="brand">
              <span className="brand-mark" aria-hidden="true">MM</span>
              {t('header.name')}
            </span>
            <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label={t('menu.close')}>
              <X size={18} />
            </button>
          </div>

          <nav className="mobile-menu-list" aria-label={t('aria.mobileNav')}>
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="mobile-nav-link" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mobile-drawer-footer">
            <div className="mobile-footer-row">
              <LanguageSwitcher />
              <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
            </div>
            <a
              href={SITE_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-nav-link"
              style={{ display: 'flex', alignItems: 'center', gap: 8 }}
            >
              <Github size={18} /> {t('hero.github')}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
