# Grace Path Wellness Center — Pre-launch Audit

Audit of `main` at commit `7311d30`, done before any edits. Source of truth for facts: section 2 of the launch brief (adult mental health IOP, Woodbridge VA, DBHDS license **pending**, Virginia Medicaid enrollment **pending**, no commercial insurance).

Severity key: **Critical** = false or risky claim (licensing, Medicaid, FTC, HIPAA exposure). **High** = wrong business facts. **Medium** = SEO / accessibility / performance gap. **Low** = polish.

Line numbers refer to `main` at `7311d30`.

---

## A. Inaccurate or risky claims

### A1. Licensing, accreditation, certification (Critical)

| File:line | Current text | Problem | Fix |
|---|---|---|---|
| `src/app/components/Footer.tsx:215` | "HIPAA Compliant · Licensed by Virginia DBHDS · All communications are confidential" | Clinic is **not licensed** yet. "HIPAA Compliant" is an unverifiable badge claim. "All communications are confidential" is not true of email or a plain web form. | Status-driven licensing sentence from config. Replace badge with "We protect your health information as required by HIPAA" and link the Notice of Privacy Practices. |
| `src/app/pages/AboutPage.tsx:420-427` | "Licensing & Accreditation": "Licensed by Virginia DBHDS", "ASAP Authorized Provider", "CARF Accreditation (pending)", "HIPAA & 42 CFR Part 2 Compliant", "Medicaid Provider (Virginia)" | All five are false or unverified. ASAP is a DUI/alcohol program, so it is outside scope. No accreditor has been confirmed, and the clinic is not yet a Medicaid provider. | Remove the list. Show the status-driven licensing and Medicaid sentences only. |
| `src/app/pages/ReferralPage.tsx:577-583` | "DBHDS certified facility", "ASAP authorized provider", "Dual-diagnosis capable", "Court documentation standard" | False licensing claim plus addiction and court framing. | Remove the list and replace it with accurate program facts. |
| `src/app/pages/ReferralPage.tsx:67` | "Authorized ASAP provider in Northern Virginia. Full compliance documentation provided." | False authorization claim. | Remove. |
| `src/app/pages/ReferralPage.tsx:112-113` | "clinically credentialed step-down and outpatient care" | Implies credentialing and outpatient licensure. | Rewrite. |

### A2. Substance use / addiction framing (Critical, because it misdescribes the licensed service)

