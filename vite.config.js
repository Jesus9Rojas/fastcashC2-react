import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { nodePolyfills } from 'vite-plugin-node-polyfills';
import { VitePWA } from 'vite-plugin-pwa';

// Build del cliente 2:  pnpm run build:c2  (lee .env.c2 -> dist-c2/)
// C1 NO se compila desde este repo: tiene su propio frontend (Jesus9Rojas/fastcashC1-react, rama preparar-servidor).
// Sin modo de cliente (pnpm run build) todo queda como siempre: .env, dist/ y base /fastcashC2-react/.
const BASE_POR_DEFECTO = '/fastcashC2-react/';

const conBarras = (ruta) => `/${String(ruta).replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/');

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  const esCliente = /^c\d+$/.test(mode);
  const base = env.VITE_BASE ? conBarras(env.VITE_BASE) : BASE_POR_DEFECTO;

  return {
    base,
    build: {
      outDir: esCliente ? `dist-${mode}` : 'dist',
    },
    plugins: [
      react(),
      nodePolyfills(),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: 'auto',
        includeAssets: ['logo-192.png', 'logo-512.png'],
        manifest: {
          // id/scope/start_url propios: cada cliente se instala como una app distinta
          id: base,
          scope: base,
          start_url: base,
          name: env.VITE_APP_NOMBRE || 'Rojas Super - Sistema POS',
          short_name: env.VITE_APP_NOMBRE_CORTO || 'Rojas Super',
          description: env.VITE_APP_DESCRIPCION || 'Sistema de Punto de Venta y Gestión de Caja para Rojas Super',
          theme_color: '#111827',
          background_color: '#f8fafc',
          display: 'standalone',
          orientation: 'portrait',
          icons: [
            {
              src: 'logo-192.png',
              sizes: '192x192',
              type: 'image/png'
            },
            {
              src: 'logo-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any maskable'
            }
          ]
        }
      })
    ]
  };
});
