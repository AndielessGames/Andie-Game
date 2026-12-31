// always try the newest version first; the saved copy is only for when there is no internet
const BOX='cattge';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(BOX).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{if(res.ok){const copy=res.clone();caches.open(BOX).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
