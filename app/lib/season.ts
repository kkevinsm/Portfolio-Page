// The winter dress (falling snow, snow on the cards, a white valley) switches itself on and off by the visitor's date.
// Pages are prerendered, so this only runs in the browser. `?snow=1` / `?snow=0` forces it for a preview.
export function isWinter(now = new Date(), search = globalThis.location?.search ?? ''): boolean {
  const forced = new URLSearchParams(search).get('snow');
  if (forced === '1' || forced === '0') return forced === '1';
  const month = now.getMonth();
  return month === 11 || (month === 0 && now.getDate() <= 6); // 1 December to 6 January
}
