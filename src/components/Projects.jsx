import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';
import { ProjectPanelVisual } from './ProjectVisuals';

const ProjectCard = ({ project, index }) => (
  <a
    href={project.url}
    className={`card card--row project-card proj-theme-${index % 6} span-4`}
    target="_blank"
    rel="noopener noreferrer"
  >
    <ProjectPanelVisual index={index} title={project.title} />
    <h3 className="card__title">{project.title}</h3>
    <p className="card__text">{project.desc}</p>
    <div className="project-card__foot">
      <div className="project-card__tags">
        {project.tags.slice(0, 3).map((tag, i) => (
          <span className="project-card__tag" key={i}>
            {tag}
          </span>
        ))}
      </div>
      <span className="card__link">
        {project.linkText}
        <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
          <path className="m-arrow__stem" d="M1 6h8" />
          <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
        </svg>
      </span>
    </div>
  </a>
);

const Projects = () => {
  const { language } = useLanguage();
  const t = content[language].projects;

  const firstGroup = t.items.slice(0, 3);
  const secondGroup = t.items.slice(3);

  return (
    <section className="section g2 g2m" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <div className="group">
          <div className="section-head">
            <h2 id="projects-h">
              {t.title}. <span className="muted">{t.subtitle}</span>
            </h2>
          </div>
          <div className="grid grid--top">
            {firstGroup.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </div>

        <div className="group">
          <div className="grid grid--top">
            {secondGroup.map((project, index) => (
              <ProjectCard key={index + 3} project={project} index={index + 3} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
