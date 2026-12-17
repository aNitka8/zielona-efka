const CACHE = 'zef-0.40.0';
const FILES = ['./', 'index.html', 'css/style.css', 'js/data.js', 'js/days.js', 'js/today.js', 'js/data2.js', 'js/photos.js', 'js/vinegars.js', 'js/moves.js', 'js/draw.js', 'js/more.js', 'js/info.js', 'js/herbs2.js', 'js/mushrooms.js', 'js/birds.js', 'js/garden.js', 'js/gardenphotos.js', 'js/moves2.js', 'js/moves3.js', 'js/moves4.js', 'js/poses.js', 'js/howto.js', 'js/sound.js', 'js/myphotos.js', 'js/diary.js', 'js/app.js', 'js/czytnik.js', 'snd/kos.m4a', 'snd/drozd.m4a', 'snd/slowik.mp3', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'fonts/caveat-latin.woff2', 'fonts/caveat-latin-ext.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('zef-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
