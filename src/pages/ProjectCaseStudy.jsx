import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Calendar } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects } from '../data/projects';
import PageMeta from '../components/PageMeta';
import './ProjectCaseStudy.css';

export default function ProjectCaseStudy() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex(p => p.slug === slug);
  const project = projects[projectIndex];

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [slug]);

  if (!project) {
    return <Navigate to="/404" />;
  }

  const nextProject = projects[(projectIndex + 1) % projects.length];
  const archHeight = project.slug === 'orma-ai' ? 1060 : project.slug === 'medi-fy' ? 1020 : 880;

  return (
    <article className="case-study page-padding">
      <PageMeta
        title={`${project.title} — Case Study | Mohammed Rizvin MK`}
        description={project.summary}
        path={`/projects/${project.slug}`}
      />
      <div className="container case-study-container">

        <div className="case-study-header glass-panel">
          <div className="breadcrumb">
            <Link to="/#projects" className="back-link">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to projects</span>
            </Link>
          </div>

          <div className="case-study-title-group">
            <div className="project-badges">
              <span className={`status-badge status-${project.statusColor}`}>
                {(project.statusColor === 'progress' || project.statusColor === 'beta') && (
                  <span className="status-dot pulse" aria-hidden="true"></span>
                )}
                {project.statusColor === 'shipped' && (
                  <span className="status-dot" aria-hidden="true"></span>
                )}
                <span className="text-mono">{project.status}</span>
              </span>
              {project.period && (
                <span className="cs-meta-pill text-mono">
                  <Calendar size={12} aria-hidden="true" />
                  <span>{project.period}</span>
                </span>
              )}
              {project.role && (
                <span className="cs-meta-pill text-mono">{project.role}</span>
              )}
            </div>

            <h1 className="cs-title">{project.title}</h1>
            <p className="cs-tagline">{project.tagline}</p>

            <div className="cs-stack text-mono">
              {project.stack.map(tech => (
                <span key={tech} className="cs-tech-chip">{tech}</span>
              ))}
            </div>

            <div className="cs-links">
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <ExternalLink size={18} aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={project.demo ? 'btn btn-secondary' : 'btn btn-primary'}
                >
                  <FaGithub size={18} aria-hidden="true" />
                  <span>View on GitHub</span>
                </a>
              ) : (
                <button type="button" className="btn btn-primary disabled" disabled title="Repository private or coming soon">
                  <FaGithub size={18} aria-hidden="true" />
                  <span>Source code coming soon</span>
                </button>
              )}
              {project.docs ? (
                <a href={project.docs} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <ExternalLink size={18} aria-hidden="true" />
                  <span>Documentation</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>

        {project.overview && (
          <section className="cs-overview-panel" aria-label="Recruiter summary">
            <h2 className="cs-overview-heading">Executive Overview</h2>
            <div className="cs-overview-grid">
              <div className="cs-overview-card">
                <span className="cs-overview-label text-mono">Problem</span>
                <p>{project.overview.problem}</p>
              </div>
              <div className="cs-overview-card">
                <span className="cs-overview-label text-mono">Solution</span>
                <p>{project.overview.solution}</p>
              </div>
              <div className="cs-overview-card">
                <span className="cs-overview-label text-mono">Implementation</span>
                <p>{project.overview.implementation}</p>
              </div>
              <div className="cs-overview-card cs-overview-highlight">
                <span className="cs-overview-label text-mono">Evaluated Results</span>
                <p>{project.overview.results}</p>
              </div>
            </div>
          </section>
        )}

        {project.progressItems && (
          <div className="cs-capabilities-panel">
            <h2>Core Capabilities &amp; Release Scope</h2>
            <div className="status-grid">
              {project.progressItems.map(item => (
                <div key={item.label} className="status-item">
                  <span className="item-label">{item.label}</span>
                  <span className={`item-status text-mono status-${item.status.toLowerCase().replace(' ', '-')}`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="cs-content">
          <section className="cs-section">
            <h2>1. The Problem</h2>
            <p>{project.problem}</p>
          </section>

          <section className="cs-section">
            <h2>2. Research &amp; Approach</h2>
            <p>{project.research}</p>
          </section>

          <section className="cs-section">
            <h2>3. Architecture &amp; System Design</h2>

            {project.architectureImage ? (
              <div className="diagram-image-container">
                <img
                  src={project.architectureImage}
                  alt={`${project.title} System Architecture Diagram`}
                  className="architecture-image"
                  width={1600}
                  height={archHeight}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ) : (
              <div className="diagram-placeholder">
                <div className="diagram-content">
                  <span className="text-mono" style={{ color: 'var(--color-text-tertiary)' }}>
                    System Architecture Diagram<br />(Visual Placeholder)
                  </span>
                </div>
              </div>
            )}

            {project.architectureSteps ? (
              <div className="architecture-pipeline">
                <h3 className="pipeline-title text-mono">System Execution Pipeline</h3>
                <ol className="pipeline-steps">
                  {project.architectureSteps.map((step, idx) => (
                    <li key={idx} className="pipeline-step-item">
                      <span className="step-number text-mono">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="step-text">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : (
              <p>{project.architectureDescription}</p>
            )}
          </section>

          <section className="cs-section">
            <h2>4. Engineering Decisions</h2>
            <div className="decisions-list">
              {project.engineeringDecisions.map((decision, idx) => (
                <div key={idx} className="decision-card glass-panel">
                  <h3 className="decision-title">{decision.title}</h3>
                  <p className="decision-reasoning">{decision.reasoning}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="cs-section">
            <h2>5. Technical Challenges &amp; Trade-offs</h2>
            <p>{project.tradeoffs}</p>
          </section>

          <section className="cs-section">
            <h2>6. Lessons Learned</h2>
            <p>{project.lessonsLearned}</p>
          </section>

          <section className="cs-section">
            <h2>7. Release Status &amp; Roadmap</h2>
            <p>{project.roadmap}</p>
          </section>
        </div>

        <div className="cs-footer">
          <Link to={`/projects/${nextProject.slug}`} className="next-project-card glass-panel glass-panel-hover">
            <span className="next-label">Next Project</span>
            <h3 className="next-title">{nextProject.title}</h3>
            <ArrowRight size={24} className="next-icon" aria-hidden="true" />
          </Link>
        </div>

      </div>
    </article>
  );
}
