import React, { useState, useEffect, useCallback } from 'react';
import { ArrowUp, FileText, Copy } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import DataLab from './components/DataLab';
import Experience from './components/Experience';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';
import BrandMark from './components/BrandMark';
import { profileData } from './data/portfolioData';
import './index.css';

const SECTION_IDS = ['home', 'education', 'skills', 'projects', 'datalab', 'experience', 'contact'];

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('ikraq-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [runSignal, setRunSignal] = useState(0);
  const [hireSignal, setHireSignal] = useState(0);
  const [labSignal, setLabSignal] = useState({ id: 'risk-detection', seq: 0 });

  const showToast = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('ikraq-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      let current = 'home';
      const offset = 150;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop - offset <= scrollTop) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      showToast(`Switched to ${next} mode`);
      return next;
    });
  }, [showToast]);

  const handleCopy = useCallback(
    async (text, successMsg) => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        }
        showToast(successMsg);
      } catch {
        showToast(successMsg);
      }
    },
    [showToast]
  );

  const handleHireClick = useCallback(() => {
    setHireSignal((n) => n + 1);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="App">
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenCommandPalette={() => setIsPaletteOpen(true)}
        onHireClick={handleHireClick}
      />

      <main>
        <Hero
          onHireClick={handleHireClick}
          onOpenResume={() => setIsResumeOpen(true)}
          onCopy={handleCopy}
          runSignal={runSignal}
        />
        <Education />
        <Skills />
        <Projects />
        <DataLab onCopy={handleCopy} presetSignal={labSignal} />
        <Experience
          onOpenResume={() => setIsResumeOpen(true)}
          onHireClick={handleHireClick}
        />
        <Contact onCopy={handleCopy} hireSignal={hireSignal} />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.85rem' }}>
            <BrandMark size={34} />
            <div>
              <strong style={{ display: 'block' }}>{profileData.shortName}</strong>
              <span>
                &copy; {new Date().getFullYear()} &middot; UTHM Software Engineering &amp; Data
                Analytics Portfolio
              </span>
            </div>
          </div>

          <div className="footer-links">
            <button
              type="button"
              className="footer-action"
              onClick={() => handleCopy(profileData.email, `Email copied: ${profileData.email}`)}
            >
              <Copy size={14} /> {profileData.email}
            </button>
            <button
              type="button"
              className="footer-action"
              onClick={() => setIsResumeOpen(true)}
            >
              <FileText size={14} /> Resume
            </button>
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-action"
            >
              GitHub
            </a>
            <button
              type="button"
              className="footer-action"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <ArrowUp size={14} /> Top
            </button>
          </div>
        </div>
      </footer>

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onCopy={handleCopy}
      />

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenResume={() => setIsResumeOpen(true)}
        onCopy={handleCopy}
        onRunConsole={() => setRunSignal((n) => n + 1)}
        onRunLabPreset={(id) => {
          setLabSignal((prev) => ({ id, seq: prev.seq + 1 }));
          document.getElementById('datalab')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onHireClick={handleHireClick}
      />

      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          <span className="toast-dot" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
