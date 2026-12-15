const CACHE_NAME = 'ichiji-tosen-v10';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=20261215f',
  './dist/app.js?v=20261215f',
  './manifest.webmanifest',
  './assets/ui_menu_bg.jpg',
  './assets/ui_worldmap.jpg',
  './assets/ui_paper_tex.jpg',
  './assets/map_01_kokin.jpg',
  './assets/map_02_kanto.jpg',
  './assets/map_03_sekiheki.jpg',
  './assets/map_04_okehazama.jpg',
  './assets/map_05_nagashino.jpg',
  './assets/map_06_sekigahara.jpg',
  './assets/map_07_ranse.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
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
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (event.request.headers.has('range') || /\.(mp3|wav|ogg|m4a)$/i.test(url.pathname)) return;

  const isCodeOrDoc = /\.(html|js|css|webmanifest)$/i.test(url.pathname) || url.pathname.endsWith('/');
  if (isCodeOrDoc) {
    // Network-first (no-cache) for code/HTML so updates arrive immediately while keeping offline fallback
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' }).then((resp) => {
        if (resp && resp.status === 200) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => caches.match(event.request))
    );
    return;
  }

  // Cache-first for static image assets
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request).then((resp) => {
        if (resp && resp.status === 200) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      });
    })
  );
});
