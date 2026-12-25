export type AreaSlug = string;

// The 12 starting areas (Lee, 13 Dec 2026). Intro text is placeholder.
// image = file name in /images/areas/ (WebP, 3:2); alt text from Lee (20 Dec 2026).
export const areas = [
  { slug: 'hua-hin-center', name: 'Hua Hin Center', tagline: 'Town, beach and night market', image: 'hua-hin-railway-station-sign', alt: 'Hua Hin railway station sign in front of the royal waiting pavilion', nearby: ['nong-kae', 'north-hua-hin', 'hin-lek-fai'] },
  { slug: 'nong-kae', name: 'Nong Kae', tagline: 'Quiet beach south of town', image: 'nong-kae-water-park-resort-tower', alt: 'Water park slides and resort tower in Nong Kae, Hua Hin', nearby: ['khao-takiab', 'hua-hin-center', 'hin-lek-fai'] },
  { slug: 'khao-takiab', name: 'Khao Takiab', tagline: 'Beachfront condos', image: 'khao-takiab-hill-aerial-hua-hin', alt: 'Aerial view of Khao Takiab hill and the beach at the south end of Hua Hin', nearby: ['nong-kae', 'khao-tao', 'thap-tai'] },
  { slug: 'khao-tao', name: 'Khao Tao', tagline: 'Fishing village and lake', image: 'khao-tao-lake-pavilion-sunset', alt: 'Pavilion reflected in Khao Tao lake at sunset', nearby: ['khao-takiab', 'pranburi', 'thap-tai'] },
  { slug: 'north-hua-hin', name: 'North Hua Hin', tagline: 'Between town and Cha-Am', image: 'north-hua-hin-bor-fai-temple', alt: 'Thai temple hall with red roof and gold detail in Bor Fai, north Hua Hin', nearby: ['hua-hin-center', 'cha-am', 'hin-lek-fai'] },
  { slug: 'hin-lek-fai', name: 'Hin Lek Fai', tagline: 'Villas and hillside views', image: 'hin-lek-fai-viewpoint-hua-hin', alt: 'Viewing deck at Hin Lek Fai viewpoint looking over Hua Hin town', nearby: ['black-mountain', 'thap-tai', 'hua-hin-center'] },
  { slug: 'black-mountain', name: 'Black Mountain', tagline: 'Golf and pool villas', image: 'black-mountain-golf-course-hua-hin', alt: 'Golf course with a lake and green hills at Black Mountain, Hua Hin', nearby: ['hin-lek-fai', 'wang-pong', 'thap-tai'] },
  { slug: 'thap-tai', name: 'Thap Tai', tagline: 'Space and new villa projects', image: 'thap-tai-night-market-lake', alt: 'Lit-up night market beside a lake at dusk in Thap Tai', nearby: ['hin-lek-fai', 'black-mountain', 'wang-pong'] },
  { slug: 'wang-pong', name: 'Wang Pong', tagline: 'Rural plots and pool villas', image: 'wang-pong-river-fishing-boats-aerial', alt: 'River winding through mangroves and fishing boats near Wang Pong', nearby: ['thap-tai', 'black-mountain', 'pranburi'] },
  { slug: 'cha-am', name: 'Cha-Am', tagline: 'Quiet beach town to the north', image: 'cha-am-beach-umbrellas-swimmers', alt: 'Cha-Am beach with parasols and people swimming in the sea', nearby: ['north-hua-hin', 'hua-hin-center'] },
  { slug: 'pranburi', name: 'Pranburi', tagline: 'Land and coastal living', image: 'pranburi-kitesurfer-beach', alt: 'Kitesurfer riding waves off the Pranburi coast', nearby: ['khao-tao', 'sam-roi-yot', 'wang-pong'] },
  { slug: 'sam-roi-yot', name: 'Sam Roi Yot', tagline: 'National park coastline', image: 'sam-roi-yot-phraya-nakhon-cave-pavilion', alt: 'Royal pavilion inside Phraya Nakhon cave, Sam Roi Yot', nearby: ['pranburi'] },
] as const;

// Homepage area tiles (Lee, 19 Dec 2026).
export const homepageAreas = ['hua-hin-center', 'khao-takiab', 'hin-lek-fai', 'black-mountain', 'cha-am', 'pranburi'];

// Property types and their URL slugs (redirect map, 19 Dec 2026).
// image = file name in /images/types/ (WebP, 3:2); alt text from Lee (20 Dec 2026).
export const types = [
  { slug: 'villas', name: 'Villas', singular: 'Villa', plural: 'villas', cardLabel: 'House or villa', image: 'pool-villa-hua-hin', alt: 'Pool villa with covered terrace and tropical garden in Hua Hin' },
  { slug: 'condos', name: 'Condos', singular: 'Condo', plural: 'condos', cardLabel: 'Condo or apartment', image: 'condo-pool-and-sea-view-hua-hin', alt: 'Condo pool and sea view in Hua Hin' },
  { slug: 'townhouses', name: 'Townhouses', singular: 'Townhouse', plural: 'townhouses', cardLabel: 'Townhouse', image: 'townhouses-with-communal-pool-hua-hin', alt: 'Townhouses overlooking a communal swimming pool in Hua Hin' },
  { slug: 'land', name: 'Land', singular: 'Land plot', plural: 'plots of land', cardLabel: 'Land', image: 'land-plot-for-sale-hua-hin', alt: 'Land plot with trees and hills in the distance near Hua Hin' },
] as const;

// Homepage type tile for new developments (photo and alt text from Lee, 20 Dec 2026).
export const developmentsTile = { image: 'new-development-modern-pool-villa-hua-hin', alt: 'Modern pool villa at dusk in a new development in Hua Hin' };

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

// Search options (Lee, 23 Dec 2026). Buying: every type plus new developments. Renting: villas and condos only.
export const newDevelopments = { slug: 'new-developments', name: 'New developments', cardLabel: 'New developments' };
export const saleTypes = [...types, newDevelopments];
export const rentTypes = types.filter((t) => t.slug === 'villas' || t.slug === 'condos');
export const rentFeatures = ['Private pool', 'Sea view', 'Beachfront', 'Pet-friendly', 'Parking', 'Gated community (Moo Baan)'];

// Types with their own category pages: rentals have villas and condos only (Lee, 25 Dec 2026).
export const pageTypes = (deal: 'sale' | 'rent') => (deal === 'rent' ? rentTypes : types);

// Price steps for search fields and filters: sale prices in THB, rents per month.
// The last step is shown with a "+" and has no upper limit.
const ladder = (start: number, ...runs: [step: number, upTo: number][]) =>
  runs.reduce((list, [step, upTo]) => {
    while (list.at(-1)! < upTo) list.push(list.at(-1)! + step);
    return list;
  }, [start]);
export const priceSteps = ladder(1_500_000, [500_000, 7_000_000], [1_000_000, 20_000_000], [5_000_000, 50_000_000], [10_000_000, 100_000_000], [25_000_000, 200_000_000]);
export const rentSteps = ladder(20_000, [10_000, 100_000], [25_000, 150_000]);
export const stepLabel = (p: number, steps: number[]) => p.toLocaleString('en-US') + (p === steps.at(-1) ? '+' : '');
