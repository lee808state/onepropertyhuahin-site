// Land shown in sqm, with rai, ngan and wah in brackets for land plots (11 Dec 2026).
export function raiNganWah(sqm: number) {
  const rai = Math.floor(sqm / 1600);
  const ngan = Math.floor((sqm % 1600) / 400);
  const wah = Math.round((sqm % 400) / 4);
  return [rai && `${rai} rai`, ngan && `${ngan} ngan`, wah && `${wah} wah`].filter(Boolean).join(' ');
}
