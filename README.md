# Saijith C — Portfolio

Editorial portfolio for Saijith C, Flutter / Mobile Software Engineer.

The previous Flutter Web app is preserved in `legacy-flutter/`. The live site is now a statically exported Next.js application so case studies have real URLs, HTML content, and Netlify-friendly hosting.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
```

The static site is written to `out/`. Preview it with any static server, for example `npx serve out`.

## Netlify

This repository already includes `netlify.toml`.

- Build command: `npm run build`
- Publish directory: `out`
- Node version: 22

The existing domain `https://saijithc.netlify.app/` can stay attached to this Netlify site. After the first deploy of this rebuild, confirm that `/`, `/work/ask-me-anything/`, and `/resume/Saijith_C_Resume.pdf` resolve.

Netlify currently needs a Node build rather than the previous Flutter web publish. If the site is still pointed at a Flutter build command, update it to the settings above.

## Content notes

- Résumé, email, LinkedIn, GitHub, and project screenshots come from the previous portfolio.
- Ask me anything case-study details come from the feature documentation, not from invented metrics.
- Missing product screenshots are marked on the relevant pages.
