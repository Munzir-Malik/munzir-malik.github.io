// src/App.jsx
import { useEffect, useState } from 'react';
import { I18nProvider } from './i18n/I18nContext.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Gallery from './components/Gallery.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Languages from './components/Languages.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

function useDarkMode() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('site_theme');
      if (saved) return saved === 'dark';
    } catch {
      /* ignore */
    }
    return false; // spec default: light mode
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('site_theme', darkMode ? 'dark' : 'light');
    } catch {
      /* ignore */
    }
  }, [darkMode]);

  return [darkMode, setDarkMode];
}

export default function App() {
  const [darkMode, setDarkMode] = useDarkMode();

  return (
    <I18nProvider>
      <a href="#home" className="skip-link">Skip to content</a>
      <div className="app-root">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Gallery />
          <Experience />
          <Education />
          <Languages />
          <Contact />
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </I18nProvider>
  );
}
