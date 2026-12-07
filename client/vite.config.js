import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // GitHub Pages serves the app from /<repo-name>/ — set by the deploy workflow.
  base: process.env.VITE_BASE || '/',

  resolve: {
    alias: {
      // Lets static mode reuse the server's templates and import services.
      '@server': fileURLToPath(new URL('../server/src', import.meta.url)),
    },
  },

  server: {
    port: 5173,
    fs: { allow: ['..'] },
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
