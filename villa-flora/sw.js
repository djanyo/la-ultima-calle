const V='vf-v2';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const fresh=r.mode==='navigate'||/\.(html|js|webmanifest)$/.test(new URL(r.url).pathname);e.respondWith(caches.open(V).then(c=>fetch(r,fresh?{cache:'no-store'}:{}).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>c.match(r))))});