| File:line | Current text | Fix |
|---|---|---|
| `HomePage.tsx:14` | "specialty training in substance use and co-occurring disorders" | Mental health framing. |
| `HomePage.tsx:51-56` | MAT card: "Medication-Assisted Treatment … opioid and alcohol use disorders. Currently in expansion." | Remove. This is not a service and not in the license application. |
| `HomePage.tsx:60-67` | Populations: "Court-Referred Clients", "DUI / ASAP Cases", "Professionals Seeking Discreet Care" | Replace with the who-it's-for list from section 2. |
| `HomePage.tsx:335-337` | "proven to support lasting recovery" | Remove "proven" (outcome claim) and addiction "recovery" framing. |
| `IOPPage.tsx:12` | "Relapse Prevention" in sample schedule | Remove the schedule. Exact days and times are TODO. |
| `IOPPage.tsx:17-24` | "Court-ordered treatment compliance", "Dual diagnosis…", "Adults with recurring substance use despite prior outpatient treatment" | Replace with the section 2 who-it's-for and not-for lists. |
| `IOPPage.tsx:131` | "A Structured Framework for Sustained Recovery" | Rewrite. |
| `IOPPage.tsx:171-173` | "Our IOP model is built for dual-diagnosis clients … motivational interviewing" | Rewrite for mental health. |
| `IOPPage.tsx:204` | "Diagnosis: Dual-Diagnosis Capable" | Remove. |
| `OutpatientPage.tsx:12,22,27,32` | "substance use", "alongside substance use concerns", "Court-Ordered Treatment … ASAP, court, and probation", "Long-Term Relapse Prevention … recovery capital" | Rewrite the page for mental health, and hide it (see A6). |
| `OutpatientPage.tsx:36-40,225,315` | "Long-Term Recovery Support (LTRS)", "A Full Pathway to Recovery" | Remove. |
| `AboutPage.tsx:9-10` | "…clinical best practice guidelines for substance use and co-occurring disorders" | Rewrite. |
| `AboutPage.tsx:159-160, 205-206` | "long-term recovery", "Recovery is not a sentiment. It is a clinical outcome…" | Remove. The tone is also harsh, which conflicts with 4.12. |
| `AboutPage.tsx:355-395` | Director: "[Clinical Director Name], LCSW, CSAC", "Certified Substance Abuse Counselor", "over 15 years of experience in addiction medicine", "dual-diagnosis treatment", "previously served in clinical leadership roles at NOVA-area hospital systems" | The whole bio is invented. Replace with config name and credential (TODO) and a neutral placeholder bio, and hide the card while the name is TODO. |
| `ReferralPage.tsx:62-67` | Audiences: Courts & Probation, Criminal Defense Attorneys, DUI / ASAP Programs, EAP "discreet billing" | Replace with hospitals and psychiatric units, partial hospitalization programs, Community Services Boards, therapists and psychiatric prescribers, and primary care. |
| `ReferralPage.tsx:354-359, 432-448` | Referrer type options (Court, Defense Attorney, ASAP); diagnosis options (Alcohol, Opioid, Stimulant, Polysubstance, DUI, Court-Required Eval); "Court Referral?" field | Mental health categories plus "co-occurring substance use (secondary)". Remove the court field. |
| `ReferralPage.tsx:565` | "backgrounds in addiction psychiatry" | Remove. This is unverified staff background. |
| `src/imports/grace-path-wellness-center.md` (Figma prompt) | Court / DUI / insurance / "Licensed by Virginia DBHDS" requirements | Not rendered. It is the outdated design brief. Add a note at the top saying the content requirements are superseded by `src/content/site.ts`. |

### A3. Location and service area (High)

| File:line | Current text | Fix |
|---|---|---|
| `HomePage.tsx:28-29` | "Fairfax & Prince William … Convenient Northern Virginia locations" (plural) | One location in Woodbridge. |
| `HomePage.tsx:681` | "serves adults 18+ in Fairfax and Prince William Counties" | Service area from config. |
| `AboutPage.tsx:171-173` | "We serve Fairfax County, Prince William County… accepting court referrals" | Rewrite. |
| `AboutPage.tsx:485-488` | "We collaborate with Fairfax County DBHDS offices…community legal organizations" | Wrong agency: DBHDS is the state licensing agency, and local public services are Community Services Boards. The collaboration claim is also unverified. Remove it, and describe care coordination instead. |
| `Footer.tsx:52-53, 75-76` | "adults in Fairfax County and Prince William County"; address shown as "Fairfax County & Prince William County" | Full address from config. |
| `ContactPage.tsx:262-264` | Location: "Northern Virginia / Fairfax & Prince William Counties" | Full address. |
| `ContactPage.tsx:336-350` | "Interactive map will be embedded here." | Add a Google Maps embed (lazy, titled). |
| `ContactPage.tsx:386-388` | "located in Fairfax County … I-66, I-495, Route 28 … Vienna/Fairfax GMU Metro Station" | Dale City / Dale Blvd, I-95, Prince William Parkway, OmniRide (general wording), free parking at Glendale Plaza. |
| `Navbar.tsx:116-130` | Tagline "Behavioral Health · Northern Virginia" | Acceptable, but a stray "·" sits at the end of the first line. Change to "Adult Mental Health · Woodbridge, VA". |

### A4. Insurance and payment (Critical: Medicaid / FTC exposure)

