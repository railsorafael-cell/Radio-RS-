const CACHE="lojinha-radio-rs-v4";
const ARQUIVOS=["./lojinha.html","./lojinha.webmanifest","./lojinha-logo.jpg","./lojinha-icone-192.png","./lojinha-icone-512.png","./lojinha-icone-maskable-512.png","./lojinha-icone-180.png","./lojinha-icone-32.png","./lojinha-icone-16.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{const copia=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copia));return r;}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./lojinha.html"))));
});
