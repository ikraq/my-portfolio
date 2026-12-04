import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Search, FileText, SlidersHorizontal } from 'lucide-react';
import BrandMark from './BrandMark';
import './Navbar.css';

const ALL_NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'datalab', label: 'SQL Lab' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({
  theme,
  toggleTheme,
  activeSection,
  visibleSections,
  activeMorphLabel = 'Living UI',
  isMorphed = false,
  onOpenLivingDock,
  onOpenResume,
  onOpenCommandPalette,
  onHireClick,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = visibleSections
    ? ALL_NAV_ITEMS.filter((item) => item.id === 'home' || visibleSections.includes(item.id))
    : ALL_NAV_ITEMS;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'glass navbar-scrolled' : ''}`} aria-label="Primary Navigation">
      <div className="container nav-container">
        <a
          href="#home"
          className="logo"
          title="Ikraq — Software Engineering & Data Analytics"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <BrandMark size={36} className="logo-emblem" />
          <span className="logo-text">Ikraq<span>.</span></span>
        </a>

        <div className="desktop-menu">
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeSection === item.id ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              onClick={onOpenLivingDock}
              className={`nav-living-pill ${isMorphed ? 'morphed' : ''}`}
              title="Open Self-Morphing Living UI & Voice Controller (Ctrl+J)"
              aria-label="Open Living UI Controller"
            >
              <SlidersHorizontal size={14} />
              <span>{activeMorphLabel}</span>
            </button>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="nav-icon-pill"
              title="Quick Navigation (Ctrl+K)"
              aria-label="Open Quick Navigation Palette"
            >
              <Search size={14} />
              <kbd>Ctrl K</kbd>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="nav-icon-btn"
              title="Preview & Save Resume"
              aria-label="Preview Resume"
            >
              <FileText size={16} />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button type="button" onClick={onHireClick} className="btn btn-primary nav-cta">
              Hire as Intern
            </button>
          </div>
        </div>

        <div className="mobile-toggle-group">
          <button
            type="button"
            onClick={onOpenLivingDock}
            className={`theme-toggle ${isMorphed ? 'morphed-mobile' : ''}`}
            aria-label="Open Living UI & Voice Controller"
          >
            <SlidersHorizontal size={17} />
          </button>
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="theme-toggle"
            aria-label="Open Quick Navigation Palette"
          >
            <Search size={17} />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="mobile-menu-actions">
            <button
              type="button"
              className="btn btn-outline mobile-btn"
              onClick={() => {
                setIsOpen(false);
                onOpenResume();
              }}
            >
              <FileText size={16} /> Preview Resume
            </button>
            <button
              type="button"
              className="btn btn-primary mobile-btn"
              onClick={() => {
                setIsOpen(false);
                onHireClick();
              }}
            >
              Hire as Intern
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
