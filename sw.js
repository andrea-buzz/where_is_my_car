self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open('parcheggio-v1').then((cache) => {
            return cache.addAll(['./index.html', './sw.js', './img/logo-192x192.svg', './img/logo-512x512.svg']);
        })
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
});

// Nel service worker (sw.js)
self.addEventListener('launch', (event) => {
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientList) => {
      // Se c'è già una finestra aperta, portala in primo piano
      for (const client of clientList) {
        if (client.url.includes('/index.html') && 'focus' in client) {
          return client.focus();
        }
      }
      // Altrimenti apri una nuova finestra
      return clients.openWindow('/index.html');
    })
  );
});
