# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Prettier formatting, ESLint 10 config, Vitest content tests, and unified `npm run check`.
- GitHub Actions CI workflow (`ci.yml`) and Dependabot config.
- Bilingual `README.md` (English) and `README.zh-TW.md` (Traditional Chinese), `LICENSE`, and `AGENTS.md`.

### Changed

- Updated `deploy.yml` to run `npm ci` and `npm run check` with Node 22 via `.nvmrc`.
- Renamed package from `temp_react_app` to `hungtawang6017.github.io`.

### Fixed

- Resolved `react-hooks/exhaustive-deps` and `react-refresh/only-export-components` lint issues.
