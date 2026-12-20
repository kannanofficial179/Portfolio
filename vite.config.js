import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages base path. "/" is right for https://USERNAME.github.io/.
// The deploy workflow sets BASE_PATH automatically for any other repository name.
const base = `${(process.env.BASE_PATH || '').replace(/\/$/, '')}/`;

export default defineConfig({
  // The 3D library is one large file that only loads when a 3D scene is shown.
  build: { chunkSizeWarningLimit: 600 }, base, plugins: [react()] });
