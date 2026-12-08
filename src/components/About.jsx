// src/components/About.jsx
import { GraduationCap, Palette, Code2, Languages as LanguagesIcon } from 'lucide-react';
import { useI18n } from '../i18n/store.js';

export default function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="section">
      <div className="container-center">
        <div className="section-head">
          <h2>{t('about.heading')}</h2>
        </div>

        <div className="about-inner">
          <div className="about-copy">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <p>{t('about.p3')}</p>
          </div>

          <div className="facts-card">
            <h3>{t('about.factsHeading')}</h3>
            <ul className="facts-list">
              <li>
                <GraduationCap size={18} />
                <span>{t('about.factEducation')}</span>
              </li>
              <li>
                <Palette size={18} />
                <span>{t('about.factDesign')}</span>
              </li>
              <li>
                <Code2 size={18} />
                <span>{t('about.factFocus')}</span>
              </li>
              <li>
                <LanguagesIcon size={18} />
                <span>{t('about.factLanguages')}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
