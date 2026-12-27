// Icon rows on property cards (Lee, 20 Dec 2026). Used by ListingCard.astro and the in-page filter results.
// Icons: Lucide (lucide.dev, ISC licence), thin line, decorative only; screen readers get the text labels.
import { raiNganWah } from './units';

const P: Record<string, string> = {
  house: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  building: '<path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/>',
  plot: '<path d="m12 8 6-3-6-3v10"/><path d="m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12"/><path d="m6.49 12.85 11.02 6.3"/><path d="M17.51 12.85 6.5 19.15"/>',
  bed: '<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',
  bath: '<path d="M10 4 8 6"/><path d="M17 19v2"/><path d="M2 12h20"/><path d="M7 19v2"/><path d="M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',
  living: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>',
  land: '<path d="M5 3a2 2 0 0 0-2 2"/><path d="M19 3a2 2 0 0 1 2 2"/><path d="M21 19a2 2 0 0 1-2 2"/><path d="M5 21a2 2 0 0 1-2-2"/><path d="M9 3h1"/><path d="M9 21h1"/><path d="M14 3h1"/><path d="M14 21h1"/><path d="M3 9v1"/><path d="M21 9v1"/><path d="M3 14v1"/><path d="M21 14v1"/>',
  floors: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
  parking: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
};
export const draw = (paths: string, size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
export const icon = (n: string, size?: number) => draw(P[n], size);
const hidden = (t: string) => `<span class="visually-hidden">${t}</span>`;
const item = (n: string, html: string) => `<li>${icon(n)}${html}</li>`;
const plural = (n: number, one: string) => `${n}${hidden(` ${one}${n === 1 ? '' : 's'}`)}`;
const area = (sqm: number, after: string) => `<span data-sqm="${sqm}">${sqm.toLocaleString('en-US')} sqm</span>${after}`;

const TYPE: Record<string, [string, string]> = {
  villas: ['house', 'Villa'], townhouses: ['house', 'Townhouse'], condos: ['building', 'Condo'], land: ['plot', 'Land'],
};

export interface Facts { type: string; beds?: number | null; baths?: number | null; living?: number | null; land?: number | null }

export function factsHtml(l: Facts) {
  const [ic, label] = TYPE[l.type] ?? TYPE.villas;
  const row1 = [item(ic, label)];
  let row2 = '';
  if (l.type === 'land') {
    if (l.land) row1.push(item('land', area(l.land, `<span>(${raiNganWah(l.land)})</span>`)));
  } else {
    if (l.beds != null) row1.push(item('bed', l.beds === 0 ? 'Studio' : plural(l.beds, 'bedroom')));
    if (l.baths) row1.push(item('bath', plural(l.baths, 'bathroom')));
    if (l.living) row1.push(item('living', area(l.living, ' living')));
    if (l.type !== 'condos' && l.land) row2 = `<ul class="card-facts">${item('land', area(l.land, ' land'))}</ul>`;
  }
  return `<ul class="card-facts">${row1.join('')}</ul>${row2}`;
}
