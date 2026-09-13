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
/resume                data-science and applied-ML resume
```

GitHub Pages fallback support is handled by copying `dist/index.html` to
`dist/404.html` after build.

## Features

- Recruiter-first summary with prior Google Maps experience, education, and defensible impact
- Production experience timeline centered on Google Maps forecasting work
- Four evidence-backed case studies with project-specific artifacts and availability boundaries
- Research, publications, education, and technical capabilities
- Responsive layouts and accessible case-study dialogs
- Structured metadata and a custom Open Graph preview

Unpublished pathology code, data, model output, figures, identifiers, and metrics are intentionally excluded. The public spatial QA demo uses generated geometry only.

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
