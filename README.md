# Somali Tarihi · Somalia History

A two-minute, bilingual (English / Türkçe) animated timeline of Somali history — from the Land of Punt to the modern Federal Republic. Built with **Vite + React + Remotion** and rendered in-browser via `@remotion/player`. Deployable to **Cloudflare Pages** as a static site.

## Stack

- Vite + React + TypeScript
- Remotion (`remotion`, `@remotion/player`)
- Cloudflare Pages (static output from `dist/`)

## Scenes (8 × 15s = 120s)

1. Land of Punt — c. 2500 BCE
2. Islam & Coastal Sultanates — 7th–12th c.
3. Ajuran & Adal — 13th–17th c.
4. Colonial Scramble — 1880s–1941
5. Independence — 1 July 1960
6. The Barre Era — 1969–1991
7. Civil War & Transition — 1991–2012
8. Federal Republic — 2012–Today

Each scene shows the same information in **English and Türkçe side-by-side**.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Static output lands in `dist/`.

## Deploy (Cloudflare Pages)

Option A — dashboard:
1. Push this repo to GitHub.
2. Cloudflare Pages → Create project → Connect to Git → select this repo.
3. Build command: `npm run build` · Output directory: `dist`.

Option B — Wrangler CLI:

```bash
npx wrangler pages deploy dist
```

## Add photos / maps

The `Scene` component accepts an optional `image` field in `src/video/timeline.ts`. Drop image files into `public/images/` and reference them by path, e.g.:

```ts
{ id: "punt", image: "images/punt.jpg", ... }
```

Use a 1920×1080 image for best results. If no image is provided, a gradient is shown.

## License

Public repo, no license yet — add one if you fork.
