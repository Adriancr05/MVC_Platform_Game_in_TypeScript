import { defineConfig } from 'vite';

/**
 * Vite configuration for Platform Game.
 * The base path matches the repository name, which is the path the game is
 * published to on GitHub Pages.
 */
export default defineConfig({
  base: '/MVC_Platform_Game_in_TypeScript/',
  server: {
    open: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: './index.html',
        diagram: './diagram.html',
      },
    },
  },
});
