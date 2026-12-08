// src/components/Projects.jsx
import { useState } from 'react';
import { Expand, ExternalLink, Github } from 'lucide-react';
import { useI18n, localize } from '../i18n/store.js';
import { SOFTWARE_PROJECTS } from '../data/softwareProjects.js';
import Lightbox from './Lightbox.jsx';

function FeaturedProject({ project, onOpenScreenshot }) {
  const { t, lang } = useI18n();
  const title = localize(project, lang, 'title');
  const description = localize(project, lang, 'description');

  return (
    <article className="project-featured">
      <button
        type="button"
        className="project-featured-media"
        onClick={onOpenScreenshot}
        aria-label={`${title} — ${t('gallery.openHint')}`}
      >
        <picture>
          <source srcSet={project.image.webp} type="image/webp" />
          <img src={project.image.jpg} alt={title} loading="lazy" width="1280" height="720" />
        </picture>
        <span className="project-featured-expand" aria-hidden="true">
          <Expand size={16} />
        </span>
      </button>
      <div className="project-featured-body">
        <span className="badge">{t('projects.featured')}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="tech-tags">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>
        <div className="project-actions">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            <ExternalLink size={15} /> {t('projects.liveDemo')}
          </a>
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
            <Github size={15} /> {t('projects.viewCode')}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = useI18n();
  const [featured, ...rest] = SOFTWARE_PROJECTS;
  const [screenshotOpen, setScreenshotOpen] = useState(false);

  const screenshotItem = featured && { full: featured.image, i18n: featured.i18n };

  return (
    <section id="projects" className="section">
      <div className="container-center">
        <div className="section-head">
          <h2>{t('projects.heading')}</h2>
          <p>{t('projects.desc')}</p>
        </div>

        {featured && <FeaturedProject project={featured} onOpenScreenshot={() => setScreenshotOpen(true)} />}

        {rest.length === 0 && <div className="projects-more-note">{t('projects.comingSoon')}</div>}
      </div>

      {screenshotItem && (
        <Lightbox
          items={[screenshotItem]}
          index={screenshotOpen ? 0 : null}
          onClose={() => setScreenshotOpen(false)}
          onNavigate={() => {}}
        />
      )}
    </section>
  );
}
