import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

const Experience = () => {
  const { language } = useLanguage();
  const t = content[language].experience;

  return (
    <section className="section" id="experience-section" aria-labelledby="experience-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="experience-h">
            {t.title}. <span className="muted">{t.subtitle}</span>
          </h2>
        </div>
        <ul className="rows">
          {t.items.map((item, index) => (
            <li key={index}>
              <div>
                <span className="rows__name">
                  {item.company}
                  <small>
                    {item.position} &middot; {item.location}
                  </small>
                </span>
                <p className="about-resume__desc">{item.desc}</p>
              </div>
              <span className="rows__value">{item.duration}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Experience;
