# Ruochen Feng Personal Website

A personal website for Ruochen Feng, built with React and Vite.

The site presents selected work in applied ML, data science, research tooling,
and AI systems, with short case notes, project links, research activity, and
contact information.

## Structure

```text
/                      continuous narrative surface
/research              publication and research activity section
/publications          alias for the research section
/projects/:slug        legacy deep links open the matching project focus view
```

GitHub Pages fallback support is handled by copying `dist/index.html` to
`dist/404.html` after build.

## Features

- Scroll-based identity transition from full-screen name to compact navigation
- Controlled project carousel with consistent 16:9 media containers
- Immersive focus-mode case notes with consistent project media
- Publication and research activity sections
- Research activity photography and an ongoing-work highlight
- Reversible project transitions using the browser View Transitions API when available
- Minimal RF identity mark used for favicon and navigation
- SEO and Open Graph metadata
- Responsive narrative layout with accessible links and buttons

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production build outputs static files to `dist/`.
