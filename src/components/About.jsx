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
            {t.title} <span className="muted">{t.subtitle}</span>
          </h2>
          <p className="about-statement">
            {language === 'zh' ? (
              <>
                以<strong className="pillar-1">作業研究</strong>建立決策框架，透過
                <strong className="pillar-2">資料分析與 AI</strong>提取洞察並落地實作，再由
                <strong className="pillar-3">財會思維</strong>把關每項方案的實務效益。
              </>
            ) : (
              <>
                I structure decisions with <strong className="pillar-1">operations research</strong>
                , uncover patterns through{' '}
                <strong className="pillar-2">data analytics and AI</strong>, and weigh impact with{' '}
                <strong className="pillar-3">financial rigor</strong>.
              </>
            )}
          </p>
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
                        ? '工業工程學研究所 碩士 · 獎學金 & STEM EMI 認證助教'
                        : 'M.S., Institute of Industrial Engineering · Scholarship & EMI TA'}
                    </small>
                  </span>
                </div>
                <span className="rows__value">
                  {language === 'zh' ? '2024 – 2026' : 'Sep. 2024 – 2026'}
                </span>
              </li>
              <li>
                <div>
                  <span className="rows__name">
                    {language === 'zh' ? '國立成功大學' : 'National Cheng Kung University'}
                    <small>
                      {language === 'zh'
                        ? '會計學系 (B.B.A.)、工業與資訊管理學系 (B.M.S.) 雙學位'
                        : 'B.B.A. Accountancy & B.M.S. IIM Double Degree'}
                    </small>
                  </span>
                </div>
                <span className="rows__value">
                  {language === 'zh' ? '2019 – 2024' : 'Sep. 2019 – Jun. 2024'}
                </span>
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
