# peacedesigns website

A standalone React site for the skill collection: the catalog, three gallery frames per skill, and the live HTML demos. It's styled with our own **Quiet UI** skill and its motion follows **Micro-interactions**.

Stack: Vite, React, TypeScript, Tailwind CSS v4 (with the Quiet UI preset in `src/styles/`), Motion and React Router.

## Local development

Use Node.js 22 or newer. From this directory run:

```sh
npm ci
npm run dev
```

## Hosting

Build with `npm ci && npm run build` and publish `dist/`. The build renders every page to its own HTML file with its content, plus `404.html`, `sitemap.xml` and `robots.txt`, so any static host serves deep links and crawlers don't need JavaScript. Use `npm run preview` to serve a local production build.

For a project site under a path such as `/peacedesigns/`, set the build environment variable `SITE_BASE=/peacedesigns/`. The default is the domain root.

## Editing the collection

- **Copy and data:** `src/skills.json` holds each skill's description, about text, what it builds, stack, starter prompt, live example and the labels and captions of its three gallery frames. The app and the build script both read it.
- **Live demos:** when a skill's examples change, refresh its files in `public/demos/<skill-id>/`.
- **Gallery frames:** `src/shots/<skill-id>-{1,2,3}-{800,1200,1600}.webp` are rendered from those demos. Re-render them with `npm run screenshots` (the list of pages is at the top of `scripts/capture-screenshots.mjs`). If Playwright's own browser isn't installed, point `CHROMIUM_PATH` at any Chromium.
- **Search and sharing:** titles, descriptions, share tags and structured data come from `src/seo.ts`, which also holds the site's address. Re-render the share images in `public/og/` with `npm run og`.

Install commands target the published peacedesigns skills repository, independent of where the site is hosted.

## Where things live

| Path | What it is |
|---|---|
| `src/components/RingCarousel.tsx` | The hero's 3D ring of demo frames: drag, snap, keyboard, pause, reduced motion |
| `src/components/SkillCard.tsx` | A skill in the collection list |
| `src/components/Coverflow.tsx` | The three-frame gallery on a skill page |
| `src/components/InstallDialog.tsx` | The install command builder (skill, agent, scope) |
| `src/pages/` | Home, skill page, not found |
| `src/styles/quiet-ui.css`, `tailwind-v4.css` | Copied from `skills/quiet-ui/assets/`; keep in step with the skill |
