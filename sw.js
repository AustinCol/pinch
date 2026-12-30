const PREFIX='pinch-'+self.registration.scope+'-',VERSION=PREFIX+'2638b4f8ad56'
const FILES=["./index.html", "./icon.png", "./manifest.webmanifest"]
self.addEventListener('install',e=>e.waitUntil((async()=>{
 let cache=await caches.open(VERSION)
 for(let i=0;i<FILES.length;i+=12)await cache.addAll(FILES.slice(i,i+12).map(x=>new Request(x,{cache:'reload'})))
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(let k of await caches.keys())if(k.startsWith(PREFIX)&&k!==VERSION)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 let u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 if(u.pathname===new URL(self.registration.scope).pathname)u.pathname+='index.html'
 e.respondWith(caches.open(VERSION).then(c=>c.match(u.href,{ignoreSearch:true})).then(r=>r||fetch(e.request)))
})
