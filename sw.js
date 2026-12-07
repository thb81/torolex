const CACHE_NAME = 'torolex-pwa-v1.0.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/design-system.css',
  './css/intro.css',
  './js/i18n.js',
  './js/db.js',
  './js/conjugation.js',
  './js/search.js',
  './js/import-export.js',
  './js/demo-data.js',
  './js/intro.js',
  './js/app.js',
  './assets/icons/icon-bull.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/months/01.jpg',
  './assets/months/02.jpg',
  './assets/months/03.jpg',
  './assets/months/04.jpg',
  './assets/months/05.jpg',
  './assets/months/06.jpg',
  './assets/months/07.jpg',
  './assets/months/08.jpg',
  './assets/months/09.jpg',
  './assets/months/10.jpg',
  './assets/months/11.jpg',
  './assets/months/12.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type !== 'basic') return response;
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
