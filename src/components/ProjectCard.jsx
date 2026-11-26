import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import './ProjectCard.css';

export default function ProjectCard({ project, index = 0 }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.08,
  });

  const displayedStack = (project.cardStack || project.stack).slice(0, 5);
  const hasLiveStatus = project.statusColor === 'progress' || project.statusColor === 'beta';

  return (
    <article
      ref={ref}
      className={`project-card ${project.featured ? 'featured' : ''} ${inView ? 'in-view' : ''}`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      {project.coverImage && (
        <img
          src={project.coverImage}
          alt={project.coverAlt || `${project.title} software interface`}
          className="project-card-cover"
          width={1600}
          height={1000}
          loading={project.featured ? 'eager' : 'lazy'}
          decoding="async"
        />
      )}

      <div className="project-card-content">
        <header className="project-card-header">
          <div className="project-badges">
            <span className={`status-badge status-${project.statusColor}`}>
              {(hasLiveStatus || project.statusColor === 'shipped') && (
                <span
                  className={`status-dot ${hasLiveStatus ? 'pulse' : ''}`}
                  aria-hidden="true"
                />
              )}
              <span className="text-mono">{project.status}</span>
            </span>
            {project.featured && (
              <span className="featured-badge text-mono">Featured Project</span>
            )}
          </div>
          <h3 className="project-title">{project.title}</h3>
        </header>

        <div className="project-card-body">
          {project.summary && (
            <p className="project-summary">{project.summary}</p>
          )}

          <ul className="project-stack" role="list" aria-label="Core technologies">
            {displayedStack.map((tech) => (
              <li key={tech} className="tech-chip text-mono">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <footer className="project-card-footer">
          <Link
            to={`/projects/${project.slug}`}
            className="project-action-primary"
            aria-label={`View Case Study for ${project.title}`}
          >
            <span>View Case Study</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>

          <div className="project-links">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-secondary"
                aria-label={`GitHub repository for ${project.title}`}
              >
                <FaGithub size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-secondary project-action-demo"
                aria-label={`Live Demo for ${project.title}`}
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </footer>
      </div>
    </article>
  );
}
