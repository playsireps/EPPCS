/* Service worker – Correction EPPCS – N'EPS numérique – Emilie BIDAULT et Quentin DELISLE
   L'application fonctionne hors connexion.
   Seuls les anciens caches de CETTE application sont effacés : les autres applications N'EPS du même site gardent les leurs. */
const VERSION = "eppcs-v5-27";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./v5.css?v=5.27", "./ancien.js?v=5.27", "./v5.js?v=5.27", "./exp.js?v=5.27", "./res.js?v=5.27", "./txt.js?v=5.27", "./ent.js?v=5.27", "./fiches.js?v=5.27", "./suivi.js?v=5.27", "./travail.js?v=5.27", "./avis.js?v=5.27", "./secours.js?v=5.27", "./accueil.js?v=5.27", "./code.js?v=5.27", "./sauve.js?v=5.27", "./citer.js?v=5.27", "./img/P1.jpg?v=5.27", "./img/P2.jpg?v=5.27", "./img/P3.jpg?v=5.27", "./img/P4.jpg?v=5.27", "./img/P5.jpg?v=5.27", "./img/P6.jpg?v=5.27", "./img/P7.jpg?v=5.27", "./img/P8.jpg?v=5.27", "./img/r1.jpg?v=5.27", "./img/r2.jpg?v=5.27", "./img/r3.jpg?v=5.27", "./img/r4.jpg?v=5.27", "./img/bande.jpg?v=5.27", "./img/e.jpg?v=5.27", "./img/o.jpg?v=5.27", "./fiches/AQ1-Q1.pdf", "./fiches/AQ1-Q2.pdf", "./fiches/AQ1-Q3.pdf", "./fiches/AQ2-Q1.pdf", "./fiches/AQ2-Q2.pdf", "./fiches/AQ2-Q3.pdf", "./fiches/AQ3-Q1.pdf", "./fiches/AQ3-Q2.pdf", "./fiches/AQ3-Q3.pdf",  "./fiches/AQ4-Q1.pdf", "./fiches/AQ4-Q2.pdf", "./fiches/AQ4-Q3.pdf", "./fiches/AQ4-Q4.pdf", "./fiches/AQ4-Q5.pdf", "./fiches/AQ4-Q6.pdf", "./fiches/AQ4-Q7.pdf", "./fiches/AQ5-Q1.pdf", "./fiches/AQ5-Q2.pdf", "./fiches/AQ5-Q3.pdf", "./fiches/AQ6-Q1.pdf", "./fiches/AQ6-Q2.pdf", "./fiches/AQ6-Q3.pdf", "./fiches/AQ7-Q1.pdf", "./fiches/AQ7-Q2.pdf", "./fiches/AQ8-Q1.pdf", "./fiches/AQ8-Q2.pdf", "./fiches/AQ8-Q3.pdf", "./fiches/AQ8-Q4.pdf", "./lib/atkinson-next.woff2",
  "./favicon.ico", "./icons/icon-32.png", "./icons/icon-152.png", "./icons/icon-167.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-192.png", "./icons/icon-maskable-512.png", "./icons/icon-180.png", "./lib/zxing-reader.js", "./lib/zxing_reader.wasm"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => {
    const neuf = u => new Request(u, { cache: "reload" }), image = u => u.startsWith("./img/");
    // Les images sont facultatives : si le réseau les refuse, l'application s'installe quand même et les redemande plus tard
    return c.addAll(SHELL.filter(u => !image(u)).map(neuf)).then(() => Promise.all(SHELL.filter(image).map(u => c.add(neuf(u)).catch(() => {}))));
  }).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("eppcs-") && !k.startsWith(VERSION)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Polices Google : servies depuis le cache, mises à jour en arrière-plan
  if (url.host === "fonts.googleapis.com" || url.host === "fonts.gstatic.com") {
    e.respondWith(caches.open(VERSION + "-fonts").then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  if (url.pathname.endsWith("/sw.js")) return; // toujours lu en ligne : sert à savoir si une version plus récente existe
  // Page : réseau d'abord (pour recevoir les mises à jour), cache si hors connexion
  if (req.mode === "navigate" && !url.pathname.endsWith(".pdf")) {
    e.respondWith(fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then(r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put("./index.html", copy)); } return r; })
      .catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    // Une réponse en erreur ou une page de blocage à la place d'une image n'est jamais gardée
    if (r.ok && (!/\.(jpe?g|png)$/.test(url.pathname) || /^image\//.test(r.headers.get("content-type") || ""))) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  })));
});
