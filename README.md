# Mudathir Tijani — Full-Stack & AI Developer

A responsive portfolio built with Next.js, TypeScript, Framer Motion, and a developer-workspace hero. Includes a selected-work gallery, a filterable project archive, applied AI expertise, and direct email contact.

## Run locally

```sh
npm ci
npm run dev
```

Open **http://localhost:3000/portfolio/**. The `/portfolio` base path is retained for the existing GitHub Pages deployment. Project archive: `/portfolio/projects/`.

```sh
npm run lint
npm run build
```

The build exports static files to `out/`. The existing GitHub Actions workflow deploys on a push to `main`; this redesign does not itself publish anything.

## Content

- `lib/data.ts`: project names, descriptions, links, categories, and preview keys. TaxOga and URL Shortener were updated in place; the five additional sites were added.
- `app/components/Portfolio.tsx`: navigation, home sections, reusable project grid, and footer.
- `app/projects/page.tsx`: project archive.
- `app/globals.css`: visual system, responsive layouts, and animation.
- `public/projects/`: actual website screenshots captured September 8, 2026. The project URLs are the sources. Original screenshots from `images/` are restored where available. Projects without a matching screenshot use clearly labeled illustrative covers from the original assets. Every project has a local image and an error fallback.
- `public/fonts/`: locally hosted DM Sans, Manrope, and Instrument Serif fonts; licenses are included alongside the files.

AI support and FirstMove generation descriptions reflect the owner's stated contributions. Individual landscaping projects are not each labeled AI-enabled because the exact integrations were not specified. CyberToids by Cyphagenics is included in the 22-project archive and the selected homepage work. Coronation, COBRA, and Lifestores are also featured; Sonoran, URL Shortener, Ola of North, and J&M remain in the archive.

Model training and fine-tuning are presented as an exploration focus, not a completed deployment claim. Existing project details remain owner-provided.

Contact uses `mailto:` to open the visitor's email app, with a separate copy-email button. There is no form backend or fake send confirmation.

## Archived Blender asset

Editable source: `assets/blender/neural-knot.blend`.

Regenerate the transparent render with Blender 5.1:

```sh
/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python scripts/create-orbit.py
node scripts/optimize-orbit.mjs
```

The original sculpture is retained as an editable source but is no longer used in the hero. The hero now uses `public/assets/developer-workspace.webp`, optimized from the existing `images/image_1.jpg`, with animated code and system architecture overlays.

## Motion and accessibility

- Staggered headline entrance, rotating engineering roles, heading text reveals, animated workflow connectors, project hover effects, and a continuous skills strip.
- Light/dark mode is available on both pages and mobile. The saved preference is applied before paint and persists across reloads.
- Reduced-motion preferences disable ambient CSS animation and scroll transforms.
- A fixed motion control pauses ambient animations.
- Keyboard-accessible filters and accordions, Escape-to-close mobile navigation, skip link, visible focus states, and descriptive image alternatives.
