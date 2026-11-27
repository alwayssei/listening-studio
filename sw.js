/* Listening Studio service worker: keeps the app usable offline.
   - App shell (html, engine, word list, icons): cached on install.
   - index.html: network first (so updates arrive), cache when offline.
   - lib/, icons/, models/: cache first.
   - Other sites (Hugging Face model files, APIs, NPR) are not touched here;
     the speech engine caches its own model files in the browser. */
const VERSION = 'ls-v2';
const SHELL = [
  './', './index.html', './manifest.webmanifest',
  './lib/wordfreq.js', './lib/transformers.min.js',
  './lib/ort-wasm-simd-threaded.jsep.mjs', './lib/ort-wasm-simd-threaded.jsep.wasm',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('ls-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // HEAD checks (the app uses them to find the bundled engine/model): answer from cache when offline
  if (req.method === 'HEAD') {
    e.respondWith(fetch(req).catch(async () => {
      const hit = await caches.match(url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.href, { ignoreSearch: true });
      return new Response(null, { status: hit ? 200 : 404 });
    }));
    return;
  }
  if (req.method !== 'GET' || req.headers.has('range')) return;

  const isPage = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  if (isPage) {
    e.respondWith(
      fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok && /\/(lib|icons|models)\//.test(url.pathname)) {
        const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy));
      }
      return res;
    }))
  );
});
