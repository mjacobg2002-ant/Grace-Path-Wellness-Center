# Launch-readiness plan

Branch: `launch-readiness`. One concern per commit. PR into `main` at the end, with no direct pushes to `main`.

## Prerender approach: React Router v7 framework mode, `ssr: false` + `prerender`

**Chosen:** migrate from `createBrowserRouter` (library/data mode) to React Router v7 **framework mode** with `ssr: false` and `prerender: <list of static paths>` in `react-router.config.ts`.

Why:
- **Same library, same version line.** The app already uses `react-router` 7. Framework mode is that same package plus the `@react-router/dev` Vite plugin. Page components stay as they are. Each route gets a thin route module that imports the page and exports `meta`.
- **Per-route head tags are native.** `meta()` exports produce `<title>`, description, canonical, OG/Twitter tags and JSON-LD (`"script:ld+json"`) in the prerendered HTML, with no helmet library.
- **Static output only.** `ssr: false` writes one `index.html` per path at build time plus an SPA fallback. There is no server runtime, so any static host (Vercel) works and there's nothing to patch or scale.
- **Lower risk than `vite-react-ssg`.** That project targets `react-router-dom` v6 data routers, and its v7 support is less mature. A hand-rolled `renderToString` script would work, but it would reimplement head management, hydration data and the SPA fallback that framework mode already provides.

Trade-offs, and how they're handled:
- Framework mode emits small inline `<script>` tags (hydration context). A strict CSP needs their hashes. `scripts/postbuild.mjs` computes SHA-256 hashes per HTML file and injects a per-page `<meta http-equiv="Content-Security-Policy">` with `script-src 'self' 'sha256-…'`. `vercel.json` sends the header-only directives (`frame-ancestors 'none'` and others), and the browser enforces both.
- Output goes to `dist/client/`. Vercel's `outputDirectory` is set to match.
- Content must stay visible without JS. `motion` fade-ins (which start at `opacity: 0` in server HTML) are replaced by a small IntersectionObserver reveal that only hides elements **below the fold, after hydration**, and only when `prefers-reduced-motion: no-preference`.

## Order of work (one commit each)

1. **docs**: AUDIT.md, PLAN.md.
2. **deps**: slim `package.json` (remove MUI, Emotion, Radix, shadcn/ui, motion and other unused packages; add `react`/`react-dom` as real deps), rename the package, add `tsconfig.json`.
3. **config**: `src/content/site.ts`, the single typed source of every business fact and status flag, plus status-driven wording helpers (`src/content/status.ts`).
4. **prerendering**: framework mode (`react-router.config.ts`, `src/app/root.tsx`, `src/app/routes.ts`, route modules), 404 route, `/outpatient` and `/style-guide` handling.
5. **content corrections**: every page and component rewritten against section 2 (mental health IOP, Woodbridge, Medicaid pending, no testimonials, no commercial insurance, crisis banner, Coverage component, Medicare wording).
6. **compliance pages**: `/privacy-notice`, `/nondiscrimination`, `/accessibility`, `/rights`, `/website-privacy`, `/faq`.
7. **forms**: accessible Contact form (configurable endpoint, honeypot, consent, no echo, no storage). Referral form gated behind `referralFormEndpoint`, with a phone/fax panel until a BAA-covered endpoint exists.
8. **metadata**: per-route title, description, canonical, OG/Twitter from one route table (`src/content/routes.ts`).
9. **schema**: JSON-LD builders typed with `schema-dts` (Organization, WebSite, MedicalClinic, MedicalWebPage, FAQPage, BreadcrumbList), and a validator script.
10. **crawl files**: build-time `sitemap.xml`, `robots.txt`, `llms.txt`, favicon set, `site.webmanifest`, OG image.
11. **images**: download, crop and convert Unsplash photos to AVIF/WebP/JPEG, self-host them, add a `<picture>` component and a credits list.
12. **fonts**: self-hosted variable Inter and Cormorant Garamond (`@fontsource-variable`), preloaded, `font-display: swap`.
13. **a11y**: contrast-safe sage text token, skip link, focus styles, keyboard menus, landmarks, reduced motion.
14. **headers**: `vercel.json` with security headers, 301 redirects and clean URLs. Optional Plausible analytics via env var only.
15. **verification**: TODO gate, forbidden-term grep, JSON-LD validation, axe on every route, Lighthouse on 4 key pages, link check. Results go into `docs/LAUNCH-CHECKLIST.md`.

## TODO gate

Unknown facts live in `site.ts` as strings starting with `TODO:`. After prerendering, `scripts/check-output.mjs` scans every emitted HTML/XML/TXT/JSON file and **fails the build** if it finds `TODO:`, the placeholder domain, a `555-01xx` number, or the demo `gracepathwellness.com` emails, unless `ALLOW_TODO=1` is set (for preview deploys). Scanning the real output, rather than the config, means a hidden TODO (for example, the director card that is not rendered while the name is unknown) doesn't block launch, but anything a visitor would see does.

## Analytics

Off by default. Setting `VITE_PLAUSIBLE_DOMAIN` loads Plausible's manual script and sends a pageview only on routes not in the exclusion list (Contact, Admissions, Referral, Portal). It sends the path only, with no query string and no title. There is no GA4, pixel or session replay.
