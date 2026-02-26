import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  resolve: {
    alias: {
      // 'lru-cache': '/src/polyfills/lru-cache.js',
      '@shared': path.resolve(__dirname, './src'),
    },
  }, 
  server: {

    proxy: {

      '/test': {

        target: 'https://apig2g-t.meches.gov.il:8443/preprod/meches/payment/rest/payments/v1/*',

        changeOrigin: true,

        secure: false,

      }

    },

  },
})

