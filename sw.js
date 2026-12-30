const RELEASE = '0.9.4',
  BUILD = 'dea187adb529';
const ROOT = self.registration.scope;
const PREFIX = 'pinch-' + ROOT + '-';
const VERSION = PREFIX + RELEASE + '-' + BUILD;
const CORE = ["index.html", "style.css", "pinch.js", "logo.png", "salt.png", "icon.png", "manifest.webmanifest", "dish-wings.png", "dish-curry.png"],
  OPTIONAL = ["chi_sim.traineddata.gz", "eng.traineddata.gz", "lib-pdf.min.mjs", "lib-pdf.worker.min.mjs", "lib-tesseract-core-lstm.wasm.js", "lib-tesseract.min.js", "lib-worker.min.js"],
  STARTUP = ["start-1024-1366-2-dark.png", "start-1024-1366-2-light.png", "start-375-667-2-dark.png", "start-375-667-2-light.png", "start-375-812-3-dark.png", "start-375-812-3-light.png", "start-390-844-3-dark.png", "start-390-844-3-light.png", "start-393-852-3-dark.png", "start-393-852-3-light.png", "start-402-874-3-dark.png", "start-402-874-3-light.png", "start-414-896-2-dark.png", "start-414-896-2-light.png", "start-414-896-3-dark.png", "start-414-896-3-light.png", "start-428-926-3-dark.png", "start-428-926-3-light.png", "start-430-932-3-dark.png", "start-430-932-3-light.png", "start-440-956-3-dark.png", "start-440-956-3-light.png", "start-768-1024-2-dark.png", "start-768-1024-2-light.png", "start-820-1180-2-dark.png", "start-820-1180-2-light.png", "start-834-1194-2-dark.png", "start-834-1194-2-light.png"];
const SIZES = {"index.html": 17635, "style.css": 80493, "pinch.js": 381412, "logo.png": 133629, "salt.png": 94744, "icon.png": 318318, "manifest.webmanifest": 262, "dish-wings.png": 405230, "dish-curry.png": 358964, "chi_sim.traineddata.gz": 1718768, "eng.traineddata.gz": 2952873, "lib-pdf.min.mjs": 352645, "lib-pdf.worker.min.mjs": 1375838, "lib-tesseract-core-lstm.wasm.js": 3954181, "lib-tesseract.min.js": 62961, "lib-worker.min.js": 111162, "start-1024-1366-2-dark.png": 526652, "start-1024-1366-2-light.png": 543738, "start-375-667-2-dark.png": 115338, "start-375-667-2-light.png": 118615, "start-375-812-3-dark.png": 242178, "start-375-812-3-light.png": 250402, "start-390-844-3-dark.png": 258648, "start-390-844-3-light.png": 267945, "start-393-852-3-dark.png": 262503, "start-393-852-3-light.png": 271651, "start-402-874-3-dark.png": 273144, "start-402-874-3-light.png": 282257, "start-414-896-2-dark.png": 142380, "start-414-896-2-light.png": 146422, "start-414-896-3-dark.png": 287359, "start-414-896-3-light.png": 298221, "start-428-926-3-dark.png": 304144, "start-428-926-3-light.png": 315658, "start-430-932-3-dark.png": 304312, "start-430-932-3-light.png": 316638, "start-440-956-3-dark.png": 321896, "start-440-956-3-light.png": 332295, "start-768-1024-2-dark.png": 315083, "start-768-1024-2-light.png": 325458, "start-820-1180-2-dark.png": 378572, "start-820-1180-2-light.png": 391562, "start-834-1194-2-dark.png": 388236, "start-834-1194-2-light.png": 401891};
const FILES = new Set([...CORE, ...OPTIONAL, ...STARTUP]);
const href = (name) => new URL(name, ROOT).href;
async function getLatest(name) {
  const url = new URL(name, ROOT);
  url.searchParams.set('pinch-build', BUILD);
  const res = await fetch(url, { cache: 'reload' });
  if (!res.ok) throw Error(name + ' ' + res.status);
  const data = await res.arrayBuffer();
  if (data.byteLength !== SIZES[name]) throw Error(name + ' 大小不符，部署可能仍在更新');
  return new Response(data, {
    status: 200,
    headers: { 'Content-Type': res.headers.get('Content-Type') || 'application/octet-stream' },
  });
}
self.addEventListener('install', (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(VERSION);
      const html = await getLatest('index.html');
      if (!(await html.clone().text()).includes('name="pinch-release" content="' + RELEASE + '"'))
        throw Error('Pages 更新中');
      await cache.put(href('index.html'), html);
      await Promise.all(CORE.slice(1).map(async (name) => cache.put(href(name), await getLatest(name))));
      await self.skipWaiting();
    })()
  )
);
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      await self.clients.claim();
      for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== VERSION) await caches.delete(k);
    })()
  )
);
async function cached(name) {
  const c = await caches.open(VERSION),
    key = href(name);
  const old = await c.match(key);
  if (old) return old;
  const res = await getLatest(name);
  await c.put(key, res.clone());
  return res;
}
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const u = new URL(event.request.url);
  if (!u.href.startsWith(ROOT)) return;
  const name = u.pathname.slice(new URL(ROOT).pathname.length) || 'index.html';
  if (FILES.has(name)) event.respondWith(cached(name).catch(() => fetch(event.request)));
});
let warming;
async function snapshot() {
  const cache = await caches.open(VERSION);
  const missing = async (list) =>
    (await Promise.all(list.map(async (k) => ((await cache.match(href(k))) ? '' : k)))).filter(Boolean);
  return {
    type: 'offline-status',
    release: RELEASE,
    core: !(await missing(CORE)).length,
    missing: await missing(OPTIONAL),
  };
}
async function warm() {
  // One missing model cannot keep the shell or already cached import tools from reporting ready.
  const failed = [];
  for (const name of OPTIONAL) {
    try {
      await cached(name);
    } catch {
      failed.push(name);
    }
  }
  return failed;
}
self.addEventListener('message', (e) => {
  if (e.data?.type !== 'pinch-status') return;
  const send = (data) => e.source?.postMessage(data);
  e.waitUntil(
    (async () => {
      const state = await snapshot();
      send(state);
      if (!e.data.warm || !state.core || !state.missing.length || e.data.release !== RELEASE) return;
      warming ??= warm().finally(() => {
        warming = null;
      });
      const failed = await warming;
      send({ ...(await snapshot()), settled: true, failed });
    })()
  );
});
