# WaveUI — Oceanica Travel Experience

A modern, responsive travel website interface inspired by the Oceanica design.

Built with **React, Tailwind CSS v4, Vite, and Swiper**, WaveUI focuses on responsive layouts, reusable components, and a clean frontend architecture.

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

The project combines Tailwind CSS v4 with custom styles and a component-based React architecture to keep each section of the page isolated, reusable, and easy to maintain.

### Highlights

- Responsive layouts for desktop, tablet, and mobile.
- Modern styling with Tailwind CSS v4.
- Component-based UI built with React.
- Interactive navigation and destination modal managed with React state.
- Responsive content sliders powered by Swiper's React components.
- Vite-based development and production build workflow.
- ESLint and Prettier for code quality and consistency.
- GitHub Pages-compatible production asset paths.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React | Component-based UI and state management |
| Tailwind CSS v4 | Utility-first styling |
| Swiper (`swiper/react`) | Responsive sliders |
| Vite | Development server and build tooling |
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

The project follows a component-based structure that separates UI components, assets, styles, and development tooling.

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
│   │   ├── components/
│   │   │   ├── Destinations.jsx
│   │   │   ├── DestinationModal.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Slider.jsx
│   │   │   └── Testimonials.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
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

For a detailed explanation of the architecture and component responsibilities, see [Architecture Documentation](./docs/architecture.md).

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