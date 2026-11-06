# WaveUI — Oceanica Travel Experience

A modern, responsive travel website interface inspired by the Oceanica design.

Built with **HTML5, Tailwind CSS v4, Vanilla JavaScript, Vite, and Swiper**, WaveUI focuses on responsive layouts, reusable JavaScript modules, and a clean frontend architecture.

<p align="center">
  <a href="https://00mohammad.github.io/WaveUI/">
    <strong>Live Demo</strong>
  </a>
  &nbsp;·&nbsp;
  <a href="https://www.figma.com/design/ZU81y6D1wp6ZKRBDpM0m58/-Discover-The-Water---Oceanica--Responsive-Live-Website---DesignCourse--Community--?node-id=0-1">
    <strong>Figma Design</strong>
  </a>
</p>

---

## Overview

WaveUI is a frontend implementation of a travel-focused website featuring a visually rich interface and responsive layouts across desktop, tablet, and mobile devices.

The project combines Tailwind CSS v4 with custom styles and modular Vanilla JavaScript to maintain a clear separation between presentation and interactive functionality.

### Highlights

- Responsive layouts for desktop, tablet, and mobile.
- Modern styling with Tailwind CSS v4.
- Modular JavaScript using ES modules.
- Interactive navigation and destination modal.
- Responsive content sliders powered by Swiper.
- Vite-based development and production build workflow.
- ESLint and Prettier for code quality and consistency.
- GitHub Pages-compatible production asset paths.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic page structure |
| Tailwind CSS v4 | Utility-first styling |
| Vanilla JavaScript | Interactive functionality |
| Vite | Development server and build tooling |
| Swiper | Responsive sliders |
| ESLint | JavaScript linting |
| Prettier | Code formatting |

## Getting Started

### Prerequisites

- Node.js (LTS)
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/00mohammad/WaveUI.git
```

Navigate to the project directory:

```bash
cd WaveUI
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Vite will provide a local development URL in your terminal.

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Generate an optimized production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint checks |
| `npm run format` | Format project files |
| `npm run format:check` | Verify formatting without modifying files |

## Production Build

Create the production build:

```bash
npm run build
```

The optimized output is generated in:

```text
dist/
```

Preview the production build locally:

```bash
npm run preview
```

The Vite configuration uses a relative base path to support deployment to GitHub Pages project repositories.

## Architecture

The project follows a modular structure that separates application logic, assets, styles, and development tooling.

```text
WaveUI/
├── docs/
│   └── architecture.md
├── scripts/
│   └── clean-dist.js
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   └── images/
│   ├── js/
│   │   ├── features/
│   │   │   ├── destination-modal.js
│   │   │   ├── navigation.js
│   │   │   └── sliders.js
│   │   └── main.js
│   ├── screenshots/
│   └── styles/
│       └── input.css
├── .editorconfig
├── .prettierrc.json
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

For a detailed explanation of the architecture and module responsibilities, see [Architecture Documentation](./docs/architecture.md).

## Screenshots

### Desktop — 1440px+

![Desktop Preview](./src/screenshots/desktop-preview-1440.png)

### Tablet — 1024px

![Tablet Preview](./src/screenshots/tablet-preview-1024.png)

### Small Tablet — 744px

![Small Tablet Preview](./src/screenshots/small-tablet-preview-744.png)

### Mobile — 375px

![Mobile Preview](./src/screenshots/mobile-preview-375.png)

---

## Design Reference

The interface is inspired by the Oceanica travel website design.

- [View Figma Design](https://www.figma.com/design/ZU81y6D1wp6ZKRBDpM0m58/-Discover-The-Water---Oceanica--Responsive-Live-Website---DesignCourse--Community--?node-id=0-1)
- [Visit Live Website](https://00mohammad.github.io/WaveUI/)

---

<p align="center">
  Built with care as a frontend development project.
</p>