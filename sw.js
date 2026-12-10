---
# layout: null is required. The `path: ""` default in _config.yml applies
# `layout: default` to every file with front matter, which wraps this script
# in the HTML page layout and stops the service worker from parsing at all.
layout: null
---
const CACHE = 'feliren88-{{ site.time | date: "%s" }}';
const PRECACHE = [
  '/',
  '/solutions/',
  '/usecases/',
  '/experience/',
  '/research/',
  '/writings/',
  '/contact/',
  // Built through the same include the layout uses, so these byte-match the URLs
  // the page actually requests. A near-miss is silently fetched and stored twice.
  '{% include asset.html path="/css/styles.css" %}',
  '{% include asset.html path="/js/main.js" %}',
  '{% include asset.html path="/js/components/site-header.js" %}',
  '{% include asset.html path="/js/components/timeline.js" %}',
  '/assets/fonts/manrope-latin.woff2',
  '/assets/fonts/manrope-latin-ext.woff2',
  '/assets/fonts/spacegrotesk-latin.woff2',
  '/assets/fonts/spacegrotesk-latin-ext.woff2',
  '/assets/img/profile-450.webp',
  '/assets/img/profile.webp',
  '/assets/img/favicon.webp',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function cacheResponse(event, request, response) {
  if (!response.ok) return;
  const copy = response.clone();
  const write = caches.open(CACHE).then(cache => cache.put(request, copy));
  event.waitUntil(write.catch(() => {}));
}

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;

  if ((request.headers.get('Accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(request)
        .then(response => {
          cacheResponse(event, request, response);
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => cached ||
      fetch(request).then(response => {
        cacheResponse(event, request, response);
        return response;
      })
    )
  );
});
