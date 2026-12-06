import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

const About = () => {
  const { language } = useLanguage();
  const t = content[language].about;
  const exp = content[language].experience;
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let cancelled = false;
    let instance = null;

    delete el.__momentP;
    el.removeAttribute('data-moment-mounted');
    el.classList.remove('mo-wh');

    const momentsUrl = '/assets/moments/moments.js';
    import(/* @vite-ignore */ momentsUrl)
      .then((mod) => {
        if (cancelled) return null;
        return mod.mount(el);
      })
      .then((res) => {
        if (!cancelled && res && typeof res.destroy === 'function') {
          instance = res;
        }
      })
      .catch(() => {
        el.classList.add('mo-safe');
      });

    return () => {
      cancelled = true;
      if (instance) instance.destroy();
    };
  }, [language]);

  return (
    <section
      ref={sectionRef}
      className="section"
      id="about"
      data-moment="word-highlight"
      aria-labelledby="about-h"
    >
      <div className="wrap">
        <div className="section-head">
          <h2 id="about-h">
            {t.title}. <span className="muted">{t.subtitle}</span>
          </h2>
        </div>

        <div className="about-statement" key={language}>
          {language === 'zh' ? (
            <p className="mo-wh__text">
              堅實的 <strong>數學與邏輯</strong> 是解決問題的核心素養， <strong>程式</strong>{' '}
              是執行的媒介，而管理意涵則是 <strong>凝聚團隊</strong> 創造商業價值的橋樑。
            </p>
          ) : (
            <p className="mo-wh__text">
              Solid <strong>mathematics</strong> and <strong>logic</strong> anchor the work;{' '}
              <strong>code</strong> executes it, and <strong>management</strong> insight turns
              models into business advantage.
            </p>
          )}
        </div>

        <div className="grid about-split">
          <div className="about-bio span-5">
            <p>{t.text1}</p>
            <p>{t.text2}</p>
          </div>

          <div className="about-resume span-6 start-7" id="experience">
            <p className="t-label about-resume__label">
              {language === 'zh' ? '學歷與實習經歷' : 'Education & Experience'}
            </p>
            <ul className="rows">
              <li>
                <div>
                  <span className="rows__name">
                    {language === 'zh' ? '國立臺灣大學' : 'National Taiwan University'}
                    <small>
                      {language === 'zh'
                        ? '工業工程學研究所 碩士生'
                        : 'M.S., Institute of Industrial Engineering'}
                    </small>
                  </span>
                </div>
                <span className="rows__value">{language === 'zh' ? '在學中' : 'Present'}</span>
              </li>
              <li>
                <div>
                  <span className="rows__name">
                    {language === 'zh' ? '國立成功大學' : 'National Cheng Kung University'}
                    <small>
                      {language === 'zh'
                        ? '會計學系、工業與資訊管理學系 雙學位'
                        : 'Double B.S. in Accounting & IIM'}
                    </small>
                  </span>
                </div>
                <span className="rows__value">{language === 'zh' ? '雙主修' : 'Double B.S.'}</span>
              </li>
              {exp.items.map((item, idx) => (
                <li key={idx}>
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
        </div>
      </div>
    </section>
  );
};

export default About;
