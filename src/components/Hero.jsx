import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

const Hero = () => {
  const { language } = useLanguage();
  const t = content[language].hero;
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.classList.add('is-entered');
    document.documentElement.classList.add('m-enter-done');
  }, []);

  return (
    <section
      ref={heroRef}
      className="hero hero--split"
      id="home"
      data-enter
      aria-labelledby="hero-h"
    >
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <p className="hero__kicker">
              <span className="dot" aria-hidden="true" />
              {language === 'zh'
                ? '臺大工工所碩士 · 成大會計與工資管雙學位'
                : 'NTU Industrial Engineering M.S. · NCKU Double B.S.'}
            </p>
            <h1 id="hero-h">
              {language === 'zh'
                ? 'Operations Research & AI 作品集'
                : 'Operations Research & AI Portfolio'}
            </h1>
            <p className="hero__lead">
              {language === 'zh'
                ? `${t.name}，結合財務會計成本分析與深度學習最佳化，解決定價與商業決策問題。`
                : `${t.name} bridges financial rigor and deep learning for dynamic pricing, optimization, and applied data science.`}
            </p>
            <div className="btn-row">
              <a
                href="https://hungtawang.github.io/"
                className="btn btn--primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.viewProjects}
                <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                  <path className="m-arrow__stem" d="M1 6h8" />
                  <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                </svg>
              </a>
              <a href="#projects" className="btn btn--secondary">
                {language === 'zh' ? '查看專案經歷' : 'See selected work'}
              </a>
            </div>
          </div>

          <div className="hero__media span-6 start-7">
            <img
              src="/images/profile-1400.jpg"
              srcSet="/images/profile-800.jpg 800w, /images/profile-1400.jpg 1400w"
              sizes="(max-width: 639px) 342px, 1400px"
              width="1400"
              height="1138"
              alt={language === 'zh' ? '王泓達個人照片' : 'Portrait of Hung-Ta Wang'}
              fetchPriority="high"
            />
            <div className="ly-float">
              <div className="ly-float__row">
                <span className="ly-live">2025 IC-MIOR</span>
                <span>{language === 'zh' ? '學術研究' : 'NTU IIE'}</span>
              </div>
              <div className="ly-float__title">
                {language === 'zh'
                  ? '傑出論文獎 · 動態訂價策略研究'
                  : 'Distinguished Paper Award · Dynamic Pricing'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
