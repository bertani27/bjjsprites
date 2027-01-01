// Offline copy for the installed app. Pictures and fonts never change under a name, so they are kept; the page's code is always asked from the network first, past the browser's cache, so a new version shows on the next opening.
const ASSETS = "jj-assets-1", CODE = "jj-code-2";
self.addEventListener("install", e => e.waitUntil(caches.open(CODE).then(c => c.addAll(["./", "style.css", "sound.js", "app.js"].map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== ASSETS && k !== CODE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return; const big = /\/(f|art|fonts)\//.test(e.request.url);
  e.respondWith((async () => { const c = await caches.open(big ? ASSETS : CODE), hit = await c.match(e.request, { ignoreSearch: !big }); if (hit && big) return hit;
    try { const r = await fetch(big ? e.request : new Request(e.request.url, { cache: "no-cache" })); if (r.ok) c.put(e.request, r.clone()); return r; } catch (x) { if (hit) return hit; throw x; } })()); });
