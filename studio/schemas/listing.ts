import { defineType, defineField } from 'sanity';

const features = [
  'Private pool', 'Sea view', 'Mountain view', 'Beachfront', 'Golf course', 'Pet-friendly', 'Parking',
  'Penthouse', 'Gated community (Moo Baan)', 'Branded residence', 'Garden', 'Sala', 'Air conditioning', 'Security',
];
const isRent = ({ document }: any) => document?.deal !== 'rent';
const isLand = ({ document }: any) => document?.propertyType === 'land';
// Living and land area must be filled in for villas and townhouses (Lee, 20 Dec 2026).
const requiredForHouses = (r: any) => r.custom((v: number | undefined, ctx: any) =>
  ['villas', 'townhouses'].includes(ctx.document?.propertyType) && !v ? 'Required for villas and townhouses' : true);

// Listing fields from the decisions log (11 to 19 Dec 2026).
// The "Private" group is stored here but the website never asks for it.
export const listing = defineType({
  name: 'listing',
  title: 'Listing',
  type: 'document',
  groups: [
    { name: 'basics', title: 'Basics', default: true },
    { name: 'details', title: 'Details' },
    { name: 'location', title: 'Location' },
    { name: 'media', title: 'Description and photos' },
    { name: 'rental', title: 'Rental terms' },
    { name: 'seo', title: 'SEO' },
    { name: 'private', title: 'Private (never on the website)' },
  ],
  fields: [
    defineField({ name: 'title', type: 'string', group: 'basics', description: 'Say the type, bedrooms and area, e.g. "3 Bed Pool Villa in Hin Lek Fai".', validation: (r) => r.required().min(15) }),
    defineField({ name: 'refId', title: 'Listing reference', type: 'string', group: 'basics', description: 'Format OP-0001 (to confirm). Becomes the end of the web address.', validation: (r) => r.required().regex(/^OP-\d{4}$/, { name: 'OP-0000' }) }),
    defineField({ name: 'slug', title: 'Web address', type: 'slug', group: 'basics', options: { source: 'title', maxLength: 80 }, description: 'Made from the title. The reference is added after it automatically. Do not change it once the listing is live.', validation: (r) => r.required() }),
    defineField({ name: 'deal', title: 'Listing type', type: 'string', group: 'basics', options: { list: [{ title: 'For sale', value: 'sale' }, { title: 'For rent (long-term)', value: 'rent' }], layout: 'radio', direction: 'horizontal' }, initialValue: 'sale', validation: (r) => r.required() }),
    defineField({ name: 'status', type: 'string', group: 'basics', options: { list: [
      { title: 'Available', value: 'available' }, { title: 'Reserved', value: 'reserved' }, { title: 'Under offer', value: 'under-offer' },
      { title: 'Sold', value: 'sold' }, { title: 'Let', value: 'let' }, { title: 'Withdrawn', value: 'withdrawn' },
    ] }, initialValue: 'available', validation: (r) => r.required() }),
    defineField({ name: 'propertyType', title: 'Property type', type: 'string', group: 'basics', options: { list: [
      { title: 'House or villa', value: 'villas' }, { title: 'Condo or apartment', value: 'condos' },
      { title: 'Townhouse', value: 'townhouses' }, { title: 'Land', value: 'land' },
    ] }, validation: (r) => r.required() }),
    defineField({ name: 'featured', title: 'Featured on homepage', type: 'boolean', group: 'basics', initialValue: false }),
    defineField({ name: 'newDevelopment', title: 'New development', type: 'boolean', group: 'basics', initialValue: false }),
    defineField({ name: 'exclusive', title: 'Exclusive listing', type: 'boolean', group: 'basics', initialValue: false }),
    defineField({ name: 'price', title: 'Price (THB)', type: 'number', group: 'basics', description: 'For rentals: monthly rent in THB.', validation: (r) => r.required().positive() }),
    defineField({ name: 'previousPrice', title: 'Previous price (THB)', type: 'number', group: 'basics', description: 'Fill in to show "Reduced".' }),
    defineField({ name: 'priceNote', title: 'Price note', type: 'string', group: 'basics', options: { list: ['Negotiable', 'From price', 'Price on request'] } }),
    defineField({ name: 'listedDate', title: 'Date listed', type: 'date', group: 'basics', initialValue: () => new Date().toISOString().slice(0, 10) }),

    defineField({ name: 'livingArea', title: 'Living area (sqm)', type: 'number', group: 'details', hidden: isLand, validation: requiredForHouses }),
    defineField({ name: 'landArea', title: 'Land area (sqm)', type: 'number', group: 'details', description: 'Rai, ngan and wah are worked out automatically (1 rai = 1,600 sqm).', validation: requiredForHouses }),
    defineField({ name: 'bedrooms', type: 'number', group: 'details', description: '0 for a studio.', hidden: isLand }),
    defineField({ name: 'bathrooms', type: 'number', group: 'details', hidden: isLand }),
    defineField({ name: 'floors', type: 'number', group: 'details', hidden: isLand }),
    defineField({ name: 'parking', title: 'Parking spaces', type: 'number', group: 'details', hidden: isLand }),
    defineField({ name: 'yearBuilt', title: 'Year built or completion year', type: 'number', group: 'details', hidden: isLand }),
    defineField({ name: 'completionStatus', title: 'Completion status', type: 'string', group: 'details', options: { list: ['Completed', 'Under construction', 'Off-plan'] }, hidden: isLand }),
    defineField({ name: 'furnished', type: 'string', group: 'details', options: { list: ['Unfurnished', 'Part furnished', 'Fully furnished'] }, hidden: isLand }),
    defineField({ name: 'features', type: 'array', group: 'details', of: [{ type: 'string' }], options: { list: features, layout: 'grid' } }),
    defineField({ name: 'condoFloor', title: 'Condo floor', type: 'number', group: 'details', hidden: ({ document }) => document?.propertyType !== 'condos' }),
    defineField({ name: 'titleDeed', title: 'Title deed', type: 'string', group: 'details', options: { list: ['Chanote', 'Nor Sor 3 Gor', 'Nor Sor 3', 'Other'] } }),
    defineField({ name: 'holdType', title: 'Hold type', type: 'string', group: 'details', options: { list: ['Freehold', 'Leasehold'], layout: 'radio', direction: 'horizontal' } }),
    defineField({ name: 'ownershipStructure', title: 'Ownership structure', type: 'string', group: 'details', options: { list: ['Foreign quota', 'Local quota', 'Local and foreign quota', 'Local company', 'Overseas company', 'Other'] } }),

    defineField({ name: 'area', type: 'reference', to: [{ type: 'area' }], group: 'location', validation: (r) => r.required() }),
    defineField({ name: 'development', title: 'Development or project', type: 'reference', to: [{ type: 'development' }], group: 'location', description: 'Choose the project if this home is in one. The home then shows on the project page by itself.' }),
    defineField({ name: 'unitType', title: 'Villa or unit type', type: 'string', group: 'location', description: 'The developer\'s name for it, e.g. Type A1.', hidden: ({ document }) => !document?.development }),
    defineField({ name: 'location', title: 'Map pin', type: 'geopoint', group: 'location', validation: (r) => r.required() }),
    defineField({ name: 'approximatePin', title: 'Show only an approximate pin', type: 'boolean', group: 'location', initialValue: true }),
    defineField({ name: 'nearby', title: 'Nearby (minutes by car)', type: 'array', group: 'location', of: [{ type: 'object', fields: [
      { name: 'place', type: 'string', options: { list: ['Beach', 'Town', 'Airport', 'Golf course', 'Shopping', 'Supermarket', 'Hospital', 'School'] } },
      { name: 'minutes', type: 'number' },
    ], preview: { select: { title: 'place', subtitle: 'minutes' } } }] }),

    defineField({ name: 'description', type: 'array', group: 'media', of: [{ type: 'block' }], description: 'Two or three paragraphs in natural language.', validation: (r) => r.required() }),
    defineField({ name: 'photos', type: 'array', group: 'media', of: [{ type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', title: 'Describe the photo (alt text)', type: 'string', description: 'Plain words, no keyword lists, e.g. "Pool villa in Hin Lek Fai, living room with garden view". Left empty, the listing title and area are used.' }] }], options: { layout: 'grid' }, description: 'At least 5. The first photo is the main photo.', validation: (r) => r.required().min(5) }),
    defineField({ name: 'floorPlan', title: 'Floor plan', type: 'image', group: 'media' }),
    defineField({ name: 'videoUrl', title: 'Video or virtual tour link', type: 'url', group: 'media' }),
    defineField({ name: 'agent', type: 'reference', to: [{ type: 'agent' }], group: 'media' }),

    defineField({ name: 'deposit', title: 'Deposit (THB)', type: 'number', group: 'rental', hidden: isRent }),
    defineField({ name: 'minLease', title: 'Minimum lease (months)', type: 'number', group: 'rental', hidden: isRent }),
    defineField({ name: 'availableFrom', title: 'Available from', type: 'date', group: 'rental', hidden: isRent }),
    defineField({ name: 'utilities', title: 'Utilities', type: 'string', group: 'rental', hidden: isRent }),
    defineField({ name: 'petsAllowed', title: 'Pets allowed', type: 'boolean', group: 'rental', hidden: isRent }),

    defineField({ name: 'seo', type: 'seo', group: 'seo' }),

    defineField({ name: 'ownerName', title: 'Owner name', type: 'string', group: 'private' }),
    defineField({ name: 'ownerPhone', title: 'Owner phone', type: 'string', group: 'private' }),
    defineField({ name: 'ownerEmail', title: 'Owner email', type: 'string', group: 'private' }),
    defineField({ name: 'ownerWhatsapp', title: 'Owner WhatsApp', type: 'string', group: 'private' }),
    defineField({ name: 'commission', title: 'Commission and fee terms', type: 'text', rows: 3, group: 'private' }),
    defineField({ name: 'source', type: 'string', group: 'private', options: { list: ['Own listing', 'Partner', 'Developer'] } }),
    defineField({ name: 'partnerRef', title: 'Partner reference', type: 'string', group: 'private' }),
    defineField({ name: 'internalNotes', title: 'Internal notes', type: 'text', rows: 4, group: 'private' }),
    defineField({ name: 'lastChecked', title: 'Last checked', type: 'date', group: 'private' }),
  ],
  preview: {
    select: { title: 'title', ref: 'refId', price: 'price', media: 'photos.0', status: 'status' },
    prepare: ({ title, ref, price, media, status }) => ({ title, media, subtitle: `${ref ?? ''} · ฿${(price ?? 0).toLocaleString('en-US')} · ${status ?? ''}` }),
  },
});
