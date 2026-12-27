// SAMPLE DEVELOPMENTS FOR LAYOUT ONLY. Six projects from the previous site (text, prices and photos as published there),
// replaced by the ones entered in Sanity. Each home for sale in a project is a normal listing that names its project.
import type { Listing } from './sample-listings';

export interface Development {
  ref: string;
  slug: string;
  name: string;
  area: string;            // area slug
  type: Listing['type'];   // what the project is made of
  plots?: number;          // plots or units in the whole project
  status?: 'Off-plan' | 'Under construction' | 'Completed';
  completion?: string;
  buildTime?: string;
  ownership?: string;
  priceFrom?: number;      // both prices are only used while no home in the project is listed
  priceTo?: number;
  developer?: string;
  description: string;
  features: string[];
  featured: boolean;
  listed: string;          // ISO date
  photos: number;
  gallery: { url: string; alt: string }[];
  masterPlan?: { url: string; alt: string };
}

type Home = [unitType: string, beds: number, baths: number, living: number, land: number, price: number];
type Sample = Omit<Development, 'type' | 'photos' | 'gallery' | 'featured' | 'ownership'> & { alts: string[]; homes: Home[] };

const samples: Sample[] = [
  {
    ref: 'BLHH', slug: 'botanica-luxury-hua-hin', name: 'Botanica Luxury Hua Hin', area: 'nong-kae', plots: 30, buildTime: 'About 12 months from contract', listed: '2025-08-20',
    developer: 'Botanica Luxury Phuket Co., Ltd.',
    description: 'Botanica Luxury Hua Hin is an exclusive 30-unit villa community located in Nong Kae, Hua Hin. The project features Balinese-inspired pool villas with spacious layouts, private pools, and landscaped gardens. Just minutes from Khao Tao Beach, golf courses, and Hua Hin town, it offers both tranquility and convenience in a premium residential setting.\n\nBotanica Luxury Phuket Co., Ltd. is the developer behind Botanica Luxury Hua Hin, expanding its successful Botanica brand into Hua Hin after completing multiple award-winning villa projects in Phuket. The company is known for combining Balinese-inspired architecture with modern loft-style designs and lush natural surroundings.',
    features: ['Balinese-inspired loft-style design', 'Private swimming pools', 'Landscaped gardens', '24-hour gated security and CCTV', 'Near Khao Tao Beach', 'Premium finishes'],
    alts: ['Botanica Luxury Hua Hin pool villa lit up at dusk', 'Entrance and carport of a Botanica Luxury villa', 'Pool and garden of a Botanica Luxury villa at dusk'],
    homes: [['Type A1', 3, 4, 260, 500, 14800000], ['Type A', 3, 4, 300, 501, 21618000], ['Type C', 4, 4, 380, 549, 26032000]],
  },
  {
    ref: 'DKT', slug: 'detail-khao-tao', name: 'Detail Khao Tao', area: 'khao-tao', plots: 11, status: 'Completed', listed: '2025-07-10',
    developer: 'To Detail Development Co., Ltd.',
    description: 'Detail Khao Tao Hua Hin is an intimate collection of 11 two-storey luxury pool villas nestled between Khao Tao Reservoir and the sea. The estate offers tranquility and panoramic views, combining modern architecture with privacy-minded layouts and open indoor-outdoor living.\n\nTo Detail Development Co., Ltd. is the boutique developer behind Detail Khao Tao Hua Hin. The company specializes in high-end, architecture-driven residences that integrate modern design with natural surroundings.',
    features: ['Two-storey villas with private pools', '24-hour gated security and CCTV', 'Underground utilities', 'EV charger parking', 'Landscaped gardens', 'Maid’s quarters and dual kitchens'],
    alts: ['Two-storey modern villa with pool at Detail Khao Tao', 'Pool and terrace of a Detail Khao Tao villa', 'Upper floor and balcony of a Detail Khao Tao villa'],
    homes: [['Type B', 4, 5, 459, 572, 19900000], ['Type A', 4, 5, 484, 572, 22900000]],
  },
  {
    ref: 'KHFGV', slug: 'kehadfa-grand-villa', name: 'Kehadfa Grand Villa', area: 'cha-am', plots: 18, buildTime: '12 months from contract', listed: '2025-07-22',
    developer: 'Luxury Beachfront Pool Villa',
    description: 'Kehadfa Grand Villa is an exclusive beachfront community in Bang Kao, Cha-Am. The estate offers expansive two-storey pool villas with panoramic sea views, private swimming pools, and large outdoor terraces. The location blends privacy with direct beach access and convenient reach to town amenities.\n\nLuxury Beachfront Pool Villa is the developer behind Kehadfa Grand Villa, an ultra-luxury beachfront project in Cha-Am, Phetchaburi. The company focuses on high-end coastal residences with generous layouts, modern architecture, and premium finishes.',
    features: ['Beachfront plots with sea views', 'Two-storey private pool villas', '24-hour gated security and CCTV', 'Landscaped gardens', 'Covered parking', 'Premium materials and finishes'],
    alts: ['Sea view over the pool and terrace at Kehadfa Grand Villa, Cha-Am', 'Swimming pool and two-storey villa at Kehadfa Grand Villa', 'Sun loungers beside the pool at Kehadfa Grand Villa'],
    homes: [['Premium, Zone D', 5, 6, 645, 671, 41000000], ['Premium Plus, Zone E', 5, 6, 790, 894, 51692960]],
  },
  {
    ref: 'NRHH', slug: 'na-raya-hua-hin', name: 'Na Raya Hua Hin', area: 'hin-lek-fai', plots: 5, buildTime: 'About 12 months from contract', listed: '2025-08-12',
    developer: 'Berlayar Estate Company Limited',
    description: 'Na Raya Hua Hin is an ultra-exclusive enclave of just 5 private pool villas set amidst gentle hillside terrain in Hin Lek Fai. Each villa features generous indoor-outdoor layouts, private pools, and high ceilings, all framed by scenic mountain views and easy proximity to Hua Hin town and golf course amenities.\n\nBerlayar Estate Company Limited is the developer behind Na Raya Hua Hin, delivering boutique luxury pool villas designed for tranquil and refined living, nestled in the serene landscape of Hin Lek Fai. Their approach blends modern tropical design with natural surroundings to offer a calm, high-end lifestyle.',
    features: ['5-villa gated enclave', 'Solar-tiled rooftops', 'EV chargers', 'Saltwater private pools', 'Landscaped gardens', 'Remote-controlled security and CCTV'],
    alts: ['Entrance to the Na Raya Hua Hin development', 'Front of a Na Raya villa with hills behind', 'Private pool of a Na Raya villa'],
    homes: [['Type B', 3, 4, 332, 692, 14900000], ['Type A', 3, 4, 370, 700, 16800000]],
  },
  {
    ref: 'SVH', slug: 'sivana-hills-hua-hin', name: 'Sivana Hills Hua Hin', area: 'khao-tao', plots: 56, buildTime: 'About 12 months from contract', listed: '2025-08-05',
    developer: 'Bangkok Living Development Co., Ltd.',
    description: 'Sivana Hills Hua Hin is the third project in the Sivana portfolio, located off Soi 126 near Khao Tao Beach. Set on 22 rai of land, the boutique estate features 56 luxury single-storey pool villas built on generous plots with mountain views. The project combines resort-style facilities, spacious layouts, and modern tropical design, just 10 minutes from Hua Hin town.\n\nBangkok Living Development Co., Ltd. is the award-winning developer of Sivana Gardens, Sivana HideAway, and Sivana Hills. With a strong track record in Hua Hin, they focus on delivering modern, luxury pool villas with reliable quality and after-sales service.',
    features: ['24-hour gated security and CCTV', 'Private pool with each villa', 'Landscaped gardens', 'Underground utilities and fibre internet', 'Clubhouse with gym, restaurant and bar', 'Shuttle bus to town and beach'],
    alts: ['Pool villas at Sivana Hills Hua Hin seen from above', 'Infinity-edge pool and sala at Sivana Hills', 'Covered terrace and pool at Sivana Hills'],
    homes: [['Hill 3', 3, 3, 254, 465, 14200000], ['Hill 2', 3, 3, 265, 463, 15200000], ['Hill 1', 3, 3, 318, 700, 17500000]],
  },
  {
    ref: 'TLVHH', slug: 'thipurai-luxury-pool-villas', name: 'Thipurai Luxury Pool Villas', area: 'hua-hin-center', plots: 10, buildTime: 'About 12 months from contract', listed: '2025-08-28',
    developer: 'Thipurai Group Hua Hin Co., Ltd.',
    description: 'Thipurai Luxury Pool Villas is an exclusive project of just 10 private pool villas on land plots ranging from 520–620 sqm. Designed with high roofing, extended eaves, and airy open-plan interiors, the villas emphasize natural light, ventilation, and seamless indoor-outdoor living. Located in central Hua Hin, the development offers an ideal balance of prime location and serene residential lifestyle.\n\nThipurai Group Hua Hin Co., Ltd. is the developer behind Thipurai Luxury Pool Villas, a boutique community in the heart of Hua Hin just 2.6 km from the beach. With a focus on tropical-modern design, high-quality finishes, and comfort-oriented layouts, the company continues to build a reputation for stylish, liveable luxury homes.',
    features: ['2.6 km from Hua Hin Beach', 'Only 10 villas', 'High roofs and extended eaves', 'Open-plan design', 'Private swimming pools', 'Landscaped gardens'],
    alts: ['Pool and sun deck at Thipurai Luxury Pool Villas', 'Swimming pool and living area at Thipurai Luxury Pool Villas', 'Sun loungers and pool at Thipurai Luxury Pool Villas'],
    homes: [['3-Bedroom Villa', 3, 3, 407, 520, 18900000]],
  },
];

