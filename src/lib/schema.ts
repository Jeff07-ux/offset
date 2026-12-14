import { SITE, whatsappIsPlaceholder } from '../data/site';

// Structured data (schema.org JSON-LD) shared across pages.

const base = () => SITE.url.replace(/\/$/, '');
const abs = (p: string) => `${base()}${p.endsWith('/') ? p : `${p}/`}`;

const address = {
  '@type': 'PostalAddress',
  addressLocality: SITE.city,
  addressCountry: SITE.countryCode,
  ...(SITE.streetAddress ? { streetAddress: SITE.streetAddress } : {}),
};

/** The studio as a local business. Used on the home pages, about and contact. */
export const businessSchema = (description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${base()}/#business`,
  name: SITE.name,
  description,
  url: abs('/'),
  logo: `${base()}/media/offset-logo.svg`,
  image: `${base()}${SITE.ogImage}`,
  address,
  areaServed: [
    { '@type': 'City', name: 'Marrakech' },
    { '@type': 'Country', name: 'Morocco' },
  ],
  knowsLanguage: ['en', 'fr'],
  ...(whatsappIsPlaceholder ? {} : { telephone: `+${SITE.whatsapp}` }),
  ...(SITE.social.length ? { sameAs: SITE.social.map((s) => s.url) } : {}),
});

export const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${base()}/#website`,
  name: SITE.name,
  url: abs('/'),
  inLanguage: ['en', 'fr'],
  publisher: { '@id': `${base()}/#business` },
});

/** Breadcrumb trail: pairs of [name, root-relative path]. */
export const breadcrumbSchema = (items: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

export const faqSchema = (faq: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const serviceSchema = (s: { name: string; description: string; path: string; area?: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.name,
  description: s.description,
  serviceType: s.name,
  url: abs(s.path),
  areaServed: s.area ? { '@type': 'City', name: s.area } : [{ '@type': 'City', name: 'Marrakech' }, { '@type': 'Country', name: 'Morocco' }],
  provider: { '@type': 'ProfessionalService', '@id': `${base()}/#business`, name: SITE.name, address },
});
