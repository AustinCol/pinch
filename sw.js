const RELEASE='0.9.2', BUILD='88d7e00e7adf';
const ROOT=self.registration.scope;
const PREFIX='pinch-'+ROOT+'-';
const VERSION=PREFIX+RELEASE+'-'+BUILD;
const CORE=["index.html", "style.css", "pinch.js", "logo.png", "salt.png", "icon.png", "manifest.webmanifest"], OPTIONAL=["chi_sim.traineddata.gz", "eng.traineddata.gz", "lib-pdf.min.mjs", "lib-pdf.worker.min.mjs", "lib-tesseract-core-lstm.wasm.js", "lib-tesseract.min.js", "lib-worker.min.js"], STARTUP=["start-1024-1366-2-dark.png", "start-1024-1366-2-light.png", "start-375-667-2-dark.png", "start-375-667-2-light.png", "start-375-812-3-dark.png", "start-375-812-3-light.png", "start-390-844-3-dark.png", "start-390-844-3-light.png", "start-393-852-3-dark.png", "start-393-852-3-light.png", "start-402-874-3-dark.png", "start-402-874-3-light.png", "start-414-896-2-dark.png", "start-414-896-2-light.png", "start-414-896-3-dark.png", "start-414-896-3-light.png", "start-428-926-3-dark.png", "start-428-926-3-light.png", "start-430-932-3-dark.png", "start-430-932-3-light.png", "start-440-956-3-dark.png", "start-440-956-3-light.png", "start-768-1024-2-dark.png", "start-768-1024-2-light.png", "start-820-1180-2-dark.png", "start-820-1180-2-light.png", "start-834-1194-2-dark.png", "start-834-1194-2-light.png"];
const FILES=new Set([...CORE,...OPTIONAL,...STARTUP]);
const href=name=>new URL(name,ROOT).href;
async function getLatest(name){
  const url=new URL(name,ROOT);url.searchParams.set('pinch-build',BUILD);
  const res=await fetch(url,{cache:'reload'});
  if(!res.ok)throw Error('资源未就绪');
  return res;
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(VERSION);
  // Check the deployed page before replacing the currently working worker.
  const html=await getLatest('index.html');
  if(!(await html.clone().text()).includes('name="pinch-release" content="'+RELEASE+'"'))throw Error('Pages 更新中');
  await cache.put(href('index.html'),html);
  await Promise.all(CORE.slice(1).map(async name=>cache.put(href(name),await getLatest(name))));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await self.clients.claim();
  for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==VERSION)await caches.delete(k);
})()));
async function cached(name){
  const c=await caches.open(VERSION),key=href(name);
  const old=await c.match(key);if(old)return old;
  const res=await getLatest(name);await c.put(key,res.clone());return res;
}
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const u=new URL(event.request.url);
  if(!u.href.startsWith(ROOT))return;
  const name=u.pathname.slice(new URL(ROOT).pathname.length)||'index.html';
  if(FILES.has(name))event.respondWith(cached(name).catch(()=>fetch(event.request)));
});
let warming;
self.addEventListener('message',e=>{
  if(e.data?.type!=='warm'||e.data.version!==RELEASE)return;
  warming??=(async()=>{
    // Prefetch import tools only after the first usable screen is rendered.
    for(const name of OPTIONAL)await cached(name);
  })().finally(()=>{warming=null;});
  e.waitUntil(warming.then(()=>e.source?.postMessage({type:'offline-ready',version:RELEASE}),()=>{}));
});
