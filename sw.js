// Erst Netz, dann Zwischenspeicher: neue Versionen kommen sofort an, offline läuft die letzte.
// V muss zu ?v= in index.html passen. GitHub Pages lässt Browser Dateien 10 Minuten behalten, ohne die Nummer
// träfe eine neue index.html auf ein altes app.js. no-cache fragt deshalb immer nach.
const V = 16, C = 'mindmap-v' + V, FILES = ['./', ...['store.js', 'sync.js', 'app.js', 'emoji.js'].map(f => f + '?v=' + V), 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x.startsWith('mindmap-')).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; })
    .catch(async () => await caches.match(e.request) || caches.match(e.request, { ignoreSearch: true })));
});
