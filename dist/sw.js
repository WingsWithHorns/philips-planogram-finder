const CACHE = 'philips-planogram-finder-v5';
const ASSETS = ['./', './index.html', './data.js', './spots.js', './manifest.webmanifest', './assets/planogram/bay-1.jpg', './assets/planogram/bay-2.jpg', './assets/planogram/bay-3.jpg', './assets/planogram/bay-4.jpg', './assets/planogram/bay-5.jpg', './assets/planogram/bay-6.jpg', './assets/planogram/bay-7.jpg'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => event.respondWith(caches.match(event.request).then(hit => hit || fetch(event.request))));
