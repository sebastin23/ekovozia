/* Ekovozia: service worker mínimo. No guarda nada en caché: siempre pide la versión actual a internet,
   así nunca se queda una copia vieja de la web. Solo existe para que el navegador permita instalarla como app. */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.mode === "navigate") e.respondWith(fetch(e.request));
});
