import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Search, FileText } from 'lucide-react';
import BrandMark from './BrandMark';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'datalab', label: 'SQL Lab' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({ theme, toggleTheme, activeSection, onOpenResume, onOpenCommandPalette, onHireClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
            {NAV_ITEMS.map((item) => (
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
              onClick={onOpenCommandPalette}
              className="nav-icon-pill"
              title="Quick Navigation (Ctrl+K)"
              aria-label="Open Quick Navigation Palette"
            >
              <Search size={15} />
              <span>Quick Jump</span>
              <kbd>Ctrl K</kbd>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="nav-icon-btn"
              title="Preview & Save Resume"
              aria-label="Preview Resume"
            >
              <FileText size={17} />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button type="button" onClick={onHireClick} className="btn btn-primary nav-cta">
              Hire as Intern
            </button>
          </div>
        </div>

        <div className="mobile-toggle-group">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="theme-toggle"
            aria-label="Open Quick Navigation Palette"
          >
            <Search size={18} />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {NAV_ITEMS.map((item) => (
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
              <FileText size={17} /> Preview Resume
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
