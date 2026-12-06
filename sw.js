// Mappe Concettuali – service worker: tiene una copia del programma per usarlo anche senza internet.
const CACHE = "mappe-concettuali-v1";
const FILE = ["./", "index.html", "app.js", "motore.js", "manifest.webmanifest", "icona.svg", "icona-192.png", "vendor/fflate.mjs",
  "vendor/font/lexend-latin-wght-normal.woff2", "vendor/font/lexend-latin-ext-wght-normal.woff2",
  "vendor/font/atkinson-hyperlegible-latin-400-normal.woff2", "vendor/font/atkinson-hyperlegible-latin-700-normal.woff2", "vendor/font/opendyslexic-latin-400-normal.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith(self.location.origin)) return;
  // prima la rete (per avere sempre l'ultima versione), poi la copia salvata
  e.respondWith(fetch(r).then(risp => {
    if (risp.ok && new URL(r.url).pathname.startsWith(new URL("./", self.location).pathname)) { const c = risp.clone(); caches.open(CACHE).then(x => x.put(r, c)); }
    return risp;
  }).catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || caches.match("./"))));
});
