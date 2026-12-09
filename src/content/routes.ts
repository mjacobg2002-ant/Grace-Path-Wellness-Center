/**
 * One table for every public route. The router (src/app/routes.ts), page
 * metadata, breadcrumbs, sitemap.xml, robots.txt, llms.txt, the prerender
 * list and the analytics exclusion list are all generated from it.
 *
 * Titles must be ≤ 60 characters and descriptions ≤ 155 characters
 * (enforced by scripts/check-output.mjs).
 */
import { site } from './site.ts';
import { addressOneLine } from './status.ts';

export interface PageRoute {
  path: string;
  /** Route module, relative to src/app. */
  file: string;
  title: string;
  description: string;
  /** Short name for breadcrumbs and nav. */
  label: string;
  /** false → <meta name="robots" content="noindex">, excluded from sitemap. */
  index: boolean;
  /** true → analytics never loads on this page (forms / sensitive pages). */
  noAnalytics?: boolean;
  /** Only routed in `react-router dev`, never in production builds. */
  devOnly?: boolean;
  /** Not prerendered as its own page (redirect stubs). */
  redirectTo?: string;
}

export const pageRoutes: PageRoute[] = [
  {
    path: '/',
    file: 'routes/home.tsx',
    title: 'Adult Mental Health IOP in Woodbridge, VA | Grace Path',
    description:
      'Adult mental health intensive outpatient program (IOP) in Woodbridge, VA. Group and individual therapy and psychiatric care, 3 days a week.',
    label: 'Home',
    index: true,
  },
  {
    path: '/iop',
    file: 'routes/iop.tsx',
    title: 'Intensive Outpatient Program (IOP) for Adults | Grace Path',
    description:
      'What our adult mental health IOP includes, the weekly schedule, who it is for and who it is not for. In person in Woodbridge, Virginia.',
    label: 'Intensive Outpatient Program',
    index: true,
  },
  {
    path: '/admissions',
    file: 'routes/admissions.tsx',
    title: 'Admissions & Medicaid Coverage | Grace Path Wellness Center',
    description:
      'How to start our adult mental health IOP: screening call, intake assessment, psychiatric evaluation, and Virginia Medicaid (Cardinal Care) coverage.',
    label: 'Admissions',
    index: true,
    noAnalytics: true,
  },
  {
    path: '/referral',
    file: 'routes/referral.tsx',
    title: 'Refer a Client to Our Adult IOP | Grace Path',
    description:
      'For hospitals, Community Services Boards, therapists and primary care: how to refer an adult to our mental health IOP in Woodbridge, VA.',
    label: 'Referrals',
    index: true,
    noAnalytics: true,
  },
  {
    path: '/about',
    file: 'routes/about.tsx',
    title: 'About Grace Path Wellness Center | Woodbridge, VA',
    description:
      'Grace Path Wellness Center is an adult mental health intensive outpatient program in Woodbridge, VA. Learn about our team and our approach.',
    label: 'About',
    index: true,
  },
  {
    path: '/faq',
    file: 'routes/faq.tsx',
    title: 'Mental Health IOP FAQ | Grace Path Wellness Center',
    description:
      'Answers about intensive outpatient programs: hours per week, Medicaid and Medicare, referrals, the first visit, psychiatric care, and crisis help.',
    label: 'FAQ',
    index: true,
  },
  {
    path: '/contact',
    file: 'routes/contact.tsx',
    title: 'Contact & Directions | Grace Path, Woodbridge VA',
    description: `Contact Grace Path Wellness Center at ${addressOneLine} (Glendale Plaza). Directions, parking and a map.`,
    label: 'Contact',
    index: true,
    noAnalytics: true,
  },
  {
    path: '/privacy-notice',
    file: 'routes/privacy-notice.tsx',
    title: 'Notice of Privacy Practices | Grace Path Wellness Center',
    description:
      'How Grace Path Wellness Center may use and share your health information, your rights under HIPAA and Virginia law, and how to file a complaint.',
    label: 'Notice of Privacy Practices',
    index: true,
  },
  {
    path: '/nondiscrimination',
    file: 'routes/nondiscrimination.tsx',
    title: 'Nondiscrimination & Language Help | Grace Path',
    description:
      'Our notice of nondiscrimination, free language assistance and free aids for people with disabilities, and how to file a grievance.',
    label: 'Nondiscrimination & Language Help',
    index: true,
  },
  {
    path: '/accessibility',
    file: 'routes/accessibility.tsx',
    title: 'Accessibility Statement | Grace Path Wellness Center',
    description:
      'Our commitment to an accessible website (WCAG 2.1 AA) and how to tell us about a barrier on this site or at our clinic.',
    label: 'Accessibility',
    index: true,
  },
  {
    path: '/rights',
    file: 'routes/rights.tsx',
    title: 'Your Rights as a Client | Grace Path Wellness Center',
    description:
      'A plain-language summary of your rights under the Virginia DBHDS human rights regulations and how to raise a concern with us.',
    label: 'Your Rights',
    index: true,
  },
  {
    path: '/website-privacy',
    file: 'routes/website-privacy.tsx',
    title: 'Website Privacy Policy | Grace Path Wellness Center',
    description:
      'What this website collects, how we use it, cookies and analytics, and how to contact us. We never sell or advertise with what you type.',
    label: 'Website Privacy',
    index: true,
  },
  {
    path: '/portal',
    file: 'routes/portal.tsx',
    title: 'Client Portal | Grace Path Wellness Center',
    description: 'Client portal access is provided at intake.',
    label: 'Client Portal',
    index: false,
    noAnalytics: true,
  },
  {
    path: '/outpatient',
    file: 'routes/outpatient.tsx',
    title: 'Outpatient Mental Health Services | Grace Path',
    description: 'Outpatient mental health therapy for adults in Woodbridge, Virginia.',
    label: 'Outpatient Services',
    index: site.showOutpatientPage,
    redirectTo: site.showOutpatientPage ? undefined : '/iop',
  },
  {
    path: '/style-guide',
    file: 'routes/style-guide.tsx',
    title: 'Style Guide | Grace Path Wellness Center',
    description: 'Internal design reference.',
    label: 'Style Guide',
    index: false,
    devOnly: true,
    noAnalytics: true,
  },
];

/** The 404 page is prerendered to /404 and copied to 404.html after the build. */
export const notFoundRoute = {
  path: '/404',
  title: 'Page Not Found | Grace Path Wellness Center',
  description: 'The page you were looking for could not be found.',
};

export const routeByPath = (path: string): PageRoute | undefined =>
  pageRoutes.find((r) => r.path === (path.replace(/\/+$/, '') || '/'));

/** Routes that produce their own HTML file in production. */
export const prerenderPaths = (): string[] => [
  ...pageRoutes.filter((r) => !r.devOnly && !r.redirectTo).map((r) => r.path),
  notFoundRoute.path,
];

/** Routes that belong in sitemap.xml. */
export const sitemapRoutes = (): PageRoute[] =>
  pageRoutes.filter((r) => r.index && !r.devOnly && !r.redirectTo);

/** Server-side 301s (written to vercel.json by scripts/postbuild.mjs check). */
export const redirects = (): { source: string; destination: string }[] =>
  pageRoutes.filter((r) => r.redirectTo).map((r) => ({ source: r.path, destination: r.redirectTo! }));
