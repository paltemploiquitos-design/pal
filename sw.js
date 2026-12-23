// Portal PAL: siempre busca la version mas reciente; usa la copia guardada solo si no hay senal.
const C = 'pal-v3';
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'icon-pal-v2-192.png', 'icon-pal-v2-512.png', 'logo-cero-accidentes.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.pathname.startsWith('/pal/')) return;
  e.respondWith(
    fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
