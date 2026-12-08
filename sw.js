const CACHE_PREFIX = "dan-so-thon-";
let CURRENT_CACHE = CACHE_PREFIX + "1.0.0";
const STATIC_ASSETS = ["./", "./index.html", "./manifest.json", "./version.json", "https://cdn.sheetjs.com/xlsx-0.20.2/package/dist/xlsx.full.min.js"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    fetch("./version.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((verData) => {
        if (verData && verData.version) CURRENT_CACHE = CACHE_PREFIX + verData.version;
        return caches.open(CURRENT_CACHE).then((cache) => cache.addAll(STATIC_ASSETS));
      })
      .catch(() => caches.open(CURRENT_CACHE).then((cache) => cache.addAll(STATIC_ASSETS)))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CURRENT_CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.pathname.endsWith("/version.json")) {
    event.respondWith(fetch(req, { cache: "no-store" }).catch(() => caches.match(req)));
    return;
  }
  if (req.mode === "navigate" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/")) {
    event.respondWith(
      fetch(req).then((res) => {
        const clone = res.clone();
        caches.open(CURRENT_CACHE).then((c) => c.put(req, clone));
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }
  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req).then((res) => {
      if (res && res.status === 200) {
        const clone = res.clone();
        caches.open(CURRENT_CACHE).then((c) => c.put(req, clone));
      }
      return res;
    }))
  );
});
