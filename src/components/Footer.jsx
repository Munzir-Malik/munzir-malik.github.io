// src/components/Footer.jsx
import { useI18n } from '../i18n/store.js';
import { SITE_INFO } from '../data/siteInfo.js';

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="site-footer">
      <div className="container-center footer-inner">
        <div>
          <span className="footer-brand">{t('header.name')}</span>
          {' · '}
          <span className="footer-tagline">{t('footer.tagline')}</span>
        </div>

        <div className="footer-links">
          <a href={SITE_INFO.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
        </div>

        <div>© {new Date().getFullYear()} {t('header.name')} — {t('footer.rights')}</div>
      </div>
    </footer>
  );
}
