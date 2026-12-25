// In-page search and filters. Filters never change the web address (12 Dec 2026):
// results are redrawn on the page from the public listings feed.
import { applyCurrency, applyUnits, refreshSaved } from './site';
import { factsHtml } from '../lib/card-facts';
import { contactHtml } from '../lib/card-contact';
import { newDevelopments, priceSteps, rentSteps } from '../data/taxonomy';

type L = {
  ref: string; url: string; title: string; deal: string; status: string; type: string; area: string; areaName: string;
  price: number; previousPrice: number | null; beds: number | null; baths: number | null; living: number | null;
  land: number | null; yearBuilt: number | null; ownership: string | null; features: string[]; badges: string[];
  featured: boolean; newDevelopment: boolean; exclusive: boolean; tour: boolean; listed: string; perSqm: string;
};
export type Criteria = {
  deal: string; q: string; types: string[]; areas: string[]; minPrice?: number; maxPrice?: number;
  beds?: number; exactBeds: boolean; baths?: number; minLiving?: number; maxLiving?: number;
  minLand?: number; maxLand?: number; listing: string[]; features: string[]; ownership: string[];
};

let cache: L[] | null = null;
export async function loadListings(): Promise<L[]> {
  if (!cache) cache = await fetch('/listings.json').then((r) => r.json());
  return cache!;
}

const num = (v: FormDataEntryValue | null) => (v === null || v === '' ? undefined : Number(v));

export function matches(l: L, c: Criteria) {
  const year = new Date().getFullYear();
  if (l.deal !== c.deal) return false;
  if (c.q) {
    const hay = `${l.title} ${l.areaName} ${l.ref}`.toLowerCase();
    if (!c.q.toLowerCase().split(/\s+/).every((w) => hay.includes(w))) return false;
  }
  // "New developments" sits with the property types but narrows them: ticked with villas, it means new villas.
  const kinds = c.types.filter((t) => t !== newDevelopments.slug);
  if (kinds.length < c.types.length && !l.newDevelopment) return false;
  if (kinds.length && !kinds.includes(l.type)) return false;
  if (c.areas.length && !c.areas.includes(l.area)) return false;
  if (c.minPrice && l.price < c.minPrice) return false;
  const top = (c.deal === 'rent' ? rentSteps : priceSteps).at(-1)!;
  if (c.maxPrice && c.maxPrice < top && l.price > c.maxPrice) return false; // the top step is "+": no limit
  if (c.beds !== undefined) {
    if (l.beds === null) return false;
    if (c.exactBeds ? l.beds !== c.beds : l.beds < c.beds) return false;
  }
  if (c.baths !== undefined && (l.baths === null || l.baths < c.baths)) return false;
  if (c.minLiving && (l.living ?? 0) < c.minLiving) return false;
  if (c.maxLiving && (l.living ?? Infinity) > c.maxLiving) return false;
  if (c.minLand && (l.land ?? 0) < c.minLand) return false;
  if (c.maxLand && (l.land ?? Infinity) > c.maxLand) return false;
  for (const t of c.listing) {
    if (t === 'resale' && l.newDevelopment) return false;
    if (t === 'reduced' && !l.previousPrice) return false;
    if (t === 'exclusive' && !l.exclusive) return false;
    if (t === 'tour' && !l.tour) return false;
    if (t === 'recent' && !(l.yearBuilt && year - l.yearBuilt <= 5)) return false;
  }
  if (c.features.length && !c.features.every((f) => l.features.includes(f))) return false;
  if (c.ownership.length && !c.ownership.some((o) => (l.ownership ?? '').toLowerCase().includes(o.toLowerCase()))) return false;
  return true;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]!);
export function cardHtml(l: L) {
  const badge = l.status === 'under-offer' ? 'Under offer' : l.status === 'reserved' ? 'Reserved' : l.badges[0];
  const suffix = l.deal === 'rent' ? ' / month' : '';
  return `<article class="card"><div class="card-photo photo-ph" data-label="PHOTO">${badge ? `<span class="badge card-badge">${esc(badge)}</span>` : ''}
  <button class="card-save" data-save="${l.ref}" aria-pressed="false" aria-label="Save ${esc(l.title)}"><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.4 3.3 5 6.8 5c2 0 3.4 1.1 4.2 2.4C11.8 6.1 13.2 5 15.2 5c3.5 0 5.6 3.4 4.3 6.7C19.5 16.4 12 21 12 21z" fill="currentColor" stroke="currentColor" stroke-width="1.8"/></svg></button></div>
  <div class="card-body"><p class="card-price"><span data-thb="${l.price}" data-suffix="${suffix}"></span>${l.perSqm ? `<span class="chip">${l.perSqm}</span>` : ''}</p>
  <h3 class="card-title"><a href="${l.url}">${esc(l.title)}</a></h3><p class="card-meta">${esc(l.areaName)}</p>
  ${factsHtml(l)}
  ${l.features.length ? `<p class="card-tags">${l.features.slice(0, 3).map((f) => `<span class="tag">${esc(f)}</span>`).join('')}</p>` : ''}
  ${contactHtml(l)}</div></article>`;
}

