// src/components/Languages.jsx
import { useI18n, localize } from '../i18n/store.js';
import { LANGUAGES } from '../data/languages.js';

export default function Languages() {
  const { t, lang } = useI18n();

  return (
    <section id="languages" className="section section-alt">
      <div className="container-center">
        <div className="section-head">
          <h2>{t('languages.heading')}</h2>
        </div>

        <div className="languages-grid">
          {LANGUAGES.map((item) => (
            <div key={item.id} className="language-card">
              <div className="name">{localize(item, lang, 'name')}</div>
              <div className="level">{localize(item, lang, 'level')}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
