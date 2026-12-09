/**
 * Lighthouse (mobile, default throttling) on the key pages of the
 * production build. Targets: Performance ≥ 90, Accessibility 100,
 * Best Practices ≥ 95, SEO 100.
 * Note: local scores differ a little from PageSpeed Insights on the live
 * host (no CDN/HTTP2 locally). The SEO score on a preview build is reduced
 * only if canonical URLs point at the placeholder domain.
 * Usage: npm run build && npm run test:lighthouse  [PAGES=/,/iop]
 */
import puppeteer from 'puppeteer-core';
import lighthouse from 'lighthouse';
import { chromePath, startServer } from './audit-a11y.mjs';

const PORT = 4322;
const pages = (process.env.PAGES ?? '/,/iop,/admissions,/contact,/faq').split(',');
const targets = { performance: 90, accessibility: 100, 'best-practices': 95, seo: 100 };

const server = await startServer(PORT);
const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ['--no-sandbox'] });
const port = Number(new URL(browser.wsEndpoint()).port);
const rows = [];
let failed = false;

try {
  for (const path of pages) {
    const { lhr } = await lighthouse(`http://localhost:${PORT}${path}`, { port, output: 'json', logLevel: 'error', onlyCategories: Object.keys(targets) });
    const row = { path };
    for (const [k, min] of Object.entries(targets)) {
      const score = Math.round((lhr.categories[k]?.score ?? 0) * 100);
      row[k] = score;
      if (score < min) {
        failed = true;
        const audits = lhr.categories[k].auditRefs
          .map((r) => lhr.audits[r.id])
          .filter((a) => a.score !== null && a.score < 1 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'notApplicable')
          .map((a) => `${a.id}${a.displayValue ? ` (${a.displayValue})` : ''}`);
        row[`${k}Issues`] = audits.slice(0, 6).join(', ');
      }
    }
    row.LCP = lhr.audits['largest-contentful-paint'].displayValue;
    row.CLS = lhr.audits['cumulative-layout-shift'].displayValue;
    row.TBT = lhr.audits['total-blocking-time'].displayValue;
    rows.push(row);
    console.log(JSON.stringify(row));
  }
} finally {
  await browser.close();
  server.kill();
}

console.log('\n| Page | Perf | A11y | Best Pr. | SEO | LCP | CLS | TBT |\n|---|---|---|---|---|---|---|---|');
for (const r of rows) console.log(`| ${r.path} | ${r.performance} | ${r.accessibility} | ${r['best-practices']} | ${r.seo} | ${r.LCP} | ${r.CLS} | ${r.TBT} |`);
if (failed) {
  console.error('\n✗ Below target on at least one page (see *Issues above).');
  process.exit(1);
}
console.log('\n✓ All pages meet the Lighthouse targets');
