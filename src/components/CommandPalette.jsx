import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  X,
  ArrowRight,
  Copy,
  FileText,
  Moon,
  Sun,
  Play,
  ExternalLink,
} from 'lucide-react';
import { profileData, flagshipProject } from '../data/portfolioData';
import './CommandPalette.css';

const CommandPalette = ({
  isOpen,
  onClose,
  theme,
  toggleTheme,
  onOpenResume,
  onOpenLivingDock,
  onApplyQuickPrompt,
  onCopy,
  onRunConsole,
  onRunLabPreset,
  onHireClick,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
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

  const jumpTo = (id) => {
    onClose();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const actions = [
    {
      id: 'living-dock',
      group: 'Living UI',
      label: 'Open Voice-to-Layout & Living UI Controller (Ctrl+J)',
      icon: Play,
      run: () => {
        onClose();
        onOpenLivingDock?.();
      },
    },
    {
      id: 'morph-essentials',
      group: 'Living UI',
      label: 'Morph UI: "Strip this down to essentials"',
      icon: ArrowRight,
      run: () => {
        onClose();
        onApplyQuickPrompt?.('Strip this down to essentials');
      },
    },
    {
      id: 'morph-editorial',
      group: 'Living UI',
      label: 'Morph UI: "Switch to an editorial view"',
      icon: ArrowRight,
      run: () => {
        onClose();
        onApplyQuickPrompt?.('Switch to an editorial view');
      },
    },
    {
      id: 'morph-reset',
      group: 'Living UI',
      label: 'Morph UI: "Reset layout"',
      icon: ArrowRight,
      run: () => {
        onClose();
        onApplyQuickPrompt?.('Reset layout');
      },
    },
    {
      id: 'hire',
      group: 'Quick Actions',
      label: 'Hire Ikraq for Internship (Jump to Contact Form)',
      icon: ArrowRight,
      run: () => {
        onClose();
        onHireClick();
      },
    },
    {
      id: 'resume',
      group: 'Quick Actions',
      label: 'Open Printable Resume / CV Preview',
      icon: FileText,
      run: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      id: 'run-demo',
      group: 'Quick Actions',
      label: 'Run Hero Analytics Snapshot',
      icon: Play,
      run: () => {
        onClose();
        document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
        onRunConsole();
      },
    },
    {
      id: 'sql-risk-lab',
      group: 'SQL & Data Lab',
      label: 'Execute Live SAKT Academic Risk SQL Query',
      icon: Play,
      run: () => {
        onClose();
        onRunLabPreset?.('risk-detection');
      },
    },
    {
      id: 'sql-dirty-lab',
      group: 'SQL & Data Lab',
      label: 'Inspect Dirty Data Audit in Live SQL Lab',
      icon: Play,
      run: () => {
        onClose();
        onRunLabPreset?.('anomaly-audit');
      },
    },
    {
      id: 'copy-email',
      group: 'Contact',
      label: `Copy Email (${profileData.email})`,
      icon: Copy,
      run: () => {
        onCopy(profileData.email, 'Email copied: ' + profileData.email);
        onClose();
      },
    },
    {
      id: 'copy-phone',
      group: 'Contact',
      label: `Copy Phone (${profileData.phoneDisplay})`,
      icon: Copy,
      run: () => {
        onCopy(profileData.phoneDisplay, 'Phone copied: ' + profileData.phoneDisplay);
        onClose();
      },
    },
    {
      id: 'github-profile',
      group: 'Links',
      label: 'Open GitHub Profile (github.com/ikraq)',
      icon: ExternalLink,
      run: () => {
        window.open(profileData.githubUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'sakt-repo',
      group: 'Links',
      label: 'Open SAKT Final Year Project Repository',
      icon: ExternalLink,
      run: () => {
        window.open(flagshipProject.githubUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'theme',
      group: 'Preferences',
      label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      icon: theme === 'dark' ? Sun : Moon,
      run: () => {
        toggleTheme();
        onClose();
      },
    },
    { id: 'nav-edu', group: 'Sections', label: 'Go to Education & Certifications', icon: ArrowRight, run: () => jumpTo('education') },
    { id: 'nav-skills', group: 'Sections', label: 'Go to Technical Skills', icon: ArrowRight, run: () => jumpTo('skills') },
    { id: 'nav-projects', group: 'Sections', label: 'Go to Flagship Project (SAKT)', icon: ArrowRight, run: () => jumpTo('projects') },
    { id: 'nav-datalab', group: 'Sections', label: 'Go to In-Browser SQL & Data Cleaning Lab', icon: ArrowRight, run: () => jumpTo('datalab') },
    { id: 'nav-exp', group: 'Sections', label: 'Go to Experience & Strengths', icon: ArrowRight, run: () => jumpTo('experience') },
  ];

  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? actions.filter(
        (item) =>
          item.label.toLowerCase().includes(normalized) ||
          item.group.toLowerCase().includes(normalized)
      )
    : actions;

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Navigation Palette"
      onClick={onClose}
    >
      <div className="cmd-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={18} className="cmd-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, copy email, open resume, toggle theme..."
            aria-label="Search portfolio actions"
          />
          <button type="button" onClick={onClose} className="cmd-close" aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching action found for &ldquo;{query}&rdquo;.</div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="cmd-item"
                  onClick={item.run}
                >
                  <div className="cmd-item-left">
                    <Icon size={16} className="cmd-item-icon" />
                    <span>{item.label}</span>
                  </div>
                  <span className="cmd-item-group">{item.group}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
