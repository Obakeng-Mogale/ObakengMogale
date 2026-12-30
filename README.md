# Obakeng Mogale — Personal Website

A React + TypeScript personal website built with Vite and deployed to GitHub Pages.

## Get started

```sh
npm install
npm run dev
```

## Customize

- Update your name, role, introduction, and GitHub profile in `src/data/portfolio.ts`.
- Add projects to the `projects` array in that file. Each project can include a title, description, tech stack, and optional URL.
- Edit the page sections in `src/App.tsx` and their styles in `src/App.css`.
- Replace the hero portrait placeholder in `src/App.tsx` with your image when ready; import it from `src/assets/` so Vite handles the GitHub Pages path.

## Build and deploy

Run `npm run build` to create the production site in `dist/`.

The GitHub Actions workflow in `.github/workflows/deploy.yml` deploys the site when changes are pushed to `main`. In the repository settings, open **Pages** and set the build and deployment source to **GitHub Actions**.

Vite is configured for the project URL `https://obakeng-mogale.github.io/ObakengMogale/`. If you rename the repository or use a custom domain, update the `base` value in `vite.config.ts` accordingly.

## Project structure

```text
.
├── .github/workflows/  # GitHub Pages deployment
├── public/             # Static files copied as-is
└── src/
    ├── components/     # Reusable page components
    ├── data/           # Profile and project content
    ├── App.tsx         # Page sections and layout
    ├── App.css         # Page styles
    ├── index.css       # Global styles and design tokens
    └── main.tsx        # React entry point
```
