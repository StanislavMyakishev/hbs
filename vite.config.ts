import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/**
 * Dev: `/` so `/src/main.tsx` resolves. Production: `./` so assets work under
 * `https://<user>.github.io/<repo>/` and `yarn preview` without a custom base env.
 */
export default defineConfig(({ command }) => ({
  base: command === 'serve' ? '/' : './',
  plugins: [react()],
}));
