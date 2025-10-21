import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import svgr from 'vite-plugin-svgr';
import { fileURLToPath, URL } from 'node:url';
import autoprefixer from 'autoprefixer';
import tailwindcss from 'tailwindcss';

// https://vite.dev/config/
export default ({ mode }) => {
  process.env = { ...process.env, ...loadEnv(mode, process.cwd()) };

  const config = {
    css: {
      postcss: {
        plugins: [tailwindcss, autoprefixer],
      },
    },
    build: {
      commonjsOptions: {
        include: ['tailwind.config.js', 'node_modules/**'],
      },
    },
    optimizeDeps: {
      include: ['tailwind-config'],
    },
    plugins: [
      react(),
      svgr(),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        'tailwind-config': fileURLToPath(
          new URL('./tailwind.config.js', import.meta.url),
        ),
      },
    },
    server: {
      host: true,
      port: 3000,
      open: true,
      proxy: {
        '/api': {
          target: process.env.VITE_API_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
    preview: {
      host: true,
      port: 3000,
      open: true,
    },
  };

  return defineConfig(config);
};
