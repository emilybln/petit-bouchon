# Petit Bouchon

Wine cellar PWA, 100% local: data stays in each phone's browser (IndexedDB).

## Stack

- Vite + React 19 + TypeScript
- Panda CSS (tokens and theme in `panda.config.ts`, styles generated at build time)
- Wouter (routing)
- Dexie (IndexedDB) + `useLiveQuery`
- react-hook-form + zod (forms and validation)
- vite-plugin-pwa (manifest + service worker, installable)
- Vitest, ESLint, Prettier, pnpm

## Getting started

```bash
pnpm install
pnpm dev
```

To test on your phone (same Wi-Fi): `pnpm dev --host`, then open the "Network" URL shown.

| Script | Purpose |
| --- | --- |
| `pnpm dev` | Dev server |
| `pnpm build` | Typecheck + production build (with service worker) |
| `pnpm preview` | Serves the build locally (to test the PWA) |
| `pnpm test` / `pnpm test:run` | Vitest tests (watch / single run) |
| `pnpm lint` | ESLint |
| `pnpm format` | Prettier |

## Structure

```
panda.config.ts          Design tokens (colors, 8px grid, radii) and global styles
src/
  db/db.ts               Dexie schema (bottles, tastings)
  domain/bottle.ts       zod schemas + types
  domain/drinkWindow.ts  "When to drink" status (+ tests)
  domain/cellar.ts       Cellar rack slots and stats (+ tests)
  components/            Layout, CellarGrid, BottleCard, CorkLogo
  pages/                 Home, list, form, bottle detail
  styles/                Shared styles, recipes and dynamic colors
  lib/form.ts            Form field conversion helpers
```

## Installing the app on a phone

Deploy the build (GitHub Pages, Vercel…), open the URL on the phone, then "Add to Home Screen". Each phone has its own cellar.

## To do

- Tasting notes (`tastings` table already created)
- Edit / delete a bottle
- JSON export / import (backup)
- PNG icons (apple-touch-icon) via `@vite-pwa/assets-generator`
