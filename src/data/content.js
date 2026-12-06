// ============================================================
// content.js — 多語言靜態文字內容
// ============================================================

export const content = {
  zh: {
    // --- 導覽列 ---
    nav: {
      home: '首頁',
      about: '關於我',
      skills: '專業技能',
      projects: '專案經歷',
      contact: '聯絡方式',
    },

    // --- 英雄區塊（首頁主視覺） ---
    hero: {
      greeting: '嗨，我是 ',
      name: '王泓達',
      subtitle: '國立臺灣大學工業工程學研究所 碩士畢業',
      description: '國立成功大學會計學系、工業與資訊管理學系雙學位學士',
      viewProjects: '技術筆記',
      contactMe: '與我聯繫',
    },

    // --- 關於我 ---
    about: {
      title: '關於我',
      subtitle: '結合作業研究、機器學習與財會思維的應屆碩士畢業生',
      text1:
        '我是王泓達，剛取得國立臺灣大學工業工程學研究所碩士學位，大學於成功大學雙主修會計學系與工業與資訊管理學系。跨領域的背景讓我在面對問題時，習慣先釐清成本結構、資源限制與商業目標，再用最佳化與資料科學方法把想法做成能落地的系統。',
      text2:
        '碩士期間聚焦於動態訂價與作業研究，針對時效性商品建立考量顧客異質性與參考價格效應的決策模型，並獲 2025 IC-MIOR 國際研討會傑出論文獎；同時透過 AI CUP、AWS 生成式 AI 黑客松與中華郵政大數據競賽，累積從資料處理、模型開發到雲端串流的實作經驗。',
      text3:
        '我習慣用數學與邏輯拆解問題，以程式實作驗證假設，並從管理與財會角度評估方案的實際效益。期待能將這套結合量化分析與工程落地的能力，帶入作業研究、資料科學或 AI 相關團隊。',
    },

    // --- 技能卡片列表 ---
    skills: {
      title: '專業技能',
      subtitle: '從數學建模、雲端資料管線到財務分析的實戰工具鏈',
      items: [
        {
          title: '程式設計與最佳化',
          desc: 'Python, C++, C#, Gurobi, Qt Development, Linux Shell Script',
          icon: 'code',
        },
        {
          title: '數據科學與統計',
          desc: 'SQL, PostgreSQL, R, SPSS, TEJ, Oracle Crystal Ball',
          icon: 'chart-bar',
        },
        {
          title: '網頁與系統開發',
          desc: 'React, JavaScript, HTML, CSS, Jekyll, Bootstrap',
          icon: 'laptop-code',
        },
        {
          title: '研究與演算法領域',
          desc: '深度學習, 馬可夫決策過程 (MDP), 收益管理, 動態訂價, 顧客行為模擬',
          icon: 'brain',
        },
        {
          title: '財務與會計背景',
          desc: '財務會計, 成本會計, 審計學, 財報分析, 工程經濟, 衍生性金融商品',
          icon: 'briefcase',
        },
        {
          title: '語言能力',
          desc: '中文 (母語), 英語 (TOEIC 880), 日語 (JLPT N3), 德語 (入門), 韓語 (入門)',
          icon: 'language',
        },
      ],
    },

    // --- 專案經歷 ---
    projects: {
      title: '專案經歷',
      subtitle: '研究論文、全國競賽與系統實作',
      items: [
        {
          title: '考量市場區隔與參考價格之動態訂價策略 @ NTU',
          desc: '獲 2025 IC-MIOR 傑出論文獎。針對時效性商品有限銷售期內的定價難題，建立同時納入異質價格敏感度、參考價格效應與寡占競爭的馬可夫動態訂價模型。',
          tags: ['馬可夫決策過程', '深度學習'],
          image: '/images/project_dp.jpg',
          linkText: '閱讀詳細筆記',
          url: 'https://hungtawang.github.io/2026/02/23/Dynamic_Pricing_Strategy_NTU',
        },
        {
          title: 'AI CUP 2025 春季賽－桌球智慧球拍精準分析',
          desc: '於 633 支隊伍中獲得全國銅牌獎（第 3 名）。將球拍感測波形透過傅立葉轉換轉為頻譜圖，結合 LightGBM 與 CNN 混合架構提升多維指標預測準確度。',
          tags: ['深度學習', '影像辨識'],
          image: '/images/project_aicup.jpg',
          linkText: '閱讀詳細筆記',
          url: 'https://hungtawang.github.io/2025/07/17/AI_CUP_2025_Spring',
        },
        {
          title: '雲湧智生｜臺灣生成式 AI 應用黑客松',
          desc: '以 Linux 串接研華工業攝影機擷取表情與動作，經 AWS Kinesis 串流至 S3，再透過 AWS Bedrock 與 Lambda 建置自動生成照護回覆的 Agent 工作流。',
          tags: ['AWS Bedrock', 'AWS Kinesis', 'AWS Lambda', 'Linux Shell Script'],
          image: '/images/project_advantech.jpg',
          linkText: '閱讀詳細筆記',
          url: 'https://hungtawang.github.io/2025/04/27/Generative_AI_Applications_Hackathon',
        },
        {
          title: 'AI 郵局 智創新局－2024 郵政大數據競賽',
          desc: '獲最佳創意獎與數據應用創新獎。基於 AWS 建構 ARIMA 預測 i 郵箱寄收件量，並結合赫夫模型與非線性規劃最佳化設點配置，模型預估效益提升 7.5 倍。',
          tags: ['Amazon S3', 'QuickSight', 'SageMaker'],
          image: '/images/project_post.jpg',
          linkText: '閱讀詳細筆記',
          url: 'https://hungtawang.github.io/2024/11/29/Chunghwa_Post_Co_Ltd_Big_Data_Competition',
        },
        {
          title: '利用 AHP 結合 LINE Bot 推薦投資組合 @ NCKU',
          desc: '整理 TEJ 財經資料存入 PostgreSQL，運用主成分分析 (PCA) 與層級分析法 (AHP) 篩選指標並預測個股漲跌（準確率 59%），再透過 LINE Bot 即時推播。',
          tags: ['SQL', 'AHP', 'TEJ', 'LINE Bot'],
          image: '/images/project_tej.jpg',
          linkText: '閱讀詳細筆記',
          url: 'https://hungtawang.github.io/2024/01/20/Investment_Portfolio_Recommendation_NCKU',
        },
        {
          title: '成功盃個案競賽',
          desc: '獲成大管理學院主辦競賽冠軍。為日本 AKB48 海外拓點設計選址評估與落地策略，並完成完整成本預算編列、損益分析與行銷資源配置。',
          tags: ['個案分析', '財務分析', '成本會計'],
          image: '/images/project_agent.jpg',
          linkText: '閱讀詳細筆記',
          url: 'https://hungtawang.github.io/2021/10/02/NCKU_Business_Competition',
        },
      ],
    },

    // --- 聯絡資訊 ---
    contact: {
      title: '聯絡我',
      subtitle: '目前積極尋找作業研究、資料科學與 AI 相關正職機會，歡迎來信交流！',
      email: 'hungta.wang0118@gmail.com',
      phone: '+886 939 815 932',
    },

    // --- 工作經歷 ---
    experience: {
      title: '實習經歷',
      subtitle: '在事務所累積的實務查核經驗',
      items: [
        {
          company: 'PricewaterhouseCoopers (PwC) 資誠聯合會計師事務所',
          position: '審計實習生 (Auditor Intern)',
          duration: '2022年6月 - 2022年7月',
          location: '高雄，台灣',
          desc: '外派至綠能與營造企業執行實地查核，負責會計傳票測試、內部控制抽查與稅務核對，協助驗證財務報表揭露正確性。',
        },
      ],
    },

    // --- 頁尾 ---
    footer: {
      copyright: '© 2026 Hung-Ta Wang. All rights reserved.',
    },
  },

  en: {
    // --- Navigation ---
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
    },

    // --- Hero Section ---
    hero: {
      greeting: "Hi, I'm ",
      name: 'Hung-Ta Wang',
      subtitle: 'M.S. Graduate in Industrial Engineering @ NTU',
      description: 'Double B.S. in Accounting & Industrial and Information Management @ NCKU',
      viewProjects: 'Tech Notes',
      contactMe: 'Get in Touch',
    },

    // --- About Me ---
    about: {
      title: 'About',
      subtitle: 'Recent NTU M.S. graduate blending OR, ML, and accounting rigor',
      text1:
        "I'm Hung-Ta Wang, a recent M.S. graduate in Industrial Engineering from National Taiwan University, following a double B.S. in Accounting and Industrial & Information Management at NCKU. That mix taught me to look past model metrics alone—clarifying cost structure, operational constraints, and ROI before building optimization or ML pipelines.",
      text2:
        'My graduate research focused on dynamic pricing for perishable goods with reference-price effects and customer heterogeneity, earning the Distinguished Paper Award at IC-MIOR 2025. Alongside research, placing 3rd of 633 teams in AI CUP and shipping AWS GenAI and Chunghwa Post competition builds gave me hands-on experience from data engineering to cloud deployment.',
      text3:
        'I break down ambiguous problems with math and logic, validate them in code, and evaluate every technical trade-off through finance and business impact. I am now looking for full-time roles in operations research, data science, or applied AI.',
    },

    // --- Skills Cards ---
    skills: {
      title: 'Skills',
      subtitle: 'Tools I use across optimization, machine learning, cloud pipelines, and finance',
      items: [
        {
          title: 'Programming & Optimization',
          desc: 'Python, C++, C#, Gurobi, Qt Development, Linux Shell Script',
          icon: 'code',
        },
        {
          title: 'Data Science & SQL',
          desc: 'SQL, PostgreSQL, R, SPSS, TEJ, Oracle Crystal Ball',
          icon: 'chart-bar',
        },
        {
          title: 'Web & Systems',
          desc: 'React, JavaScript, HTML, CSS, Jekyll, Bootstrap',
          icon: 'laptop-code',
        },
        {
          title: 'Research & Algorithms',
          desc: 'Deep Learning, Markov Decision Process (MDP), Revenue Management, Dynamic Pricing',
          icon: 'brain',
        },
        {
          title: 'Accounting & Finance',
          desc: 'Financial Accounting, Cost Accounting, Auditing, Valuation, Engineering Economy',
          icon: 'briefcase',
        },
        {
          title: 'Languages',
          desc: 'Mandarin (Native), English (TOEIC 880), Japanese (JLPT N3), German & Korean (Basic)',
          icon: 'language',
        },
      ],
    },

    // --- Project Experience ---
    projects: {
      title: 'Projects',
      subtitle: 'Graduate research, national competitions, and end-to-end builds',
      items: [
        {
          title: 'Dynamic Pricing with Reference-Price & Segment Sensitivity @ NTU',
          desc: 'IC-MIOR 2025 Distinguished Paper Award. Formulated an MDP-based dynamic pricing model for perishable products under oligopolistic competition and heterogeneous price sensitivity.',
          tags: ['Markov Decision Process', 'Deep Learning'],
          image: '/images/project_dp.jpg',
          linkText: 'Read project note',
          url: 'https://hungtawang.github.io/2025/01/20/Dynamic_Pricing_Strategy_NTU',
        },
        {
          title: 'AI CUP 2025 Spring — Smart Table Tennis Racket Analytics',
          desc: 'National Bronze Medal (3rd out of 633 teams, Ministry of Education). Transformed sensor waveforms into FFT spectrograms and trained a LightGBM + CNN hybrid ensemble.',
          tags: ['Deep Learning', 'Signal Processing'],
          image: '/images/project_aicup.jpg',
          linkText: 'Read project note',
          url: 'https://hungtawang.github.io/2025/04/10/AI_CUP_2025_Spring',
        },
        {
          title: 'Generative AI Applications Hackathon — Care Agent Workflow',
          desc: 'Captured patient expressions on Linux using Advantech cameras, streamed via AWS Kinesis to S3, and built an automated Bedrock + Lambda agent workflow for care responses.',
          tags: ['AWS Bedrock', 'AWS Kinesis', 'AWS Lambda', 'Linux Shell'],
          image: '/images/project_advantech.jpg',
          linkText: 'Read project note',
          url: 'https://hungtawang.github.io/2025/04/20/Generative_AI_Applications_Hackathon',
        },
        {
          title: '2024 Chunghwa Post Big Data Competition — iBox Site Optimization',
          desc: 'Best Creativity & Data Innovation Awards. Forecasted iBox demand with ARIMA on AWS and optimized locker placement via the Huff model and NLP, projecting a 7.5x revenue lift.',
          tags: ['Amazon S3', 'QuickSight', 'SageMaker'],
          image: '/images/project_post.jpg',
          linkText: 'Read project note',
          url: 'https://hungtawang.github.io/2024/11/29/Chunghwa_Post_Co_Ltd_Big_Data_Competition',
        },
        {
          title: 'AHP & PCA Portfolio Recommendation LINE Bot @ NCKU',
          desc: 'Ingested TEJ market data into PostgreSQL, applied PCA and Analytic Hierarchy Process (AHP) for stock direction prediction (59% accuracy), and served alerts via LINE Bot.',
          tags: ['SQL', 'AHP', 'TEJ', 'LINE Bot'],
          image: '/images/project_tej.jpg',
          linkText: 'Read project note',
          url: 'https://hungtawang.github.io/2023/11/20/Investment_Portfolio_Recommendation_NCKU',
        },
        {
          title: 'NCKU Case Study Competition — Overseas Expansion Strategy',
          desc: '1st Place (NCKU College of Management). Designed overseas site selection, localization roadmap, cost budgeting, and break-even financial planning for AKB48 expansion.',
          tags: ['Case Study', 'Financial Analysis', 'Cost Accounting'],
          image: '/images/project_agent.jpg',
          linkText: 'Read project note',
          url: 'https://hungtawang.github.io/2021/10/02/NCKU_Business_Competition',
        },
      ],
    },

    // --- Contact Information ---
    contact: {
      title: 'Contact',
      subtitle: 'Open to full-time roles in Operations Research, Data Science, and Applied AI.',
      email: 'hungta.wang0118@gmail.com',
      phone: '+886 939 815 932',
    },

    // --- Work Experience ---
    experience: {
      title: 'Experience',
      subtitle: 'Hands-on audit and financial verification experience',
      items: [
        {
          company: 'PricewaterhouseCoopers (PwC) Taiwan',
          position: 'Auditor Intern',
          duration: 'Jun. 2022 - Jul. 2022',
          location: 'Kaohsiung, Taiwan',
          desc: 'Conducted on-site field audits for green energy and construction clients, executing journal entry testing, internal control walkthroughs, and tax sampling.',
        },
      ],
    },

    // --- Footer ---
    footer: {
      copyright: '© 2026 Hung-Ta Wang. All rights reserved.',
    },
  },
};
