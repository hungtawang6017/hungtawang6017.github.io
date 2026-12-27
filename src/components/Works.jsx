import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';
import { WorkPanelVisual } from './ProjectVisuals';

const WorkCard = ({ work, index, spanClass }) => (
  <a
    href={work.url}
    className={`card card--row project-card work-card proj-theme-${index % 6} ${spanClass}`}
    target="_blank"
    rel="noopener noreferrer"
  >
    <WorkPanelVisual index={index} title={work.title} />
    <h3 className="card__title">{work.title}</h3>
    <p className="card__text">{work.desc}</p>
    <div className="project-card__foot">
      <div className="project-card__tags">
        {work.tags.slice(0, 3).map((tag, i) => (
          <span className="project-card__tag" key={i}>
            {tag}
          </span>
        ))}
      </div>
      <span className="card__link">
        {work.linkText}
        <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
          <path className="m-arrow__stem" d="M1 6h8" />
          <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
        </svg>
      </span>
    </div>
  </a>
);

const Works = () => {
  const { language } = useLanguage();
  const t = content[language].works;

  return (
    <section className="section" id="works" aria-labelledby="works-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="works-h">
            {t.title} <span className="muted">{t.subtitle}</span>
          </h2>
        </div>
        <div className="grid grid--top works-grid">
          {t.items.map((work, index) => (
            <WorkCard
              key={index}
              work={work}
              index={index}
              spanClass={t.items.length === 5 && index >= 2 ? 'span-4' : 'span-6'}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;
