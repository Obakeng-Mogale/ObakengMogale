# Obakeng Mogale — Personal Website

A React + TypeScript personal website built with Vite and deployed to GitHub Pages.

## Get started

```sh
npm install
npm run dev
```

## Customize

- Update your profile, experience, projects, skills, and education in `src/data/portfolio.ts`.
- Add projects with their context, your role, tags, and any public links. Don’t add private project links.
- Edit the page sections in `src/App.tsx` and their styles in `src/App.css`.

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
    ├── data/           # Profile and portfolio content
    ├── App.tsx         # Editorial portfolio layout
    ├── App.css         # Layout and component styles
    ├── index.css       # Typography, palette, and global styles
    └── main.tsx        # React entry point
```
