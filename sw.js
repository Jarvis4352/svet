const C='svet1';
self.addEventListener('fetch',e=>{const r=e.request;if(!r.url.startsWith(self.location.origin))return;
e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(C).then(k=>k.put(r,c));return x}).catch(()=>caches.match(r)))});
