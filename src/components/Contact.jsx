// src/components/Contact.jsx
import { useState } from 'react';
import { AlertCircle, CircleCheck, Github, Loader2, Mail, Send } from 'lucide-react';
import { useI18n } from '../i18n/store.js';
import { SITE_INFO, FORMSPREE_ENDPOINT } from '../data/siteInfo.js';
import WhatsAppIcon from './icons/WhatsAppIcon.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { t } = useI18n();
  const [fields, setFields] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const onChange = (e) => setFields((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return; // prevent accidental repeated submissions

    if (!fields.name.trim() || !fields.email.trim() || !fields.message.trim()) {
      setStatus('error');
      setErrorMessage(t('contact.errorRequired'));
      return;
    }
    if (!EMAIL_RE.test(fields.email.trim())) {
      setStatus('error');
      setErrorMessage(t('contact.errorEmail'));
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });

      if (res.ok) {
        setStatus('success');
        setFields({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setErrorMessage(t('contact.error'));
      }
    } catch {
      setStatus('error');
      setErrorMessage(t('contact.error'));
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container-center">
        <div className="section-head">
          <h2>{t('contact.heading')}</h2>
          <p>{t('contact.desc')}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-channels">
            <a href={`mailto:${SITE_INFO.email}`} className="contact-channel">
              <Mail size={18} />
              <span>{SITE_INFO.email}</span>
            </a>
            <a href={SITE_INFO.githubUrl} target="_blank" rel="noopener noreferrer" className="contact-channel">
              <Github size={18} />
              <span>{t('contact.githubLabel')}</span>
            </a>
            <a href={SITE_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="contact-channel">
              <WhatsAppIcon size={18} />
              <span>{t('contact.whatsappLabel')}</span>
            </a>
          </div>

          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <div className="form-row">
              <input
                name="name"
                value={fields.name}
                onChange={onChange}
                placeholder={t('contact.namePlaceholder')}
                required
                aria-required="true"
              />
              <input
                name="email"
                type="email"
                value={fields.email}
                onChange={onChange}
                placeholder={t('contact.emailPlaceholder')}
                required
                aria-required="true"
              />
            </div>
            <input name="subject" value={fields.subject} onChange={onChange} placeholder={t('contact.subjectPlaceholder')} />
            <textarea
              name="message"
              rows="6"
              value={fields.message}
              onChange={onChange}
              placeholder={t('contact.messagePlaceholder')}
              required
              aria-required="true"
            />

            {status === 'success' && (
              <div className="form-status success" role="status">
                <CircleCheck size={18} /> {t('contact.success')}
              </div>
            )}
            {status === 'error' && (
              <div className="form-status error" role="alert">
                <AlertCircle size={18} /> {errorMessage}
              </div>
            )}

            <div className="form-footer">
              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <>
                    <Loader2 size={16} className="spin" /> {t('contact.sending')}
                  </>
                ) : (
                  <>
                    <Send size={16} /> {t('contact.send')}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
