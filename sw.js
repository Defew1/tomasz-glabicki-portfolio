// Service worker portfolio: najpierw sieć (świeża treść), cache jako zapas offline.
const CACHE = 'tg-portfolio-v1';
const CORE = [
  '/tomasz-glabicki-portfolio/',
  '/tomasz-glabicki-portfolio/index.html',
  '/tomasz-glabicki-portfolio/404.html',
  '/tomasz-glabicki-portfolio/manifest.webmanifest',
  '/tomasz-glabicki-portfolio/favicon.svg',
  '/tomasz-glabicki-portfolio/icon-192.png',
  '/tomasz-glabicki-portfolio/icon-512.png',
  '/tomasz-glabicki-portfolio/zdjecie-hero.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request).then((hit) => hit || caches.match('/tomasz-glabicki-portfolio/index.html')))
  );
});
