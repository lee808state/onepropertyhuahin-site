// Small browser scripts shared by every page: currency, saved favourites,
// mobile menu and the contact panel. No login: favourites live in this browser only.

// --- Currency switcher (rates are placeholders until a rate source is chosen) ---
const RATES: Record<string, { rate: number; symbol: string }> = {
  THB: { rate: 1, symbol: '฿ ' }, USD: { rate: 0.029, symbol: '$' }, GBP: { rate: 0.023, symbol: '£' },
  EUR: { rate: 0.027, symbol: '€' }, AUD: { rate: 0.045, symbol: 'A$' }, CHF: { rate: 0.026, symbol: 'CHF ' },
  NOK: { rate: 0.31, symbol: 'NOK ' }, SEK: { rate: 0.31, symbol: 'SEK ' }, CNY: { rate: 0.21, symbol: '¥' },
  SGD: { rate: 0.039, symbol: 'S$' },
};
export function formatPrice(thb: number, cur = currentCurrency()) {
  const r = RATES[cur] ?? RATES.THB;
  return r.symbol + Math.round(thb * r.rate).toLocaleString('en-US');
}
export function currentCurrency() {
  return localStorage.getItem('oph-currency') || 'THB';
}
export function applyCurrency() {
  const cur = currentCurrency();
  document.querySelectorAll<HTMLElement>('[data-thb]').forEach((el) => {
    el.textContent = formatPrice(Number(el.dataset.thb), cur) + (el.dataset.suffix ?? '');
  });
  document.querySelectorAll<HTMLElement>('[data-thb-alt]').forEach((el) => {
    // Under the THB price on listing pages: "About £190,000"
    const v = Number(el.dataset.thbAlt);
    el.textContent = cur === 'THB' ? `About ${formatPrice(v, 'GBP')} · ${formatPrice(v, 'USD')}` : `${formatPrice(v, 'THB')}`;
  });
  document.querySelectorAll<HTMLSelectElement>('.js-currency').forEach((s) => (s.value = cur));
}
document.querySelectorAll<HTMLSelectElement>('.js-currency').forEach((s) =>
  s.addEventListener('change', () => {
    localStorage.setItem('oph-currency', s.value);
    applyCurrency();
  }),
);

// --- Area unit: square metres by default, square feet on request ---
export function applyUnits() {
  const unit = localStorage.getItem('oph-unit') || 'sqm';
  document.querySelectorAll<HTMLElement>('[data-sqm]').forEach((el) => {
    const sqm = Number(el.dataset.sqm);
    el.textContent = unit === 'sqft' ? `${Math.round(sqm * 10.7639).toLocaleString('en-US')} sqft` : `${sqm.toLocaleString('en-US')} sqm`;
  });
  document.querySelectorAll<HTMLSelectElement>('.js-unit').forEach((s) => (s.value = unit));
}
document.querySelectorAll<HTMLSelectElement>('.js-unit').forEach((s) =>
  s.addEventListener('change', () => {
    localStorage.setItem('oph-unit', s.value);
    applyUnits();
  }),
);

// --- LINE enquiry: LINE links can't carry a message to a personal account, so the
// ready-written enquiry is copied for the visitor to paste (21 Dec 2026). ---
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('[data-copy]');
  if (!a || !navigator.clipboard) return;
  navigator.clipboard.writeText(a.dataset.copy!).then(() => {
    const t = Object.assign(document.createElement('p'), { className: 'copy-toast', textContent: 'Enquiry copied. Paste it into the LINE chat.' });
    t.setAttribute('role', 'status');
    document.body.append(t);
    setTimeout(() => t.remove(), 4000);
  }, () => {});
});

// --- Saved favourites ---
export function getSaved(): string[] {
  try { return JSON.parse(localStorage.getItem('oph-saved') || '[]'); } catch { return []; }
}
function setSaved(refs: string[]) {
  localStorage.setItem('oph-saved', JSON.stringify(refs));
  refreshSaved();
}
export function refreshSaved() {
  const saved = getSaved();
  document.querySelectorAll<HTMLButtonElement>('[data-save]').forEach((b) => {
    const on = saved.includes(b.dataset.save!);
    b.setAttribute('aria-pressed', String(on));
    b.classList.toggle('is-saved', on);
  });
  document.querySelectorAll<HTMLElement>('.js-saved-count').forEach((el) => {
    el.textContent = String(saved.length);
    el.hidden = saved.length === 0;
  });
}
document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-save]');
  if (!b) return;
  e.preventDefault();
  const ref = b.dataset.save!;
  const saved = getSaved();
  setSaved(saved.includes(ref) ? saved.filter((r) => r !== ref) : [...saved, ref]);
});

// --- Mobile menu and contact panel ---
function toggler(btnSel: string) {
  document.querySelectorAll<HTMLButtonElement>(btnSel).forEach((btn) => {
    const target = document.getElementById(btn.getAttribute('aria-controls')!)!;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      target.hidden = !open;
    });
  });
}
toggler('.js-burger');
toggler('.js-cp');

applyCurrency();
applyUnits();
refreshSaved();
