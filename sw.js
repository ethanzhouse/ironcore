const C='fc-v4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/'])))}) ;
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  e.respondWith(
    caches.match(e.request).then(r=>{
      if(r) return r;
      return fetch(e.request).then(fr=>{
        if(fr.ok){const cr=fr.clone();caches.open(C).then(c=>c.put(e.request,cr))}
        return fr;
      }).catch(()=>caches.match(new Request('/')));
    })
  );
});
