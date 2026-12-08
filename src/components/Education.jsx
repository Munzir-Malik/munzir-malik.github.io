// src/components/Education.jsx
import { useI18n, localize } from '../i18n/store.js';
import { UNIVERSITY, PREVIOUS_EDUCATION, COURSES, ADDITIONAL_ACTIVITY } from '../data/education.js';
import { localizeDate } from '../utils/localizeDate.js';

export default function Education() {
  const { t, lang } = useI18n();
  const uni = UNIVERSITY.i18n[lang] || UNIVERSITY.i18n.en;

  return (
    <section id="education" className="section">
      <div className="container-center">
        <div className="section-head">
          <h2>{t('education.heading')}</h2>
        </div>

        <div className="edu-grid">
          <div>
            <div className="edu-block">
              <h3>{t('education.universityHeading')}</h3>
              <div className="edu-card">
                <div className="edu-title">{uni.institution}</div>
                <div className="edu-sub">{uni.degree}</div>
                <div className="edu-date">{t('education.since')} {UNIVERSITY.startYear}</div>
                <span className="edu-status">{t('education.currentStudent')}</span>
              </div>
            </div>

            <div className="edu-block" style={{ marginTop: 28 }}>
              <h3>{t('education.previousHeading')}</h3>
              {PREVIOUS_EDUCATION.map((edu) => (
                <div key={edu.id} className="edu-card">
                  <div className="edu-title">{localize(edu, lang, 'title')}</div>
                  <div className="edu-date">{localizeDate(edu.date, lang)}</div>
                </div>
              ))}
            </div>

            <div className="edu-block" style={{ marginTop: 28 }}>
              <h3>{t('education.additionalHeading')}</h3>
              <div className="edu-card">
                <div className="edu-title">{localize(ADDITIONAL_ACTIVITY, lang, 'title')}</div>
                <div className="edu-date">{localizeDate(ADDITIONAL_ACTIVITY.date, lang)}</div>
              </div>
            </div>
          </div>

          <div className="edu-block">
            <h3>{t('education.coursesHeading')}</h3>
            <div className="courses-list">
              {COURSES.map((course) => {
                const title = localize(course, lang, 'title');
                const issuer = localize(course, lang, 'issuer');
                return (
                  <div key={course.id} className="course-row">
                    <div>
                      <div className="course-title">{title}</div>
                      {issuer && <div className="course-issuer">{issuer}</div>}
                    </div>
                    {course.date && <div className="course-date">{localizeDate(course.date, lang)}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
