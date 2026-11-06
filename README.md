# WaveUI

WaveUI is a responsive, vanilla JavaScript frontend built with HTML, Tailwind
CSS v4, Vite, and Swiper. The existing Oceanica design, assets, and responsive
layouts are retained.

## Requirements

- Node.js LTS
- npm

## Development

```sh
npm ci
npm run dev
```

## Scripts

| Command                | Purpose                                                              |
| ---------------------- | -------------------------------------------------------------------- |
| `npm run dev`          | Start the Vite development server.                                   |
| `npm run build`        | Clean generated Vite files and create a production build in `dist/`. |
| `npm run preview`      | Serve the production build locally.                                  |
| `npm run lint`         | Lint JavaScript modules with ESLint.                                 |
| `npm run format`       | Format maintained source, configuration, and documentation files.    |
| `npm run format:check` | Check formatting without changing files.                             |

## Deployment

Run `npm run build` and publish the contents of `dist/`. Vite's relative base
path keeps generated assets compatible with GitHub Pages project sites.

## Project structure

See [docs/architecture.md](./docs/architecture.md) for the application entry
point, feature modules, styles, assets, and build-output details.

## Design and previews

- [Figma design](https://www.figma.com/design/ZU81y6D1wp6ZKRBDpM0m58/-Discover-The-Water---Oceanica--Responsive-Live-Website---DesignCourse--Community--?node-id=0-1)
- [Live demo](https://00mohammad.github.io/WaveUI/)

| Viewport             | Preview                                                                 |
| -------------------- | ----------------------------------------------------------------------- |
| Desktop (1440px+)    | ![Desktop preview](./src/screenshots/desktop-preview-1440.png)          |
| Tablet (1024px)      | ![Tablet preview](./src/screenshots/tablet-preview-1024.png)            |
| Small tablet (744px) | ![Small tablet preview](./src/screenshots/small-tablet-preview-744.png) |
| Mobile (375px)       | ![Mobile preview](./src/screenshots/mobile-preview-375.png)             |
