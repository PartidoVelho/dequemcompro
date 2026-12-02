import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative asset URLs support both the custom domain root and nested paths.
  base: './',
  build: { outDir: 'dist', sourcemap: true },
});
