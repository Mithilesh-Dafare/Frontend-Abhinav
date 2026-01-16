import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: 'public',
  plugins: [],
  server: {
    port: 3000,
    open: true,
    proxy: {
      // Proxy API requests to the backend in development
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  // Ensure environment variables are exposed to the client
  define: {
    'process.env': {}
  },
  // Environment variables that should be exposed to the client
  envPrefix: 'VITE_',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'public/index.html'),
        // Add other HTML files here if you have multiple pages
      },
    },
  },
});
