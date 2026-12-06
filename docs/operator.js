/* A fresh visit uses the calendar year in Japan; there is no network call. */
(function () {
  const first = 2026;
  let last = first;
  try {
    const y = Number(new Intl.DateTimeFormat('en', {year: 'numeric', timeZone: 'Asia/Tokyo'}).format(new Date()));
    if (Number.isInteger(y) && y >= first && y < 10000) last = y;
  } catch (_) { /* The first release year is also the no-JavaScript fallback. */ }
  const displayed = last === first ? String(first) : first + '–' + last;
  for (const target of document.querySelectorAll('[data-copyright-range]')) target.textContent = displayed;
})();
