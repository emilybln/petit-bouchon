# Cave

PWA de gestion de cave à vin, 100 % locale : les données restent dans le navigateur de chaque téléphone (IndexedDB).

## Stack

- Vite + React 19 + TypeScript
- Emotion (styles, thème typé dans `src/theme.ts`)
- Wouter (routing)
- Dexie (IndexedDB) + `useLiveQuery`
- react-hook-form + zod (formulaires et validation)
- vite-plugin-pwa (manifest + service worker, installable)
- Vitest, ESLint, Prettier, pnpm

## Démarrer

```bash
pnpm install
pnpm dev
```

Pour tester sur ton téléphone (même Wi-Fi) : `pnpm dev --host`, puis ouvre l'URL « Network » affichée.

| Script | Rôle |
| --- | --- |
| `pnpm dev` | Serveur de dev |
| `pnpm build` | Typecheck + build de production (avec service worker) |
| `pnpm preview` | Sert le build localement (pour tester la PWA) |
| `pnpm test` / `pnpm test:run` | Tests Vitest (watch / une fois) |
| `pnpm lint` | ESLint |
| `pnpm format` | Prettier |

## Structure

```
src/
  db/db.ts               Schéma Dexie (bottles, tastings)
  domain/bottle.ts       Schémas zod + types
  domain/drinkWindow.ts  Statut « quand boire » (+ tests)
  components/            Layout, BottleCard, primitives UI
  pages/                 Accueil, liste, formulaire, fiche bouteille
  lib/form.ts            Helpers de conversion des champs
```

## Installer l'app sur un téléphone

Déployer le build (GitHub Pages, Vercel…), ouvrir l'URL sur le téléphone, puis « Ajouter à l'écran d'accueil ». Chaque téléphone a sa propre cave.

## À faire

- Notes de dégustation (table `tastings` déjà créée)
- Modifier / supprimer une bouteille
- Export / import JSON (sauvegarde)
- Icônes PNG (apple-touch-icon) via `@vite-pwa/assets-generator`
