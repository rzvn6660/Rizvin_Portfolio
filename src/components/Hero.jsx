import React from 'react';
import { Link } from 'react-router-dom';
import AuroraBackground from './AuroraBackground';
import { Download, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import './Hero.css';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 1, y: 0 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.25,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section id="hero" className="hero-section" aria-label="Introduction">
      <AuroraBackground />
      <div className="container hero-container">

        {/* Left Column: Identity, Positioning & Primary CTAs */}
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial={false}
          animate="visible"
        >
          {/* Main Identity: Dominant Name & Role */}
          <motion.div variants={itemVariants} className="hero-identity-group">
            <h1 className="hero-name">Mohammed Rizvin MK</h1>
            <p className="hero-role-title">AI Engineer</p>
          </motion.div>

          {/* Core Technical Positioning */}
          <motion.div variants={itemVariants} className="hero-positioning" aria-label="Core AI specializations">
            <span>Generative AI</span>
            <span className="hero-bullet" aria-hidden="true">·</span>
            <span>LLMs</span>
            <span className="hero-bullet" aria-hidden="true">·</span>
            <span>NLP</span>
            <span className="hero-bullet" aria-hidden="true">·</span>
            <span>AI Agents</span>
            <span className="hero-bullet" aria-hidden="true">·</span>
            <span>Speech AI</span>
          </motion.div>

          {/* High-Impact Value Statement */}
          <motion.p variants={itemVariants} className="hero-description">
            B.Tech AI &amp; Data Science graduate building end-to-end AI systems across NLP, LLMs, AI agents, speech pipelines, and OCR—combining deterministic software workflows with practical model integration.
          </motion.p>

          {/* Prioritized Actions & Secondary Resume Access */}
          <motion.div variants={itemVariants} className="hero-cta-wrapper">
            <div className="hero-primary-actions">
              <a href="#projects" className="btn btn-primary hero-btn-primary">
                <span>View Projects</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-secondary hero-btn-secondary">
                <span>Get in Touch</span>
              </a>
            </div>

            {/* Clean, Non-Distracting Resume Access */}
            <div className="hero-resume-control" role="group" aria-label="Resume downloads by region">
              <span className="hero-resume-label">
                <Download size={13} className="hero-resume-icon" aria-hidden="true" />
                <span>Resume:</span>
              </span>
              <div className="hero-resume-links">
                <Link
                  to="/resume?region=uae"
                  className="hero-resume-link"
                  aria-label="View or download UAE resume"
                >
                  UAE
                </Link>
                <span className="hero-resume-divider" aria-hidden="true">·</span>
                <Link
                  to="/resume?region=india"
                  className="hero-resume-link"
                  aria-label="View or download India resume"
                >
                  India
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Approved 4:5 Squircle Professional Portrait */}
        <motion.div
          className="hero-visual"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.3,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          <div className="hero-portrait-container">
            {/* Extremely subtle ambient glow */}
            <div className="hero-portrait-aura" aria-hidden="true" />

            <div className="hero-portrait-frame">
              <img
                src="/profile.jpg"
                alt="Mohammed Rizvin MK - AI Engineer"
                className="hero-portrait-img"
                width="853"
                height="1024"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <div className="hero-portrait-fade" aria-hidden="true" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
