import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from GitHub Pages at /aic-iimv-field/. Override with BASE=/ for other hosts.
export default defineConfig({
  base: process.env.BASE ?? '/aic-iimv-field/',
  plugins: [react()],
  build: { target: 'es2020', cssCodeSplit: false },
});
