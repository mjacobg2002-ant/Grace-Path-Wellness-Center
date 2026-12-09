/**
 * Accessibility + link audit of the production build.
 *  - Starts the local preview server (scripts/serve-dist.mjs).
 *  - Runs axe-core (WCAG 2.0/2.1 A + AA rules) on every prerendered page,
 *    at desktop and mobile widths, after hydration.
 *  - Checks every internal link and asset on every page returns 200.
 *  - Checks no console errors (e.g. CSP violations) and no hydration errors.
 * Needs Chrome: set CHROME_PATH, or it tries the usual install locations.
 * Usage: npm run build && npm run test:a11y
 */
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { prerenderPaths } from '../src/content/routes.ts';

export function chromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error('Chrome not found. Set CHROME_PATH.');
  return found;
}

export async function startServer(port) {
  const proc = spawn(process.execPath, ['scripts/serve-dist.mjs'], { env: { ...process.env, PORT: String(port) }, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((res) => proc.stdout.once('data', res));
  return proc;
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop());
if (isMain) {
  const PORT = 4321;
  const base = `http://localhost:${PORT}`;
  const server = await startServer(PORT);
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ['--no-sandbox'] });
  const axeSource = readFileSync(new URL('../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
  const problems = [];
  const linkStatus = new Map();

  try {
    for (const path of prerenderPaths()) {
      for (const vp of [{ name: 'desktop', width: 1280, height: 900 }, { name: 'mobile', width: 375, height: 812, isMobile: true, hasTouch: true }]) {
        const page = await browser.newPage();
        await page.setViewport(vp);
        const consoleErrors = [];
        page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
        page.on('pageerror', (e) => consoleErrors.push(e.message));
        const resp = await page.goto(base + path, { waitUntil: 'networkidle0' });
        const expectStatus = path === '/404' ? 200 : 200;
        if (resp.status() !== expectStatus) problems.push(`${path}: HTTP ${resp.status()}`);
        await page.evaluate(axeSource); // via DevTools, not a <script>, so the page CSP stays in force
        // Reveal-on-scroll content: scroll through so everything is in its final state.
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 400) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 30));
          }
          window.scrollTo(0, 0);
          await new Promise((r) => setTimeout(r, 1200)); // let reveal transitions (0.7s) finish
        });
        const result = await page.evaluate(async () =>
          // eslint-disable-next-line no-undef
          axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] } }),
        );
        for (const v of result.violations) {
          problems.push(`${path} [${vp.name}] axe ${v.impact}: ${v.id} — ${v.help} (${v.nodes.length}×: ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')})`);
        }
        const relevant = consoleErrors.filter((e) => !/maps\.google|google\.com\/maps|gstatic/.test(e));
        for (const e of relevant) problems.push(`${path} [${vp.name}] console: ${e.slice(0, 200)}`);
        if (vp.name === 'desktop') {
          const hrefs = await page.$$eval('a[href], link[href], img[src], source[srcset]', (els) =>
            els.flatMap((el) => {
              if (el.srcset) return el.srcset.split(',').map((s) => s.trim().split(' ')[0]);
              return [el.getAttribute('href') ?? el.getAttribute('src')];
            }),
          );
          for (const h of hrefs) {
            if (!h || !h.startsWith('/') || h.startsWith('//')) continue;
            const clean = h.split('#')[0];
            if (!linkStatus.has(clean)) linkStatus.set(clean, { status: (await fetch(base + clean, { redirect: 'manual' })).status, from: path });
          }
          const noscriptCheck = await page.evaluate(() => [...document.querySelectorAll('a')].filter((a) => !a.textContent.trim() && !a.getAttribute('aria-label')).length);
          if (noscriptCheck) problems.push(`${path}: ${noscriptCheck} link(s) without text`);
        }
        await page.close();
      }
      console.log(`checked ${path}`);
    }
    for (const [href, { status, from }] of linkStatus) {
      if (status !== 200) problems.push(`broken link ${href} (HTTP ${status}) on ${from}`);
    }
    console.log(`checked ${linkStatus.size} internal links/assets`);
  } finally {
    await browser.close();
    server.kill();
  }

  if (problems.length) {
    console.error(`\n✗ ${problems.length} problem(s):\n  ` + problems.join('\n  '));
    process.exit(1);
  }
  console.log('\n✓ axe: 0 violations on all pages (desktop + mobile); all internal links OK; no console errors');
}
