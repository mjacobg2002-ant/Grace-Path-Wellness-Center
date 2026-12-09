/**
 * Builds every <head> tag for a route from the route table + site config:
 * title, description, canonical, robots, Open Graph, Twitter, and JSON-LD.
 * React Router replaces (does not merge) parent meta, so each route returns
 * the full set, including the site-wide Organization and WebSite schema.
 */
import type { MetaDescriptor } from 'react-router';
import { site } from '../../content/site.ts';
import { absoluteUrl } from '../../content/status.ts';
import { notFoundRoute, routeByPath } from '../../content/routes.ts';
import { breadcrumbs, organization, website, type JsonLd } from './jsonld';

export function pageMeta(path: string, extraJsonLd: (JsonLd | null)[] = []): MetaDescriptor[] {
  const isNotFound = path === notFoundRoute.path;
  const r = isNotFound ? { ...notFoundRoute, index: false } : routeByPath(path);
  if (!r) throw new Error(`No route entry for ${path} in src/content/routes.ts`);
  const url = absoluteUrl(path);
  const image = absoluteUrl('/og-default.jpg');

  const tags: MetaDescriptor[] = [
    { title: r.title },
    { name: 'description', content: r.description },
    { name: 'robots', content: r.index ? 'index, follow, max-image-preview:large' : 'noindex, follow' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: site.name },
    { property: 'og:locale', content: 'en_US' },
    { property: 'og:title', content: r.title },
    { property: 'og:description', content: r.description },
    { property: 'og:image', content: image },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: `${site.name} — adult mental health intensive outpatient program in ${site.address.city}, ${site.address.regionName}` },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: r.title },
    { name: 'twitter:description', content: r.description },
    { name: 'twitter:image', content: image },
  ];
  if (!isNotFound) {
    tags.push({ tagName: 'link', rel: 'canonical', href: url }, { property: 'og:url', content: url });
  }
  const schema = [organization(), website(), isNotFound ? null : breadcrumbs(path), ...extraJsonLd].filter(Boolean) as JsonLd[];
  for (const s of schema) tags.push({ 'script:ld+json': s as Record<string, unknown> });
  return tags;
}
