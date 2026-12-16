# Mudathir Tijani

A Next.js portfolio with an animated workspace, filterable project archive, and four project pages.

## Local development

```sh
npm ci
npm run dev
```

Open http://localhost:3000/portfolio/. Run `npm run lint` and `npm run build` before deployment. The build exports to `out/`, and the existing GitHub Actions workflow publishes the export when changes reach `main`.

## Editing content

- `lib/work.ts` contains the featured project stories.
- `lib/data.ts` contains the full archive and external project links.
- `lib/site.ts` contains the public URL, contact links, and shared search metadata. The canonical URL uses the GitHub Pages address in the CV.
- `app/globals.css` contains the responsive layouts, theme styles, and motion. The scroll effects respect the visitor’s reduced-motion setting.
- `public/assets/developer-workspace.webp` is the hero artwork.

## Google Search Console

After the GitHub Pages workflow publishes the export, verify the URL-prefix property `https://tijany25.github.io/portfolio/` in Google Search Console. Submit `https://tijany25.github.io/portfolio/sitemap.xml` and use URL Inspection to check the homepage and project pages.
