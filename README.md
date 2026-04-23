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

The CI build sets `VITE_BASE_PATH` to `/<repository-name>/`. To reproduce locally (replace `hbs` with your repo name):

```bash
VITE_BASE_PATH=/hbs/ yarn build
```

Then open the preview URL at **`/<repo>/`** (for example `http://localhost:4173/hbs/` after `yarn preview`).

## GitHub + GitHub Pages

1. Create a repository on GitHub and push this project (include `yarn.lock` and `.yarn/releases/`).
2. In the repo: **Settings → Pages → Build and deployment → Source**: choose **GitHub Actions**.
3. Push to **`main`** (or run the **Deploy to GitHub Pages** workflow manually). The workflow in `.github/workflows/deploy-github-pages.yml` builds with `VITE_BASE_PATH=/${{ github.event.repository.name }}/` and publishes `dist`.
4. After the first successful run, the site is available at:

   `https://<your-username>.github.io/<repository-name>/`

**User or organization site** (`<username>.github.io` repository): set `VITE_BASE_PATH=/` in the workflow (instead of `/${{ github.event.repository.name }}/`) so assets load from the domain root.

**Custom domain**: use `VITE_BASE_PATH=/` and configure the domain in Pages settings.

Static assets under `public/` are referenced via `import.meta.env.BASE_URL` (see `src/publicUrl.ts`) so they work with a non-root `base`.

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
