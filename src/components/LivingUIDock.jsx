import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Mic,
  MicOff,
  Sparkles,
  RotateCcw,
  SlidersHorizontal,
  Activity,
  Lock,
  Unlock,
  Send,
  SunMoon,
} from 'lucide-react';
import {
  LAYOUT_MODES,
  MOOD_PALETTES,
  parseLayoutIntent,
} from '../utils/livingEngine';
import './LivingUIDock.css';

const QUICK_PROMPTS = [
  'Strip this down to essentials',
  'Switch to an editorial view',
  'Focus on data & SQL',
  'Software engineering view',
  'Midnight comfort mode',
  'Reset layout',
];

const LivingUIDock = ({
  isOpen,
  onClose,
  layoutMode,
  setLayoutMode,
  density,
  setDensity,
  moodSelection,
  setMoodSelection,
  autoMorphEnabled,
  setAutoMorphEnabled,
  signals,
  circadian,
  onApplyPromptResult,
  onResetAll,
}) => {
  const [promptInput, setPromptInput] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore already-stopped recognition
        }
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const executePrompt = (text) => {
    const parsed = parseLayoutIntent(text);
    if (!parsed.ok) {
      setFeedback({ type: 'error', text: parsed.message });
      return;
    }
    onApplyPromptResult(parsed);
    setFeedback({ type: 'success', text: parsed.summary });
    setPromptInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executePrompt(promptInput);
  };

  const handleVoiceToggle = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setFeedback({
        type: 'error',
        text: 'Browser speech recognition is unavailable here — type a command or pick a quick chip below.',
      });
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      recognitionRef.current = rec;

      rec.onstart = () => {
        setIsListening(true);
        setFeedback({ type: 'success', text: 'Listening... speak a layout command (e.g. "Switch to an editorial view").' });
      };
      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        setPromptInput(transcript);
        executePrompt(transcript);
      };
      rec.onerror = () => {
        setIsListening(false);
        setFeedback({
          type: 'error',
          text: 'Microphone access was blocked or unavailable — type any command below instead.',
        });
      };
      rec.onend = () => {
        setIsListening(false);
      };
      rec.start();
    } catch {
      setIsListening(false);
      setFeedback({
        type: 'error',
        text: 'Could not start speech input — type any layout command below instead.',
      });
    }
  };

  return (
    <div
      className="living-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="living-dock-title"
      onClick={onClose}
    >
      <div className="living-panel" onClick={(e) => e.stopPropagation()}>
        <div className="living-panel-header">
          <div className="living-title-group">
            <span className="living-badge">
              <Sparkles size={14} /> Adaptive Living Interface
            </span>
            <h2 id="living-dock-title">Self-Morphing UI &amp; Voice Controller</h2>
          </div>

          <div className="living-header-actions">
            <button
              type="button"
              className="living-header-btn"
              onClick={() => {
                onResetAll();
                setFeedback({ type: 'success', text: 'Reset all layout, mood & telemetry states.' });
              }}
            >
              <RotateCcw size={14} /> Reset
            </button>
            <button
              type="button"
              className="living-close-btn"
              onClick={onClose}
              aria-label="Close Living UI Controller"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="living-body">
          {/* Voice-to-Layout & Prompt Decluttering */}
          <div className="living-block">
            <div className="living-block-head">
              <span className="block-eyebrow">
                <SlidersHorizontal size={14} /> Voice-to-Layout &amp; Natural Prompt Declutter
              </span>
              <span className="block-meta">Instant reflow</span>
            </div>

            <form className="prompt-bar" onSubmit={handleSubmit}>
              <button
                type="button"
                onClick={handleVoiceToggle}
                className={`mic-btn ${isListening ? 'listening' : ''}`}
                title="Speak a layout command"
                aria-label="Toggle voice layout command"
              >
                {isListening ? <MicOff size={16} /> : <Mic size={16} />}
              </button>
              <input
                ref={inputRef}
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder='Try: "strip this down to essentials" or "switch to an editorial view"'
                aria-label="Layout prompt command"
              />
              <button type="submit" className="btn btn-primary btn-sm prompt-apply-btn">
                Morph <Send size={13} />
              </button>
            </form>

            <div className="quick-prompts-row">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  className="quick-prompt-chip"
                  onClick={() => executePrompt(q)}
                >
                  {q}
                </button>
              ))}
            </div>

            {feedback && (
              <div className={`prompt-feedback ${feedback.type}`} role="status">
                {feedback.text}
              </div>
            )}
          </div>

          {/* Behavioral Telemetry + Auto-Morph Guardrail */}
          <div className="living-block">
            <div className="living-block-head">
              <span className="block-eyebrow">
                <Activity size={14} /> Live Behavioral Telemetry
              </span>
              <button
                type="button"
                className={`automorph-toggle ${autoMorphEnabled ? 'enabled' : ''}`}
                onClick={() => setAutoMorphEnabled((v) => !v)}
              >
                {autoMorphEnabled ? <Unlock size={13} /> : <Lock size={13} />}
                <span>{autoMorphEnabled ? 'Auto-Morph ON' : 'Layout Pinned'}</span>
              </button>
            </div>

            <div className="telemetry-grid">
              <div className="telemetry-cell">
                <span>Data &amp; SQL Signals</span>
                <strong>{signals.data || 0}</strong>
              </div>
              <div className="telemetry-cell">
                <span>Software Eng Signals</span>
                <strong>{signals.swe || 0}</strong>
              </div>
              <div className="telemetry-cell">
                <span>Recruiter Fast Signals</span>
                <strong>{signals.recruiter || 0}</strong>
              </div>
            </div>
            <p className="telemetry-note">
              UX Guardrail: Never shifts sections while you type in the SQL Lab or Contact form; you
              can pin any layout anytime.
            </p>
          </div>

          {/* Layout Mode, Density & Mood Matrix */}
          <div className="living-two-col">
            <div className="living-block">
              <div className="living-block-head">
                <span className="block-eyebrow">Section Architecture</span>
              </div>
              <div className="pill-select-group">
                {Object.values(LAYOUT_MODES).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    className={`mode-chip-btn ${layoutMode === mode.id ? 'active' : ''}`}
                    onClick={() => {
                      setLayoutMode(mode.id);
                      if (mode.id === 'editorial') setDensity('editorial');
                      else if (mode.id === 'essentials') setDensity('compact');
                      else setDensity('comfortable');
                      setAutoMorphEnabled(false);
                    }}
                  >
                    <span>{mode.label}</span>
                    <small>{mode.badge}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="living-block">
              <div className="living-block-head">
                <span className="block-eyebrow">
                  <SunMoon size={14} /> Mood &amp; Typography Density
                </span>
              </div>
              <div className="pill-select-group">
                {Object.values(MOOD_PALETTES).map((mood) => (
                  <button
                    key={mood.id}
                    type="button"
                    className={`mode-chip-btn ${moodSelection === mood.id ? 'active' : ''}`}
                    onClick={() => setMoodSelection(mood.id)}
                  >
                    <span>{mood.label}</span>
                    <small>{mood.id === 'auto' ? circadian.label : mood.dataMood}</small>
                  </button>
                ))}
              </div>

              <div className="density-switcher" role="group" aria-label="Layout density">
                {['comfortable', 'compact', 'editorial'].map((d) => (
                  <button
                    key={d}
                    type="button"
                    className={`density-btn ${density === d ? 'active' : ''}`}
                    onClick={() => setDensity(d)}
                  >
                    {d.charAt(0).toUpperCase() + d.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LivingUIDock;
