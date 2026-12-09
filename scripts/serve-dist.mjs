/**
 * Local preview of the production build (dist/client), behaving like the
 * Vercel config: clean URLs, redirects, 404.html with a 404 status, and the
 * same security headers. Usage: npm run preview  [PORT=4173]
 */
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const ROOT = 'dist/client';
const PORT = Number(process.env.PORT ?? 4173);
const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.pdf': 'application/pdf',
};
const globalHeaders = vercel.headers.find((h) => h.source === '/(.*)').headers;

function resolve(path) {
  const clean = normalize(decodeURIComponent(path)).replace(/^(\.\.[/\\])+/, '');
  for (const c of [clean, `${clean}.html`, join(clean, 'index.html')]) {
    const f = join(ROOT, c);
    if (existsSync(f) && statSync(f).isFile()) return f;
  }
  return null;
}

createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  for (const h of globalHeaders) res.setHeader(h.key, h.value);
  const redirect = vercel.redirects.find((r) => r.source === url.pathname);
  if (redirect) {
    res.writeHead(308, { Location: redirect.destination }).end();
    return;
  }
  if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
    res.writeHead(308, { Location: url.pathname.slice(0, -1) + url.search }).end();
    return;
  }
  const file = resolve(url.pathname);
  const status = file ? 200 : 404;
  const body = readFileSync(file ?? join(ROOT, '404.html'));
  res.writeHead(status, { 'Content-Type': types[extname(file ?? '.html')] ?? 'application/octet-stream' });
  res.end(body);
}).listen(PORT, () => console.log(`Preview: http://localhost:${PORT}`));
