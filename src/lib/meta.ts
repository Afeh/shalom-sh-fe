import { NOT_FOUND_META, PAGES, type PageKey, type PageMeta } from '../content/pages';
import { site } from '../content/site';

export const DEFAULT_OG_IMAGE = '/assets/og-image.jpg';
export const FOUNDER_OG_IMAGE = '/assets/og-founder.jpg';

export function absoluteUrl(path: string): string {
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`;
}

export type ResolvedMeta = {
  title: string;
  description: string;
  path: string;
  canonical: string;
  image: string;
  robots?: string;
  jsonLd?: Record<string, unknown>;
};

export function normalisePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

function metaForPath(path: string): PageMeta {
  if (path === PAGES.home.path) return PAGES.home;
  if (path === PAGES.about.path) return PAGES.about;
  if (path === PAGES.founder.path) return PAGES.founder;
  if (path === PAGES.services.path) return PAGES.services;
  return { ...NOT_FOUND_META, path };
}

function hospitalJsonLd(): Record<string, unknown> {
  const hospitalId = `${site.url}/#hospital`;
  const emergencyId = `${site.url}/#emergency`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Hospital',
        '@id': hospitalId,
        name: site.name,
        url: `${site.url}/`,
        foundingDate: '2024-01',
        founder: { '@id': `${site.url}/founder#person` },
        parentOrganization: {
          '@type': 'NGO',
          name: 'Shalom Evangelical Healthcare Outreach',
        },
        telephone: site.phones.map((phone) => phone.tel),
        email: site.email,
        department: { '@id': emergencyId },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'No 71, Tola-Adeniyi Bus Stop, Oke-Agbara, Bodija-Ashi Road',
          addressLocality: 'Ibadan',
          addressRegion: 'Oyo State',
          addressCountry: 'NG',
        },
      },
      {
        '@type': 'EmergencyService',
        '@id': emergencyId,
        name: '24-hour emergency services',
        parentOrganization: { '@id': hospitalId },
        telephone: site.phones.map((phone) => phone.tel),
        openingHours: 'Mo-Su 00:00-23:59',
      },
    ],
  };
}

function founderJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${site.url}/founder#person`,
    name: 'Timothy Olugbenga Odebode',
    honorificPrefix: 'Prof.',
    jobTitle: 'Founder and Medical Director',
    worksFor: { '@id': `${site.url}/#hospital` },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Obafemi Awolowo University' },
    url: `${site.url}/founder`,
  };
}

function jsonLdFor(key: PageKey | 'not-found'): Record<string, unknown> | undefined {
  if (key === 'home') return hospitalJsonLd();
  if (key === 'founder') return founderJsonLd();
  return undefined;
}

export function resolveMeta(pathname: string): ResolvedMeta {
  const path = normalisePath(pathname);
  const meta = metaForPath(path);
  const isFounder = meta.key === 'founder';

  return {
    title: meta.title,
    description: meta.description,
    path: meta.path,
    canonical: absoluteUrl(meta.path),
    image: absoluteUrl(isFounder ? FOUNDER_OG_IMAGE : DEFAULT_OG_IMAGE),
    robots: meta.key === 'not-found' ? 'noindex' : undefined,
    jsonLd: jsonLdFor(meta.key),
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Head tags for a route, used at build time to prerender real HTML. */
export function renderMetaHtml(pathname: string): string {
  const meta = resolveMeta(pathname);
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
    meta.robots ? `<meta name="robots" content="${escapeHtml(meta.robots)}" />` : '',
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${escapeHtml(site.name)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(meta.image)}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:locale" content="en_NG" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(meta.image)}" />`,
  ].filter(Boolean);

  if (meta.jsonLd) {
    const json = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json" id="page-jsonld">${json}</script>`);
  }

  return tags.join('\n    ');
}
