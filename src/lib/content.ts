// One place where pages get their content. Today it reads the sample data;
// when Sanity is connected these functions will run Sanity queries that ask
// only for public fields (never owner or commission fields).
import { listings as sampleListings, type Listing } from '../data/sample-listings';
import { developments as sampleDevelopments, developmentHomes, type Development } from '../data/sample-developments';
import { fetchSanityListings, fetchSanityDevelopments } from './sanity';
import { areas, types, pageTypes, deals, areaBySlug, typeBySlug } from '../data/taxonomy';

export type { Listing, Development };
export const PAGE_SIZE = 24;
// A type-plus-area hub only exists with at least 5 active listings (13 Dec 2026).
export const HUB_MIN_LISTINGS = 5;

// Real listings from Sanity once at least one is published; sample listings until then.
const fromSanity = await fetchSanityListings();
const listings: Listing[] = fromSanity ?? [...sampleListings, ...developmentHomes];
export const allListings = () => listings;
// Developments (Lee, 26 Dec 2026): one page per project; the homes for sale in it are normal listings.
const developments: Development[] = fromSanity ? await fetchSanityDevelopments() : sampleDevelopments;
export const allDevelopments = () => developments;
export const developmentUrl = (d: Development) => `/developments/${d.slug}/`;
export const developmentBySlug = (s?: string) => developments.find((d) => d.slug === s);
export const homesIn = (d: Development) => listings.filter((l) => l.development === d.slug).sort((a, b) => a.price - b.price);
// Prices and sizes come from the homes themselves, so a project page can never disagree with its listings.
export function developmentSummary(d: Development) {
  const homes = homesIn(d);
  // Lowest and highest of a figure; no "to" when they are the same.
  const range = (k: 'price' | 'living' | 'land' | 'beds' | 'floors') => {
    const all = homes.flatMap((h) => h[k] ?? []);
    const [from, to] = [Math.min(...all), Math.max(...all)];
    return all.length ? { from, to: to > from ? to : undefined } : undefined;
  };
  const price = range('price') ?? { from: d.priceFrom, to: d.priceTo };
  // "3" or "3 to 5"
  const count = (k: 'beds' | 'floors') => {
    const r = range(k);
    return r && `${r.from}${r.to ? ` to ${r.to}` : ''}`;
  };
  return {
    homes, priceFrom: price.from, priceTo: price.to, fromOnly: !homes.length && !d.priceTo, living: range('living'), land: range('land'),
    beds: count('beds'), floors: count('floors'),
  };
}
export const listingUrl = (l: Listing) => `/property/${l.slug}-${l.ref.toLowerCase()}/`;
export const dealOf = (key: 'sale' | 'rent') => deals.find((d) => d.key === key)!;

export function sortNewest(a: Listing[]) {
  return [...a].sort((x, y) => y.listed.localeCompare(x.listed));
}

export interface Hub {
  path: string;            // e.g. /for-sale/villas/hin-lek-fai/
  deal: (typeof deals)[number];
  type?: (typeof types)[number];
  area?: (typeof areas)[number];
  listings: Listing[];
  h1: string;
  title: string;
  description: string;
  intro: string;
}

function makeHub(dealKey: 'sale' | 'rent', typeSlug?: string, areaSlug?: string): Hub {
  const deal = dealOf(dealKey);
  const type = typeSlug ? typeBySlug(typeSlug) : undefined;
  const area = areaSlug ? areaBySlug(areaSlug) : undefined;
  const items = listings
    .filter((l) => l.deal === dealKey && (!type || l.type === type.slug) && (!area || l.area === area.slug))
    .sort((a, b) => b.price - a.price); // highest price first (Lee, 25 Dec 2026)
  const what = type ? type.name : 'Properties';
  const where = area ? area.name : 'Hua Hin';
  const h1 = `${what} ${deal.verb} in ${where}`;
  const path = `/${deal.slug}/${type ? type.slug + '/' : ''}${area ? area.slug + '/' : ''}`;
  return {
    path,
    deal,
    type,
    area,
    listings: items,
    h1,
    title: `${h1} | One Property Hua Hin`,
    description: `${items.length} ${(type?.plural ?? 'properties')} ${deal.verb} in ${where}, from an independent local agent since 2009. Prices, photos and details.`,
    intro: `[Short intro for ${h1.toLowerCase()}, about 60 words, written for this page only.]`,
  };
}

// Every listings hub that has its own URL.
export function allHubs(): Hub[] {
  const hubs: Hub[] = [];
  for (const d of deals) {
    hubs.push(makeHub(d.key));
    for (const t of pageTypes(d.key)) hubs.push(makeHub(d.key, t.slug));
    for (const a of areas) hubs.push(makeHub(d.key, undefined, a.slug));
    for (const t of pageTypes(d.key))
      for (const a of areas) {
        const h = makeHub(d.key, t.slug, a.slug);
        if (h.listings.length >= HUB_MIN_LISTINGS) hubs.push(h);
      }
  }
  return hubs;
}

export const hubExists = (path: string) => allHubs().some((h) => h.path === path);

export function listingBreadcrumb(l: Listing) {
  const deal = dealOf(l.deal);
  const type = typeBySlug(l.type)!;
  const area = areaBySlug(l.area)!;
  const typeArea = `/${deal.slug}/${type.slug}/${area.slug}/`;
  return [
    { label: 'Home', href: '/' },
    { label: deal.label, href: `/${deal.slug}/` },
    ...(pageTypes(deal.key).includes(type) ? [{ label: type.name, href: `/${deal.slug}/${type.slug}/` }] : []),
    { label: area.name, href: hubExists(typeArea) ? typeArea : `/${deal.slug}/${area.slug}/` },
    { label: l.title },
  ];
}

// Formatting helpers
export const thb = (n: number) => '฿ ' + n.toLocaleString('en-US');
export function perSqm(l: Listing) {
  const size = l.type === 'land' ? l.land : l.living;
  if (!size || l.deal === 'rent') return '';
  const v = l.price / size;
  return '฿ ' + (v >= 1000 ? Math.round(v / 1000) + 'K' : (Math.round(v * 10) / 10).toString()) + ' per sqm';
}
export { raiNganWah } from './units';
import { raiNganWah } from './units';

// Public fields only, used by the in-page filters and the Saved page.
export function publicListingData(l: Listing) {
  return {
    ref: l.ref, url: listingUrl(l), title: l.title, deal: l.deal, status: l.status, type: l.type,
    area: l.area, areaName: areaBySlug(l.area)!.name, price: l.price, previousPrice: l.previousPrice ?? null,
    beds: l.beds ?? null, baths: l.baths ?? null, living: l.living ?? null, land: l.land ?? null,
    yearBuilt: l.yearBuilt ?? null, ownership: l.ownership ?? null, features: l.features, badges: l.badges,
    featured: l.featured, newDevelopment: l.newDevelopment, exclusive: false, tour: false, listed: l.listed, perSqm: perSqm(l), photo: l.gallery?.[0],
  };
}
