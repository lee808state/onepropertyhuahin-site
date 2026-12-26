// SAMPLE LISTINGS FOR LAYOUT ONLY. Replaced by listings entered by hand in Sanity.
// Only public fields appear here. Owner and commission fields are never fetched by the site.
import { areas } from './taxonomy';

export interface Listing {
  ref: string;            // e.g. OP-0101 (format still to confirm with Lee)
  slug: string;           // from the title
  title: string;
  deal: 'sale' | 'rent';
  status: 'available' | 'reserved' | 'under-offer';
  type: 'villas' | 'condos' | 'townhouses' | 'land';
  area: string;
  price: number;          // THB (monthly rent for rentals)
  previousPrice?: number;
  beds?: number;
  baths?: number;
  living?: number;        // sqm
  land?: number;          // sqm
  floors?: number;
  parking?: number;
  yearBuilt?: number;
  titleDeed?: string;
  ownership?: string;
  furnished?: string;
  features: string[];
  badges: string[];       // New, Reduced, New development ...
  featured: boolean;
  newDevelopment: boolean;
  listed: string;         // ISO date
  description: string;
  nearby: { place: string; minutes: number }[];
  photos: number;         // number of photos
  gallery?: { url: string; alt: string }[]; // first photos, from Sanity
  development?: string;   // slug of the project this home is in
  unitType?: string;      // e.g. Type A1, for homes in a project
}

const villaNames = ['Pool Villa', 'Villa with Pool', 'Pool Villa, Mountain View', 'Villa, Garden', 'Modern Pool Villa', 'Family Villa'];
const condoNames = ['Condo, Sea View', 'Condo near the Beach', 'Penthouse Condo', 'Condo, Pool View'];
const featureSets: Record<string, string[][]> = {
  villas: [['Private pool', 'Mountain view'], ['Private pool', 'Parking'], ['Pet-friendly', 'Parking'], ['Private pool', 'Gated community (Moo Baan)'], ['Private pool', 'Golf course']],
  condos: [['Sea view', 'Parking'], ['Beachfront', 'Sea view'], ['Penthouse', 'Sea view'], ['Parking']],
  townhouses: [['Gated community (Moo Baan)', 'Parking'], ['Parking']],
  land: [['Mountain view'], ['Sea view'], []],
};

