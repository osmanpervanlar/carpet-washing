// Google ve yapay zekâ arama motorları için yapısal veri (JSON-LD). Bilgiler siteConfig.js'ten gelir.
import { site, services, faqs } from './siteConfig.js';

export function buildSchema() {
  const id = `${site.url}/#isletme`;
  const business = {
    '@type': ['LocalBusiness', 'DryCleaningOrLaundry'],
    '@id': id,
    name: site.name,
    alternateName: site.shortName,
    description:
      'Çerkezköy merkezli halı yıkama fabrikası. Halı, koltuk, perde, stor perde, yorgan, battaniye ve yatak yıkama; ücretsiz adresten alım ve teslim.',
    url: `${site.url}/`,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/og-image.jpg`,
    telephone: site.phone,
    ...(site.email && { email: site.email }),
    priceRange: '₺₺',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.district,
      addressRegion: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapsUrl,
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: site.hoursSchemaDays, opens: site.hours.open, closes: site.hours.close },
    ],
    areaServed: site.serviceAreas.map((name) => ({ '@type': 'Place', name: `${name}, ${site.address.city}` })),
    sameAs: Object.values(site.social).filter(Boolean),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Yıkama hizmetleri',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.text, url: `${site.url}/#${s.slug}` },
      })),
    },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      business,
      { '@type': 'WebSite', '@id': `${site.url}/#site`, url: `${site.url}/`, name: site.name, inLanguage: 'tr-TR', publisher: { '@id': id } },
      {
        '@type': 'FAQPage',
        '@id': `${site.url}/#sss`,
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
}
