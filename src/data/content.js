// ============================================================
// content.js — 多語言靜態文字內容
// ============================================================

export const content = {
  zh: {
    // --- 導覽列 ---
    nav: {
      home: '首頁',
      about: '關於我',
      skills: '技能專長',
      projects: '專案實作',
      works: '我的作品',
      contact: '聯絡方式',
    },

    // --- 英雄區塊（首頁主視覺） ---
    hero: {
      greeting: '你好，我是',
      name: '王泓達',
      subtitle: '國立臺灣大學工業工程學研究所 碩士',
      description: '國立成功大學會計學系、工業與資訊管理學系雙學位學士',
      viewProjects: '技術筆記',
      contactMe: '與我聯繫',
    },

    // --- 關於我 ---
    about: {
      title: '關於我',
      subtitle: '從數學最佳化到 AI 實作的跨領域實踐者',
      text1:
        '我是王泓達，大學於國立成功大學取得會計學系與工業與資訊管理學系雙學位，隨後於國立臺灣大學工業工程學研究所完成碩士學位（獲獎學金並取得 STEM 領域 EMI 認證助教資格）。財會與工管的雙重訓練，讓我在著手建模前先看清成本結構、資源限制與商業邏輯。',
      text2:
        '我的研究與實作專注於「作業研究 (OR) × 資料分析 × AI 應用」：碩士期間運用 C#、動態規劃與深度學習模擬航空業顧客行為，建立考量參考價格效應的動態訂價模型，獲 2025 ORSTW 研討會傑出論文獎與 2026 台灣作業研究學會碩博士論文比賽佳作；並透過 AI CUP 全國銅牌（Private 0.835080）、中華郵政大數據雙獎與研華生成式 AI 黑客松，累積從資料管線到雲端系統的完整實作經驗。',
      text3:
        '以作業研究建立決策框架，透過資料分析與 AI 提取洞察並落地實作，再由財會思維把關每項方案的實務效益。',
    },

    // --- 技能卡片列表 ---
    skills: {
      title: '技能專長',
      subtitle: '作業研究最佳化、資料科學與工程開發工具鏈',
      items: [
        {
          title: '程式設計與最佳化',
          desc: 'Python, C++, C#, Gurobi, Qt Development, Linux Shell Scripts',
          icon: 'code',
        },
        {
          title: '數據分析與資料庫',
          desc: 'SQL, PostgreSQL, Microsoft Access, R, SPSS, TEJ, Oracle Crystal Ball',
          icon: 'chart-bar',
        },
        {
          title: '網頁與系統開發',
          desc: 'React, JavaScript, HTML, CSS, jQuery, Bootstrap, Jekyll',
          icon: 'laptop-code',
        },
        {
          title: 'OR 與 AI 研究方法',
          desc: '統計深度學習, 動態規劃 (DP), 模擬分析, 時間序列預測, 製造數據科學',
          icon: 'brain',
        },
        {
          title: '財務與會計訓練',
          desc: '財務會計, 成本會計, 審計學, 稅法, 固定收益證券與衍生性金融商品',
          icon: 'briefcase',
        },
        {
          title: '語言能力',
          desc: '中文 (母語), 英語 (TOEIC 880 / EMI 助教), 日語 (JLPT N3), 德語 (入門), 韓語 (入門)',
          icon: 'language',
        },
      ],
    },

    // --- 專案經歷 ---
    projects: {
      title: '專案實作',
      subtitle: '結合 OR 模型、數據分析與 AI 系統的研究與競賽成果',
      items: [
        {
          title: '動態訂價策略與顧客行為模擬 @ NTU',
          desc: '獲 2025 ORSTW 研討會傑出論文獎與 2026 台灣作業研究學會碩博士論文比賽佳作。以 C#、動態規劃與深度學習模擬航空業顧客行為，建立納入參考價格效應與異質價格敏感度的動態訂價模型。',
          tags: ['C#', 'Dynamic Programming', 'Deep Learning'],
          image: '/images/project_dp.jpg',
          linkText: '閱讀詳細筆記',
          url: 'https://hungtawang.github.io/2026/02/23/Dynamic_Pricing_Strategy_NTU',
        },
        {
          title: 'AI CUP 2025 桌球智慧球拍分析（全國銅牌）',
          desc: '獲教育部 AI CUP 全國銅牌（Private 0.835080，榜首 0.840163）。將不平衡表格與感測波型轉為頻譜圖，結合 LightGBM 與 CNN 處理二元及多元分類任務。',
          tags: ['LightGBM + CNN', 'Deep Learning'],
          image: '/images/project_aicup.jpg',
          linkText: '閱讀詳細筆記',
          url: 'https://hungtawang.github.io/2025/07/17/AI_CUP_2025_Spring',
        },
        {
          title: '智慧照護 Agent Workflow — 生成式 AI 黑客松',
          desc: '於研華黑客松以 Linux 串接工業攝影機捕捉病患表情，經 AWS Kinesis 與 S3 串流儲存，再由 AWS Bedrock 與 Lambda 打造自動生成照護回覆的 Agent 工作流。',
          tags: ['AWS Bedrock', 'Kinesis & S3', 'Linux'],
          image: '/images/project_advantech.jpg',
          linkText: '閱讀詳細筆記',
          url: 'https://hungtawang.github.io/2025/04/27/Generative_AI_Applications_Hackathon',
        },
        {
          title: '郵政大數據 i 郵箱選址最佳化 — 雙獎肯定',
          desc: '獲中華郵政最佳創意獎與叡揚資訊特別獎。於 AWS 建構 ARIMA 預測需求並結合非線性規劃降低缺貨風險，模型預估新設站點月寄件量提升 7.5 倍。',
          tags: ['ARIMA + NLP', 'AWS', 'Optimization'],
          image: '/images/project_post.jpg',
          linkText: '閱讀詳細筆記',
          url: 'https://hungtawang.github.io/2024/11/29/Chunghwa_Post_Co_Ltd_Big_Data_Competition',
        },
        {
          title: 'AHP × PCA 投資組合分析與 LINE Bot @ NCKU',
          desc: '從 TEJ 資料庫擷取市場數據存入 PostgreSQL，整合 PCA 降維、AHP 層級分析與統計模型預測實務資料（準確率 59%），並串接 LINE Bot 推播結果。',
          tags: ['PostgreSQL', 'PCA & AHP', 'LINE Bot'],
          image: '/images/project_tej.jpg',
          linkText: '閱讀詳細筆記',
          url: 'https://hungtawang.github.io/2024/01/20/Investment_Portfolio_Recommendation_NCKU',
        },
        {
          title: 'AKB48 海外市場進入與成本規劃 — 成功盃金牌',
          desc: '獲成大管理學院成功盃金牌。為日本 AKB48 規劃海外市場進入策略與在地行銷方案，並完成詳盡的成本預算估計與財務可行性規劃。',
          tags: ['市場策略', '成本預算', 'Case Study'],
          image: '/images/project_agent.jpg',
          linkText: '閱讀詳細筆記',
          url: 'https://hungtawang.github.io/2021/10/02/NCKU_Business_Competition',
        },
      ],
    },

    // --- 我的作品（線上互動應用與桌面遊戲） ---
    works: {
      title: '我的作品',
      subtitle: '可互動體驗的網頁應用、AI 模型展示與獨立桌面遊戲',
      items: [
        {
          title: 'NEON BREACH — Cyberpunk 2D 動作遊戲',
          desc: '以 C# (.NET 10) 與 Raylib-cs 打造的 60 Hz 解耦模擬桌面動作遊戲，整合自訂 GLSL 330 Shader、即時記憶體 PCM 合成音效與 Windows 單檔發佈。',
          tags: ['C# .NET 10', 'Raylib-cs', 'GLSL 330'],
          linkText: '查看專案與下載',
          url: 'https://github.com/HungTaWang/neon-breach',
        },
        {
          title: 'T-Rex Runner AI — 小恐龍自動通關',
          desc: '將 PyTorch 訓練的 Dueling DDQN 強化學習模型匯出為 ONNX，透過 ONNX Runtime Web 在瀏覽器即時讀取障礙物狀態並自動跳躍閃避。',
          tags: ['PyTorch', 'Dueling DDQN', 'ONNX Web'],
          linkText: '開啟線上作品',
          url: 'https://hungtawang.github.io/t-rex-runner/',
        },
        {
          title: 'Hamster Detect — 智能倉鼠手勢互動系統',
          desc: '結合 MediaPipe 21 節點 3D 手部追蹤與向量夾角、外積演算法，在瀏覽器端即時辨識手勢與手心朝向，對應切換可愛倉鼠迷因。',
          tags: ['MediaPipe', 'Edge AI', 'Vite'],
          linkText: '開啟線上作品',
          url: 'https://hungtawang.github.io/Hamster_Detect/',
        },
        {
          title: 'NPV / IRR 財務計算機 (Wasm PWA)',
          desc: '以 C++17 撰寫核心現金流運算引擎並透過 Emscripten 編譯為 WebAssembly，支援離線安裝使用的零後端 PWA 財務工具。',
          tags: ['C++17', 'WebAssembly', 'PWA'],
          linkText: '開啟線上作品',
          url: 'https://hungtawang.github.io/NPV-IRR-Calculator/',
        },
        {
          title: 'Travel Atlas — 旅遊行程地圖誌',
          desc: '彙整台灣、日本與韓國行程的純靜態旅遊規劃平台，整合每日時程表、Leaflet 互動路線地圖與自動化資料驗證。',
          tags: ['Static Web', 'Leaflet', 'CI Validation'],
          linkText: '開啟線上作品',
          url: 'https://hungtawang.github.io/travel/',
        },
      ],
    },

    // --- 聯絡資訊 ---
    contact: {
      title: '聯絡與交流',
      subtitle: '歡迎對作業研究、資料分析或 AI 實作有興趣的夥伴來信交流。',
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
          desc: '外派至綠能與營造企業現場查核，執行發票憑證抽核、會計傳票測試、內部控制與稅務抽查，並核對跨期財務報表差異。',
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
      works: 'Works',
      contact: 'Contact',
    },

    // --- Hero Section ---
    hero: {
      greeting: "Hi, I'm ",
      name: 'Hung-Ta Wang',
      subtitle: 'M.S., Institute of Industrial Engineering @ NTU',
      description: 'B.B.A. Accountancy & B.M.S. IIM Double Degree @ NCKU',
      viewProjects: 'Tech Notes',
      contactMe: 'Get in Touch',
    },

    // --- About Me ---
    about: {
      title: 'About Me',
      subtitle: 'Bridging operations research, data analytics, and applied AI',
      text1:
        "I'm Hung-Ta Wang, holding a double bachelor's degree in Accountancy (B.B.A.) and Industrial & Information Management (B.M.S.) from NCKU, and an M.S. in Industrial Engineering from NTU (scholarship recipient and certified STEM EMI teaching assistant). That combination keeps me anchored on cost structure and operational constraints before modeling.",
      text2:
        "My work centers on pairing OR optimization with data analytics and AI implementation: at NTU, I modeled airline customer heterogeneity and reference-price dynamics with C#, dynamic programming, and deep learning (ORSTW 2025 Distinguished Paper Award & 2026 ORSTW Thesis Competition Honorable Mention). Across competitions—including AI CUP Bronze (0.835080), Chunghwa Post Dual Awards, and Advantech's GenAI Hackathon—I have built end-to-end systems from SQL pipelines to AWS cloud deployment.",
      text3:
        'I structure decisions with operations research, extract patterns through data analytics and AI, and evaluate outcomes with financial rigor.',
    },

    // --- Skills Cards ---
    skills: {
      title: 'Skills & Stack',
      subtitle: 'Optimization solvers, analytics pipelines, AI frameworks, and finance',
      items: [
        {
          title: 'Programming & Optimization',
          desc: 'Python, C++, C#, Gurobi, Qt Development, Linux Shell Scripts',
          icon: 'code',
        },
        {
          title: 'Data Analytics & Databases',
          desc: 'SQL, PostgreSQL, Microsoft Access, R, SPSS, TEJ, Oracle Crystal Ball',
          icon: 'chart-bar',
        },
        {
          title: 'Web & Systems',
          desc: 'React, JavaScript, HTML, CSS, jQuery, Bootstrap, Jekyll',
          icon: 'laptop-code',
        },
        {
          title: 'OR & AI Methodology',
          desc: 'Statistical Deep Learning, Dynamic Programming, Simulation, Time Series Analytics',
          icon: 'brain',
        },
        {
          title: 'Accounting & Finance',
          desc: 'Auditing, Taxation, Fixed Income, Derivatives, Cost & Financial Accounting',
          icon: 'briefcase',
        },
        {
          title: 'Languages',
          desc: 'Mandarin (Native), English (TOEIC 880 / EMI TA), Japanese (JLPT N3), German & Korean (Basic)',
          icon: 'language',
        },
      ],
    },

    // --- Project Experience ---
    projects: {
      title: 'Selected Projects',
      subtitle: 'Where operations research, data analytics, and applied AI come together',
      items: [
        {
          title: 'Dynamic Pricing Strategy @ NTU',
          desc: 'ORSTW 2025 Distinguished Paper Award & 2026 ORSTW Thesis Competition Honorable Mention. Built a dynamic pricing model with C#, dynamic programming, and deep learning simulating airline customer heterogeneity and reference-price effects.',
          tags: ['C#', 'Dynamic Programming', 'Deep Learning'],
          image: '/images/project_dp.jpg',
          linkText: 'Read project note',
          url: 'https://hungtawang.github.io/2025/01/20/Dynamic_Pricing_Strategy_NTU',
        },
        {
          title: 'AI CUP 2025 — Smart Racket Analytics (Bronze)',
          desc: 'National Bronze Medalist (0.835080 private score; top 0.840163). Converted imbalanced tabular signals into spectrograms and combined LightGBM + CNN for binary and multiclass targets.',
          tags: ['LightGBM + CNN', 'Deep Learning'],
          image: '/images/project_aicup.jpg',
          linkText: 'Read project note',
          url: 'https://hungtawang.github.io/2025/04/10/AI_CUP_2025_Spring',
        },
        {
          title: 'Generative AI Care Agent @ Advantech Hackathon',
          desc: 'Interfaced Advantech industrial cameras via Linux (Ubuntu), streamed facial expressions through AWS Kinesis & S3, and built an automated Bedrock + Lambda care response workflow.',
          tags: ['AWS Bedrock', 'Kinesis & S3', 'Linux'],
          image: '/images/project_advantech.jpg',
          linkText: 'Read project note',
          url: 'https://hungtawang.github.io/2025/04/20/Generative_AI_Applications_Hackathon',
        },
        {
          title: 'Chunghwa Post iBox Optimization (Dual Awards)',
          desc: 'Creativity Award & Galaxy Software Special Award. Deployed ARIMA forecasting and nonlinear programming on AWS to mitigate stockouts, estimating a 7.5x monthly shipment increase.',
          tags: ['ARIMA + NLP', 'AWS', 'Optimization'],
          image: '/images/project_post.jpg',
          linkText: 'Read project note',
          url: 'https://hungtawang.github.io/2024/11/29/Chunghwa_Post_Co_Ltd_Big_Data_Competition',
        },
        {
          title: 'Portfolio Analytics & LINE Bot @ NCKU',
          desc: 'Extracted TEJ market data into PostgreSQL and combined PCA, AHP, and statistical analysis to forecast real-world stock movement at 59% accuracy via LINE Bot.',
          tags: ['PostgreSQL', 'PCA & AHP', 'LINE Bot'],
          image: '/images/project_tej.jpg',
          linkText: 'Read project note',
          url: 'https://hungtawang.github.io/2023/11/20/Investment_Portfolio_Recommendation_NCKU',
        },
        {
          title: 'NCKU Case Competition — Gold Medalist',
          desc: '1st Place (NCKU College of Management). Devised an overseas market entry strategy, localized marketing roadmap, and detailed cost budget for AKB48 expansion.',
          tags: ['Market Strategy', 'Cost Budget', 'Case Study'],
          image: '/images/project_agent.jpg',
          linkText: 'Read project note',
          url: 'https://hungtawang.github.io/2021/10/02/NCKU_Business_Competition',
        },
      ],
    },

    // --- Selected Works (Live Web Apps & Desktop Game) ---
    works: {
      title: 'Selected Works',
      subtitle: 'Interactive web apps, browser AI demos, and standalone desktop games',
      items: [
        {
          title: 'NEON BREACH — Cyberpunk 2D Action Game',
          desc: 'Standalone C# (.NET 10) & Raylib-cs desktop game with decoupled 60 Hz simulation, custom GLSL 330 shaders, procedural PCM audio, and single-file distribution.',
          tags: ['C# .NET 10', 'Raylib-cs', 'GLSL 330'],
          linkText: 'View repo & download',
          url: 'https://github.com/HungTaWang/neon-breach',
        },
        {
          title: 'T-Rex Runner AI (Dueling DDQN × ONNX)',
          desc: 'Exports a PyTorch Dueling DDQN reinforcement learning agent to ONNX, reading live obstacle states in the browser via ONNX Runtime Web.',
          tags: ['PyTorch', 'Dueling DDQN', 'ONNX Web'],
          linkText: 'Open live demo',
          url: 'https://hungtawang.github.io/t-rex-runner/',
        },
        {
          title: 'Hamster Detect — Edge AI Gesture System',
          desc: 'Runs MediaPipe 21-point 3D hand tracking in-browser with 3D vector dot and cross-product math to map gestures into hamster memes.',
          tags: ['MediaPipe', 'Edge AI', 'Vite'],
          linkText: 'Open live demo',
          url: 'https://hungtawang.github.io/Hamster_Detect/',
        },
        {
          title: 'NPV / IRR Financial Calculator (Wasm PWA)',
          desc: 'Compiles a decoupled C++17 cash-flow math engine to WebAssembly via Emscripten, delivering an offline-capable zero-backend PWA.',
          tags: ['C++17', 'WebAssembly', 'PWA'],
          linkText: 'Open live demo',
          url: 'https://hungtawang.github.io/NPV-IRR-Calculator/',
        },
        {
          title: 'Travel Atlas — Itinerary & Map Planner',
          desc: 'Zero-build static travel planner covering Taiwan, Japan, and South Korea with daily schedules, Leaflet route maps, and schema CI checks.',
          tags: ['Static Web', 'Leaflet', 'CI Validation'],
          linkText: 'Open live demo',
          url: 'https://hungtawang.github.io/travel/',
        },
      ],
    },

    // --- Contact Information ---
    contact: {
      title: 'Get in Touch',
      subtitle: 'Always happy to connect on operations research, data analytics, and applied AI.',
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
          desc: 'Conducted on-site audits for renewable energy and construction firms, executing invoice audits, journal entry testing, internal controls, tax sampling, and multi-period statement reviews.',
        },
      ],
    },

    // --- Footer ---
    footer: {
      copyright: '© 2026 Hung-Ta Wang. All rights reserved.',
    },
  },
};