function slugify(s: string) {
  return s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Deterministic pseudo-random numbers so builds are repeatable.
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const pick = <T,>(a: readonly T[]) => a[Math.floor(rnd() * a.length)];

const plan: [string, Listing['type'], number, Listing['deal']][] = [
  ['hin-lek-fai', 'villas', 7, 'sale'], ['hin-lek-fai', 'townhouses', 2, 'sale'], ['hin-lek-fai', 'land', 3, 'sale'],
  ['hin-lek-fai', 'villas', 2, 'rent'],
  ['black-mountain', 'villas', 5, 'sale'], ['black-mountain', 'condos', 1, 'sale'],
  ['hua-hin-center', 'condos', 6, 'sale'], ['hua-hin-center', 'condos', 3, 'rent'],
  ['khao-takiab', 'condos', 4, 'sale'], ['thap-tai', 'villas', 3, 'sale'], ['thap-tai', 'land', 2, 'sale'],
  ['cha-am', 'condos', 2, 'sale'], ['pranburi', 'land', 2, 'sale'], ['pranburi', 'villas', 2, 'sale'],
  ['nong-kae', 'villas', 1, 'sale'], ['wang-pong', 'villas', 2, 'sale'], ['khao-tao', 'condos', 1, 'sale'],
  ['north-hua-hin', 'townhouses', 1, 'sale'], ['sam-roi-yot', 'land', 1, 'sale'],
];

let n = 101;
const list: Listing[] = [];
for (const [area, type, count, deal] of plan) {
  const areaName = areas.find((a) => a.slug === area)!.name;
  for (let i = 0; i < count; i++) {
    const beds = type === 'land' ? undefined : type === 'condos' ? 1 + Math.floor(rnd() * 3) : 2 + Math.floor(rnd() * 3);
    const name = type === 'villas' ? pick(villaNames) : type === 'condos' ? pick(condoNames) : type === 'townhouses' ? 'Townhouse' : 'Land Plot';
    const title = type === 'land' ? `${name} in ${areaName}` : `${beds} Bed ${name} in ${areaName}`;
    const living = type === 'land' ? undefined : type === 'condos' ? 35 + Math.floor(rnd() * 80) : 120 + Math.floor(rnd() * 260);
    const land = type === 'condos' ? undefined : type === 'land' ? 800 + Math.floor(rnd() * 6) * 400 : 280 + Math.floor(rnd() * 500);
    const base = type === 'land' ? (land! * (3000 + rnd() * 5000)) : type === 'condos' ? living! * (55000 + rnd() * 50000) : living! * (32000 + rnd() * 20000);
    const price = deal === 'rent' ? Math.round((type === 'condos' ? 15000 + rnd() * 25000 : 35000 + rnd() * 50000) / 1000) * 1000 : Math.round(base / 50000) * 50000;
    const reduced = deal === 'sale' && rnd() < 0.2;
    const isNew = rnd() < 0.3;
    const newDev = type !== 'land' && rnd() < 0.2;
    const ref = `OP-${String(n).padStart(4, '0')}`;
    const badges = [isNew ? 'New' : '', reduced ? 'Reduced' : '', newDev ? 'New development' : ''].filter(Boolean);
    list.push({
      ref,
      slug: slugify(title),
      title,
      deal,
      status: rnd() < 0.08 ? 'under-offer' : 'available',
      type,
      area,
      price,
      previousPrice: reduced ? Math.round((price * 1.08) / 50000) * 50000 : undefined,
      beds,
      baths: beds ? Math.max(1, beds - (rnd() < 0.5 ? 0 : 1)) : undefined,
      living,
      land,
      floors: type === 'land' ? undefined : type === 'condos' ? 1 : 1 + Math.floor(rnd() * 2),
      parking: type === 'land' ? undefined : 1 + Math.floor(rnd() * 2),
      yearBuilt: type === 'land' ? undefined : 2012 + Math.floor(rnd() * 14),
      titleDeed: type === 'condos' ? 'Chanote (condo title)' : 'Chanote',
      ownership: type === 'condos' ? (rnd() < 0.6 ? 'Freehold, foreign quota' : 'Leasehold') : rnd() < 0.5 ? 'Freehold, local company' : 'Leasehold',
      furnished: type === 'land' ? undefined : pick(['Fully furnished', 'Part furnished', 'Unfurnished']),
      features: pick(featureSets[type]),
      badges,
      featured: false,
      newDevelopment: newDev,
      listed: `2026-${String(1 + Math.floor(rnd() * 12)).padStart(2, '0')}-${String(1 + Math.floor(rnd() * 27)).padStart(2, '0')}`,
      description:
        `Sample description for layout only. This ${type === 'land' ? 'plot' : 'property'} in ${areaName} will carry two or three paragraphs written in natural language: the layout, the finish, the setting and who it suits.\n\n` +
        `The second paragraph covers the surroundings, the drive to the beach and town, and anything a buyer should know about ownership and running costs.`,
      nearby: [
        { place: 'Beach', minutes: 5 + Math.floor(rnd() * 20) },
        { place: 'Hospital', minutes: 10 + Math.floor(rnd() * 20) },
        { place: 'Golf course', minutes: 5 + Math.floor(rnd() * 15) },
        { place: 'Supermarket', minutes: 3 + Math.floor(rnd() * 10) },
      ],
      photos: 8 + Math.floor(rnd() * 15),
    });
    n++;
  }
}
// Four hand-picked featured listings for the homepage (Featured tick box in Sanity).
const sale = list.filter((x) => x.deal === 'sale');
for (const i of [0, 9, 15, 2]) if (sale[i]) sale[i].featured = true;

export const listings = list;
