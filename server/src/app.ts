import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import compression from 'compression';
import express, { type ErrorRequestHandler } from 'express';
import helmet from 'helmet';

export function createApp(config: { clientDir: string; production: boolean }) {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"], scriptSrc: ["'self'"], styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:'], fontSrc: ["'self'"], connectSrc: ["'self'", 'https://api.web3forms.com'],
        objectSrc: ["'none'"], baseUri: ["'self'"], formAction: ["'self'"], frameAncestors: ["'none'"],
        upgradeInsecureRequests: null,
      },
    },
    strictTransportSecurity: config.production ? { maxAge: 31_536_000 } : false,
  }));
  app.use(compression());

  serveSite(app, config.clientDir);

  const onError: ErrorRequestHandler = (error, _req, res, _next) => {
    const status = error.status >= 400 && error.status < 500 ? error.status : 500;
    if (status === 500) console.error('[server]', error);
    res.status(status).type('text').send(status < 500 ? 'The request could not be read.' : 'Something went wrong. Please try again.');
  };
  app.use(onError);
  return app;
}

/** Serves the prerendered pages at clean URLs, with real 404 responses for anything else. */
function serveSite(app: express.Express, dir: string) {
  const manifest = path.join(dir, 'routes.json');
  if (!existsSync(manifest)) return;
  const pages = new Map(Object.entries(JSON.parse(readFileSync(manifest, 'utf8')) as Record<string, string>));

  // Addresses from the previous website.
  app.get('/portfolio{/:slug}', (req, res) => { res.redirect(301, req.params.slug ? `/projects/${encodeURIComponent(req.params.slug)}` : '/projects'); });

  app.get(/.*/, (req, res, next) => {
    const clean = req.path.length > 1 ? req.path.replace(/\/+$/, '') || '/' : '/';
    const file = pages.get(clean);
    if (!file) return next();
    if (clean !== req.path) return res.redirect(301, clean);
    res.set('Cache-Control', 'no-cache').sendFile(file, { root: dir });
  });
  app.use('/assets', express.static(path.join(dir, 'assets'), { immutable: true, maxAge: '1y', index: false, redirect: false }));
  app.use(express.static(dir, { maxAge: '30d', index: false, redirect: false, setHeaders: (res, file) => { if (/\.(html|xml|txt|json)$/.test(file)) res.setHeader('Cache-Control', 'no-cache'); } }));
  app.use((_req, res) => { res.status(404).set('Cache-Control', 'no-cache').sendFile('404.html', { root: dir }); });
}
