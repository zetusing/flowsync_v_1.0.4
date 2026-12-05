self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  // Permite que la app pase las peticiones a la red normalmente
  event.respondWith(fetch(event.request));
});
