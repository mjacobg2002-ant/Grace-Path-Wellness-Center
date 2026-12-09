/**
 * Validates the JSON-LD in every built page (run after a build).
 * Checks: valid JSON; @context is schema.org; required properties for each
 * type we use; no aggregateRating/review (no testimonials or ratings on a
 * healthcare site); the expected types are on the expected pages; FAQPage
 * answers match text visible on the page. For a final check, also paste a
 * page into https://validator.schema.org and Google's Rich Results Test.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { prerenderPaths } from '../src/content/routes.ts';

const OUT = 'dist/client';
const required = {
  Organization: ['name', 'url'],
  WebSite: ['name', 'url'],
  MedicalClinic: ['name', 'address', 'url'],
  MedicalWebPage: ['name', 'url', 'about'],
  MedicalTherapy: ['name'],
  FAQPage: ['mainEntity'],
  BreadcrumbList: ['itemListElement'],
  PostalAddress: ['streetAddress', 'addressLocality', 'addressRegion', 'postalCode'],
};
const expectOn = {
  '/': ['Organization', 'WebSite', 'MedicalClinic'],
  '/contact': ['MedicalClinic', 'BreadcrumbList'],
  '/iop': ['MedicalWebPage', 'BreadcrumbList'],
  '/faq': ['FAQPage', 'BreadcrumbList'],
};
const forbidden = ['aggregateRating', 'review', 'Review', 'AggregateRating'];

const errors = [];
const warnings = [];
const walk = (node, page, cb) => {
  if (Array.isArray(node)) return node.forEach((n) => walk(n, page, cb));
  if (node && typeof node === 'object') {
    cb(node);
    Object.values(node).forEach((v) => walk(v, page, cb));
  }
};
const strip = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ');

for (const path of prerenderPaths()) {
  const file = join(OUT, path === '/' ? 'index.html' : `${path.slice(1)}/index.html`);
  const html = readFileSync(file, 'utf8');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const types = new Set();
  for (const raw of blocks) {
    let data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      errors.push(`${path}: invalid JSON-LD (${e.message})`);
      continue;
    }
    if (data['@context'] !== 'https://schema.org') errors.push(`${path}: @context should be https://schema.org`);
    walk(data, path, (n) => {
      const t = n['@type'];
      if (t) types.add(t);
      for (const f of forbidden) if (f in n || t === f) errors.push(`${path}: forbidden ${f}`);
      for (const key of required[t] ?? []) if (n[key] === undefined || n[key] === '') errors.push(`${path}: ${t} is missing ${key}`);
      for (const [k, v] of Object.entries(n)) if (typeof v === 'string' && /TODO:/.test(v)) (process.env.ALLOW_TODO === '1' ? warnings : errors).push(`${path}: ${t ?? 'node'}.${k} contains a TODO`);
    });
    if (data['@type'] === 'FAQPage') {
      const visible = strip(html);
      for (const q of data.mainEntity) {
        if (!visible.includes(strip(q.name))) errors.push(`${path}: FAQ question not visible on page: ${q.name}`);
        if (!visible.includes(strip(q.acceptedAnswer.text))) errors.push(`${path}: FAQ answer not visible on page: ${q.name}`);
      }
    }
  }
  if (!['/404'].includes(path) && !types.has('Organization')) errors.push(`${path}: missing site-wide Organization`);
  for (const t of expectOn[path] ?? []) if (!types.has(t)) errors.push(`${path}: expected ${t}`);
  if (path !== '/' && path !== '/404' && !types.has('BreadcrumbList')) errors.push(`${path}: missing BreadcrumbList`);
  console.log(`${path.padEnd(20)} ${[...types].join(', ')}`);
}

if (warnings.length) console.warn(`\n! ALLOW_TODO=1 — ${warnings.length} TODO value(s) in structured data:\n  ` + warnings.join('\n  '));
if (errors.length) {
  console.error(`\n✗ ${errors.length} structured-data problem(s):\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log('\n✓ JSON-LD valid on all pages');
