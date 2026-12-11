/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// FrigoMalin est publié sur GitHub Pages, sous https://<compte>.github.io/<nom-du-depot>/
export default defineConfig({
  plugins: [react()],
  // TODO lab 3.1 : régler `base` pour GitHub Pages (il doit refléter le nom du dépôt).
  // Sans ce réglage : page blanche une fois publié.
  base: '/',
  test: {
    environment: 'jsdom',
    setupFiles: ['src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
