import React from 'react';
import PageMeta from '../components/PageMeta';
import Hero from '../components/Hero';
import SkillStrip from '../components/SkillStrip';
import ProjectCard from '../components/ProjectCard';
import GitHubSection from '../components/GitHubSection';
import ExperienceEducation from '../components/ExperienceEducation';
import Certifications from '../components/Certifications';
import ConnectResearch from '../components/ConnectResearch';
import Contact from '../components/Contact';
import { projects } from '../data/projects';

export default function Home() {
  const featuredProject = projects.find(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <>
      <PageMeta
        title="Mohammed Rizvin MK | AI Engineer"
        description="AI Engineer specializing in Generative AI, LLMs, NLP, AI Agents, Speech AI, and OCR—featuring ORMA AI, TRIEM, and Medi-Fy."
        path="/"
      />
      <Hero />
      <SkillStrip />

      <section id="projects" className="section-padding">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Selected Work</h2>
            <p className="section-subtitle">Applied AI systems engineered across speech, language, OCR, and backend APIs.</p>
          </div>

          <div className="projects-grid">
            {featuredProject && (
              <ProjectCard project={featuredProject} index={0} />
            )}

            {otherProjects.map((project, idx) => (
              <ProjectCard key={project.slug} project={project} index={idx + 1} />
            ))}
          </div>
        </div>
      </section>

      <GitHubSection />
      <ExperienceEducation />
      <Certifications />
      <ConnectResearch />
      <Contact />
    </>
  );
}
