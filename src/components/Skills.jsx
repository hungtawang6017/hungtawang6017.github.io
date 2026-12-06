import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';
import { DomainDiagram } from './ProjectVisuals';

const Skills = () => {
  const { language } = useLanguage();
  const t = content[language].skills;

  return (
    <section className="section" id="skills" aria-labelledby="skills-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="skills-h">
            {t.title}. <span className="muted">{t.subtitle}</span>
          </h2>
        </div>

        <div className="grid grid--middle">
          <div className="span-6 skills-rows">
            <ul className="rows">
              {t.items.map((skill, index) => (
                <li key={index} className={`skill-item skill-item--${index}`}>
                  <span className="rows__name">
                    {skill.title}
                    <small>{skill.desc}</small>
                  </span>
                  <span className="rows__value muted">
                    <span className="skill-dot" aria-hidden="true" />0{index + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="span-6 start-7 skills-stage panel" data-visual>
            <DomainDiagram />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
