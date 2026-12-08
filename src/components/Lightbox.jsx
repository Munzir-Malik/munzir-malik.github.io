// src/components/Lightbox.jsx
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useI18n, localize } from '../i18n/store.js';

const MotionDiv = motion.div;

export default function Lightbox({ items, index, onClose, onNavigate }) {
  const { t, lang } = useI18n();
  const closeRef = useRef(null);
  const item = index != null ? items[index] : null;
  const [zoomed, setZoomed] = useState(false);
  const touchStartRef = useRef(null);

  const SWIPE_THRESHOLD = 40;

  const onTouchStart = (e) => {
    if (zoomed) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (e) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || zoomed || items.length <= 1) return;

    const touch = e.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;

    if (dx < 0) onNavigate((index + 1) % items.length);
    else onNavigate((index - 1 + items.length) % items.length);
  };

  useEffect(() => {
    if (item == null) return undefined;
    closeRef.current?.focus();
    setZoomed(false);

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, index, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {item && (
        <MotionDiv
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={localize(item, lang, 'title')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <button ref={closeRef} type="button" className="icon-btn lightbox-close" onClick={onClose} aria-label={t('lightbox.close')}>
            <X size={20} />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                className="icon-btn lightbox-nav lightbox-prev"
                onClick={() => onNavigate((index - 1 + items.length) % items.length)}
                aria-label={t('lightbox.prev')}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="icon-btn lightbox-nav lightbox-next"
                onClick={() => onNavigate((index + 1) % items.length)}
                aria-label={t('lightbox.next')}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <MotionDiv
            className="lightbox-content"
            initial={{ scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.18 }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className={`lightbox-media ${zoomed ? 'zoomed' : ''}`}>
              <button
                type="button"
                className="lightbox-zoom-btn"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? t('lightbox.zoomOut') : t('lightbox.zoomIn')}
                aria-pressed={zoomed}
              >
                <picture>
                  <source srcSet={item.full.webp} type="image/webp" />
                  <img src={item.full.jpg} alt={localize(item, lang, 'title')} />
                </picture>
              </button>
              <span className="lightbox-zoom-hint">
                {zoomed ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
                {zoomed ? t('lightbox.zoomOut') : t('lightbox.zoomIn')}
              </span>
            </div>
            <div className="lightbox-caption">
              <h3>{localize(item, lang, 'title')}</h3>
              <p>{localize(item, lang, 'description')}</p>
              {items.length > 1 && (
                <div className="lightbox-counter">
                  {t('lightbox.counter').replace('{current}', index + 1).replace('{total}', items.length)}
                </div>
              )}
            </div>
          </MotionDiv>
        </MotionDiv>
      )}
    </AnimatePresence>
  );
}
