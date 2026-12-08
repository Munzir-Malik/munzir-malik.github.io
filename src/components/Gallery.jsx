// src/components/Gallery.jsx
import { useState } from 'react';
import { useI18n, localize } from '../i18n/store.js';
import { GALLERY_PROJECTS } from '../data/galleryProjects.js';
import Lightbox from './Lightbox.jsx';

export default function Gallery() {
  const { t, lang } = useI18n();
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="gallery" className="section">
      <div className="container-center">
        <div className="section-head">
          <h2>{t('gallery.heading')}</h2>
          <p>{t('gallery.desc')}</p>
        </div>

        <div className="gallery-grid">
          {GALLERY_PROJECTS.map((item, i) => {
            const title = localize(item, lang, 'title');
            const description = localize(item, lang, 'description');
            return (
              <button
                key={item.id}
                type="button"
                className="gallery-item"
                onClick={() => setOpenIndex(i)}
                aria-label={`${title} — ${t('gallery.openHint')}`}
              >
                <div className="gallery-media">
                  <picture>
                    <source srcSet={item.thumb.webp} type="image/webp" />
                    <img src={item.thumb.jpg} alt={title} loading="lazy" width="700" height="700" />
                  </picture>
                </div>
                <div className="gallery-info">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <Lightbox
        items={GALLERY_PROJECTS}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </section>
  );
}
