const C='darklife-v1',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// network first so updates arrive; cache only when offline
self.addEventListener('fetch',e=>{const q=e.request;
 if(q.url.startsWith('https://cdn.jsdelivr.net/npm/@lobehub/fluent-emoji-3d@1.1.0/'))return e.respondWith(caches.open('emoji').then(c=>c.match(q).then(h=>h||fetch(q).then(r=>{if(r.ok)c.put(q,r.clone());return r}))));
 if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(q,x))}return r}).catch(()=>caches.match(q,{ignoreSearch:true})))});
