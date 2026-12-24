// sw.js: lets Home Hub open offline. Change the version number when you update the app.
const VERSION = 'hh-v7';
const SHELL = ['./', './index.html', './styles.css', './app.js', './data.js', './firebase-config.js',
  './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const own = url.origin === location.origin;
  const sdk = url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/');
  if (!own && !sdk) return; // database traffic goes straight to Firebase

  // Calendar files made by the app (Add to iPhone Calendar). Served from the phone, never from the internet.
  if (own && url.pathname.includes('/cal/') && url.pathname.endsWith('.ics')) {
    e.respondWith(caches.open('hh-cal').then(c => c.match(req)).then(hit => hit || new Response('Not found', { status: 404 })));
    return;
  }

  if (sdk) { // Firebase SDK files never change for a given version: cache first
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res;
    })));
    return;
  }
  // Our own files: network first, so updates show up; cache when offline
  e.respondWith(fetch(req).then(res => {
    const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res;
  }).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html'))));
});