export function readForm(form: HTMLFormElement, extra: Partial<Criteria> = {}): Criteria {
  const fd = new FormData(form);
  return {
    deal: String(fd.get('deal') || 'sale'),
    q: String(fd.get('q') ?? '').trim(),
    types: fd.getAll('type').map(String).filter(Boolean),
    areas: fd.getAll('area').map(String).filter(Boolean),
    minPrice: num(fd.get('minPrice')), maxPrice: num(fd.get('maxPrice')),
    beds: num(fd.get('beds')), exactBeds: fd.get('exactBeds') === 'on', baths: num(fd.get('baths')),
    minLiving: num(fd.get('minLiving')), maxLiving: num(fd.get('maxLiving')),
    minLand: num(fd.get('minLand')), maxLand: num(fd.get('maxLand')),
    listing: fd.getAll('listing').map(String), features: fd.getAll('feature').map(String),
    ownership: fd.getAll('ownership').map(String),
    ...extra,
  };
}

// Form field name for each search criterion.
const FIELDS: [string, keyof Criteria][] = [
  ['deal', 'deal'], ['type', 'types'], ['area', 'areas'], ['minPrice', 'minPrice'], ['maxPrice', 'maxPrice'],
  ['beds', 'beds'], ['exactBeds', 'exactBeds'], ['baths', 'baths'], ['minLiving', 'minLiving'], ['maxLiving', 'maxLiving'],
  ['minLand', 'minLand'], ['maxLand', 'maxLand'], ['listing', 'listing'], ['feature', 'features'], ['ownership', 'ownership'],
];

// Put criteria into a form: the search card or the pop-up. Criteria left out keep their current value.
export function writeForm(form: HTMLFormElement, c: Partial<Criteria>) {
  for (const [name, key] of FIELDS) {
    if (!(key in c)) continue;
    const v = c[key];
    const values = Array.isArray(v) ? v : [v === true ? 'on' : String(v || (v === 0 ? 0 : ''))];
    form.querySelectorAll<HTMLInputElement | HTMLSelectElement>(`[name="${name}"]`).forEach((i) => {
      if (i instanceof HTMLInputElement && (i.type === 'checkbox' || i.type === 'radio')) i.checked = values.includes(i.value);
      else i.value = values[0] ?? '';
      if (i instanceof HTMLSelectElement && i.selectedIndex < 0) i.selectedIndex = 0;
    });
  }
  syncFormMode(form);
}

// Copy the search card into the pop-up and return the full search.
export function readSearch(card: HTMLFormElement, popup: HTMLFormElement) {
  const { q, deal, types, areas, minPrice, maxPrice, beds } = readForm(card);
  writeForm(popup, { deal, types, areas, minPrice, maxPrice, beds });
  return readForm(popup, { q });
}

// Land hides bedrooms and bathrooms (18 Dec 2026). Fields marked data-sale or data-rent show for that deal only;
// the others are switched off, so they never count in a search.
export function syncFormMode(form: HTMLFormElement) {
  const rent = new FormData(form).get('deal') === 'rent';
  form.querySelectorAll<HTMLElement>('[data-sale], [data-rent]').forEach((el) => {
    const off = 'sale' in el.dataset === rent;
    el.hidden = off;
    if ('disabled' in el) el.disabled = off;
  });
  const t = new FormData(form).getAll('type');
  const landOnly = t.length === 1 && t[0] === 'land';
  form.querySelectorAll<HTMLElement>('.js-rooms').forEach((el) => (el.hidden = landOnly));
}

export function render(grid: HTMLElement, items: L[], sort: string) {
  const newest = (a: L, b: L) => b.listed.localeCompare(a.listed);
  const orders: Record<string, (a: L, b: L) => number> = {
    newest,
    recommended: (a, b) => Number(b.featured) - Number(a.featured) || newest(a, b), // listings ticked Featured in Sanity first
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
  };
  const sorted = [...items].sort(orders[sort]);
  grid.innerHTML = sorted.length
    ? sorted.map(cardHtml).join('')
    : '<p class="no-results">No properties match these filters yet. Try fewer filters, or tell us what you are looking for and we will search for you.</p>';
  applyCurrency();
  applyUnits();
  refreshSaved();
}
