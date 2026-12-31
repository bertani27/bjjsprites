// Offline copy for when the app is installed on the Home Screen: files are kept as they are first used.
const C = "jj-1";
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(["./", "style.css", "sound.js", "app.js"])).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => { if (e.request.method !== "GET") return; const big = /\/(f|art|fonts)\//.test(e.request.url);
  e.respondWith(caches.open(C).then(async c => { const hit = await c.match(e.request); if (hit && big) return hit; try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; } catch (x) { if (hit) return hit; throw x; } })); });
