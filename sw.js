// Adler 500 – Offline-Cache. Netz zuerst für die App selbst, Cache zuerst für Schriften und die Firebase-Bibliothek.
const CACHE = 'adler500-v15';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-180.png', './icon-512.png',
  './sounds/typewriter.wav', './fonts/fonts.css', './fonts/courier-prime-400.woff2', './fonts/inter.woff2', './fonts/newsreader.woff2',
  './firebase-config.js', './sync-firebase.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // unveränderliche Dateien: Schriften (falls noch alte Version) und die versionierte Firebase-Bibliothek
  const immutable = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/'));
  if (immutable) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); return res; })));
  } else if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); return res; }).catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
  }
});
