/**
 * Launch gate. Scans the built site (dist/client) and fails the build if:
 *  - any unfinished value would be published ("TODO:", the placeholder
 *    domain, a 555-01xx phone number, a made-up @gracepathwellness.com
 *    email) — reported as a warning; fails only with STRICT_TODO=1;
 *  - a page title is over 60 characters or a description over 155;
 *  - a page is missing its <h1>, or has more than one.
 * Text inside the JS bundles is also checked, because it renders after
 * hydration.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const OUT = 'dist/client';

const patterns = [
  { re: /TODO:[^"<\\]{0,60}/g, what: 'TODO value' },
  { re: /todo-domain\.invalid/g, what: 'placeholder domain' },
  { re: /\(?\b\d{3}\)?[\s.-]?555-01\d\d\b/g, what: 'placeholder 555 phone number' },
  { re: /[\w.+-]+@gracepathwellness\.com/gi, what: 'unconfirmed email address' },
];

function files(dir) {
  return readdirSync(dir).flatMap((f) => {
    const full = join(dir, f);
    return statSync(full).isDirectory() ? files(full) : /\.(html|xml|txt|json|webmanifest|js)$/.test(f) ? [full] : [];
  });
}

const todoHits = new Map();
const hardErrors = [];

for (const file of files(OUT)) {
  const text = readFileSync(file, 'utf8');
  const rel = relative(OUT, file).replace(/\\/g, '/');
  for (const { re, what } of patterns) {
    for (const m of text.matchAll(re)) {
      const key = `${what}: ${m[0].trim()}`;
      if (!todoHits.has(key)) todoHits.set(key, new Set());
      todoHits.get(key).add(rel);
    }
  }
  if (file.endsWith('.html') && !rel.startsWith('__spa-fallback')) {
    const title = (text.match(/<title>([^<]*)<\/title>/) ?? [])[1];
    const desc = (text.match(/<meta name="description" content="([^"]*)"/) ?? [])[1];
    const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
    if (!title) hardErrors.push(`${rel}: no <title>`);
    else if (decode(title).length > 60) hardErrors.push(`${rel}: title is ${decode(title).length} chars (max 60)`);
    if (!desc) hardErrors.push(`${rel}: no meta description`);
    else if (decode(desc).length > 155) hardErrors.push(`${rel}: description is ${decode(desc).length} chars (max 155)`);
    const h1s = (text.match(/<h1[\s>]/g) ?? []).length;
    if (h1s !== 1) hardErrors.push(`${rel}: ${h1s} <h1> elements (expected 1)`);
  }
}

if (hardErrors.length) {
  console.error('✗ SEO/structure errors:\n  ' + hardErrors.join('\n  '));
}

if (todoHits.size) {
  const list = [...todoHits].map(([k, v]) => `  ${k}\n      in ${[...v].slice(0, 4).join(', ')}${v.size > 4 ? ` +${v.size - 4} more` : ''}`).join('\n');
  // The owner chose to publish with unfinished values: they are listed, not blocked.
  // Set STRICT_TODO=1 to make them fail the build again.
  if (process.env.STRICT_TODO === '1') {
    console.error(`✗ STRICT_TODO=1 — ${todoHits.size} unfinished value(s) would be published. Fill them in src/content/site.ts.\n${list}`);
    process.exit(1);
  }
  console.warn(`! ${todoHits.size} unfinished value(s) are published as "TODO" notes. Fill them in src/content/site.ts:\n${list}`);
}
if (hardErrors.length) process.exit(1);
console.log('✓ check-output passed');
