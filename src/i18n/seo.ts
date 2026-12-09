/** Datos estructurados (schema.org) para buscadores: solo hechos del curriculum. */
import { content, routes, site, type Lang, type PageKey } from './content';

const languages = ['it', 'es', 'en', 'fr'];

export function structuredData(lang: Lang, page: PageKey, base?: URL) {
  const t = content[lang];
  const url = (path: string) => (base ? new URL(path, base).href : undefined);
  const id = (name: string) => `${url(routes[lang].home) ?? '/'}#${name}`;
  const phone = (tel: { href: string }) => tel.href.replace('tel:', '');

  const studio = {
    '@type': 'ProfessionalService',
    '@id': id('studio'),
    name: `${site.name} — Perito Antiquario`,
    description: t.meta.home.description,
    url: url(routes[lang].home),
    image: url('/og.jpg'),
    telephone: phone(site.landline),
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address[0],
      postalCode: '00152',
      addressLocality: 'Roma',
      addressRegion: 'RM',
      addressCountry: 'IT',
    },
    areaServed: { '@type': 'City', name: 'Roma' },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: phone(site.mobile),
      email: site.email,
      availableLanguage: languages,
    },
    employee: { '@id': id('julio') },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.nav.find((n) => n.page === 'services')?.label,
      itemListElement: t.services.items.map((item) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: item.title, description: item.text },
      })),
    },
  };

  const person = {
    '@type': 'Person',
    '@id': id('julio'),
    name: site.name,
    jobTitle: 'Perito antiquario',
    url: url(routes[lang].about),
    image: url('/opere/Julio1.webp'),
    worksFor: { '@id': id('studio') },
    knowsLanguage: languages,
    knowsAbout: t.services.fields,
    sameAs: site.social.some((s) => s.href) ? site.social.filter((s) => s.href).map((s) => s.href) : undefined,
  };

  const breadcrumbs =
    base && page !== 'home'
      ? {
          '@type': 'BreadcrumbList',
          itemListElement: (['home', page] as PageKey[]).map((key, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: t.nav.find((n) => n.page === key)?.label,
            item: url(routes[lang][key]),
          })),
        }
      : undefined;

  return {
    '@context': 'https://schema.org',
    '@graph': [studio, person, breadcrumbs].filter(Boolean),
  };
}
