// In-page search and filters. Filters never change the web address (12 Dec 2026):
// results are redrawn on the page from the public listings feed.
import { applyCurrency, applyUnits, refreshSaved } from './site';
import { factsHtml } from '../lib/card-facts';
import { contactHtml } from '../lib/card-contact';

type L = {
  ref: string; url: string; title: string; deal: string; status: string; type: string; area: string; areaName: string;
  price: number; previousPrice: number | null; beds: number | null; baths: number | null; living: number | null;
  land: number | null; yearBuilt: number | null; ownership: string | null; features: string[]; badges: string[];
  newDevelopment: boolean; exclusive: boolean; tour: boolean; listed: string; perSqm: string;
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
  if (c.types.length && !c.types.includes(l.type)) return false;
  if (c.areas.length && !c.areas.includes(l.area)) return false;
  if (c.minPrice && l.price < c.minPrice) return false;
  if (c.maxPrice && l.price > c.maxPrice) return false;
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
    if (t === 'newDevelopment' && !l.newDevelopment) return false;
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
    q: '',
    types: fd.getAll('type').map(String),
    areas: fd.getAll('area').map(String),
    minPrice: num(fd.get('minPrice')), maxPrice: num(fd.get('maxPrice')),
    beds: num(fd.get('beds')), exactBeds: fd.get('exactBeds') === 'on', baths: num(fd.get('baths')),
    minLiving: num(fd.get('minLiving')), maxLiving: num(fd.get('maxLiving')),
    minLand: num(fd.get('minLand')), maxLand: num(fd.get('maxLand')),
    listing: fd.getAll('listing').map(String), features: fd.getAll('feature').map(String),
    ownership: fd.getAll('ownership').map(String),
    ...extra,
  };
}

// Put criteria back into the pop-up's fields.
export function writeForm(form: HTMLFormElement, c: Partial<Criteria>) {
  const set = (name: string, values: string[]) =>
    form.querySelectorAll<HTMLInputElement>(`[name="${name}"]`).forEach((i) => {
      if (i.type === 'checkbox' || i.type === 'radio') i.checked = values.includes(i.value);
      else (i as any).value = values[0] ?? '';
    });
  if (c.deal) set('deal', [c.deal]);
  if (c.types) set('type', c.types);
  if (c.areas) set('area', c.areas);
  if ('minPrice' in c) set('minPrice', c.minPrice ? [String(c.minPrice)] : []);
  if ('maxPrice' in c) set('maxPrice', c.maxPrice ? [String(c.maxPrice)] : []);
  if ('beds' in c) set('beds', [c.beds === undefined ? '' : String(c.beds)]);
  syncFormMode(form);
}

// Land hides bedrooms and bathrooms; rentals show monthly price steps (assumptions, 18 Dec 2026).
export function syncFormMode(form: HTMLFormElement) {
  const fd = new FormData(form);
  const t = fd.getAll('type');
  const landOnly = t.length === 1 && t[0] === 'land';
  form.querySelectorAll<HTMLElement>('.js-rooms').forEach((el) => (el.hidden = landOnly));
  const rent = fd.get('deal') === 'rent';
  form.querySelectorAll<HTMLOptionElement>('option[data-sale]').forEach((o) => (o.hidden = rent));
  form.querySelectorAll<HTMLOptionElement>('option[data-rent]').forEach((o) => (o.hidden = !rent));
}

export function render(grid: HTMLElement, items: L[], sort: string) {
  const sorted = [...items].sort((a, b) =>
    sort === 'price-asc' ? a.price - b.price : sort === 'price-desc' ? b.price - a.price : b.listed.localeCompare(a.listed),
  );
  grid.innerHTML = sorted.length
    ? sorted.map(cardHtml).join('')
    : '<p class="no-results">No properties match these filters yet. Try fewer filters, or tell us what you are looking for and we will search for you.</p>';
  applyCurrency();
  applyUnits();
  refreshSaved();
}
