const CACHE_NAME = "kantin-kvks-v1";
const OFFLINE_FALLBACK_PAGE = "./index.html";
const APP_SHELL = [
  "./",
  "./index.html",
  "./privasi.html",
  "./manifest.json",
  "./css/style.css",
  "./js/app.js",
  "./img/logo.png",
  "./img/icon-192.png",
  "./img/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter(
              (cacheName) =>
                cacheName.startsWith("kantin-kvks-") &&
                cacheName !== CACHE_NAME,
            )
            .map((cacheName) => caches.delete(cacheName)),
        ),
      )
      .then(() => {
        if (self.registration.navigationPreload) {
          return self.registration.navigationPreload.enable();
        }
      })
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const preloadResponse = await event.preloadResponse;
        if (preloadResponse) {
          return preloadResponse;
        }

        return await fetch(request);
      } catch (error) {
        const cachedResponse = await caches.match(request);
        const fallbackResponse =
          cachedResponse || await caches.match(OFFLINE_FALLBACK_PAGE);

        if (fallbackResponse) {
          return fallbackResponse;
        }

        throw error;
      }
    })());
    return;
  }

  event.respondWith(
    caches.match(request).then((cachedResponse) => cachedResponse || fetch(request)),
  );
});
