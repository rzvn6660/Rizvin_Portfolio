import React, { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Download, ExternalLink, Clock, FileText, Eye } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import PageMeta from '../components/PageMeta';
import './ResumePage.css';

const UAE_RESUME_URL = '/resume/resume-uae.pdf';
const INDIA_RESUME_URL = '/resume/resume-india.pdf';

const RESUMES = {
  uae: {
    id: 'uae',
    label: 'UAE Edition',
    shortLabel: 'UAE',
    location: 'Sharjah, UAE · Visa Holder',
    summary: 'Updated UAE resume with UAE contact details, family-sponsored residence visa status, and verified project metrics.',
    url: UAE_RESUME_URL,
    filename: 'resume-uae.pdf'
  },
  india: {
    id: 'india',
    label: 'India (General)',
    shortLabel: 'India',
    location: 'Kerala, India',
    summary: 'General edition with India contact details for India and remote AI engineering roles.',
    url: INDIA_RESUME_URL,
    filename: 'resume-india.pdf'
  }
};

export default function ResumePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryRegion = searchParams.get('region')?.toLowerCase();
  const shouldReduceMotion = useReducedMotion();
  const tabRefs = useRef({});

  const [activeRegion, setActiveRegion] = useState(() =>
    queryRegion === 'india' ? 'india' : 'uae'
  );

  const [lastModifiedDates, setLastModifiedDates] = useState({
    uae: 'Nov 2026',
    india: 'Sep 2026'
  });

  useEffect(() => {
    if (queryRegion === 'india' || queryRegion === 'uae') {
      setActiveRegion(queryRegion);
    }
  }, [queryRegion]);

  useEffect(() => {
    const fetchLastModified = async (region, path) => {
      try {
        const res = await fetch(path, { method: 'HEAD' });
        if (res.ok) {
          const mod = res.headers.get('Last-Modified');
          if (mod) {
            const formatted = new Date(mod).toLocaleDateString('en-US', {
              month: 'short',
              year: 'numeric'
            });
            setLastModifiedDates(prev => ({ ...prev, [region]: formatted }));
          }
        }
      } catch {
        // Fallback default
      }
    };

    fetchLastModified('uae', UAE_RESUME_URL);
    fetchLastModified('india', INDIA_RESUME_URL);
  }, []);

  const handleRegionSwitch = (region) => {
    if (region === activeRegion) return;
    setActiveRegion(region);
    setSearchParams({ region }, { replace: true });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next = activeRegion === 'uae' ? 'india' : 'uae';
      handleRegionSwitch(next);
      tabRefs.current[next]?.focus();
    }
  };

  const current = RESUMES[activeRegion];
  const updatedDate = lastModifiedDates[activeRegion] || 'Nov 2026';

  return (
    <div className="resume-page-wrapper">
      <PageMeta
        title="Resume | Mohammed Rizvin MK — AI Engineer"
        description="Download or preview Mohammed Rizvin MK's UAE and India resumes detailing AI Engineering projects (ORMA AI, TRIEM, Medi-Fy), skills, education, and certifications."
        path="/resume"
      />
      <div className="resume-container">
        <div className="resume-top-nav">
          <Link to="/" className="resume-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </div>

        <header className="resume-header">
          <span className="resume-kicker text-mono">
            AI Engineer · Generative AI · LLMs · NLP · AI Agents · Speech AI
          </span>
          <h1 className="resume-title">Resume — Mohammed Rizvin MK</h1>
          <p className="resume-subtitle">
            B.Tech AI &amp; Data Science graduate building end-to-end systems across NLP, LLMs, AI agents, and speech AI. Download either the UAE or India edition below, or preview inline on desktop.
          </p>
        </header>

        <section className="resume-editions-grid" aria-label="Resume versions and downloads">
          {(['uae', 'india']).map((key) => {
            const opt = RESUMES[key];
            const isSelected = activeRegion === key;
            const modDate = lastModifiedDates[key];

            return (
              <div
                key={opt.id}
                className={`resume-edition-card glass-panel ${isSelected ? 'is-selected' : ''}`}
              >
                <div className="edition-card-top">
                  <div className="edition-title-group">
                    <span className="edition-icon-wrap" aria-hidden="true">
                      <FileText size={16} />
                    </span>
                    <div>
                      <h2 className="edition-title">{opt.label}</h2>
                      <p className="edition-meta text-mono">
                        {opt.location} · {modDate}
                      </p>
                    </div>
                  </div>
                  {isSelected && (
                    <span className="edition-active-pill text-mono">Previewing</span>
                  )}
                </div>

                <p className="edition-desc">{opt.summary}</p>

                <div className="edition-actions">
                  <a
                    href={opt.url}
                    download={opt.filename}
                    className="resume-btn resume-btn-primary"
                    aria-label={`Download ${opt.label} Resume PDF`}
                  >
                    <Download size={15} aria-hidden="true" />
                    <span>Download {opt.shortLabel} PDF</span>
                  </a>

                  <a
                    href={opt.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resume-btn resume-btn-secondary"
                    aria-label={`Open ${opt.label} Resume PDF in new tab`}
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>Open PDF</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleRegionSwitch(key)}
                    aria-pressed={isSelected}
                    className={`resume-btn resume-btn-preview ${isSelected ? 'is-active' : ''}`}
                    aria-label={`Preview ${opt.label} Resume`}
                  >
                    <Eye size={15} aria-hidden="true" />
                    <span>{isSelected ? 'Active' : 'Preview'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        <div className="resume-preview-toolbar">
          <div
            className="resume-switcher"
            role="tablist"
            aria-label="Resume preview selector"
            onKeyDown={handleKeyDown}
          >
            {(['uae', 'india']).map((key) => {
              const opt = RESUMES[key];
              const isSelected = activeRegion === key;
              return (
                <button
                  key={opt.id}
                  ref={(el) => {
                    tabRefs.current[opt.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${opt.id}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleRegionSwitch(key)}
                  className={`resume-tab-btn ${isSelected ? 'is-active' : ''}`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="resume-tab-pill"
                      className="resume-tab-pill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 450, damping: 35 }
                      }
                    />
                  )}
                  <span className="tab-label">{opt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="resume-updated">
            <Clock size={13} aria-hidden="true" />
            <span>Active: {current.label} ({updatedDate})</span>
          </div>
        </div>

        <p className="resume-mobile-note">
          On mobile browsers where inline PDF embeds don&apos;t render, use <strong>Download PDF</strong> or <strong>Open PDF</strong> above.
        </p>

        <div className="resume-preview-wrapper">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRegion}
              id={`panel-${activeRegion}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeRegion}`}
              tabIndex={0}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="resume-preview-card"
            >
              <iframe
                src={`${current.url}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                title={`Mohammed Rizvin MK Resume - ${current.label}`}
                className="resume-pdf-frame"
                loading="eager"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="resume-footer">
          <div className="resume-actions">
            <a
              href={current.url}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-btn resume-btn-secondary"
              aria-label={`Open ${current.label} Resume in new tab`}
            >
              <ExternalLink size={15} aria-hidden="true" />
              <span>Open in New Tab</span>
            </a>
            <a
              href={current.url}
              download={current.filename}
              className="resume-btn resume-btn-primary"
              aria-label={`Download ${current.label} Resume PDF`}
            >
              <Download size={15} aria-hidden="true" />
              <span>Download {current.shortLabel} PDF</span>
            </a>
          </div>

          <div className="resume-next-links">
            <Link to="/#projects" className="resume-nav-link">
              <span>Explore AI Projects</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <span className="resume-next-sep" aria-hidden="true">·</span>
            <Link to="/#contact" className="resume-nav-link">
              <span>Contact Mohammed Rizvin</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
