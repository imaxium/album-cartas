// Sube el número de V al publicar cambios. Las fotos van aparte para no perderlas al actualizar.
const V='album-v3', FOTOS='fotos-v1', DATOS='datos-v1', F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('album-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const red=async(e,n)=>{try{const r=await fetch(e.request);if(r.ok){const c=r.clone();e.waitUntil(caches.open(n).then(x=>x.put(e.request,c)))}return r}catch(x){const c=await caches.match(e.request);if(c)return c;throw x}};
const foto=async e=>{const c=await caches.open(FOTOS),h=await c.match(e.request.url);if(h)return h;const r=await fetch(e.request);if(r.ok&&r.type!=='opaque')e.waitUntil(c.put(e.request.url,r.clone()));return r};
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
  if(u.origin===location.origin)e.respondWith(red(e,V));
  else if(u.host==='assets.tcgdex.net'||u.host==='images.scrydex.com'||u.host==='images.scrydex.com'||u.host==='images.scrydex.com'||u.host==='images.scrydex.com')e.respondWith(foto(e));
  else if(u.host==='api.tcgdex.net'&&/\/(sets|rarities|series)(\/|$)/.test(u.pathname))e.respondWith(red(e,DATOS));
});