| File:line | Current text | Fix |
|---|---|---|
| `HomePage.tsx:22-24` | "Insurance Accepted: Most major commercial insurance plans, Medicaid, and self-pay options" | Coverage component (Medicaid status-driven). |
| `HomePage.tsx:90-92, 794-836` | Insurance strip: Anthem, Aetna, Cigna, United Healthcare, Medicaid, Optum, BlueCross BlueShield, Humana | Remove. |
| `HomePage.tsx:248` + `IOPPage.tsx:509` + `Footer.tsx:121` | "Verify Insurance" / "Insurance Verification" CTAs | Change to "Check your coverage", linking to the Admissions coverage section. |
| `HomePage.tsx:735-736` | "We verify your benefits…" | Medicaid plan authorization wording. |
| `HomePage.tsx:993` | "insurance verification" | Rewrite. |
| `IOPPage.tsx:476-489` | "Insurance & Medicaid Accepted … most major commercial insurance plans, Medicaid, and offer self-pay options" | Coverage component. |
| `AdmissionsPage.tsx:39` | Title "Admissions & Insurance Verification" | "Admissions & Coverage". |
| `AdmissionsPage.tsx:228` | "Insurance benefits verified before your first visit" | Medicaid authorization wording. |
| `AdmissionsPage.tsx:279-305` | "Self-Pay & Financial Options … transparent self-pay rates … Sliding-scale options … Medicaid is accepted" | Remove. Medicaid is not yet accepted. |
| `ContactPage.tsx:185, 188` | Form topics "Insurance Verification", "Billing / Payments" | Remove the topic field. The new form follows section 6. |
| Medicare | Not mentioned anywhere | Add the section 4.6 Medicare wording. |

### A5. Testimonials, outcomes, statistics (Critical: FTC 16 CFR Part 465)

| File:line | Current text | Fix |
|---|---|---|
| `HomePage.tsx:69-88, 861-950` | Three fabricated testimonials, including a "Referring Attorney" trusting the program "for court-mandated referrals" | Delete the section. Add no ratings and no aggregateRating. |
| `HomePage.tsx:18` | "measurable milestones, and outcome-based care plans" | Soften. This is an implied outcome claim. |
| `HomePage.tsx:731` | "No obligation." | Fine, but rewritten with the new steps. |
| `IOPPage.tsx:202` | "Duration: 8–12 weeks" | Fixed length not allowed. Change to "individualized". |
| `IOPPage.tsx:144` | "clinically rigorous" | Superlative tone. Soften. |
| `AboutPage.tsx:17-18` | "Our clients include professionals, executives… institutional-grade confidentiality protocols" | A clinic that has not opened yet has no clients. Remove. |
| `AboutPage.tsx:380` | "over 15 years of experience" | Remove. |
| `AboutPage.tsx:144-146` | "founded to fill a gap in Northern Virginia's behavioral health landscape" | Unverified founding story. Replace with a neutral description. |

### A6. Services, schedule and availability promises (High)

| File:line | Current text | Fix |
|---|---|---|
| `HomePage.tsx:38` + `IOPPage.tsx:158, 199` | "3–5 days per week" | 3 days per week, about 3 hours a day. |
| `IOPPage.tsx:9-15, 245-370` | Mon–Fri sample schedule; "Step-down schedules (3 days/week) available" | Remove. Days and times are TODO in config. |
| `OutpatientPage.tsx` + nav/footer/home links to `/outpatient` | Separate outpatient therapy service | The clinic is applying for an IOP license only. Hide behind `showOutpatientPage: false` and redirect to `/iop`. |
| `HomePage.tsx:349-351` | "comprehensive continuum of care — from intensive outpatient through long-term outpatient maintenance" | Remove. The clinic offers IOP only. |
| `AboutPage.tsx:25-27` ("Continuity of Care") | "from IOP to outpatient" | Reframe as discharge and aftercare planning. |
| `AboutPage.tsx:530` + `ContactPage.tsx:252` | "seven days a week", "Available 7 days a week" | Hours are unknown, so use the TODO config value. |
| `ContactPage.tsx:268-270` | "Mon–Sat: 8am–6pm / Sun: On-call intake only" | Invented hours. Use TODO. |
| `AdmissionsPage.tsx:139, 373` + `PatientPortalPage.tsx:310` | "Monday through Friday", "Monday – Friday, 8:00 AM – 6:00 PM" | Invented hours. Use TODO. |
| `AdmissionsPage.tsx:223` | "The First 48 Hours" | Use the section 2 steps. |
| `AdmissionsPage.tsx:227` | "phone screening … (15–20 min)" | Unverified duration. Remove. |
| `ReferralPage.tsx:114, 131, 306` | "Intake turnaround: 24–48 business hours" | "We aim to call back within about 2 business days." |
| `ReferralPage.tsx:457-459` | Urgency: "Urgent (within 48 hours)", "Emergency (same day)" | Remove. An IOP is not an emergency service, so add a crisis note instead. |
| `ContactPage.tsx:154` | "respond within one business day" | Use about 2 business days. |
| `ReferralPage.tsx:63` | "Documentation packages available for legal proceedings" | Remove. |

