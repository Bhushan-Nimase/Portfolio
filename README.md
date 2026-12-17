# BN.dev — Bhushan Nimase

Portfolio for Bhushan Nimase, a computer engineering student in Dombivli shipping
full-stack .NET and React products.

Built with React 19, TypeScript, Vite and Tailwind CSS v4. Motion is framer-motion
for hover and in-view groups plus anime.js for the hero entrance and the stat
counters. No prebuilt UI kits: the layout, the fanning hero stack and the GitHub
data plate are hand-built so they stay inside the brand.

## Run it

```bash
npm install
npm run dev
```

The app is served under `/Portfolio/` because it deploys to a GitHub Pages project
site. Local URL: `http://127.0.0.1:5173/Portfolio/`.

## Checks

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint src
npm run build       # typecheck + production build
```

## Deploy

```bash
npm run deploy      # builds and pushes dist to the gh-pages branch
```

## Notes

- Fonts: Syne (display), Inter (body), DM Mono (figures and code). Loaded from
  Google Fonts with preconnect; no self-hosted subsets.
- Icons: lucide at 16 or 18px, 1.5 stroke. GitHub and LinkedIn marks are inline
  SVGs because lucide dropped brand icons.
- Contribution data: `github-contributions-api.jogruber.de` for
  `Bhushan-Nimase`, with the year total, active days, longest streak and best day
  all computed from the returned days.
- Preview image: `public/og-image.png` (1200×630), referenced by the Open Graph
  and Twitter tags in `index.html`.
