// Simulador CNC no celular (GitHub Pages) - service worker (5.342.0).
// Rede primeiro (sempre a versao mais nova da main); sem internet usa a ultima copia guardada (gera programa e guarda na fila offline).
const CACHE = "simulador-celular-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;   // GitHub API, CDN etc. vao direto
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("Simulador%20CNC.html", { ignoreSearch: true }))));
});
