import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { content } from '../data/content';
import { Menu, X, Moon, Sun } from 'lucide-react';

const SECTION_IDS = ['about', 'skills', 'projects', 'works', 'experience'];

const Navbar = () => {
  const { language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  const t = content[language].nav;
  const ctaLabel = content[language].hero.viewProjects;

  useEffect(() => {
    document.body.classList.toggle('nav-locked', isMenuOpen);
    return () => document.body.classList.remove('nav-locked');
  }, [isMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMediaChange = (e) => {
      if (e.matches) setIsMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    mq.addEventListener('change', onMediaChange);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      mq.removeEventListener('change', onMediaChange);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const updateActive = () => {
      const y = window.scrollY + 140;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= y) {
          current = id;
        }
      }
      setActiveId(current);
    };
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`nav ${isMenuOpen ? 'is-open' : ''}`}>
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          {language === 'zh' ? 'Skip to content · 跳至主要內容' : 'Skip to content'}
        </a>

        <a className="nav__logo" href="#top" onClick={closeMenu}>
          <span className="mark" data-mark="stack" aria-hidden="true" />
          Hung-Ta Wang
        </a>

        <nav className="nav__links" aria-label={language === 'zh' ? '主導覽' : 'Main'}>
          <div className="nav__item">
            <a
              href="#about"
              className="nav__link"
              aria-current={activeId === 'about' ? 'page' : undefined}
              onClick={closeMenu}
            >
              {t.about}
            </a>
          </div>
          <div className="nav__item">
            <a
              href="#skills"
              className="nav__link"
              aria-current={activeId === 'skills' ? 'page' : undefined}
              onClick={closeMenu}
            >
              {t.skills}
            </a>
          </div>
          <div className="nav__item">
            <a
              href="#projects"
              className="nav__link"
              aria-current={activeId === 'projects' ? 'page' : undefined}
              onClick={closeMenu}
            >
              {t.projects}
            </a>
          </div>
          <div className="nav__item">
            <a
              href="#works"
              className="nav__link"
              aria-current={activeId === 'works' ? 'page' : undefined}
              onClick={closeMenu}
            >
              {t.works}
            </a>
          </div>
          <div className="nav__item">
            <a
              href="#experience"
              className="nav__link"
              aria-current={activeId === 'experience' ? 'page' : undefined}
              onClick={closeMenu}
            >
              {language === 'zh' ? '工作經歷' : 'Experience'}
            </a>
          </div>
        </nav>

        <div className="nav__actions">
          <div className="nav__controls">
            <button
              type="button"
              onClick={toggleLanguage}
              className="nav__icon-btn"
              aria-label={language === 'zh' ? 'Switch to English' : '切換為繁體中文'}
            >
              {language === 'zh' ? 'EN' : 'ZH'}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="nav__icon-btn"
              aria-label={
                theme === 'dark'
                  ? language === 'zh'
                    ? '切換至亮色模式'
                    : 'Switch to light mode'
                  : language === 'zh'
                    ? '切換至深色模式'
                    : 'Switch to dark mode'
              }
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
          <a
            href="https://hungtawang.github.io/"
            className="btn btn--primary"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            {ctaLabel}
            <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
              <path className="m-arrow__stem" d="M1 6h8" />
              <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
            </svg>
          </a>
        </div>

        <button
          type="button"
          className="nav__toggle"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-label={language === 'zh' ? '切換選單' : 'Toggle menu'}
        >
          {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
