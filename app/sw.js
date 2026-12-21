// Simulador CNC - service worker (5.340.0): so o necessario para o Windows/Edge instalar como aplicativo.
// NAO guarda nada em cache: o Simulador sempre vem do servidor local (atualizacao pela main continua como antes).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;   // so a pagina; o resto (/fs, /argus, /ping) vai direto
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><title>Simulador CNC</title><body style="font:16px Segoe UI,sans-serif;background:#1e293b;color:#fff;padding:40px">' +
    '<h2>Simulador CNC</h2><p>O servidor do Simulador n\u00e3o est\u00e1 ligado neste PC.</p><p>Abra pelo atalho <b>Simulador CNC</b> da \u00c1rea de Trabalho.</p>',
    { headers: { "Content-Type": "text/html; charset=utf-8" } })));
});
