import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Serve public/admin/index.html cleanly for /admin and /admin/ during local dev/preview
const adminRedirectPlugin: Plugin = {
  name: 'admin-static-index',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url === '/admin') {
        res.writeHead(301, { Location: '/admin/' });
        res.end();
        return;
      }
      if (req.url === '/admin/' || req.url?.startsWith('/admin/?')) {
        req.url = '/admin/index.html';
      }
      next();
    });
  }
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), adminRedirectPlugin],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          icons: ['lucide-react']
        }
      }
    }
  }
});
