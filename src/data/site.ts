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
  address: {
    street: '645/22 Moo.1',
    locality: 'Thap Thai, Hua Hin District',
    region: 'Prachuap Khiri Khan',
    postcode: '77110',
    country: 'Thailand',
  },
  social: {
    facebook: 'https://www.facebook.com/onepropertyhuahin/',
    youtube: '', // channel to be created
    instagram: '', // account to be created
    linkedin: '', // account to be created
  },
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
