import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      // Ensure plain static /styles.css is always served as text/css in dev mode
      // even when fetched by the service worker with Accept: */*.
      {
        name: 'serve-plain-static-css',
        apply: 'serve',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const urlPath = (req.url || '').split('?')[0];
            if (urlPath === '/styles.css') {
              const cssPath = path.resolve(__dirname, 'styles.css');
              if (fs.existsSync(cssPath)) {
                res.setHeader('Content-Type', 'text/css; charset=utf-8');
                res.setHeader('Cache-Control', 'no-cache');
                res.end(fs.readFileSync(cssPath));
                return;
              }
            }
            next();
          });
        },
      },
      // Copies static GitHub Pages assets (app.js, manifest.json, service-worker.js,
      // data/, icons/) into dist/ so both the repository root and Vite build output
      // work identically under root or subfolder deployments.
      {
        name: 'copy-static-pwa-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }
          const filesToCopy = ['index.html', 'app.js', 'styles.css', 'manifest.json', 'service-worker.js'];
          for (const file of filesToCopy) {
            const src = path.resolve(__dirname, file);
            const dest = path.resolve(distDir, file);
            if (fs.existsSync(src)) {
              fs.copyFileSync(src, dest);
            }
          }
          const dirsToCopy = ['data', 'icons'];
          for (const dir of dirsToCopy) {
            const src = path.resolve(__dirname, dir);
            const dest = path.resolve(distDir, dir);
            if (fs.existsSync(src)) {
              fs.cpSync(src, dest, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
