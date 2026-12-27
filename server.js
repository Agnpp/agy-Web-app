import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const homeDir = path.join(__dirname, 'home');
const distDir = path.join(__dirname, 'dist');

const app = express();
const port = Number.parseInt(process.env.PORT || '8080', 10);
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.disable('x-powered-by');

app.use((_req, res, next) => {
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

// FatFish Homepage & Avatar
app.get('/', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(homeDir, 'index.html'));
});

app.get('/avatar.jpg', (_req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.sendFile(path.join(homeDir, 'avatar.jpg'));
});

// Legacy / convenience redirects to /game
app.get('/suika', (_req, res) => {
  res.redirect(301, '/game');
});

// FatFish Pop mini-game static assets & SPA under /game
app.use(
  '/game',
  express.static(distDir, {
    index: 'index.html',
    maxAge: '7d',
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    }
  })
);

app.get(['/game', '/game/{*splat}'], (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(distDir, 'index.html'));
});

// Fallback unknown root paths cleanly to homepage
app.get('/{*splat}', (_req, res) => {
  res.redirect(302, '/');
});

app.listen(port, host, () => {
  console.log(`FatFish server listening at http://localhost:${port}`);
});
