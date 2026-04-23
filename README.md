# HBS — motion landing

Scroll-reveal landing: **React 19**, **Vite 8**, **TypeScript** (strict), **Ant Design**, **react-intl**, **framer-motion**, **Leaflet**, and **CSS Modules**.

## Requirements

- **Node.js**: **20.19+** or **22.12+** (Vite 8).
- **Yarn 4**: pinned via `packageManager` and `.yarn/releases` (run commands through `yarn` in this repo).

## Scripts

| Script               | Description                                                      |
| -------------------- | ---------------------------------------------------------------- |
| `yarn dev`           | Vite dev server (`base` = `/`)                                   |
| `yarn build`         | `tsc -b` + production build                                      |
| `yarn preview`       | Preview production build                                         |
| `yarn lint`          | ESLint                                                           |
| `yarn lint:fix`      | ESLint with `--fix`                                              |
| `yarn format`        | Prettier write                                                   |
| `yarn format:check`  | Prettier check                                                   |
| `yarn typecheck`     | `tsc -b --noEmit`                                                |
| `yarn quality:check` | Prettier write → ESLint fix → typecheck (fixes where applicable) |

### GitHub Pages build (local check)

```bash
yarn build && yarn preview
```

Then open **`http://localhost:4173/`** (or the URL Vite prints). Same output CI deploys to **`gh-pages`**.

## GitHub + GitHub Pages

1. Create a repository on GitHub and push this project (include `yarn.lock` and `.yarn/releases/`).
2. **Settings → Pages → Build and deployment → Source**: **Deploy from a branch**.
3. **Branch:** **`gh-pages`**, folder **`/ (root)`**, Save. (CI on `main` updates this branch; see below.)
4. Push **`main`**. The workflow **Deploy to GitHub Pages** runs `yarn build` and pushes **`dist/`** to **`gh-pages`** via [peaceiris/actions-gh-pages](https://github.com/peaceiris/actions-gh-pages).

   `https://<your-username>.github.io/<repository-name>/`

Production builds use **`base: './'`** (see `vite.config.ts`), so assets resolve under a project Pages URL without extra env vars.

**Manual `gh-pages` branch (optional):** after `yarn build` and `cp dist/index.html dist/404.html`, create an orphan branch whose root is the contents of `dist/` (only static files — never commit `node_modules`; keep a `.gitignore` with `node_modules/` and `dist/` on that branch).

**If the site loads `/src/main.tsx`:** Pages is serving the **wrong folder** (e.g. **`main` / root**). Only **`gh-pages` / (root)** should be selected.

Static files under `public/` use `import.meta.env.BASE_URL` (`src/publicUrl.ts`).

## Project layout

- `src/i18n/` — locale helpers and `messages/en.json`
- `src/components/` — shared UI (GeoGuessr, parallax, scroll text, …)
- `src/screens/` — full-page screens and `registry.ts` order
- `public/` — static files (images, video, favicon); copied to `dist` with correct prefix

## Tooling notes

- **ESLint** is pinned to **9.x** for compatibility with `eslint-plugin-react`.
- Dependencies use **exact versions** in `package.json` (Yarn `-E` / `-DE`).

## Large media

Source videos in the repo root (e.g. `*.mov`) are optional provenance; shipped assets live under `public/`. For very large binaries consider [Git LFS](https://git-lfs.com/) or hosting media elsewhere so the GitHub repo stays small.
