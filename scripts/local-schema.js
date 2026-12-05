// Yerel SEO için tek LocalBusiness şeması. Bolu sayfası ve /bolu/* sayfaları
// aynı @id ile bunu kullanır; böylece arama motorları tek bir işletme görür.
// Tüm değerler content/business.js'ten gelir (NAP tek kaynaktan).
const business = require('../content/business');
const { districts } = require('../content/bolu-hizmetleri');

const SITE_URL = business.url;
// Google Haritalar'daki işletme pininin koordinatı (business.mapsUrl ile aynı kayıt).
const GEO = { latitude: 40.730565, longitude: 31.6042167 };

function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${SITE_URL}/#organization`,
    name: business.name,
    url: business.url,
    logo: business.logo,
    image: business.logoFull,
    telephone: business.telephone,
    email: business.email,
    priceRange: '₺₺',
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.streetAddress,
      addressLocality: business.address.addressLocality,
      addressRegion: business.address.addressRegion,
      postalCode: business.address.postalCode,
      addressCountry: business.address.addressCountry
    },
    geo: { '@type': 'GeoCoordinates', ...GEO },
    hasMap: business.mapsUrl,
    openingHoursSpecification: business.openingHours.schema,
    areaServed: [
      ...districts.map((d) => ({ '@type': 'City', name: d === 'Bolu Merkez' ? 'Bolu' : `${d}, Bolu` })),
      { '@type': 'Country', name: 'Türkiye' }
    ],
    sameAs: business.sameAs
  };
}

module.exports = { localBusinessSchema, GEO };
