import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three') || id.includes('@react-three/fiber')) {
            return 'vendor-three';
          }
          if (
            id.includes('framer-motion') ||
            id.includes('gsap') ||
            id.includes('lenis')
          ) {
            return 'vendor-motion';
          }
        },
      },
    },
    target: 'es2020',
    cssMinify: true,
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
  },
});
