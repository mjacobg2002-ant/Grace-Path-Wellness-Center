/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR EVERY BUSINESS FACT ON THE SITE
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Every page, the header, the footer, the <head> metadata, the JSON-LD
 *  structured data, sitemap.xml, robots.txt and llms.txt read from this object.
 *  Do not hard-code a phone number, address, hours, or name anywhere else.
 *
 *  Unknown facts are strings that start with "TODO:". They are shown on the
 *  page as-is so they are easy to spot in previews. A production build FAILS
 *  if any TODO value is rendered (see scripts/check-output.mjs), unless the
 *  environment variable ALLOW_TODO=1 is set for a preview deploy.
 *
 *  NAP CONSISTENCY: the name, address and phone number below must match the
 *  Google Business Profile EXACTLY (same punctuation, "Unit 11" vs "Ste 11",
 *  "Boulevard" vs "Blvd", same phone format). Local search ranking depends on
 *  it. If you change one, change the Business Profile to match (or vice versa).
 *
 *  Never add facts that have not been confirmed by the owner: no invented
 *  phone numbers, hours, names, credentials, license numbers, health plan
 *  names, reviews, ratings, or statistics.
 */

export type LicenseStatus = 'pending' | 'licensed';
export type MedicaidStatus = 'pending' | 'enrolled';

/** Strings starting with this prefix are unknown facts. */
export const TODO_PREFIX = 'TODO:';
export const isTodo = (v: unknown): boolean =>
  v == null || (typeof v === 'string' && (v.trim() === '' || v.startsWith(TODO_PREFIX)));
/** Returns the value when it is known, otherwise undefined. */
export const known = <T>(v: T | null | undefined): T | undefined =>
  isTodo(v) ? undefined : (v as T);

