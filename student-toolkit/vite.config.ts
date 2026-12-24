import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { execSync } from 'child_process';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

/**
 * After the site is built, create dist/seo-manifest.json (title, description, structured data and a text copy of
 * every public page). The server uses it so search engines and WhatsApp previews see real content.
 * It runs inside `vite build`, so it also works with any build command that calls vite build.
 */
const seoManifest = (): Plugin => ({
  name: 'build-seo-manifest',
  apply: 'build',
  closeBundle() {
    execSync('npm run build:seo', { stdio: 'inherit', cwd: __dirname });
  },
});

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), seoManifest()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          // Split big libraries into their own files so the browser can cache them and load them in parallel
          manualChunks(id: string) {
            if (!id.includes('node_modules')) return undefined;
            if (/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom)\//.test(id)) return 'react-vendor';
            if (/node_modules\/(motion|motion-dom|motion-utils|framer-motion)\//.test(id)) return 'motion-vendor';
            return undefined;
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify: file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
