import { defineConfig } from 'vite';

export default defineConfig({
  // caminhos relativos: o jogo funciona em qualquer pasta do servidor
  base: './',
  build: {
    chunkSizeWarningLimit: 5000, // o motor de física (Rapier) é grande; o aviso não é um problema
    rollupOptions: {
      input: {
        main: 'index.html',
        level1: 'level1.html',
        level2: 'level2.html',
        gameover: 'gameover.html',
        victory: 'victory.html',
      },
    },
  },
});