export const site = {
  // ── Identity ────────────────────────────────────────────────────────────
  name: 'Grace Path Wellness Center',
  shortName: 'Grace Path',
  legalName: 'Grace Path Wellness Center LLC',
  /** One-line description used in metadata and llms.txt. */
  tagline: 'Adult mental health intensive outpatient program (IOP) in Woodbridge, Virginia.',

  /**
   * Canonical origin, no trailing slash, e.g. 'https://www.example.com'.
   * Must be the one host that www/apex redirects to.
   */
  siteUrl: 'https://todo-domain.invalid',

  /** Path to the logo. A simple placeholder mark is used until a real logo is provided. */
  logo: {
    src: '/favicon.svg',
    isPlaceholder: true, // set to false once the owner supplies a real logo file
  },

  // ── Status flags (wording across the site switches automatically) ───────
  licenseStatus: 'pending' as LicenseStatus,
  /** Shown in the footer once licenseStatus is 'licensed'. */
  licenseNumber: 'TODO: DBHDS license number',
  medicaidStatus: 'pending' as MedicaidStatus,
  /** Virginia Medicaid (Cardinal Care) managed care plans the clinic is in network with. Only shown when medicaidStatus is 'enrolled'. */
  medicaidPlans: [] as string[], // TODO: add confirmed plan names when enrollment is approved
  /** Medicare does not cover IOP at a freestanding clinic like this one. Leave false. */
  acceptsMedicareForIop: false,
  showOutpatientPage: false,
  /** Set to true only once portalUrl is a real, HIPAA-compliant patient portal. */
  showPatientPortal: false,

  // ── Location ────────────────────────────────────────────────────────────
  address: {
    street: '4326 Dale Boulevard',
    unit: 'Unit 11',
    city: 'Woodbridge',
    region: 'VA',
    regionName: 'Virginia',
    postalCode: '22193',
    country: 'US',
    landmark: 'Glendale Plaza shopping center, in the Dale City area of Prince William County',
  },
  /** Latitude/longitude. Leave as TODO until verified (e.g. from the Google Business Profile pin). */
  geo: {
    latitude: 'TODO: latitude',
    longitude: 'TODO: longitude',
  },
  directions: {
    summary:
      'We are in Glendale Plaza on Dale Boulevard in Dale City, close to I-95 and the Prince William Parkway.',
    parking: 'Free parking is available in the Glendale Plaza lot.',
    transit: 'OmniRide local bus service runs in the area. Check OmniRide for current routes and stops.',
  },
  serviceArea: {
    primary: ['Woodbridge', 'Dale City', 'Lake Ridge', 'Dumfries', 'Montclair', 'Manassas', 'Prince William County'],
    secondary: ['Stafford', 'Lorton', 'Springfield', 'southern Fairfax County'],
    region: 'Northern Virginia',
  },

  // ── Contact ─────────────────────────────────────────────────────────────
  phone: 'TODO: main phone, e.g. (703) 000-0000',
  referralPhone: 'TODO: referral phone (may be the same as the main phone)',
  fax: 'TODO: secure fax number',
  email: 'TODO: general email address',
  /** Office hours, human readable, one line per entry. */
  hours: ['Monday–Friday, 8:00 a.m.–6:00 p.m.'],
  /**
   * Machine-readable hours for structured data. Leave empty until confirmed.
   * Example: [{ days: ['Monday','Tuesday'], opens: '09:00', closes: '17:00' }]
   */
  openingHoursSpecification: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' }] as { days: string[]; opens: string; closes: string }[],
  /** How long until a clinician calls back after an inquiry. */
  callbackTime: 'about 2 business days',

  // ── Program ─────────────────────────────────────────────────────────────
  program: {
    name: 'Adult Mental Health Intensive Outpatient Program',
    shortName: 'Intensive Outpatient Program (IOP)',
    daysPerWeek: 3,
    hoursPerDay: 'about 3 hours',
    minHoursPerWeek: 9,
    /** Two groups (cohorts); each meets 3 days a week. Which 3 days is not published yet. */
    cohorts: ['mornings, 9:00 a.m.–12:00 p.m.', 'afternoons, 2:00–5:00 p.m.'],
    /** Program schedule, as shown on /iop. */
    schedule: 'Two groups, each meeting 3 days a week: mornings, 9:00 a.m.–12:00 p.m., or afternoons, 2:00–5:00 p.m.',
    ageMinimum: 18,
    psychEvalWithinHours: 72,
  },

  // ── People ──────────────────────────────────────────────────────────────
  clinicalDirector: {
    name: 'TODO: Clinical Director full name',
    /** e.g. 'LPC', 'LCSW', 'LMFT', or 'PhD, Licensed Clinical Psychologist' */
    credential: 'TODO: license type',
    bio: 'TODO: short bio approved by the Clinical Director',
  },
  /** Licensed clinician who reviews /faq content. Hidden until set. */
  contentReviewer: {
    name: 'TODO: reviewer name',
    credential: 'TODO: reviewer credential',
  },
  /** Section 1557 civil rights coordinator. */
  civilRightsCoordinator: {
    name: 'TODO: civil rights coordinator name or title',
    phone: 'TODO: civil rights coordinator phone',
    email: 'TODO: civil rights coordinator email',
  },
  /** DBHDS human rights advocate assigned to this program. Lines are hidden until set. */
  humanRightsAdvocate: {
    name: 'TODO: DBHDS human rights advocate name',
    phone: 'TODO: DBHDS human rights advocate phone',
  },
  /** Privacy Officer named in the Notice of Privacy Practices. */
  privacyOfficer: {
    name: 'TODO: privacy officer name or title',
    phone: 'TODO: privacy officer phone',
  },
  /** Effective date printed on the Notice of Privacy Practices. */
  privacyNoticeEffectiveDate: 'TODO: effective date',
  /** "Last updated" date shown on the accessibility, rights and website privacy pages. */
  policiesLastUpdated: 'December 9, 2026',
  /** Name of the form service that receives Contact form messages (named in the website privacy policy). */
  formServiceName: 'TODO: form service provider name',

  // ── Crisis resources (shown site-wide; these are real, public numbers) ───
  crisis: {
    lifeline: { label: '988 Suicide & Crisis Lifeline', number: '988' },
    emergency: { label: 'Emergency', number: '911' },
    local: {
      label: 'Prince William County Community Services Emergency Services (24 hours)',
      shortLabel: 'PWC Community Services Emergency Services',
      number: '703-792-4900',
    },
  },

  // ── Online services ─────────────────────────────────────────────────────
  portalUrl: 'TODO: patient portal URL',
  /**
   * Where the Contact form posts (JSON). Use a form backend that will sign a
   * Business Associate Agreement: even a name + phone sent to a mental health
   * clinic shows that a person is seeking care.
   */
  contactFormEndpoint: 'TODO: contact form endpoint (BAA-covered)',
  /**
   * Where the Referral form posts. The referral form collects PHI (client
   * name, date of birth, diagnosis). It stays OFF until this is a
   * HIPAA-compliant endpoint with a signed BAA. Until then the Referral page
   * shows a phone / secure fax panel instead.
   */
  referralFormEndpoint: null as string | null,
  /** Downloadable referral form for faxing. */
  referralFormPdfUrl: 'TODO: referral form PDF',

  // ── Profiles ────────────────────────────────────────────────────────────
  googleBusinessProfileUrl: 'TODO: Google Business Profile URL',
  /** Social profile URLs. Leave empty until real. */
  social: [] as string[],
} as const;

export type Site = typeof site;
