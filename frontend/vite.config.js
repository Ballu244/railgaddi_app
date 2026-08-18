import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Listen on all network addresses (accessible via Wi-Fi IP on phone)
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
        secure: false,
        configure: (proxy, options) => {
          proxy.on('error', (err, req, res) => {
            console.log('[Vite Proxy Error] Unable to connect to backend server at http://127.0.0.1:5000.');
            console.log('[Vite Proxy Solution] Please start the backend server by running `npm run dev` in the backend directory.');
          });
        },
      },
    },
  },
});
