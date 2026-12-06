import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';
import { Github, Linkedin } from 'lucide-react';

const Footer = () => {
  const { language } = useLanguage();
  const c = content[language].contact;
  const f = content[language].footer;
  const nav = content[language].nav;

  return (
    <footer className="footer closing ground-surface" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="close-h">
                  {c.title} <span className="muted">{c.subtitle}</span>
                </h2>
              </div>
              <div className="btn-row">
                <a className="btn btn--primary" href={`mailto:${c.email}`}>
                  {language === 'zh' ? '寄信與我聯繫' : 'Send an email'}
                  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                    <path className="m-arrow__stem" d="M1 6h8" />
                    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                  </svg>
                </a>
                <a className="btn btn--secondary" href={`tel:${c.phone.replace(/\s+/g, '')}`}>
                  {language === 'zh' ? '撥打電話' : 'Call me'}
                </a>
              </div>
            </div>

            <div className="span-6 start-7">
              <ul className="rows">
                <li>
                  <span className="rows__name">Email</span>
                  <span className="rows__value">
                    <a className="link" href={`mailto:${c.email}`}>
                      {c.email}
                    </a>
                  </span>
                </li>
                <li>
                  <span className="rows__name">{language === 'zh' ? '聯絡電話' : 'Phone'}</span>
                  <span className="rows__value">
                    <a className="link" href={`tel:${c.phone.replace(/\s+/g, '')}`}>
                      {c.phone}
                    </a>
                  </span>
                </li>
                <li>
                  <span className="rows__name">
                    {language === 'zh' ? '技術部落格' : 'Technical Blog'}
                  </span>
                  <span className="rows__value">
                    <a
                      className="link"
                      href="https://hungtawang.github.io/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      hungtawang.github.io
                    </a>
                  </span>
                </li>
                <li>
                  <span className="rows__name">
                    {language === 'zh' ? '研究領域' : 'Focus Areas'}
                  </span>
                  <span className="rows__value muted">
                    {language === 'zh' ? '作業研究 · 動態訂價 · AI' : 'OR · Dynamic Pricing · AI'}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="closing__links">
          <div className="grid">
            <div className="span-6 stack-5">
              <a className="nav__logo" href="#top">
                <span className="mark" data-mark="stack" aria-hidden="true" />
                Hung-Ta Wang
              </a>
              <p className="footer__lede">
                {language === 'zh'
                  ? '臺大工工所碩士 · 成大會計與工資管雙學位'
                  : 'NTU IE M.S. · NCKU Accountancy & IIM Double Degree'}
              </p>
            </div>

            <div className="span-3 start-7 footer__col">
              <h3>{language === 'zh' ? '頁面導覽' : 'Sections'}</h3>
              <ul>
                <li>
                  <a href="#about">{nav.about}</a>
                </li>
                <li>
                  <a href="#skills">{nav.skills}</a>
                </li>
                <li>
                  <a href="#projects">{nav.projects}</a>
                </li>
                <li>
                  <a href="#works">{nav.works}</a>
                </li>
                <li>
                  <a href="#experience">{language === 'zh' ? '工作經歷' : 'Experience'}</a>
                </li>
              </ul>
            </div>

            <div className="span-3 footer__col">
              <h3>{language === 'zh' ? '外部連結' : 'Links'}</h3>
              <ul>
                <li>
                  <a href="https://github.com/HungTaWang" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/hungtawang/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="https://hungtawang.github.io/" target="_blank" rel="noopener noreferrer">
                    {content[language].hero.viewProjects}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__legal">
            <span>{f.copyright}</span>
            <div className="socials">
              <a
                href="https://github.com/HungTaWang"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/hungtawang/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
