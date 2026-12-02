const CACHE = 'dial-v14';
const ASSETS = ['./', './index.html', './icon-192.png', './icon-512.png',
  './img/intro-1.png', './img/intro-2.png', './img/intro-3.png', './img/intro-4.png',
  './img/note-up.png', './img/note-down.png'];
// No automatic skipWaiting: the page shows an update popup and asks us to activate.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(ch => ch.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request))
  );
});
