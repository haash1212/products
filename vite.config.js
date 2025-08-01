import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    laravel({
      input: [ 'resources/js/app.js'],
      refresh: true,

      // point the plugin to your ngrok tunnel
      devServer: {
        // this controls the URLs that the blade directives generate
        url: 'https://cow-tolerant-broadly.ngrok-free.app',
      },
    }),
    react(),
  ],

  server: {
    // accept connections from anywhere (ngrok will proxy in)
    host: true,

    // we don’t need HTTPS on the local side; ngrok handles that
    https: false,

    // enable WebSocket HMR upgrades for your tunnel domain
    cors: true, // also let Vite emit its own CORS headers
    hmr: {
      // tell the client to connect back over WSS to your ngrok URL
      protocol: 'wss',
      host: 'cow-tolerant-broadly.ngrok-free.app',
      port: 443,
      clientPort: 443,
    },
  },
});
