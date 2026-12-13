import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const page = (p) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  // Относительные пути, чтобы сайт работал на GitHub Pages в любой подпапке
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: page('./index.html'),
        songWord: page('./games/song-word/index.html'),
      },
    },
  },
});
