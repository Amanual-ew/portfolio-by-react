# Amanual Ewunetu — Developer Portfolio

A responsive React + Vite portfolio featuring a dark editorial visual system, animated hero composition, project showcase, skills, background, and contact links.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Customize content

- `src/data.js` — contact details, education, skills, and project information.
- `src/components/Hero.jsx` — hero content and profile image.
- `src/components/Projects.jsx` — project gallery and filters.
- `src/components/Background.jsx` — skills and about sections.
- `src/index.css` — theme, layout, responsive styles, and animations.
- `public/` — CV, profile image, and project assets.

Animations respect the visitor's reduced-motion preference.

## Social links

The hero and contact sections use accessible inline SVG icons for GitHub, LinkedIn, Telegram, WhatsApp, phone, and email. Social destinations are sourced from `src/data.js`; update those constants if your public profile URLs change.
