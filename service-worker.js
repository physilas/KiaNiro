const scope = new URL(self.registration.scope);
const guideUrl = new URL('index.html', scope);
const cacheName = 'kia-niro-guide:' + scope.pathname;

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin) return;

  if (request.destination === 'image' && url.pathname.startsWith(scope.pathname + 'bilder/')) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      return await cache.match(request) || fetch(request);
    })());
    return;
  }

  if (request.mode !== 'navigate' || (url.pathname !== scope.pathname && url.pathname !== guideUrl.pathname)) return;

  // Only an accepted update replaces the cached guide. Version checks are
  // ordinary fetches and go directly to the network.
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(guideUrl) || fetch(request);
  })());
});
