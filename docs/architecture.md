# Architecture

WaveUI is a static, single-page frontend. Vite serves `index.html` during
development and bundles its HTML, CSS, JavaScript, and referenced assets for
production. The build uses a relative base path for GitHub Pages project sites.

## Application

- `index.html` contains the page structure and loads `src/js/main.js` as an ES
  module.
- `src/js/main.js` is the centralized application entry point.
- `src/js/features/navigation.js` owns the mobile navigation toggle.
- `src/js/features/destination-modal.js` owns modal open and close behavior.
- `src/js/features/sliders.js` configures the destination and testimonial
  Swiper instances.

## Styles and assets

- `src/styles/input.css` imports Tailwind CSS v4, defines the design tokens, and
  contains the small set of project-specific responsive styles.
- Tailwind CSS is integrated through the Vite plugin and scans the HTML entry
  for utility classes.
- `src/assets/images/` and `src/assets/icons/` contain assets referenced by the
  page. `src/screenshots/` contains README preview images.

## Tooling and output

- `vite.config.js` configures Vite and Tailwind CSS.
- `eslint.config.js`, `.prettierrc.json`, and `.editorconfig` define code-quality
  and formatting conventions.
- `npm run build` first removes only the generated `dist/index.html` and
  `dist/assets/` entries, then builds to `dist/`. The tracked
  `dist/output.css` is intentionally preserved and is not linked by the app.
- `npm run preview` serves the production output locally.
