/**
 * JSON-LD structured data, generated only from src/content/site.ts.
 *
 * Rules (checked by scripts/validate-jsonld.mjs):
 *  - Never output aggregateRating, review, or any licensing / accreditation
 *    property that is not true.
 *  - Optional facts (geo, telephone, hours, sameAs, payment) are omitted while
 *    they are TODO, so structured data never contains a placeholder.
 */
import type {
  BreadcrumbList,
  FAQPage,
  MedicalClinic,
  MedicalWebPage,
  Organization,
  Question,
  Thing,
  WebSite,
  WithContext,
} from 'schema-dts';
import { site, known, isTodo } from '../../content/site.ts';
import { absoluteUrl } from '../../content/status.ts';
import { routeByPath } from '../../content/routes.ts';

export type JsonLd = WithContext<Thing> | Record<string, unknown>;

const ORG_ID = () => `${absoluteUrl('/')}#organization`;
const CLINIC_ID = () => `${absoluteUrl('/')}#clinic`;
const SITE_ID = () => `${absoluteUrl('/')}#website`;
const PROGRAM_ID = () => `${absoluteUrl('/iop')}#program`;

const sameAs = (): string[] => [known(site.googleBusinessProfileUrl), ...site.social].filter((v): v is string => !!v && !isTodo(v));

export function organization(): WithContext<Organization> {
  const phone = known(site.phone);
  const org: WithContext<Organization> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID(),
    name: site.name,
    legalName: site.legalName,
    url: absoluteUrl('/'),
    logo: absoluteUrl(site.logo.src),
  };
  if (phone) org.contactPoint = { '@type': 'ContactPoint', telephone: phone, contactType: 'admissions', areaServed: 'US-VA', availableLanguage: 'English' };
  const s = sameAs();
  if (s.length) org.sameAs = s;
  return org;
}

export function website(): WithContext<WebSite> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID(),
    name: site.name,
    url: absoluteUrl('/'),
    publisher: { '@id': ORG_ID() },
    inLanguage: 'en-US',
  };
}

function programService() {
  return {
    '@type': 'MedicalTherapy',
    '@id': PROGRAM_ID(),
    name: site.program.name,
    description: `Center-based intensive outpatient program for adults ${site.program.ageMinimum} and older: group therapy, individual therapy, skills groups, and psychiatric evaluation and medication management, ${site.program.daysPerWeek} days a week for ${site.program.hoursPerDay} a day.`,
    url: absoluteUrl('/iop'),
    relevantSpecialty: 'Psychiatric',
  };
}

export function medicalClinic(): WithContext<MedicalClinic> {
  const lat = known(site.geo.latitude);
  const lng = known(site.geo.longitude);
  const phone = known(site.phone);
  const clinic: WithContext<MedicalClinic> = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': CLINIC_ID(),
    name: site.name,
    url: absoluteUrl('/'),
    image: absoluteUrl('/og-default.jpg'),
    logo: absoluteUrl(site.logo.src),
    parentOrganization: { '@id': ORG_ID() },
    description: site.tagline,
    medicalSpecialty: 'Psychiatric',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${site.address.street}, ${site.address.unit}`,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: [...site.serviceArea.primary, ...site.serviceArea.secondary].map((name) =>
      /County/i.test(name)
        ? { '@type': 'AdministrativeArea' as const, name: `${name.replace(/^southern /, 'Southern ')}, Virginia` }
        : { '@type': 'City' as const, name: `${name}, Virginia` },
    ),
    availableService: programService() as never,
  };
  if (phone) clinic.telephone = phone;
  if (lat && lng) clinic.geo = { '@type': 'GeoCoordinates', latitude: Number(lat), longitude: Number(lng) };
  if (site.openingHoursSpecification.length) {
    clinic.openingHoursSpecification = site.openingHoursSpecification.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days as never,
      opens: h.opens,
      closes: h.closes,
    }));
  }
  // Payment / network data only once Medicaid enrollment is real.
  if (site.medicaidStatus === 'enrolled') {
    clinic.paymentAccepted = 'Virginia Medicaid (Cardinal Care)';
    const plans = site.medicaidPlans.filter((p) => !isTodo(p));
    if (plans.length) clinic.healthPlanNetworkId = plans.join(', ') as never;
  }
  const s = sameAs();
  if (s.length) clinic.sameAs = s;
  return clinic;
}

export function iopPage(): WithContext<MedicalWebPage> {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    url: absoluteUrl('/iop'),
    name: routeByPath('/iop')!.title,
    description: routeByPath('/iop')!.description,
    isPartOf: { '@id': SITE_ID() },
    about: programService() as never,
    audience: {
      '@type': 'PeopleAudience',
      suggestedMinAge: site.program.ageMinimum,
      audienceType: 'Adults',
    },
    medicalAudience: { '@type': 'MedicalAudience', audienceType: 'Patient' } as never,
    publisher: { '@id': ORG_ID() },
  };
}

export function faqPage(items: { q: string; a: string }[]): WithContext<FAQPage> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: absoluteUrl('/faq'),
    mainEntity: items.map(
      (i): Question => ({
        '@type': 'Question',
        name: i.q,
        acceptedAnswer: { '@type': 'Answer', text: i.a },
      }),
    ),
  };
}

export function breadcrumbs(path: string): WithContext<BreadcrumbList> | null {
  if (path === '/') return null;
  const r = routeByPath(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: r?.label ?? 'Page', item: absoluteUrl(path) },
    ],
  };
}
