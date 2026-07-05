import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

/**
 * Vite configuration.
 *
 * `base` controls the public path the app is served from.
 * - Leaving it as './' (relative) works on Vercel, Netlify AND GitHub Pages
 *   project sites, because every emitted asset URL becomes relative.
 * - The GitHub Pages workflow additionally sets VITE_BASE="/<repo>/" for
 *   absolute correctness; either value works.
 */
export default defineConfig(({ mode }) => ({
  base: process.env.VITE_BASE ?? './',
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2020',
    sourcemap: mode !== 'production',
    // The Rapier physics engine ships a large WASM-compiled JS payload; a higher
    // limit keeps the build output clean without hiding genuinely huge chunks.
    chunkSizeWarningLimit: 2600,
    rollupOptions: {
      output: {
        // Split the heavy 3D libraries into their own chunks for better caching.
        // Rapier is grouped with the R3F stack it depends on to avoid a circular
        // chunk graph, while Three.js (the largest common dep) stands alone.
        manualChunks: {
          three: ['three'],
          r3f: ['@react-three/fiber', '@react-three/drei', '@react-three/rapier'],
          postprocessing: ['postprocessing', '@react-three/postprocessing'],
          motion: ['framer-motion', 'gsap'],
        },
      },
    },
  },
  server: {
    host: true,
    port: 5173,
  },
}));
