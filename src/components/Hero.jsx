// src/components/Hero.jsx
import { useReducedMotion, motion } from 'framer-motion';
import { Download, Github } from 'lucide-react';
import { useI18n } from '../i18n/store.js';
import { SITE_INFO } from '../data/siteInfo.js';
import profilePic from '../assets/images/profile/my-pic.png';
import resumePdf from '../assets/cv/munzir-malik.pdf';
import resumePdfAr from '../assets/cv/munzir-malik-ar.pdf';

const MotionDiv = motion.div;

export default function Hero() {
  const { t, lang } = useI18n();
  const reduceMotion = useReducedMotion();
  const resumeHref = lang === 'ar' ? resumePdfAr : resumePdf;

  return (
    <section id="home" className="hero">
      <MotionDiv
        className="hero-inner"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="hero-avatar">
          <img src={profilePic} alt={t('header.name')} />
        </div>

        <h1 className="hero-title">{t('hero.title')}</h1>
        <div className="hero-role">{t('hero.role')}</div>
        <div className="hero-role-secondary">{t('hero.roleSecondary')}</div>

        <p className="hero-intro">{t('hero.intro')}</p>

        <div className="hero-ctas">
          <a href="#projects" className="btn btn-primary">
            {t('hero.viewProjects')}
          </a>
          <a href={resumeHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <Download size={16} /> {t('hero.downloadCV')}
          </a>
          <a href={SITE_INFO.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <Github size={16} /> {t('hero.github')}
          </a>
        </div>
      </MotionDiv>
    </section>
  );
}
