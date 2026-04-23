/**
 * Absolute URL for static files in `public/` (respects Vite `base`, e.g. GitHub Pages `/repo/`).
 */
export function publicUrl(path: string): string {
  const trimmed = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${trimmed}`;
}
