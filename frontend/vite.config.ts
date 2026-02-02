import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite конфигурација за React + Tailwind + proxy кон backend
export default defineConfig({
  plugins: [
    react(),        // React plugin
    tailwindcss()   // TailwindCSS plugin
  ],
  server: {
    port: 5173,     // Frontend ќе се пушти на 5173
    open: true,     // Автоматски го отвара прелистувачот
    proxy: {
      // Сите API повици што почнуваат со /api ќе одат на backend
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    // За SPA routing кога правиш production build
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
  base: './', // Base path за refresh да работи и во production
});
