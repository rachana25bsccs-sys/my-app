const CACHE_NAME = 'resume-forge-app-v1'
const APP_ROOT = new URL('./', self.registration.scope)
const APP_SHELL = [
  APP_ROOT.href,
  new URL('index.html', APP_ROOT).href,
  new URL('favicon.svg', APP_ROOT).href,
  new URL('manifest.webmanifest', APP_ROOT).href,
  new URL('icons/icon-192.png', APP_ROOT).href,
  new URL('icons/icon-512.png', APP_ROOT).href,
]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)))
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (!response.ok) return response
        return caches.open(CACHE_NAME)
          .then((cache) => cache.put(request, response.clone()).then(() => response))
      })
      .catch(async () => {
        const cached = await caches.match(request)
        if (cached) return cached
        if (request.mode === 'navigate') return caches.match(new URL('index.html', APP_ROOT))
        return Response.error()
      }),
  )
})
