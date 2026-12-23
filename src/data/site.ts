// Business details from the decisions log (19 Dec 2026).
export const site = {
  name: 'One Property Hua Hin',
  url: 'https://www.onepropertyhuahin.com',
  legalName: 'Hua Hin Property Solutions Co., Ltd.',
  companyNumber: '0775559000811',
  phone: '+66 90 405 9016',
  phoneHref: 'tel:+66904059016',
  email: 'sales@onepropertyhuahin.com',
  whatsapp: 'https://api.whatsapp.com/send/?phone=66904059016&text=Hello+One+Property+Hua+Hin',
  line: 'https://line.me/ti/p/~leephillips',
  // Our Google reviews: the same link as the current site, without its tracking codes.
  googleReviews: 'https://www.google.com/search?q=Property+Solutions+Hua+Hin+Reviews&si=AMgyJEuzsz2NflaaWzrzdpjxXXRaJ2hfdMsbe_mSWso6src8s9GJyROC3MJiI073LlHOQmb3zMcajFIhyZY6pqYNGuamEqwb3uezcff874yGLmvVIS37A2TJfYg54ndI-QlYt0BnyI47nV7wo6zIMntGSurALSMfOw%3D%3D',
  address: {
    street: '645/22 Moo.1',
    locality: 'Thap Thai, Hua Hin District',
    region: 'Prachuap Khiri Khan',
    postcode: '77110',
    country: 'Thailand',
  },
  geo: { lat: 12.5590823, lng: 99.9051609 },
  hours: [
    { days: 'Monday to Saturday', open: '08:00', close: '20:00', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] },
    { days: 'Sunday', open: '09:00', close: '15:00', dayOfWeek: ['Sunday'] },
  ],
  social: {
    facebook: 'https://www.facebook.com/onepropertyhuahin/',
    youtube: '', // channel to be created
    instagram: '', // account to be created
    linkedin: '', // account to be created
  },
};

// Business schema for the homepage, About and Contact pages. The ids tie Lee and the business together.
export const businessId = `${site.url}/#business`;
export const leeId = `${site.url}/about-lee-phillips/#lee-phillips`;
export const agentSchema = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  '@id': businessId,
  name: site.name,
  legalName: site.legalName,
  url: site.url + '/',
  telephone: site.phone,
  email: site.email,
  foundingDate: '2009',
  founder: { '@type': 'Person', '@id': leeId, name: 'Lee Phillips', url: `${site.url}/about-lee-phillips/` },
  address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: 'Hua Hin', addressRegion: site.address.region, postalCode: site.address.postcode, addressCountry: 'TH' },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  openingHoursSpecification: site.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.dayOfWeek, opens: h.open, closes: h.close })),
  sameAs: [site.social.facebook].filter(Boolean),
};

// Menu order (decisions log, 19 Dec 2026).
export const menu = [
  { label: 'Buy', href: '/for-sale/' },
  { label: 'Rent', href: '/for-rent/' },
  { label: 'Areas', href: '/areas/' },
  { label: 'Developments', href: '/developments/' },
  { label: 'Guides', href: '/guides/' },
  { label: 'Sell', href: '/sell-a-property/' },
  { label: 'About', href: '/about-us/' },
  { label: 'Contact', href: '/contact-us/' },
];

// Currencies in the header and footer pickers (prices are stored in THB).
export const currencies = ['THB', 'USD', 'GBP', 'EUR', 'AUD', 'CHF', 'NOK', 'SEK', 'CNY', 'SGD'];
