const CACHE_NAME = "sg-tracker-v2.0.1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );

  return self.clients.claim();
});

self.addEventListener("fetch", (event) => {

  const url = new URL(event.request.url);

  // 🚫 Jangan sentuh request ke luar domain (Discord, Google, dll)
  if (url.origin !== location.origin) {
    return; // biarkan browser handle langsung
  }

  // ✅ Hanya handle request internal
  event.respondWith(
    fetch(event.request)
      .catch(() => caches.match(event.request))
  );
});
