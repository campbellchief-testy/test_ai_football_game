import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        // 127.0.0.1 avoids Node dual-stack AggregateError when ::1 is tried first
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
    },
  },
});
