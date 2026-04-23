import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/**
 * GitHub project Pages URL: `https://<user>.github.io/<repo>/`
 * Set in CI: `VITE_BASE_PATH=/${{ github.event.repository.name }}/`
 * Local dev: omit or use `/` (default).
 */
function viteBase(): string {
  const raw = process.env.VITE_BASE_PATH;
  if (raw === undefined || raw === '' || raw === '/') {
    return '/';
  }
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

// https://vite.dev/config/
export default defineConfig({
  base: viteBase(),
  plugins: [react()],
});
