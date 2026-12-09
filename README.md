# Grace Path Wellness Center — website

Marketing and information site for **Grace Path Wellness Center LLC**, an adult mental health intensive outpatient program (IOP) at 4326 Dale Boulevard, Unit 11, Woodbridge, VA 22193.

Built with React Router 7 (framework mode, **prerendered static HTML for every page**), Vite and Tailwind 4. Hosted as static files (Vercel config included).

## Where things live

| What | Where |
|---|---|
| **Every business fact and status flag** (phone, hours, schedule, license/Medicaid status, staff, URLs) | `src/content/site.ts` — the single source of truth |
| Wording that changes with status flags (license, Medicaid, Medicare) | `src/content/status.ts` |
| Page list, titles, descriptions, which pages are on/indexed | `src/content/routes.ts` |
| FAQ questions and answers (page + FAQPage schema) | `src/content/faq.ts` |
| IOP services, who it is / is not for | `src/content/program.ts` |
| Pages | `src/app/pages/*`, legal pages in `src/app/routes/*` |
| Structured data (JSON-LD) and meta tags | `src/app/lib/jsonld.ts`, `src/app/lib/meta.ts` |
| Hosting, redirects, security headers | `vercel.json` |
| Audit, plan, launch checklist | `docs/` |

### Status flags (in `site.ts`)

| Flag | Now | Effect |
|---|---|---|
| `licenseStatus` | `'pending'` | `'licensed'` (with `licenseNumber`) switches all licensing wording |
| `medicaidStatus` | `'pending'` | `'enrolled'` switches coverage wording and adds payment info to schema |
| `acceptsMedicareForIop` | `false` | keep false unless Medicare coverage of this IOP is confirmed |
| `showOutpatientPage` | `false` | true publishes `/outpatient` (also remove its redirect in `vercel.json`) |
| `showPatientPortal` | `false` | true (with `portalUrl`) shows portal links |

### TODO values and the launch gate

Unknown facts are strings starting with `TODO:`. They show as highlighted notes in previews. **A normal `npm run build` fails** if any TODO, the placeholder domain, a 555 number, or an unconfirmed email would be published. For a preview deploy, set `ALLOW_TODO=1`.

## Commands

Requires Node 22.18+ (content files are TypeScript imported directly by the build scripts).

```bash
npm ci
npm run dev                     # local dev server
ALLOW_TODO=1 npm run build      # preview build (allowed while facts are pending)
npm run build                   # launch build — fails until every TODO is filled
npm run preview                 # serve dist/client like the host (http://localhost:4173)
npm run typecheck
npm run validate:schema         # JSON-LD checks on the built pages
npm run test:a11y               # axe on every page (desktop + mobile) + link check; needs Chrome (CHROME_PATH)
npm run test:lighthouse         # Lighthouse on key pages; needs Chrome
npm run images                  # rebuild responsive images from assets-src/images
npm run icons                   # rebuild favicons, manifest and OG image
```

Build output is `dist/client`. `scripts/postbuild.mjs` writes `sitemap.xml`, `robots.txt`, `llms.txt`, `404.html` and a per-page Content-Security-Policy.

## Environment variables

| Variable | Purpose |
|---|---|
| `ALLOW_TODO=1` | Allow a preview build with unfinished values |
| `VITE_PLAUSIBLE_DOMAIN` | Turns on Plausible (cookieless) analytics; off when unset. Never loads on Contact, Admissions, Referral or Portal |
| `VITE_PLAUSIBLE_SRC` | Optional custom Plausible script URL |
| `CHROME_PATH` | Chrome for the audit scripts |

## Rules for editing content

- Never state a fact that is not in `site.ts` or confirmed by the owner. Mark unknowns `TODO:`.
- Do not claim licensing, accreditation, insurance acceptance or outcomes that are not true today.
- No testimonials, ratings, client photos or statistics.
- No advertising pixels. No forms that collect health information unless the endpoint is covered by a signed BAA.
- Legal pages (`/privacy-notice`, `/nondiscrimination`, `/rights`, `/website-privacy`) must be reviewed by the owner and a healthcare attorney before launch.

See `docs/LAUNCH-CHECKLIST.md` for everything that must be done before going live.