### A7. Privacy, security and HIPAA claims (Critical)

| File:line | Current text | Problem / Fix |
|---|---|---|
| `AdmissionsPage.tsx:5-6, 52-53, 110-112, 142-168, 182` | "HIPAA-compliant admissions portal", "Clicking the button below will redirect you to our secure intake portal", button `href="#"`, "256-bit SSL encrypted. HIPAA & 42 CFR Part 2 compliant." | There is no portal (the link is `#`). These are false security claims. Remove until a real HIPAA-compliant intake link with a BAA exists. |
| `PatientPortalPage.tsx:5-6, 52-53, 110-112, 169, 212-217` | Portal with `#` URL; "HIPAA & 42 CFR Part 2 compliant. Your data is never shared."; feature list | False claims. Show a short "Portal access is provided at intake" message with `noindex`. |
| `ContactPage.tsx:120, 229, 257` | "Secure Contact Form", "All messages are transmitted securely and protected under HIPAA", email "Secure & confidential" | The form submits nowhere (`setSubmitted(true)` only), and plain email is not secure. Remove these claims. |
| `ReferralPage.tsx:30-33, 319-511` | The referral form collects client name, DOB, phone, diagnosis and clinical notes (**PHI**) and submits nowhere; "Transmitted securely. HIPAA compliant." | It collects PHI with no BAA-covered backend, and the person sees a false "Referral Received" message. Replace with a phone/fax panel until `referralFormEndpoint` (BAA) is set. |
| `ContactPage.tsx:143` + `ReferralPage.tsx:293` | Success shown without sending anything | The person believes their message was sent. |
| `HomePage.tsx:362-363` | "strict adherence to HIPAA" | Change to "We protect your health information as required by HIPAA". |
| `AdmissionsPage.tsx:344-346` | "Your identity and treatment details will never be disclosed without your explicit authorization." | Not true: HIPAA permits disclosures without authorization (treatment, payment, required by law, threats to safety). Point to the NPP instead. |
| `Footer.tsx:163-164` | "Privacy Policy" and "Notice of Privacy Practices" both link to `/contact` | Neither page exists. Create `/privacy-notice` and `/website-privacy`. |
| Site-wide | No Notice of Privacy Practices, nondiscrimination notice, accessibility statement, client rights page, or website privacy policy | Create them (section 5). |
| `src/styles/index.css:1` | Google Fonts `@import` from fonts.googleapis.com | Sends every visitor's IP address to Google on a health site and blocks rendering. Self-host the fonts. |
| All pages | Images hot-linked from images.unsplash.com | Third-party request on every page view. Self-host the images. |

### A8. Crisis safety (Critical)

| Where | Problem | Fix |
|---|---|---|
| Site-wide | No crisis resources anywhere (988, 911, Prince William County CS Emergency Services 703-792-4900) | Slim crisis banner on every page, plus the full list in the footer, Contact and Admissions. |
| `ReferralPage.tsx:459` | "Emergency (same day)" option implies the IOP handles emergencies | Remove it and point to crisis resources. |
| `IOPPage.tsx:422` | No "who this is not for" list | Add the not-for list with a crisis callout. |

### A9. Placeholder contact data that must not ship (High)

