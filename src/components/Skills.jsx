// src/components/Skills.jsx
import { SiCplusplus, SiHtml5, SiCss, SiMarkdown } from 'react-icons/si';
import { FaMicrosoft } from 'react-icons/fa6';
import { DiPhotoshop } from 'react-icons/di';
import { useI18n } from '../i18n/store.js';
import { SKILLS } from '../data/skills.js';

const SKILL_ICONS = {
  cpp: SiCplusplus,
  html: SiHtml5,
  css: SiCss,
  'ms-office': FaMicrosoft,
  markdown: SiMarkdown,
  photoshop: DiPhotoshop,
};

export default function Skills() {
  const { t } = useI18n();

  return (
    <section id="skills" className="section section-alt">
      <div className="container-center">
        <div className="section-head">
          <h2>{t('skills.heading')}</h2>
          <p>{t('skills.desc')}</p>
        </div>

        <div className="skills-list">
          {SKILLS.map((skill) => {
            const Icon = SKILL_ICONS[skill.id];
            return (
              <div key={skill.id} className="skill-card">
                <Icon size={18} className="skill-card-icon" aria-hidden="true" />
                <span dir="ltr">{skill.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
