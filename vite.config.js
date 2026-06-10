import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: process.env.NODE_ENV === 'production' ? '/satellite-orbit-visualizer/' : '/',
  build: {
    chunkSizeWarningLimit: 1200,
  },
});
