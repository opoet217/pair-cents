const CACHE_NAME = 'pair-cents-v1';
const STATIC_ASSETS = [
  './',
  './index.html',
  './room.html',
  './junior.html',
  './family.html',
  './manifest.json',
  './css/common.css',
  './css/room.css',
  './css/junior.css',
  './css/family.css',
  './js/config.js',
  './js/db.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
