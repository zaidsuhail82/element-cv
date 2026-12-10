// Keeps the app working offline. Bump VERSION when files change.
const VERSION = 'element-cv-13';
const CORE = ['./', 'index.html', 'privacy.html', 'manifest.webmanifest', 'data/templates.json', 'fonts/ui/LeagueGothic.woff2', 'icons/icon-192.png', 'icons/favicon-64.png', 'vendor/jspdf.umd.min.js', 'fonts/Inter-400.ttf', 'fonts/Inter-400i.ttf', 'fonts/Inter-500.ttf', 'fonts/Inter-500i.ttf', 'fonts/Inter-600.ttf', 'fonts/Inter-600i.ttf', 'fonts/Inter-700.ttf', 'fonts/Inter-700i.ttf', 'fonts/Inter-800.ttf', 'fonts/Inter-800i.ttf'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && u.host !== 'cdn.jsdelivr.net')) return;
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); } return r; });
    return hit || net;
  }));
});
