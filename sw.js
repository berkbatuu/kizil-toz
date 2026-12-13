const C='kiziltoz-v6',F=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 if(!e.request.url.startsWith(self.location.origin)&&!/fonts\.(googleapis|gstatic)\.com/.test(e.request.url))return; // reklam isteklerine dokunma
 e.respondWith(fetch(e.request).then(res=>{const cl=res.clone();if(res.ok&&e.request.url.startsWith(self.location.origin))caches.open(C).then(c=>c.put(e.request,cl)).catch(()=>{});return res;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));});
