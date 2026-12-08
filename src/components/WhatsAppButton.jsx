// src/components/WhatsAppButton.jsx
import { useI18n } from '../i18n/store.js';
import { SITE_INFO } from '../data/siteInfo.js';
import WhatsAppIcon from './icons/WhatsAppIcon.jsx';

export default function WhatsAppButton() {
  const { t } = useI18n();
  return (
    <a
      href={SITE_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label={t('whatsapp.label')}
      title={t('whatsapp.label')}
    >
      <WhatsAppIcon />
    </a>
  );
}
