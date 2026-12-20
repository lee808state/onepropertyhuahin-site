export type AreaSlug = string;

// The 12 starting areas (Lee, 13 Dec 2026). Intro text is placeholder.
export const areas = [
  { slug: 'hua-hin-center', name: 'Hua Hin Center', tagline: 'Town, beach and night market', nearby: ['nong-kae', 'north-hua-hin', 'hin-lek-fai'] },
  { slug: 'nong-kae', name: 'Nong Kae', tagline: 'Quiet beach south of town', nearby: ['khao-takiab', 'hua-hin-center', 'hin-lek-fai'] },
  { slug: 'khao-takiab', name: 'Khao Takiab', tagline: 'Beachfront condos', nearby: ['nong-kae', 'khao-tao', 'thap-tai'] },
  { slug: 'khao-tao', name: 'Khao Tao', tagline: 'Fishing village and lake', nearby: ['khao-takiab', 'pranburi', 'thap-tai'] },
  { slug: 'north-hua-hin', name: 'North Hua Hin', tagline: 'Between town and Cha-Am', nearby: ['hua-hin-center', 'cha-am', 'hin-lek-fai'] },
  { slug: 'hin-lek-fai', name: 'Hin Lek Fai', tagline: 'Villas and hillside views', nearby: ['black-mountain', 'thap-tai', 'hua-hin-center'] },
  { slug: 'black-mountain', name: 'Black Mountain', tagline: 'Golf and pool villas', nearby: ['hin-lek-fai', 'wang-pong', 'thap-tai'] },
  { slug: 'thap-tai', name: 'Thap Tai', tagline: 'Space and new villa projects', nearby: ['hin-lek-fai', 'black-mountain', 'wang-pong'] },
  { slug: 'wang-pong', name: 'Wang Pong', tagline: 'Rural plots and pool villas', nearby: ['thap-tai', 'black-mountain', 'pranburi'] },
  { slug: 'cha-am', name: 'Cha-Am', tagline: 'Quiet beach town to the north', nearby: ['north-hua-hin', 'hua-hin-center'] },
  { slug: 'pranburi', name: 'Pranburi', tagline: 'Land and coastal living', nearby: ['khao-tao', 'sam-roi-yot', 'wang-pong'] },
  { slug: 'sam-roi-yot', name: 'Sam Roi Yot', tagline: 'National park coastline', nearby: ['pranburi'] },
] as const;

// Homepage area tiles (Lee, 19 Dec 2026).
export const homepageAreas = ['hua-hin-center', 'khao-takiab', 'hin-lek-fai', 'black-mountain', 'cha-am', 'pranburi'];

// Property types and their URL slugs (redirect map, 19 Dec 2026).
export const types = [
  { slug: 'villas', name: 'Villas', singular: 'Villa', plural: 'villas', cardLabel: 'House or villa' },
  { slug: 'condos', name: 'Condos', singular: 'Condo', plural: 'condos', cardLabel: 'Condo or apartment' },
  { slug: 'townhouses', name: 'Townhouses', singular: 'Townhouse', plural: 'townhouses', cardLabel: 'Townhouse' },
  { slug: 'land', name: 'Land', singular: 'Land plot', plural: 'plots of land', cardLabel: 'Land' },
] as const;

export const deals = [
  { slug: 'for-sale', key: 'sale', label: 'For Sale', verb: 'for sale' },
  { slug: 'for-rent', key: 'rent', label: 'For Rent', verb: 'for rent' },
] as const;

// Feature list for filters (18 Dec 2026).
export const features = [
  'Private pool', 'Sea view', 'Mountain view', 'Beachfront', 'Golf course', 'Pet-friendly',
  'Parking', 'Penthouse', 'Gated community (Moo Baan)', 'Branded residence',
];

export const areaBySlug = (s: string) => areas.find((a) => a.slug === s);
export const typeBySlug = (s: string) => types.find((t) => t.slug === s);
