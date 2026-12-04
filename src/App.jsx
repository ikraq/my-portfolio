import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ArrowUp, FileText, Copy, SlidersHorizontal, RotateCcw } from 'lucide-react';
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
import LivingUIDock from './components/LivingUIDock';
import NarrativeSection from './components/NarrativeSection';
import FuturisticStageCanvas from './components/FuturisticStageCanvas';
import BrandMark from './components/BrandMark';
import { profileData } from './data/portfolioData';
import {
  LAYOUT_MODES,
  MOOD_PALETTES,
  detectCircadianContext,
  getAdaptiveHeroCopy,
  parseLayoutIntent,
  evaluateDominantAffinity,
} from './utils/livingEngine';
import './index.css';

function App() {
  const circadian = useMemo(() => detectCircadianContext(), []);

  const [layoutMode, setLayoutMode] = useState('exploratory');
  const [density, setDensity] = useState('comfortable');
  const [moodSelection, setMoodSelection] = useState(() => {
    try {
      const saved = localStorage.getItem('ikraq-theme');
      if (saved === 'light') return 'daylight-ivory';
      return localStorage.getItem('ikraq-mood') || 'obsidian-cyan';
    } catch {
      return 'obsidian-cyan';
    }
  });
  const [urgencyMode, setUrgencyMode] = useState(false);
  const [autoMorphEnabled, setAutoMorphEnabled] = useState(true);
  const [signals, setSignals] = useState({ data: 0, swe: 0, recruiter: 0 });

  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isLivingDockOpen, setIsLivingDockOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [runSignal, setRunSignal] = useState(0);
  const [hireSignal, setHireSignal] = useState(0);
  const [labSignal, setLabSignal] = useState({ id: 'risk-detection', seq: 0 });

  const resolvedMoodId =
    moodSelection === 'auto' ? circadian.suggestedMood : moodSelection;
  const resolvedMood = MOOD_PALETTES[resolvedMoodId] || MOOD_PALETTES['obsidian-cyan'];
  const theme = resolvedMood.theme;
  const activeModeConfig = LAYOUT_MODES[layoutMode] || LAYOUT_MODES.exploratory;
  const visibleSectionIds = activeModeConfig.sectionOrder;

  const showToast = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-mood', resolvedMood.dataMood);
    document.documentElement.setAttribute('data-density', density);
    try {
      localStorage.setItem('ikraq-theme', theme);
      localStorage.setItem('ikraq-mood', moodSelection);
    } catch {
      // Ignore storage errors
    }
  }, [theme, resolvedMood.dataMood, density, moodSelection]);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      const candidates = ['home', ...visibleSectionIds];
      let current = 'home';
      const offset = 160;
      for (const id of candidates) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [visibleSectionIds]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsLivingDockOpen(false);
        setIsPaletteOpen((prev) => !prev);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        setIsPaletteOpen(false);
        setIsLivingDockOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    const nextMood = theme === 'dark' ? 'daylight-ivory' : 'obsidian-cyan';
    setMoodSelection(nextMood);
    showToast(`Switched to ${nextMood === 'daylight-ivory' ? 'Daylight Ivory (Light)' : 'Obsidian Cyan (Dark)'}`);
  }, [theme, showToast]);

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

  const handleResetAll = useCallback(() => {
    setLayoutMode('exploratory');
    setDensity('comfortable');
    setMoodSelection('obsidian-cyan');
    setUrgencyMode(false);
    setAutoMorphEnabled(true);
    setSignals({ data: 0, swe: 0, recruiter: 0 });
    showToast('Restored default Living UI layout');
  }, [showToast]);

  const applyPromptResult = useCallback(
    (parsed) => {
      if (parsed.reset) {
        handleResetAll();
        return;
      }
      const { patch } = parsed;
      if (patch.layoutMode) setLayoutMode(patch.layoutMode);
      if (patch.density) setDensity(patch.density);
      if (patch.moodId) setMoodSelection(patch.moodId);
      if (typeof patch.urgencyMode === 'boolean') setUrgencyMode(patch.urgencyMode);
      setAutoMorphEnabled(false);
      showToast(parsed.summary);
    },
    [handleResetAll, showToast]
  );

  const handleQuickPrompt = useCallback(
    (promptStr) => {
      const parsed = parseLayoutIntent(promptStr);
      if (parsed.ok) applyPromptResult(parsed);
    },
    [applyPromptResult]
  );

  const recordSignal = useCallback(
    (channel) => {
      setSignals((prev) => {
        const next = { ...prev, [channel]: (prev[channel] || 0) + 1 };
        // UX Guardrail: never reorder layout while actively typing in an input/textarea
        const activeTag = document.activeElement?.tagName;
        const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA';
        if (autoMorphEnabled && !isTyping) {
          const suggested = evaluateDominantAffinity(next);
          if (suggested && suggested !== layoutMode) {
            setLayoutMode(suggested);
            showToast(`Living UI adapted to ${LAYOUT_MODES[suggested].label}`);
          }
        }
        return next;
      });
    },
    [autoMorphEnabled, layoutMode, showToast]
  );

  const handleHireClick = useCallback(() => {
    recordSignal('recruiter');
    setHireSignal((n) => n + 1);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, [recordSignal]);

  const adaptiveCopy = useMemo(
    () => getAdaptiveHeroCopy(layoutMode, urgencyMode),
    [layoutMode, urgencyMode]
  );

  const isMorphed =
    layoutMode !== 'exploratory' ||
    density !== 'comfortable' ||
    urgencyMode ||
    moodSelection === 'midnight-amber' ||
    moodSelection === 'auto';

  const navShortLabel =
    layoutMode === 'essentials'
      ? 'Essentials'
      : layoutMode === 'editorial'
        ? 'Editorial'
        : layoutMode === 'data-focus'
          ? 'Data Morph'
          : layoutMode === 'swe-focus'
            ? 'SWE Morph'
            : 'Living UI';

  const renderSectionById = (sectionId, idx) => {
    const isBand = idx % 2 === 0;
    const stepNumber = String(idx + 1).padStart(2, '0');
    if (sectionId === 'education') return <Education isBand={isBand} stepNumber={stepNumber} />;
    if (sectionId === 'skills') return <Skills isBand={isBand} stepNumber={stepNumber} onSignal={recordSignal} />;
    if (sectionId === 'projects') return <Projects isBand={isBand} stepNumber={stepNumber} onSignal={recordSignal} />;
    if (sectionId === 'datalab') {
      return <DataLab isBand={isBand} stepNumber={stepNumber} onCopy={handleCopy} presetSignal={labSignal} onSignal={recordSignal} />;
    }
    if (sectionId === 'experience') {
      return (
        <Experience
          isBand={isBand}
          stepNumber={stepNumber}
          onOpenResume={() => {
            recordSignal('recruiter');
            setIsResumeOpen(true);
          }}
          onHireClick={handleHireClick}
        />
      );
    }
    if (sectionId === 'contact') {
      return <Contact isBand={isBand} stepNumber={stepNumber} onCopy={handleCopy} hireSignal={hireSignal} />;
    }
    return null;
  };

  return (
    <div className="App">
      <FuturisticStageCanvas
        activeSection={activeSection}
        layoutMode={layoutMode}
        theme={theme}
        dataMood={resolvedMood.dataMood}
      />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
        visibleSections={visibleSectionIds}
        activeMorphLabel={navShortLabel}
        isMorphed={isMorphed}
        onOpenLivingDock={() => setIsLivingDockOpen(true)}
        onOpenResume={() => {
          recordSignal('recruiter');
          setIsResumeOpen(true);
        }}
        onOpenCommandPalette={() => setIsPaletteOpen(true)}
        onHireClick={handleHireClick}
      />

      <main id="main-content">
        <Hero
          onHireClick={handleHireClick}
          onOpenResume={() => setIsResumeOpen(true)}
          onCopy={handleCopy}
          runSignal={runSignal}
          adaptiveCopy={adaptiveCopy}
          layoutMode={layoutMode}
          onSignal={recordSignal}
        />

        {isMorphed && (
          <div className="living-status-bar" role="status">
            <div className="container living-status-inner">
              <div className="living-status-left">
                <span className="living-mode-pill">Active Morph: {activeModeConfig.label}</span>
                <span>
                  Density: <strong>{density}</strong> &middot; Mood: <strong>{resolvedMood.label}</strong>
                </span>
              </div>
              <div className="living-status-actions">
                <button
                  type="button"
                  className="living-mini-action"
                  onClick={() => setIsLivingDockOpen(true)}
                >
                  <SlidersHorizontal size={12} /> Customize / Voice
                </button>
                <button type="button" className="living-mini-action" onClick={handleResetAll}>
                  <RotateCcw size={12} /> Restore Default
                </button>
              </div>
            </div>
          </div>
        )}

        {visibleSectionIds.map((sectionId, idx) => (
          <NarrativeSection key={sectionId} id={sectionId} index={idx}>
            {renderSectionById(sectionId, idx)}
          </NarrativeSection>
        ))}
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
              onClick={() => setIsLivingDockOpen(true)}
            >
              <SlidersHorizontal size={14} /> Living UI
            </button>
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

      <LivingUIDock
        isOpen={isLivingDockOpen}
        onClose={() => setIsLivingDockOpen(false)}
        layoutMode={layoutMode}
        setLayoutMode={setLayoutMode}
        density={density}
        setDensity={setDensity}
        moodSelection={moodSelection}
        setMoodSelection={setMoodSelection}
        autoMorphEnabled={autoMorphEnabled}
        setAutoMorphEnabled={setAutoMorphEnabled}
        signals={signals}
        circadian={circadian}
        onApplyPromptResult={applyPromptResult}
        onResetAll={handleResetAll}
      />

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenLivingDock={() => setIsLivingDockOpen(true)}
        onApplyQuickPrompt={handleQuickPrompt}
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
