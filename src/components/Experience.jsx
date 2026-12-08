// src/components/Experience.jsx
import { ExternalLink } from 'lucide-react';
import { useI18n, localize } from '../i18n/store.js';
import { EXPERIENCE } from '../data/experience.js';

export default function Experience() {
  const { t, lang } = useI18n();

  return (
    <section id="experience" className="section section-alt">
      <div className="container-center">
        <div className="section-head">
          <h2>{t('experience.heading')}</h2>
          <p>{t('experience.desc')}</p>
        </div>

        <div className="timeline">
          {EXPERIENCE.map((item, i) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-marker">
                <div className="timeline-dot" />
                {i < EXPERIENCE.length - 1 && <div className="timeline-line" />}
              </div>
              <div className="timeline-body">
                <h3>{localize(item, lang, 'organization')}</h3>
                <div className="timeline-role">{localize(item, lang, 'role')}</div>
                <div className="timeline-period">{localize(item, lang, 'period')}</div>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="timeline-link">
                  {localize(item, lang, 'organization')} <ExternalLink size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
