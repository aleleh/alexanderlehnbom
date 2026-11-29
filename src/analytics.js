// Visitor stats with Google Analytics 4 (free). We load Google's small
// gtag.js script straight from Google instead of bundling the Firebase SDK,
// so the site's own bundle stays the same size.
//
// The measurement ID (G-XXXXXXXXXX) comes from the GA_MEASUREMENT_ID
// repository variable at build time (see the deploy workflows). With no ID,
// or anywhere but the real domain (localhost, PR previews), nothing loads.

const GA_ID = process.env.REACT_APP_GA_ID || '';
const LIVE_HOSTS = ['alexanderlehnbom.com', 'www.alexanderlehnbom.com'];

const enabled =
  typeof window !== 'undefined' && /^G-[A-Z0-9]+$/.test(GA_ID) && LIVE_HOSTS.includes(window.location.hostname);

function gtag() {
  // gtag.js expects the arguments object itself, not an array.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function initAnalytics() {
  if (!enabled || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_ID);

  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);

  // Email links aren't counted by GA's automatic link tracking, so count them here.
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (a) track('contact_click', { method: 'email' });
  });
}

export function track(name, params = {}) {
  if (enabled && window.gtag) window.gtag('event', name, params);
}

// One event per channel per visit, so scrolling back and forth doesn't
// inflate the numbers.
const seen = new Set();
export function trackChannel(c) {
  if (!c || seen.has(c.id)) return;
  seen.add(c.id);
  track('channel_view', { channel_id: c.id, channel_name: c.label, channel_number: c.ch });
}
