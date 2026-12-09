# Launch checklist — Grace Path Wellness Center website

Status as of 2026-12-09 (branch `launch-readiness`). The site is **ready for a preview deploy** (`ALLOW_TODO=1`). It is **not ready to launch**: `npm run build` fails on purpose until the items in section 1 are filled in.

## 1. Facts the owner must provide

All of these live in `src/content/site.ts`. Each one shows as a yellow "TODO" note in previews and blocks the launch build.

| # | Value | Field in `site.ts` | Where it appears |
|---|---|---|---|
| 1 | Domain (e.g. `https://www.…`) | `siteUrl` | canonical URLs, sitemap, robots.txt, llms.txt, JSON-LD, OG tags |
| 2 | Main phone | `phone` | footer, every contact block, nondiscrimination taglines, JSON-LD |
| 3 | Referral phone (may equal main) | `referralPhone` | /referral |
| 4 | Secure fax | `fax` | /referral, contact details |
| 5 | General email | `email` | footer, contact, accessibility, website privacy |
| 6 | Office hours | `hours` (+ `openingHoursSpecification` for schema) | footer, contact |
| 7 | IOP days and times | `program.schedule` | /iop, /faq |
| 8 | Clinical Director name, license type, short bio | `clinicalDirector` | /about (card hidden until name is set) |
| 9 | Licensed reviewer for FAQ/medical pages (optional) | `contentReviewer` | /faq "Reviewed by" line (hidden until set) |
| 10 | Privacy Officer name/title and phone | `privacyOfficer` | /privacy-notice |
| 11 | NPP effective date | `privacyNoticeEffectiveDate` | /privacy-notice |
| 12 | Civil rights coordinator name/title, phone, email | `civilRightsCoordinator` | /nondiscrimination |
| 13 | DBHDS human rights advocate name and phone | `humanRightsAdvocate` | /rights (lines hidden until set) |
| 14 | Contact form endpoint (form service with a signed BAA) | `contactFormEndpoint` | /contact form (until set, the form tells people to call) |
| 15 | Name of that form service | `formServiceName` | /website-privacy |
| 16 | Referral form PDF | `referralFormPdfUrl` (put the file in `public/`) | /referral |
| 17 | Google Business Profile URL | `googleBusinessProfileUrl` | Organization `sameAs` |
| 18 | Map pin latitude/longitude | `geo` | MedicalClinic schema |
| 19 | Logo (SVG preferred) | `logo` + `npm run icons` | favicon set, OG image, schema logo (current icon is a placeholder) |
| 20 | Photos of the actual clinic (optional, recommended) | `assets-src/images` + `npm run images` | hero images (current photos are licensed stock, no people identifiable) |

When licensing and Medicaid change, flip the flags (no copy edits needed):

- DBHDS license issued → `licenseStatus: 'licensed'`, `licenseNumber`.
- Medicaid enrollment approved → `medicaidStatus: 'enrolled'`, `medicaidPlans: [...]` (confirmed plan names only).

## 2. Owner and healthcare attorney must review before launch

| Page / item | Why |
|---|---|
| `/privacy-notice` (Notice of Privacy Practices) | Template written for a mental health IOP, including a 42 CFR Part 2 section and Va. Code § 32.1-127.1:03. Must match actual practices and the HIPAA/Part 2 rules in force at launch. |
| `/nondiscrimination` | Section 1557 notice. Confirm protected-basis wording at launch (parts of the 2024 rule were litigated). **Taglines:** 14 languages from the HHS sample set are included; verify Virginia's current top-15 list, add the missing language, and have a qualified translator check each tagline. |
| `/rights` | Plain-language summary of 12VAC35-115; must match the written notice of rights given at intake. |
| `/website-privacy` | Must stay accurate to what the site actually does (analytics, form vendor, map embed). |
| `/accessibility` | Confirm the contact route for accessibility requests. |
| Coverage wording (`src/content/status.ts`) | Medicare sentence uses the exact wording supplied. Confirm the Medicaid and "no commercial insurance" sentences with the billing lead. |
| `/faq` answers | Clinical Director should confirm each answer, especially length of stay and psychiatric evaluation timing. |
| BAA | Sign a BAA with the contact-form vendor before setting `contactFormEndpoint`. Do **not** enable the online referral form (`referralFormEndpoint`) without a HIPAA-compliant, BAA-covered endpoint. |

## 3. Launch steps

