const scope = self.registration.scope
const cacheName = `weird-archives-retired-v1-${scope}`
const pageUrl = new URL('index.html', scope).href

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const response = await fetch(`${pageUrl}?desktop=1`, { cache: 'reload' })
    if (!response.ok || !(await response.clone().text()).includes('data-web-retired')) {
      throw new Error('The save transfer page is not available yet')
    }
    const cache = await caches.open(cacheName)
    await cache.put(pageUrl, response)
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names.filter(name => name.startsWith('workbox-precache-') && name.endsWith(scope))
      .map(name => caches.delete(name)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  if (event.request.method === 'GET' && event.request.mode === 'navigate' && event.request.url.startsWith(scope)) {
    event.respondWith(caches.open(cacheName).then(cache => cache.match(pageUrl)).then(page => page ?? fetch(pageUrl)))
  }
})
