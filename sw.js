const PREFIX='pinch-'+self.registration.scope+'-';
const VERSION=PREFIX+'0.9.1-ec230b6bedd3';
const HOME=new URL('index.html',self.registration.scope).href;
const FILES=[HOME,...['icon.png','manifest.webmanifest'].map(name=>new URL(name,self.registration.scope).href)];
self.addEventListener('install',event=>event.waitUntil((async()=>{
  // Never activate a partial cache or pair this worker with a stale Pages HTML.
  const cache=await caches.open(VERSION);
  for(const url of FILES){
    const req=new URL(url);
    req.searchParams.set('pinch-build','ec230b6bedd3');
    const response=await fetch(req.href,{cache:'reload'});
    if(!response.ok)throw Error('Unavailable '+url);
    if(url===HOME){
      const reader=response.clone().body.getReader();
      let first='';
      while(first.length<512){
        const part=await reader.read();
        if(part.done)break;
        first+=new TextDecoder().decode(part.value.slice(0,1024));
      }
      reader.cancel().catch(()=>{});
      if(!first.includes('name="pinch-release" content="0.9.1"'))throw Error('Pages update pending');
    }
    await cache.put(url,response);
  }
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await self.clients.claim();
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==VERSION).map(key=>caches.delete(key)));
})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const u=new URL(event.request.url);
  u.search='';u.hash='';
  const target=u.href===self.registration.scope ? HOME : u.href;
  if(!FILES.includes(target))return;
  event.respondWith((async()=>{
    const response=await (await caches.open(VERSION)).match(target);
    return response||fetch(event.request);
  })());
});