| File:line | Value |
|---|---|
| `Footer.tsx:82-85`, `AdmissionsPage.tsx:304,352,361`, `ContactPage.tsx:155,251,411,426`, `PatientPortalPage.tsx:289,298` | `(703) 555-0100` / `tel:+17035550100` |
| `ReferralPage.tsx:132-133` | `(703) 555-0110` referral line, `(703) 555-0199` fax |
| `Footer.tsx:91-94`, `ContactPage.tsx:255` | `intake@gracepathwellness.com` |
| `ReferralPage.tsx:134` | `referrals@gracepathwellness.com` |
| `ContactPage.tsx:169` | placeholder `(703) 000-0000` |
| `Footer.tsx:225` | "© 2026" hard-coded |
| `AboutPage.tsx:355` | `[Clinical Director Name]` |

### A10. Tone (Medium)

The copy is cold and judgmental in places, which conflicts with section 4.12 (calm, plain, person-first, about an 8th-grade reading level):
- `AboutPage.tsx:158` "We are a clinical operation — not a wellness retreat."
- `AboutPage.tsx:205-219` "Recovery is not a sentiment…", "We do not subscribe to vague promises or motivational platitudes."
- `AboutPage.tsx:14` "We hold clients to a structured standard…"
- `IOPPage.tsx:23` "Individuals motivated for structured accountability".

The site also switches between "patients" and "clients" (`HomePage.tsx:606` "Patient Population", "Patient Portal"). Standardize on "clients".

### A11. Routes that should not be public (Medium)

- `/style-guide` is linked from the footer (`Footer.tsx:162`) and routed in production. Make it dev-only.
- `/portal` is linked from the nav and footer, but the portal does not exist.
- `/outpatient` (see A6).

---

## B. SEO gaps

| # | Gap | Where |
|---|---|---|
| B1 | Client-only SPA: crawlers and AI tools get an empty `<div id="root">` | `index.html`, `src/main.tsx` |
| B2 | Title "Website creation" on every route. No meta description, canonical, Open Graph or Twitter tags | `index.html` |
| B3 | No favicon, web manifest or theme color | `index.html`, no `public/` |
| B4 | No structured data (Organization, MedicalClinic, BreadcrumbList, FAQPage) | — |
| B5 | No `robots.txt`, `sitemap.xml` or `llms.txt` | no `public/` |
| B6 | Home **does** have an `<h1>` ("Structured Care for Lasting Change.", `HomePage.tsx:165`), contrary to the brief. But it is rendered only by client JS, inside a `motion` element starting at `opacity: 0`, and has no service or location keywords | `HomePage.tsx:165-180` |
| B7 | Inner pages: each has an `<h1>` in its hero, but none carries location or service keywords. Several cards use `<div>` styled as headings (feature titles `HomePage.tsx:411`, values `AboutPage.tsx:270-281`, labels) | multiple |
| B8 | Generic link text: "Learn More" ×3 (`HomePage.tsx:579`), "Learn About Our Team" | `HomePage.tsx` |
| B9 | No FAQ page. No service-area content naming Woodbridge, Dale City and so on. No NAP (name, address, phone) anywhere | — |
| B10 | No 404 page (unknown routes render the React Router default error) | `routes.ts` |
| B11 | No redirects or host config. No hosting config detected (no `vercel.json`, `netlify.toml` or `_redirects`) | — |
| B12 | Package name `@figma/my-make-file`. README is two lines | `package.json`, `README.md` |

## C. Performance gaps

| # | Gap | Where |
|---|---|---|
| C1 | Hero images are CSS `background-image` from images.unsplash.com at `w=1920`, with no `srcset`, preload or `fetchpriority`, so LCP depends on a third-party CDN | `HomePage.tsx:7-8,113`; `IOPPage.tsx:6-7`; `AboutPage.tsx:4-5`; `OutpatientPage.tsx:5-6` |
| C2 | Google Fonts via render-blocking CSS `@import`, loading 7 Cormorant weights and 4 Inter weights | `src/styles/fonts.css` |
| C3 | 49 unused shadcn/ui component files; MUI, Emotion, recharts, react-slick, react-dnd, date-fns, cmdk, vaul, embla, input-otp, react-day-picker, react-hook-form, react-popper, next-themes, sonner and 24 Radix packages are installed but never imported by any page (confirmed by `grep`: the only non-ui imports are `react-router`, `lucide-react`, `motion`) | `package.json`, `src/app/components/ui/` |
| C4 | `motion` used only for fade-ins. Adds about 40 KB gzipped | `AnimatedSection.tsx`, `PageTransition.tsx`, `HomePage.tsx` |
| C5 | `react` / `react-dom` are only `peerDependencies` (Figma Make quirk), so a clean `npm install` on a host may not install them | `package.json` |
| C6 | `tw-animate-css` imported but unused | `src/styles/tailwind.css` |

