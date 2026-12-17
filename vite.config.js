import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  if (command === 'build' && mode === 'production') {
    const apiUrl = loadEnv(mode, process.cwd(), 'VITE_').VITE_API_URL?.trim();
    if (apiUrl) {
      if (apiUrl !== '/' && apiUrl !== '/api') {
        let parsedApiUrl;
        try {
          parsedApiUrl = new URL(apiUrl);
        } catch {
          throw new Error('VITE_API_URL must be a valid HTTPS origin, for example https://portfolio-api.onrender.com.');
        }

        const hostname = parsedApiUrl.hostname.toLowerCase();
        const isLocalHost = hostname === 'localhost' ||
          hostname.endsWith('.localhost') ||
          hostname === '127.0.0.1' ||
          hostname === '0.0.0.0' ||
          hostname === '[::1]';

        const normalizedPath = parsedApiUrl.pathname.replace(/\/+$/, '') || '/';

        if (
          parsedApiUrl.protocol !== 'https:' ||
          isLocalHost ||
          parsedApiUrl.username ||
          parsedApiUrl.password ||
          (normalizedPath !== '/' && normalizedPath !== '/api') ||
          parsedApiUrl.search ||
          parsedApiUrl.hash
        ) {
          throw new Error('VITE_API_URL must be an HTTPS production API origin, optionally ending in /api (no localhost, query, or fragment).');
        }
      }
    }
  }

  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:5050',
          changeOrigin: true,
          secure: false,
          configure: (proxy, options) => {
            proxy.on('error', (err, req, res) => {
              console.warn('[Vite Proxy] Backend at http://127.0.0.1:5050 unreachable:', err.message);
              if (res && res.writeHead && !res.headersSent) {
                res.writeHead(503, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                  success: false,
                  message: 'Backend API server is not running on port 5050. Please run "node server.js".'
                }));
              }
            });
          }
        },
        '/uploads': {
          target: 'http://127.0.0.1:5050',
          changeOrigin: true,
          secure: false
        }
      }
    }
  };
});
