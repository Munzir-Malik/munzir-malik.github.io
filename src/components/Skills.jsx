// src/components/Skills.jsx
import { useI18n } from '../i18n/store.js';
import { SKILLS } from '../data/skills.js';
import SkillBar from './SkillBar.jsx';

export default function Skills() {
  const { t } = useI18n();

  return (
    <section id="skills" className="section section-alt">
      <div className="container-center">
        <div className="section-head">
          <h2>{t('skills.heading')}</h2>
          <p>{t('skills.desc')}</p>
        </div>

        <div className="skills-bars">
          {SKILLS.map((skill) => (
            <SkillBar key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
