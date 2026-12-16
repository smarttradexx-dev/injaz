/* =============================================================
   إنجاز | INJAZ — Service Worker (offline support)
   ============================================================= */
const CACHE = 'injaz-v1.0.0';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './css/fonts.css',
  './js/app.js',
  './js/firebase.js',
  './assets/logo-mark.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon-180.png',
  './icons/favicon-64.png',
  './fonts/Cairo-arabic.woff2',
  './fonts/Cairo-latin.woff2',
  './fonts/Tajawal-arabic-400.woff2',
  './fonts/Tajawal-arabic-700.woff2',
  './fonts/Tajawal-arabic-900.woff2',
  './fonts/Tajawal-latin-400.woff2',
  './fonts/Tajawal-latin-700.woff2',
  './fonts/Tajawal-latin-900.woff2'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.allSettled(ASSETS.map(u => cache.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if(req.method !== 'GET') return;

  const url = new URL(req.url);
  if(url.origin !== self.location.origin) return;          // تيليغرام يُطلب من الشبكة مباشرة
  if(url.pathname.includes('/api.telegram.org')) return;

  // التنقل: الشبكة أولاً ثم الكاش (مع بديل دون إنترنت)
  if(req.mode === 'navigate'){
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }

  // بقية الملفات: الكاش أولاً مع تحديث صامت
  event.respondWith(
    caches.match(req).then(cached => {
      const network = fetch(req).then(res => {
        if(res && res.status === 200 && res.type === 'basic'){
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
