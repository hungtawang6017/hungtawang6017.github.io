import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

const Hero = () => {
  const { language } = useLanguage();
  const t = content[language].hero;
  const heroRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    const frameEl = frameRef.current;
    if (!heroEl || !frameEl) return;
    heroEl.classList.add('is-entered');
    document.documentElement.classList.add('m-enter-done');

    let cancelled = false;
    let instance = null;

    const mountSpotlight = () => {
      if (cancelled || !window.TPMoments?.mount) return false;
      delete frameEl.__momentP;
      frameEl.removeAttribute('data-moment-mounted');
      window.TPMoments.mount(frameEl)
        .then((res) => {
          if (!cancelled && res && typeof res.destroy === 'function') {
            instance = res;
          }
        })
        .catch(() => {});
      return true;
    };

    const onReady = () => {
      mountSpotlight();
    };

    if (!mountSpotlight()) {
      window.addEventListener('tp-kit-ready', onReady, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('tp-kit-ready', onReady);
      if (instance && typeof instance.destroy === 'function') {
        instance.destroy();
      }
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="hero hero--split bg-halo"
      id="home"
      data-enter
      aria-labelledby="hero-h"
    >
      <div className="wrap">
        <div
          ref={frameRef}
          className="hero-text grid hero__grid"
          data-moment="cursor-spotlight"
          data-moment-opts='{"rest": [0.74, 0.34], "radius": 460}'
        >
          <div className="hero__text span-6">
            <p className="hero__kicker">
              <span className="dot" aria-hidden="true" />
              {language === 'zh'
                ? '臺大工工所碩士畢業 · 成大會計與工資管雙學位'
                : 'NTU Industrial Engineering M.S. · NCKU Double B.S.'}
            </p>
            <h1 id="hero-h">
              {language === 'zh'
                ? 'Operations Research & AI 作品集'
                : 'Operations Research & AI Portfolio'}
            </h1>
            <p className="hero__lead">
              {language === 'zh'
                ? `我是${t.name}，剛從臺大工工所畢業。結合財會成本敏感度與最佳化、機器學習技術，打造能落地的商業決策系統。`
                : `I'm ${t.name}, a recent NTU Industrial Engineering M.S. graduate combining accounting rigor with optimization and ML to build practical decision systems.`}
            </p>
            <div className="btn-row">
              <a href="#projects" className="btn btn--primary">
                {language === 'zh' ? '查看精選專案' : 'Explore projects'}
                <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                  <path className="m-arrow__stem" d="M1 6h8" />
                  <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                </svg>
              </a>
              <a href="#about" className="btn btn--secondary">
                {language === 'zh' ? '關於我與經歷' : 'About & experience'}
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
