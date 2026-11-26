import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

function NavLinks({ isHome, pathname, onNavigate }) {
  return (
    <>
      {isHome ? (
        <>
          <a href="#focus" onClick={onNavigate} className="nav-link">Focus</a>
          <a href="#projects" onClick={onNavigate} className="nav-link">Projects</a>
          <a href="#github" onClick={onNavigate} className="nav-link">GitHub</a>
          <a href="#experience" onClick={onNavigate} className="nav-link">Experience</a>
          <a href="#certifications" onClick={onNavigate} className="nav-link">Certifications</a>
        </>
      ) : (
        <Link to="/" onClick={onNavigate} className="nav-link">← Back to Home</Link>
      )}
      <Link
        to="/resume"
        onClick={onNavigate}
        className="nav-link"
        aria-current={pathname === '/resume' ? 'page' : undefined}
      >
        Resume
      </Link>
      {isHome && (
        <a href="#contact" onClick={onNavigate} className="btn btn-primary nav-cta">
          Contact
        </a>
      )}
    </>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const toggleBtnRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    if (mobileMenuOpen) {
      closeBtnRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link
          to="/"
          className="branding-logo"
          onClick={closeMenu}
          aria-current={isHome ? 'page' : undefined}
        >
          <span className="branding-title">Mohammed Rizvin</span>
          <span className="branding-subtitle">
            <span className="branding-role" style={{ color: 'var(--color-accent-secondary)' }}>AI Engineer</span>
            <span className="branding-extra">
              <span className="branding-dot" aria-hidden="true">•</span>
              Generative AI · LLMs · NLP · AI Agents · Speech AI
            </span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          <NavLinks isHome={isHome} pathname={location.pathname} onNavigate={closeMenu} />
        </nav>

        <button
          ref={toggleBtnRef}
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      <div
        className={`mobile-nav-backdrop ${mobileMenuOpen ? 'open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <div
        id="mobile-navigation-drawer"
        className={`mobile-nav-menu ${mobileMenuOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        inert={!mobileMenuOpen || undefined}
      >
        <div className="mobile-drawer-header">
          <span className="mobile-drawer-label text-mono">Navigation</span>
          <button
            ref={closeBtnRef}
            type="button"
            className="mobile-drawer-close"
            onClick={() => {
              closeMenu();
              toggleBtnRef.current?.focus();
            }}
            aria-label="Close navigation menu"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-nav" aria-label="Mobile">
          <NavLinks isHome={isHome} pathname={location.pathname} onNavigate={closeMenu} />
        </nav>
      </div>
    </header>
  );
}
