import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

const About = () => {
  const { language } = useLanguage();
  const t = content[language].about;
  const exp = content[language].experience;

  return (
    <section className="section" id="about" data-statement="true" aria-labelledby="about-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="about-h">
            {t.title}. <span className="muted">{t.subtitle}</span>
          </h2>
          <p className="about-statement">
            {language === 'zh' ? (
              <>
                我習慣用<strong className="pillar-1">數學與邏輯</strong>拆解問題，以
                <strong className="pillar-2">程式</strong>落地驗證，再從
                <strong className="pillar-3">財會與管理</strong>視角衡量每項決策的真實價值。
              </>
            ) : (
              <>
                I break down problems with <strong className="pillar-1">math and logic</strong>,
                validate them in <strong className="pillar-2">code</strong>, and weigh every
                trade-off through <strong className="pillar-3">finance and business impact</strong>.
              </>
            )}
          </p>
        </div>

        <div className="grid about-split">
          <div className="about-bio span-6">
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
                        ? '工業工程學研究所 碩士'
                        : 'M.S., Institute of Industrial Engineering'}
                    </small>
                  </span>
                </div>
                <span className="rows__value">
                  {language === 'zh' ? '碩士畢業' : 'M.S. Graduate'}
                </span>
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
