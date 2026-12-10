const CACHE_VERSION = '2.3.5';
const CACHE_PREFIX = 'pickupboard-pwa-';
const CACHE_NAME = `${CACHE_PREFIX}v${CACHE_VERSION}`;
const NAVIGATION_TIMEOUT_MS = 2000;
const PRECACHE_ASSETS = [
  './',
  './index.html',
  `./styles.css?v=${CACHE_VERSION}`,
  `./i18n.js?v=${CACHE_VERSION}`,
  `./app.js?v=${CACHE_VERSION}`,
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) =>
        cache.addAll(PRECACHE_ASSETS.map((url) => new Request(url, { cache: 'reload' })))
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            // Only remove older Pickup Board caches; never delete caches of sibling GitHub Pages apps
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function matchOwnCache(request) {
  return caches.open(CACHE_NAME).then((cache) => cache.match(request));
}

function fetchWithTimeout(request, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(request, { signal: controller.signal }).finally(() => clearTimeout(timer));
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests for the app shell (including hash magic links like /#name=Peter+Wolf&show=1):
  // Network-first with a strict 2s timeout so flaky airport Wi-Fi / captive portals
  // fall back immediately to cached ./index.html instead of hanging 30-60s.
  if (event.request.mode === 'navigate') {
    const scopePath = new URL(self.registration.scope).pathname;
    const isAppShellPath = url.pathname === scopePath || url.pathname === `${scopePath}index.html`;
    if (!isAppShellPath) return;

    event.respondWith(
      fetchWithTimeout(new Request('./index.html', { cache: 'no-cache' }), NAVIGATION_TIMEOUT_MS)
        .then((response) => {
          if (response && response.redirected) {
            return Response.redirect(response.url, 302);
          }
          const contentType = (response.headers.get('content-type') || '').toLowerCase();
          if (response && response.ok && contentType.includes('text/html')) {
            const copy = response.clone();
            event.waitUntil(
              caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy))
            );
            return response;
          }
          return matchOwnCache('./index.html').then((cached) => cached || response);
        })
        .catch(() => matchOwnCache('./index.html'))
    );
    return;
  }

  // Static assets: Cache-first scoped to our own cache with guarded background revalidation
  event.respondWith(
    matchOwnCache(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            return caches.open(CACHE_NAME)
              .then((cache) => cache.put(event.request, copy))
              .then(() => response);
          }
          return response;
        })
        .catch(() => cached);

      if (cached) {
        event.waitUntil(networkFetch);
        return cached;
      }
      return networkFetch;
    })
  );
});
