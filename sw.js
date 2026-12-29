// VERIP Inspection – service worker : l'application s'ouvre sans réseau.
const VERSION = 'verip-terrain-v3-20';
const FILES = ['./', './index.html', './manifest.webmanifest', './catalogue.js',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
// Bibliothèques gratuites (lecture des PDF, création de documents) gardées dans l'appareil
const CDN = ['https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/pdf.min.mjs', 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/pdf.worker.min.mjs', 'https://cdn.jsdelivr.net/npm/jszip@3.10.2/dist/jszip.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(async c => {
    // cache:'reload' : toujours la version la plus récente du serveur, jamais une ancienne copie du navigateur
    await c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})));
    await Promise.all(CDN.map(u => fetch(u, {mode: 'cors'}).then(r => r.ok && c.put(u, r)).catch(() => {})));
  }).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const cdn = url.hostname === 'cdn.jsdelivr.net';
  if (url.origin !== location.origin && !cdn) return; // les envois vers PILOTAGE ne passent jamais par le cache
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('./index.html').then(r => r || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req.url).then(r => r || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req.url, copy)); }
    return res;
  })));
});
