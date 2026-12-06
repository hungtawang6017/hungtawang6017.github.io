import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';
import { Mail, Github } from 'lucide-react';

const Contact = () => {
  const { language } = useLanguage();
  const t = content[language].contact;

  return (
    <section className="section" aria-labelledby="contact-page-h">
      <div className="wrap">
        <div className="section-head">
          <h1 id="contact-page-h">
            {t.title}. <span className="muted">{t.subtitle}</span>
          </h1>
        </div>
        <div className="grid grid--top">
          <a href={`mailto:${t.email}`} className="card span-6">
            <div className="skill-card__icon" aria-hidden="true">
              <Mail size={20} />
            </div>
            <h2 className="card__title">Email</h2>
            <p className="card__text">{t.email}</p>
          </a>
          <a
            href="https://github.com/HungTaWang"
            target="_blank"
            rel="noopener noreferrer"
            className="card span-6"
          >
            <div className="skill-card__icon" aria-hidden="true">
              <Github size={20} />
            </div>
            <h2 className="card__title">GitHub</h2>
            <p className="card__text">github.com/HungTaWang</p>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