## D. Accessibility gaps (WCAG 2.1 AA)

| # | Gap | Where |
|---|---|---|
| D1 | Sage `#7C8C7A` used as **text** on ivory `#F6F3EF`: contrast about 3.3:1, which fails 4.5:1 for normal text. Used for eyebrow labels, helper text, the footer heading, and the active nav link. On the dark footer `#2A2A2A`, `#666058` text is about 2.6:1 and `#555` is about 2.3:1, which also fail. Hero eyebrow sage on dark image is also low. | site-wide |
| D2 | Fades start at `opacity: 0` via JS (`motion`): content is invisible if JS fails or before hydration. No `prefers-reduced-motion` handling | `AnimatedSection.tsx`, `PageTransition.tsx`, `HomePage.tsx` hero |
| D3 | No skip link. No visible focus styles (hover handled only by `onMouseEnter`) | `Navbar.tsx`, global CSS |
| D4 | "Programs" dropdown opens only on mouse hover. There is no `aria-expanded`, no keyboard or focus support, and the button has no type | `Navbar.tsx:143-213` |
| D5 | Mobile menu button has no accessible name (icon only) and no `aria-expanded` / `aria-controls` | `Navbar.tsx:357-362` |
| D6 | Form `<label>`s are not associated with inputs (no `htmlFor`/`id`). There is no error messaging, and required state is shown only as "*" | `ContactPage.tsx`, `ReferralPage.tsx` |
| D7 | Decorative icons are not `aria-hidden`. Hero text sits on a background image with a filter (contrast is fine because of the dark overlay) | multiple |
| D8 | Multiple `<nav>` elements without labels. Footer link groups have no list semantics | `Navbar.tsx`, `Footer.tsx` |
| D9 | Very small text: 0.5625rem (9px) tagline, 0.65–0.68rem labels | `Navbar.tsx:106`, multiple |
| D10 | `html { scroll-behavior: smooth }` with no reduced-motion override | `theme.css` |

## E. Security / hosting

| # | Gap |
|---|---|
| E1 | No security headers (HSTS, CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors). |
| E2 | No canonical host or HTTPS redirect config. |
| E3 | External links use `target="_blank"` with `rel="noopener noreferrer"` (good), but they point to `#`. |

## F. Other findings beyond the brief

1. **`ATTRIBUTIONS.md`** credits Unsplash photos but does not identify them. Add a credits list with photo IDs.
2. **`HomePage.tsx:196`** hero copy: "intensive outpatient **and outpatient** behavioral health services". The clinic offers IOP only.
3. **"Begin Confidential Consultation"** (every CTA) implies a clinical consultation happens online. The real first step is a phone call or inquiry with screening. Reword to "Start with a phone call" / "Contact admissions".
4. **`AboutPage.tsx:172`**: "EAP placements". Not in section 2. Remove.
5. **`IOPPage.tsx:200`**: "Session Length: 3 hours per session". Correct per section 2 ("about 3 hours"), but it sat next to false frequency data, so it is rebuilt from config.
6. **`HomePage.tsx:740-741`**: "a structured schedule that accommodates your professional and personal life". Unverifiable, because days and times are unknown. Soften.
7. **`Root.tsx`**: `window.scrollTo(0,0)` on every navigation also fires on hash links. Handle with React Router `ScrollRestoration`.
8. **`index.html`**: `lang="en"` is present (good).
9. **`src/imports/*.md`** and **`guidelines/Guidelines.md`**: design prompts, not rendered. `Guidelines.md` is the empty Figma template.
10. **No `tsconfig.json`**, so the TypeScript is never type-checked.