const OWNERSHIP = 'Freehold or leasehold';
const galleryOf = (s: Sample) => s.alts.map((alt, i) => ({ url: `/images/developments/${s.slug}-${i + 1}.webp`, alt }));

export const developments: Development[] = samples.map(({ alts, homes, ...d }) => ({
  ...d, type: 'villas', ownership: OWNERSHIP, featured: d.slug === 'sivana-hills-hua-hin', photos: alts.length, gallery: galleryOf({ ...d, alts, homes }),
  // Empty box on one project to show the layout; no plan image yet.
  masterPlan: d.slug === 'sivana-hills-hua-hin' ? { url: '', alt: '' } : undefined,
}));

// Storeys as described on the previous site; not stated there for the other projects.
const floors: Record<string, number> = { 'detail-khao-tao': 2, 'kehadfa-grand-villa': 2, 'sivana-hills-hua-hin': 1 };
let n = 501;
export const developmentHomes: Listing[] = samples.flatMap((s) =>
  s.homes.map(([unitType, beds, baths, living, land, price], i) => ({
    ref: `OP-0${n++}`, slug: `${beds}-bed-pool-villa-${s.slug}`, title: `${beds} Bed Pool Villa at ${s.name}`,
    deal: 'sale', status: 'available', type: 'villas', area: s.area, price, beds, baths, living, land, floors: floors[s.slug],
    ownership: OWNERSHIP, features: ['Private pool'], badges: ['New development'], featured: false, newDevelopment: true,
    listed: s.listed, description: s.description, nearby: [], photos: s.alts.length,
    gallery: galleryOf(s).slice(i % 3).concat(galleryOf(s).slice(0, i % 3)), development: s.slug, unitType,
  })),
);
