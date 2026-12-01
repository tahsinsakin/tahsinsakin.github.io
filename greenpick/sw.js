const CACHE = "greenpick-iphone-v18b";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=gp18",
  "./app.js?v=gp18",
  "./manifest.webmanifest?v=gp18",
  "./icon.svg?v=gp18",
  "./icon-180.png?v=gp18",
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
