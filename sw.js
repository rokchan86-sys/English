const C='verbsmash-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  if(new URL(req.url).origin!==location.origin)return; // API 등 외부는 그대로 네트워크
  e.respondWith(caches.open(C).then(c=>c.match(req).then(hit=>{
    const net=fetch(req).then(res=>{if(res&&res.status===200)c.put(req,res.clone());return res;}).catch(()=>hit);
    return hit||net;
  })));
});
