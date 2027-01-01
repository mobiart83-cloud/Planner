const C='planner-v1',FILES=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method!=='GET'||(u.origin!==location.origin&&!u.hostname.endsWith('gstatic.com')&&u.hostname!=='fonts.googleapis.com'))return;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:u.origin===location.origin});
const net=fetch(r).then(async res=>{if(res.ok||res.type==='opaque')await c.put(r,res.clone());return res});
if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