1. Fill section 1 and complete section 2.
2. `npm run build` must pass with no `ALLOW_TODO`.
3. Deploy to Vercel (`vercel.json` is included). In Vercel → Domains, add the apex and `www`, choose one as canonical (must match `siteUrl`), and redirect the other to it.
4. After DNS is live, submit `https://<domain>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
5. Create/verify the Google Business Profile with **exactly** the same name, address and phone as `site.ts` (category: Mental health service / Mental health clinic). Add the profile URL to `googleBusinessProfileUrl`.
6. Optional analytics: set `VITE_PLAUSIBLE_DOMAIN` (cookieless). It never loads on Contact, Admissions, Referral or Portal.
7. Re-run `npm run test:lighthouse` against the live URL in PageSpeed Insights, and paste `/`, `/iop`, `/contact`, `/faq` into Google's Rich Results Test.

## 4. What changed (summary)

- **Accuracy:** rewrote every page for an adult *mental health* IOP; removed addiction framing, the second location, insurer logos, licensing/accreditation claims, the "HIPAA Compliant" badge, testimonials and statistics. Licensing, Medicaid and Medicare wording now comes from status flags.
- **Flags at launch:** `licenseStatus 'pending'`, `medicaidStatus 'pending'`, `acceptsMedicareForIop false`, `showOutpatientPage false` (`/outpatient` → 301 `/iop`), `showPatientPortal false` (`/portal` is noindex: "Portal access is provided at intake").
- **New pages:** `/faq` (14 Q&As + FAQPage schema), `/privacy-notice`, `/nondiscrimination`, `/accessibility`, `/rights`, `/website-privacy`, custom 404. Crisis banner (988 / 911) on every page; Prince William County Emergency Services 703-792-4900 in footer and key pages.
- **Forms:** contact form collects only name, phone, email, preferred method, best time, optional message and consent; honeypot; inline validation; success message does not echo input; no storage. Referral form hidden until a BAA endpoint exists; phone/fax/PDF panel instead.
- **SEO:** prerendered HTML for every route; unique titles (≤60) and descriptions (≤155); canonical, OG/Twitter; JSON-LD (Organization, WebSite, MedicalClinic, MedicalWebPage + MedicalTherapy, FAQPage, BreadcrumbList; no ratings); sitemap, robots.txt (AI crawlers allowed; portal/dev excluded), llms.txt; "Serving Northern Virginia" sections.
- **Performance:** removed MUI, Emotion, the Radix/shadcn kit, motion and the other unused packages listed in AUDIT.md C3; self-hosted fonts and AVIF/WebP images. JS on the home page ≈ 112 KB gzipped (budget 150 KB).
- **Security:** per-page hashed CSP (no `unsafe-inline` scripts), HSTS, nosniff, Referrer-Policy, Permissions-Policy, `frame-ancestors 'none'`.
- **Tooling:** launch gate (`check-output.mjs`), schema validator, axe + link audit, Lighthouse script, GitHub Actions CI.

## 5. Verification results (preview build, 2026-12-09)

| Check | Result |
|---|---|
| `npm run typecheck` | pass |
| `npm run build` (no `ALLOW_TODO`) | **fails as intended** — 37 unfinished values listed |
| `ALLOW_TODO=1 npm run build` | pass; 13 pages + 404 prerendered |
| Each page: one `<h1>`, title, description, canonical, JSON-LD | pass (404 has no canonical, by design) |
| `npm run validate:schema` | pass (2 warnings: FAQ answers include the schedule TODO) |
| axe (WCAG 2.1 A/AA + best practice), 14 pages × desktop + mobile | **0 violations** |
| Internal links and assets (75) | all 200 |
| Console / CSP / hydration errors | none |
| Redirects | `/outpatient` → `/iop` (permanent); trailing slash → no slash |
| Forbidden-term grep on `dist/` | remaining hits are intentional: `000-0000` only inside TODO placeholders (blocked by the gate); "southern Fairfax County" only as a secondary service area; "addiction" only in "not addiction treatment" / referral-out sentences; "licensed by" only in the generic DBHDS sentence on /rights |

Lighthouse (mobile, local preview server):

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| / | 99 | 100 | 100 | 100 |
| /iop | 99 | 100 | 100 | 100 |
| /admissions | 100 | 100 | 100 | 100 |
| /contact | 100 | 100 | 100 | 100 |
| /faq | 100 | 100 | 100 | 100 |

## 6. Not done / known limits

- Optional `/resources` articles were not written (they need clinical review and real authorship).
- Google Maps embed is third-party and not fully accessible; written directions are on the same page. It may set Google cookies (disclosed on /website-privacy).
- Lighthouse was run locally, not against the production host; re-check after launch.
- The placeholder favicon/OG image should be replaced with the real logo.
- Nondiscrimination taglines need translator review and one more language (see section 2).
