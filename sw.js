// ইন্টারনেট থাকলে সবসময় নতুন সংস্করণ আনে; না থাকলে শেষ জমা রাখা কপি দেখায়।
const CACHE = 'prosno-v11';
const SHELL = ['./', 'index.html', 'notes.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'sets/index.json', 'sets/set1.json', 'bank/papers.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, {cache: 'no-cache'}).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
