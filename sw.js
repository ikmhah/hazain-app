const C='hazain-v1',FILES=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES))));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(async c=>{
    const old=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(n=>{if(n.ok)c.put(r,n.clone());return n});
    if(old){net.catch(()=>{});return old}
    return net;
  }));
});
