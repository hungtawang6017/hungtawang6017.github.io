<div align="center">
  <img src="public/logo.png" alt="Hung-Ta Wang logo" width="88" />
  <h1>Hung-Ta Wang 個人網站</h1>
  <p>以 React、React Router 與 Vite 建置的雙語（繁體中文／英文）個人作品集網站。</p>

  <p>
    <a href="https://github.com/hungtawang6017/hungtawang6017.github.io/actions/workflows/ci.yml">
      <img src="https://github.com/hungtawang6017/hungtawang6017.github.io/actions/workflows/ci.yml/badge.svg" alt="CI" />
    </a>
    <a href="LICENSE">
      <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License: MIT" />
    </a>
    <a href="https://hungtawang6017.github.io/">
      <img src="https://img.shields.io/badge/demo-live-brightgreen.svg" alt="線上網站" />
    </a>
  </p>

  <p>
    <a href="https://hungtawang6017.github.io/">線上網站</a>
    &middot;
    <a href="#快速開始">快速開始</a>
    &middot;
    <a href="README.md">English</a>
  </p>
</div>

## 功能特色

- **雙語切換（繁中／英文）** — 透過 `localStorage` 保留語言偏好，涵蓋 `Hero`、`About`、`Skills`、`Projects`、`Experience` 與 `Contact` 區塊。
- **深淺色主題切換** — 在初始化時將 `data-theme` 寫入 `<html>`，避免載入瞬間畫面閃爍。
- **滾動進場動畫** — 以自訂 Hook `useIntersectionObserver` 偵測元件進入可視區域並觸發動畫。
- **內容結構測試** — 透過 Vitest 驗證雙語欄位一致性與作品外部連結格式，確保建置與部署前資料正確。

## 快速開始

### 環境需求

- Node.js 22+（見 `.nvmrc`）

### 本機執行

```bash
git clone https://github.com/hungtawang6017/hungtawang6017.github.io.git
cd hungtawang6017.github.io
npm ci
npm run dev
```

## 系統架構

```mermaid
flowchart LR
    Main["src/main.jsx"] --> App["src/App.jsx"]
    App --> Theme["ThemeProvider（深／淺色主題）"]
    App --> Lang["LanguageProvider（繁中／英文）"]
    Lang --> Router["BrowserRouter + Layout"]
    Router --> Pages["Home / About / Skills / Projects / Contact"]
    Data["src/data/content.js"] --> Pages
```

```text
hungtawang6017.github.io/
├── index.html                  HTML 進入點
├── public/                     靜態圖示與 Logo
├── src/
│   ├── App.jsx                 Context Provider 與路由設定
│   ├── components/             頁面與版面元件
│   ├── context/                主題與語言 Context
│   ├── data/content.js         雙語靜態內容資料（zh / en）
│   └── hooks/                  自訂 Hook（useIntersectionObserver）
├── tests/                      Vitest 內容完整性測試
├── legacy/                     舊版靜態網站封存
└── .github/workflows/          CI 與 GitHub Pages 部署工作流程
```

## 技術棧

| 層級       | 技術                                            |
| ---------- | ----------------------------------------------- |
| 介面與路由 | React 19.2、React Router DOM 7.11、Lucide React |
| 建置工具   | Vite 7.2                                        |
| 品質與測試 | ESLint 10、Prettier 3、Vitest 3                 |
| CI / CD    | GitHub Actions &rarr; GitHub Pages              |

## 開發指令

所有檢查統一於 `npm run check`：

| 指令                   | 說明                                               |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | 啟動本機 Vite 開發伺服器                           |
| `npm run format`       | 使用 Prettier 自動格式化程式碼                     |
| `npm run format:check` | 檢查格式是否符合規範（不修改檔案）                 |
| `npm run lint`         | 執行 ESLint 靜態檢查（零警告）                     |
| `npm test`             | 執行 Vitest 單元測試                               |
| `npm run build`        | 建置正式產物至 `dist/`                             |
| `npm run check`        | 依序執行 `format:check`、`lint`、`test` 與 `build` |

## 部署

推送至 `main` 分支會觸發 `.github/workflows/deploy.yml`，通過 `npm run check` 後自動將 `./dist` 部署到 GitHub Pages。

## 授權

採用 [MIT License](LICENSE) 授權。
