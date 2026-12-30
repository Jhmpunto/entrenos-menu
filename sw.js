const C='em-17';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','plato-192.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* primero la red, para coger versiones nuevas; sin internet, lo guardado. Los datos de intervals.icu nunca se guardan aquí */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.hostname==='intervals.icu'||/(version\.txt|acceso\.json)$/.test(u.pathname))return;
  e.respondWith((u.origin===location.origin?fetch(e.request,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:u.origin===location.origin}).then(r=>r||caches.match('./'))))});
