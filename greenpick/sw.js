const CACHE = "greenpick-iphone-v19";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=gp19",
  "./app.js?v=gp19",
  "./manifest.webmanifest?v=gp19",
  "./icon.svg?v=gp19",
  "./icon-180.png?v=gp19",
  "./fonts/rubik-latin-400-normal.woff2?v=gp19",
  "./fonts/rubik-latin-500-normal.woff2?v=gp19",
  "./fonts/rubik-latin-700-normal.woff2?v=gp19",
  "./fonts/rubik-latin-ext-400-normal.woff2?v=gp19",
  "./fonts/rubik-latin-ext-500-normal.woff2?v=gp19",
  "./fonts/rubik-latin-ext-700-normal.woff2?v=gp19",
  "./fonts/kalam-latin-400-normal.woff2?v=gp19",
  "./fonts/kalam-latin-700-normal.woff2?v=gp19",
  "./fonts/kalam-latin-ext-400-normal.woff2?v=gp19",
  "./fonts/kalam-latin-ext-700-normal.woff2?v=gp19",
  "./img/strawberries.jpg",
  "./img/strawberries-2.jpg",
  "./img/tomatoes.jpg",
  "./img/greens.jpg",
  "./img/parsley.jpg",
  "./img/green-beans.jpg",
  "./img/farm-sunrise.jpg",
  "./img/farm-anatolia.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;
  const fresh = event.request.mode === "navigate" || /\.(html|css|js|webmanifest)$/.test(url.pathname);
  if (fresh) {
    event.respondWith(
      fetch(event.request)
        .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(event.request, copy)); return res; })
        .catch(() => caches.match(event.request).then((hit) => hit || caches.match("./index.html")))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((hit) => hit || fetch(event.request).then((res) => {
      const copy = res.clone(); caches.open(CACHE).then((c) => c.put(event.request, copy)); return res;
    }))
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || "./";
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    for (const c of list) { if ("focus" in c) { c.navigate(target); return c.focus(); } }
    return self.clients.openWindow(target);
  }));
});
