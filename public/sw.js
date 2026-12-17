/* Cache only a self-contained offline notice. Never cache application HTML, data, API or RSC. */
const CACHE = "te-offline-v2";
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.add("/offline.html")).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("te-offline-") && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.mode !== "navigate" || new URL(request.url).origin !== self.location.origin) return;
  const offline = async () => (await caches.match("/offline.html")) || new Response("Offline — reconnect to open Traffic Engine.", {status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
  event.respondWith(self.navigator.onLine === false ? offline() : fetch(request,{cache:"no-store"}).catch(offline));
});
