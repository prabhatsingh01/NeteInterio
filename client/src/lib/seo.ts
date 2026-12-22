import { BRAND } from '../data/brand';
import { faqs } from '../data/content';
import { findProject, projects } from '../data/projects';
import { findService, services, type Faq } from '../data/services';
import { site } from '../data/site';
import type { ImageName } from '../components/Picture';

interface Seo { title: string; description: string; image: ImageName; crumbs?: [string, string][]; schema?: object[]; noindex?: boolean }

const abs = (path: string) => `${site.url}${path === '/' ? '/' : path}`;
const BUSINESS = `${site.url}/#business`;

const business = {
  '@type': ['ProfessionalService', 'Organization'], '@id': BUSINESS, name: site.name, legalName: site.legalName, url: abs('/'),
  logo: abs('/brand/icon-512.png'), image: abs('/images/og/hero.jpg'), description: site.description,
  telephone: site.phone.href.slice(4), email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: site.location, addressCountry: 'IN' }, areaServed: 'Delhi NCR',
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '19:00' },
  sameAs: [site.social.instagram, site.social.facebook],
};
const faqSchema = (items: Faq[]) => ({ '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });

const pages: Record<string, Seo> = {
  '/': {
    title: `${BRAND} | Luxury Interior Designers in Delhi NCR`,
    description: `${BRAND} is an architectural interior design studio in Delhi NCR for luxury homes, offices, modular kitchens and turnkey interiors. Book a consultation.`,
    image: 'hero', schema: [{ '@type': 'WebSite', '@id': `${site.url}/#website`, url: abs('/'), name: site.name, inLanguage: 'en-IN', publisher: { '@id': BUSINESS } }, faqSchema(faqs)],
  },
  '/about': { title: `About the Studio | ${BRAND} Interior Design`, description: `Meet ${BRAND}, a bespoke architectural and interior design studio in Delhi NCR working with timeless materials, thoughtful ergonomics and contextual harmony.`, image: 'services-banner', crumbs: [['About Studio', '/about']] },
  '/services': { title: `Interior Design Services in Delhi NCR | ${BRAND}`, description: 'Residential and commercial interiors, modular kitchens, turnkey contracting, 3D visualization and custom furniture from one Delhi NCR design studio.', image: 'modular-kitchen-6', crumbs: [['Services', '/services']] },
  '/process': { title: `Our Interior Design Process | ${BRAND}`, description: `How a ${BRAND} project runs, from discovery and concept through 3D visualization and material selection to execution and handover.`, image: 'bedroom-5', crumbs: [['Our Process', '/process']] },
  '/projects': { title: `Interior Design Projects & Gallery | ${BRAND}`, description: `Browse ${BRAND} living rooms, bedrooms, modular kitchens, offices, receptions, cafes and restaurants by category.`, image: 'modular-kitchen-6-1', crumbs: [['Projects', '/projects']] },
  '/contact': { title: `Contact ${BRAND} | Book an Interior Consultation`, description: `Tell ${BRAND} about your home, office or kitchen project in Delhi NCR. Send an enquiry, call, email or message the studio on WhatsApp.`, image: 'hero', crumbs: [['Contact Us', '/contact']] },
  '/privacy-policy': { title: `Privacy Policy | ${BRAND}`, description: `What ${BRAND} collects through this website, why it is collected, who handles it and how to ask for it to be corrected or deleted.`, image: 'hero', crumbs: [['Privacy Policy', '/privacy-policy']] },
};

export const allPaths = [...Object.keys(pages), ...services.map((s) => `/services/${s.slug}`), ...projects.map((p) => `/projects/${p.slug}`)];

function seoFor(pathname: string): Seo {
  const path = pathname.replace(/(.)\/+$/, '$1');
  if (pages[path]) return pages[path];
  const [, section, slug] = path.split('/');
  const service = section === 'services' ? findService(slug) : undefined;
  if (service) return {
    title: service.metaTitle, description: service.metaDescription, image: service.image, crumbs: [['Services', '/services'], [service.name, path]],
    schema: [{ '@type': 'Service', name: service.h1, serviceType: service.name, description: service.body, url: abs(path), image: abs(`/images/og/${service.image}.jpg`), provider: { '@id': BUSINESS }, areaServed: 'Delhi NCR' }, faqSchema(service.faqs)],
  };
  const project = section === 'projects' ? findProject(slug) : undefined;
  if (project) {
    const first = `${project.body.split('. ')[0].replace(/\.$/, '')}.`;
    return { title: `${project.title} | ${BRAND}`, description: first.length > 158 ? `${first.slice(0, 155).replace(/\s\S*$/, '')}...` : first, image: project.images[0].name, crumbs: [['Projects', '/projects'], [project.title, path]] };
  }
  return { title: `Page not found | ${BRAND}`, description: 'This page does not exist.', image: 'hero', noindex: true };
}

function jsonLd(seo: Seo) {
  const crumbs = seo.crumbs && { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'] as [string, string], ...seo.crumbs].map(([name, to], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(to) })) };
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [business, ...(crumbs ? [crumbs] : []), ...(seo.schema ?? [])] }).replace(/</g, '\\u003c');
}

type Tag = [name: 'meta' | 'link', attrs: Record<string, string>];
function tags(pathname: string): Tag[] {
  const seo = seoFor(pathname);
  const url = abs(pathname);
  const image = abs(`/images/og/${seo.image}.jpg`);
  return [
    ['meta', { name: 'description', content: seo.description }],
    ['meta', { name: 'robots', content: seo.noindex ? 'noindex' : 'index, follow, max-image-preview:large' }],
    ...(seo.noindex ? [] : [['link', { rel: 'canonical', href: url }] as Tag]),
    ['meta', { property: 'og:type', content: 'website' }], ['meta', { property: 'og:site_name', content: site.name }], ['meta', { property: 'og:locale', content: 'en_IN' }],
    ['meta', { property: 'og:title', content: seo.title }], ['meta', { property: 'og:description', content: seo.description }], ['meta', { property: 'og:url', content: url }],
    ['meta', { property: 'og:image', content: image }], ['meta', { property: 'og:image:width', content: '1200' }], ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }], ['meta', { name: 'twitter:title', content: seo.title }], ['meta', { name: 'twitter:description', content: seo.description }], ['meta', { name: 'twitter:image', content: image }],
  ];
}

const escape = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Head markup for the prerendered HTML. */
export function headTags(pathname: string) {
  const seo = seoFor(pathname);
  return [`<title>${escape(seo.title)}</title>`, ...tags(pathname).map(([n, a]) => `<${n} data-seo ${Object.entries(a).map(([k, v]) => `${k}="${escape(v)}"`).join(' ')}>`),
    `<script type="application/ld+json" data-seo>${jsonLd(seo)}</script>`].join('\n    ');
}

/** Swaps the head over when a visitor moves between pages without a reload. */
export function applySeo(pathname: string) {
  const seo = seoFor(pathname);
  document.title = seo.title;
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
  for (const [name, attrs] of tags(pathname)) {
    const el = document.createElement(name);
    el.dataset.seo = '';
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    document.head.append(el);
  }
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.dataset.seo = '';
  script.textContent = jsonLd(seo);
  document.head.append(script);
}
