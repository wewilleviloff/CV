# Alexander Evmenov — CV Portfolio

Personal CV / portfolio website built with React 19 and Vite.

## Live site

After GitHub Pages deployment, the site is available at:

https://wewilleviloff.github.io/CV/

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production bundle is generated in `dist/`.

## Stack and features

- React 19 with functional components and hooks.
- Vite for development and production builds.
- Light and dark themes; the selected preference is stored in `localStorage`, with system-theme detection on first visit.
- Responsive Flexbox layout, CSS custom properties, fluid typography, and modern CSS features.
- Semantic markup, visible keyboard focus, and `prefers-reduced-motion` support.
- Print / Save as PDF action.
- Contact links for email, phone, and Telegram.

## Deployment

GitHub Actions builds the Vite app and deploys `dist/` to GitHub Pages on every push to `main`.

To enable it in the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.

The professional information is based on the provided CV. Personal details not relevant to the professional profile are intentionally omitted.
