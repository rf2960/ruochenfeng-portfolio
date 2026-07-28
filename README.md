# Ruochen Feng Portfolio

A recruiter-focused portfolio for Ruochen Feng, built with React and Vite.

The site connects production-scale forecasting work, applied ML systems,
biomedical research tools, publications, and education in a concise professional
narrative. Selected projects include evidence-backed case notes, public artifacts,
and explicit scope boundaries.

## Structure

```text
/                      portfolio, experience, research, and contact
/projects/:slug        opens a selected project case study
```

GitHub Pages fallback support is handled by copying `dist/index.html` to
`dist/404.html` after build.

## Features

- Recruiter-first summary with current role, education, and verified impact
- Production experience timeline centered on Google Maps forecasting work
- Three evidence-backed ML case studies with project-specific artifacts
- Research, publications, education, and technical capabilities
- Responsive layouts and accessible case-study dialogs
- Structured metadata and a custom Open Graph preview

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
