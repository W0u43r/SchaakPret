/* Offline spelen: eerst het netwerk proberen, anders de bewaarde versie. Bij elke wijziging CACHE ophogen, en ook ?v= in index.html. */
const CACHE = "schaakpret-33";
const NODIG = ["./", "index.html", "css/stijl.css", "manifest.json", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png",
  "motor/stockfish-19-lite-single.js", "motor/stockfish-19-lite-single.wasm",
  ...["schaak", "denk", "openingen", "evaluaties", "maia", "straf", "bord", "opslag", "sync", "motor", "uitleg", "namen", "regels", "beginnen", "plannen", "opgaven", "stellingen", "stellingen-extra", "stellingen-club", "ookgoed", "voorbeelden", "landschap", "leerpad", "partijen", "naspelen", "waarschijnlijk", "oefenpartij", "planvragen", "planoefen", "eigen", "app"].map((n) => `js/${n}.js`)];
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(NODIG.map((n) => new Request(n, { cache: "reload" }))))); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys()
  .then((k) => Promise.all(k.filter((n) => n.startsWith("schaakpret-") && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then((r) => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, k))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
