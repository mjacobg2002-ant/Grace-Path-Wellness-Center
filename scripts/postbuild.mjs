/**
 * Runs after `react-router build`. Works only on dist/client.
 *  1. sitemap.xml, robots.txt and llms.txt from src/content (single source).
 *  2. 404.html for the host's not-found response.
 *  3. A per-page Content-Security-Policy <meta> with sha256 hashes of that
 *     page's inline scripts (React Router emits inline hydration scripts, so
 *     'unsafe-inline' is never needed). frame-ancestors etc. are sent as a
 *     header from vercel.json because they cannot be set by <meta>.
 *  4. Checks that vercel.json redirects match src/content/routes.ts.
 */
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { site, known } from '../src/content/site.ts';
import { sitemapRoutes, redirects, pageRoutes } from '../src/content/routes.ts';
import { absoluteUrl, addressOneLine, medicaidSentence, MEDICARE_SENTENCE, licenseSentence } from '../src/content/status.ts';

const OUT = 'dist/client';
const today = new Date().toISOString().slice(0, 10);
const origin = (u) => {
  try {
    return new URL(u).origin;
  } catch {
    return null;
  }
};

// ── 1. sitemap.xml ────────────────────────────────────────────────────────
const urls = sitemapRoutes()
  .map((r) => `  <url>\n    <loc>${absoluteUrl(r.path)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join('\n');
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

// ── robots.txt ────────────────────────────────────────────────────────────
const disallow = ['/portal', '/style-guide', '/404', '/__spa-fallback.html'];
const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'CCBot'];
const block = (ua) => `User-agent: ${ua}\nAllow: /\n${disallow.map((d) => `Disallow: ${d}`).join('\n')}\n`;
writeFileSync(
  join(OUT, 'robots.txt'),
  `# Search engines and AI assistants are welcome to read and cite public pages.\n${block('*')}\n${aiBots.map(block).join('\n')}\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`,
);

// ── llms.txt (https://llmstxt.org) ────────────────────────────────────────
const p = site.program;
const facts = [
  `- Service: adult (${p.ageMinimum}+) mental health intensive outpatient program (IOP). Not addiction treatment, not crisis or inpatient care.`,
  `- Schedule: ${p.daysPerWeek} days a week, ${p.hoursPerDay} a day, at least ${p.minHoursPerWeek} hours a week.`,
  `- Location: ${addressOneLine} (${site.address.landmark}).`,
  `- Serves: ${[...site.serviceArea.primary, ...site.serviceArea.secondary].join(', ')}.`,
  `- Coverage: ${medicaidSentence()} ${MEDICARE_SENTENCE}`,
  `- Licensing: ${licenseSentence()}`,
  known(site.phone) ? `- Phone: ${site.phone}` : null,
  `- Crisis: call or text 988, or call 911. Prince William County Community Services Emergency Services: ${site.crisis.local.number}.`,
].filter(Boolean);
const pages = sitemapRoutes()
  .map((r) => `- [${r.label}](${absoluteUrl(r.path)}): ${r.description}`)
  .join('\n');
writeFileSync(join(OUT, 'llms.txt'), `# ${site.name}\n\n> ${site.tagline}\n\n## Key facts\n\n${facts.join('\n')}\n\n## Pages\n\n${pages}\n`);

// ── 2. 404.html ───────────────────────────────────────────────────────────
copyFileSync(join(OUT, '404', 'index.html'), join(OUT, '404.html'));

// ── 3. CSP meta per page ──────────────────────────────────────────────────
const analyticsSrc = process.env.VITE_PLAUSIBLE_DOMAIN ? (process.env.VITE_PLAUSIBLE_SRC ?? 'https://plausible.io/js/script.manual.js') : null;
const scriptOrigins = [analyticsSrc && origin(analyticsSrc)].filter(Boolean);
const connectOrigins = [...new Set([analyticsSrc && origin(analyticsSrc), origin(known(site.contactFormEndpoint) ?? ''), origin(site.referralFormEndpoint ?? '')].filter(Boolean))];

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((f) => {
    const full = join(dir, f);
    if (statSync(full).isDirectory()) return f === 'assets' ? [] : htmlFiles(full);
    return f.endsWith('.html') ? [full] : [];
  });
}

let pagesDone = 0;
for (const file of htmlFiles(OUT)) {
  let html = readFileSync(file, 'utf8');

  const hashes = [...html.matchAll(/<script(?![^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/g)]
    .map((m) => m[1])
    .filter((body) => body.length > 0)
    .map((body) => `'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`);
  const csp = [
    "default-src 'self'",
    `script-src 'self' ${[...new Set(hashes)].join(' ')} ${scriptOrigins.join(' ')}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src 'self' ${connectOrigins.join(' ')}`.trim(),
    'frame-src https://www.google.com',
    "manifest-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
  ].join('; ');
  // root.tsx renders <meta http-equiv="Content-Security-Policy" content="__CSP__"/>
  // so React's hydration sees the same <head>; only the content is filled in here.
  if (!html.includes('content="__CSP__"')) {
    console.error(`✗ ${file}: CSP placeholder not found (see src/app/root.tsx)`);
    process.exit(1);
  }
  html = html.replace('content="__CSP__"', `content="${csp}"`);
  writeFileSync(file, html);
  pagesDone++;
}

// ── 4. vercel.json redirects match routes.ts ──────────────────────────────
const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
for (const r of redirects()) {
  const hit = (vercel.redirects ?? []).find((v) => v.source === r.source && v.destination === r.destination && v.permanent === true);
  if (!hit) {
    console.error(`✗ vercel.json is missing the permanent redirect ${r.source} → ${r.destination} (see src/content/routes.ts)`);
    process.exit(1);
  }
}
const expected = new Set(redirects().map((r) => r.source));
for (const v of vercel.redirects ?? []) {
  if (pageRoutes.some((r) => r.path === v.source) && !expected.has(v.source)) {
    console.error(`✗ vercel.json redirects ${v.source}, but that page is turned on in src/content. Remove the redirect.`);
    process.exit(1);
  }
}

if (!existsSync(join(OUT, 'og-default.jpg'))) console.warn('! og-default.jpg missing — run npm run icons');
console.log(`✓ postbuild: sitemap (${sitemapRoutes().length} urls), robots.txt, llms.txt, 404.html, CSP on ${pagesDone} pages`);
