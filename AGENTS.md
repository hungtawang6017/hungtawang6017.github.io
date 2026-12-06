# hungtawang6017.github.io — Workspace 指南

> 繼承根目錄 `../AGENTS.md` 與 `../.agents/rules/` 的共用規範；本檔案補充個人網站特有的結構、檢查指令與限制。

## 1. 專案概覽

- **目的**：雙語個人作品集網站（React 19 + React Router + Vite）。
- **部署**：`main` 分支透過 `.github/workflows/deploy.yml` 自動建置並部署至 `https://hungtawang6017.github.io/`。

## 2. 專案結構與職責

- `src/data/content.js`：所有頁面雙語文字與經歷／作品資料；新增項目時須保持 `zh` 與 `en` 結構一致。
- `src/context/`：主題（`ThemeContext.jsx`）與語言（`LanguageContext.jsx`）全域狀態。
- `src/hooks/useIntersectionObserver.js`：滾動進場動畫 Hook。
- `src/components/`：頁面區塊與共用 `Layout` / `Navbar` / `Footer`。
- `tests/`：Vitest 測試（驗證 `content.js` 雙語欄位與作品連結）。
- `legacy/`：改版前的靜態網頁封存，不納入 lint／format／build。

## 3. 驗證指令

修改完成後，必須確認 `check` 通過：

```powershell
npm run check
```

依序執行 `format:check`（Prettier）、`lint`（ESLint 零警告）、`test`（Vitest）與 `build`（Vite）。

## 4. 注意事項

- 推送到 `main` 會直接更新線上個人網站，推送前須先確認。
- 請勿修改或刪除 `legacy/` 封存內容，除非使用者明確要求清理舊版檔案。
