<div align="center">
  <img src="public/logo.png" alt="Hung-Ta Wang logo" width="88" />
  <h1>Hung-Ta Wang Portfolio</h1>
  <p>Bilingual (Traditional Chinese &amp; English) personal portfolio website built with React, React Router, and Vite.</p>

  <p>
    <a href="https://github.com/hungtawang6017/hungtawang6017.github.io/actions/workflows/ci.yml">
      <img src="https://github.com/hungtawang6017/hungtawang6017.github.io/actions/workflows/ci.yml/badge.svg" alt="CI" />
    </a>
    <a href="LICENSE">
      <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License: MIT" />
    </a>
    <a href="https://hungtawang6017.github.io/">
      <img src="https://img.shields.io/badge/demo-live-brightgreen.svg" alt="Live Site" />
    </a>
  </p>

  <p>
    <a href="https://hungtawang6017.github.io/">Live Site</a>
    &middot;
    <a href="#quick-start">Quick Start</a>
    &middot;
    <a href="README.zh-TW.md">繁體中文</a>
  </p>
</div>

## Features

- **Bilingual Switcher (ZH / EN)** — Persists user language preference via `localStorage` across all sections (`Hero`, `About`, `Skills`, `Projects`, `Experience`, `Contact`).
- **Dark & Light Theme** — Applies `data-theme` to `<html>` on initialization to prevent flash of unstyled content.
- **Scroll-Reveal Animations** — Uses a custom `useIntersectionObserver` hook for viewport-triggered transitions.
- **Content Integrity Tests** — Verifies bilingual key parity and project metadata with Vitest before every build and deployment.

## Quick Start

### Prerequisites

- Node.js 22+ (see `.nvmrc`)

### Run Locally

```bash
git clone https://github.com/hungtawang6017/hungtawang6017.github.io.git
cd hungtawang6017.github.io
npm ci
npm run dev
```

## Architecture

```mermaid
flowchart LR
    Main["src/main.jsx"] --> App["src/App.jsx"]
    App --> Theme["ThemeProvider (dark / light)"]
    App --> Lang["LanguageProvider (zh / en)"]
    Lang --> Router["BrowserRouter + Layout"]
    Router --> Pages["Home / About / Skills / Projects / Contact"]
    Data["src/data/content.js"] --> Pages
```

```text
hungtawang6017.github.io/
├── index.html                  HTML entry
├── public/                     Static icons and logo
├── src/
│   ├── App.jsx                 Providers and React Router configuration
│   ├── components/             Page and layout components
│   ├── context/                Theme and language React contexts
│   ├── data/content.js         Bilingual portfolio data (zh / en)
│   └── hooks/                  Custom hooks (useIntersectionObserver)
├── tests/                      Vitest content validation tests
├── legacy/                     Archived pre-React static site
└── .github/workflows/          CI and GitHub Pages deployment workflows
```

## Tech Stack

| Layer             | Technology                                      |
| ----------------- | ----------------------------------------------- |
| UI & Routing      | React 19.2, React Router DOM 7.11, Lucide React |
| Build Tool        | Vite 7.2                                        |
| Quality & Testing | ESLint 10, Prettier 3, Vitest 3                 |
| CI / CD           | GitHub Actions &rarr; GitHub Pages              |

## Development

All checks are unified under `npm run check`:

| Command                | Description                                                 |
| ---------------------- | ----------------------------------------------------------- |
| `npm run dev`          | Start Vite development server                               |
| `npm run format`       | Format source files with Prettier                           |
| `npm run format:check` | Check formatting without modifying files                    |
| `npm run lint`         | Run ESLint with zero warnings allowed                       |
| `npm test`             | Run Vitest unit tests                                       |
| `npm run build`        | Build production bundle into `dist/`                        |
| `npm run check`        | Run `format:check`, `lint`, `test`, and `build` in sequence |

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which runs `npm run check` and publishes `./dist` to GitHub Pages.

## License

Licensed under the [MIT License](LICENSE).
