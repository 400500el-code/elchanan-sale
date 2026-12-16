// ELCHANAN SALE service worker: makes the site installable as an app.
// It always loads the newest version from the network and keeps no old copies.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request));
});
