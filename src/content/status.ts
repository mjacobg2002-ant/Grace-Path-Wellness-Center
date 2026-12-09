/**
 * Wording that depends on the status flags in site.ts. Every page uses these
 * helpers so that changing one flag updates the whole site.
 */
import { site, isTodo, known } from './site.ts';

// ── Licensing ────────────────────────────────────────────────────────────────
export const DBHDS_FULL = 'Virginia Department of Behavioral Health and Developmental Services (DBHDS)';

/** Never "Licensed by DBHDS", "DBHDS certified" or "state-licensed" while pending. */
export function licenseSentence(): string {
  return site.licenseStatus === 'licensed'
    ? `Licensed by the ${DBHDS_FULL}.`
    : `${site.shortName} is completing licensure with the ${DBHDS_FULL}.`;
}

/** Footer line: adds the license number once licensed and known. */
export function licenseFooterLine(): string {
  if (site.licenseStatus === 'licensed') {
    return `Licensed by the ${DBHDS_FULL}. License number ${site.licenseNumber}.`;
  }
  return licenseSentence();
}

// ── Coverage ─────────────────────────────────────────────────────────────────
export function medicaidSentence(): string {
  if (site.medicaidStatus === 'enrolled') {
    const plans = site.medicaidPlans.filter((p) => !isTodo(p));
    return plans.length
      ? `We accept Virginia Medicaid (Cardinal Care) and these health plans: ${plans.join(', ')}.`
      : 'We accept Virginia Medicaid (Cardinal Care). Call us to confirm your health plan.';
  }
  return 'We are enrolling with Virginia Medicaid (Cardinal Care) and its health plans. Call us to check where enrollment stands with your plan.';
}

export const MEDICARE_SENTENCE =
  'If you have Medicare, or both Medicare and Medicaid, please call us. Coverage for intensive outpatient care depends on your plan, and we will help you understand your options or connect you with a program that can accept your coverage.';

export const AUTHORIZATION_SENTENCE =
  'Medicaid health plans must approve intensive outpatient care before it starts. This approval is called an authorization. We request it for you.';

export const NO_COMMERCIAL_SENTENCE =
  'We do not accept commercial (employer or marketplace) insurance at this time.';

// ── Contact helpers ──────────────────────────────────────────────────────────
/** tel: href, or undefined when the number is not known yet. */
export function telHref(phone: string): string | undefined {
  if (isTodo(phone)) return undefined;
  const digits = phone.replace(/[^\d+]/g, '');
  if (digits === '988' || digits === '911') return `tel:${digits}`;
  const d = digits.replace(/^\+?1?/, '');
  return d.length === 10 ? `tel:+1${d}` : `tel:${digits}`;
}

export function mailHref(email: string): string | undefined {
  return isTodo(email) ? undefined : `mailto:${email}`;
}

export const addressLine1 = `${site.address.street}, ${site.address.unit}`;
export const addressLine2 = `${site.address.city}, ${site.address.region} ${site.address.postalCode}`;
export const addressOneLine = `${addressLine1}, ${addressLine2}`;

export const mapsQuery = encodeURIComponent(`${site.name}, ${addressOneLine}`);
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addressOneLine)}`;
/** Keyless Google Maps embed by address (no API key, no tracking script on our page). */
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(addressOneLine)}&output=embed`;

// ── URLs ─────────────────────────────────────────────────────────────────────
/** Absolute URL for a site path. Paths never end in "/" except the home page. */
export function absoluteUrl(path: string): string {
  const base = site.siteUrl.replace(/\/+$/, '');
  if (path === '/' || path === '') return `${base}/`;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`.replace(/\/+$/, '');
}

export function serviceAreaSentence(): string {
  const p = site.serviceArea.primary;
  const s = site.serviceArea.secondary;
  return `We serve adults in ${p.slice(0, -1).join(', ')}, and the rest of ${p[p.length - 1]}, as well as nearby communities in ${site.serviceArea.region} such as ${s.slice(0, -1).join(', ')}, and ${s[s.length - 1]}.`;
}

export const portalReady = (): boolean => site.showPatientPortal && !!known(site.portalUrl);
