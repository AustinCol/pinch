const RELEASE = '0.9.10',
  BUILD = 'cfb44703a362';
const ROOT = self.registration.scope;
const PREFIX = 'pinch-' + ROOT + '-';
const VERSION = PREFIX + RELEASE + '-' + BUILD;
const CORE = ["index.html", "style.css", "pinch.js", "logo.png", "salt.png", "icon.png", "icon-192.png", "apple-touch-icon.png", "manifest.webmanifest", "dish-wings.png", "dish-curry.png"],
  OPTIONAL = ["chi_sim.traineddata.gz", "eng.traineddata.gz", "lib-pdf.min.mjs", "lib-pdf.worker.min.mjs", "lib-tesseract-core-lstm.wasm.js", "lib-tesseract.min.js", "lib-worker.min.js"],
  STARTUP = ["start-1024-1366-2-dark.png", "start-1024-1366-2-light.png", "start-375-667-2-dark.png", "start-375-667-2-light.png", "start-375-812-3-dark.png", "start-375-812-3-light.png", "start-390-844-3-dark.png", "start-390-844-3-light.png", "start-393-852-3-dark.png", "start-393-852-3-light.png", "start-402-874-3-dark.png", "start-402-874-3-light.png", "start-414-896-2-dark.png", "start-414-896-2-light.png", "start-414-896-3-dark.png", "start-414-896-3-light.png", "start-428-926-3-dark.png", "start-428-926-3-light.png", "start-430-932-3-dark.png", "start-430-932-3-light.png", "start-440-956-3-dark.png", "start-440-956-3-light.png", "start-768-1024-2-dark.png", "start-768-1024-2-light.png", "start-820-1180-2-dark.png", "start-820-1180-2-light.png", "start-834-1194-2-dark.png", "start-834-1194-2-light.png"];
const SIZES = {"index.html": 22268, "style.css": 92127, "pinch.js": 465482, "logo.png": 133629, "salt.png": 94744, "icon.png": 21223, "icon-192.png": 7215, "apple-touch-icon.png": 6968, "manifest.webmanifest": 361, "dish-wings.png": 405230, "dish-curry.png": 358964, "chi_sim.traineddata.gz": 1718768, "eng.traineddata.gz": 2952873, "lib-pdf.min.mjs": 352645, "lib-pdf.worker.min.mjs": 1375838, "lib-tesseract-core-lstm.wasm.js": 3954181, "lib-tesseract.min.js": 62961, "lib-worker.min.js": 111162, "start-1024-1366-2-dark.png": 526652, "start-1024-1366-2-light.png": 543738, "start-375-667-2-dark.png": 115338, "start-375-667-2-light.png": 118615, "start-375-812-3-dark.png": 242178, "start-375-812-3-light.png": 250402, "start-390-844-3-dark.png": 258648, "start-390-844-3-light.png": 267945, "start-393-852-3-dark.png": 262503, "start-393-852-3-light.png": 271651, "start-402-874-3-dark.png": 273144, "start-402-874-3-light.png": 282257, "start-414-896-2-dark.png": 142380, "start-414-896-2-light.png": 146422, "start-414-896-3-dark.png": 287359, "start-414-896-3-light.png": 298221, "start-428-926-3-dark.png": 304144, "start-428-926-3-light.png": 315658, "start-430-932-3-dark.png": 304312, "start-430-932-3-light.png": 316638, "start-440-956-3-dark.png": 321896, "start-440-956-3-light.png": 332295, "start-768-1024-2-dark.png": 315083, "start-768-1024-2-light.png": 325458, "start-820-1180-2-dark.png": 378572, "start-820-1180-2-light.png": 391562, "start-834-1194-2-dark.png": 388236, "start-834-1194-2-light.png": 401891};
const HASHES = {"index.html": "f853f9b9a345d004fb1f0f840fd0af11294723712d99dd2bcfed7ea9713ca911", "style.css": "94edaeb7a0beca3829285f19cfd832fefd5af7b7529b86215252ff041f472bab", "pinch.js": "1bfed82e15f56070dd988d0b498ebf70c92274f9aadd53b77633de1da9a235e6", "logo.png": "3b35181a6d9562fb812aa36e164b96c36fac747b5b6d1cc0bca2f7607fbcac5a", "salt.png": "fe10c78c23fc29efa66aac0d5e04ee5c65a595f97c7d07e8a318e4eb81977423", "icon.png": "ee0dac2389be8ab5971ce3986824c19571f4d07888ee3332cc87be0876115eea", "icon-192.png": "d59f3dcc43cc4f319b5dbc30756ff78fb2e71296cd9b59018b8f8544ec99ed2b", "apple-touch-icon.png": "a917c05844c20fad25688e3335e8ffb03038bcf68880e0db0679a7eae46b1f89", "manifest.webmanifest": "40547e65dfaa10676ff5e8a73fa79d90bf4ae36dc3306b80b034962b319f7134", "dish-wings.png": "b6bcbfe0d37e5120584e7f4edc1d729afa73753d2f0c25c73219b82936116bcb", "dish-curry.png": "464f560a778f7b7484998ec9329255a567e80d0d47817ff1193bce2c40eec207", "chi_sim.traineddata.gz": "b8a23f10c7de500891eb458a8adc9cc58ab7f242f08b7d149f5e9aea4ad5db7c", "eng.traineddata.gz": "45b4cb346724ac1774f1c36f42f182b887bcdb28ebe63e6fff90ac41f3fcff91", "lib-pdf.min.mjs": "27fc2a057a00f92a4334ad06e17dbd7259912954e9fb7f76400bcca5fd190a9c", "lib-pdf.worker.min.mjs": "1baa1844c89c80a5b2797c916e75ab29254be46d8e9cb53cb6364d7aad84be36", "lib-tesseract-core-lstm.wasm.js": "775a35df6f2ae100e02609443e6bd5cafcd07983dd6175454ca4a432a7730687", "lib-tesseract.min.js": "10fff78484067759c43028a02a72d76d0b90eb17302bb23b58a9ec5410bc928b", "lib-worker.min.js": "38645599043239c0eb6db08a6504a92dcdc292200535f3e9339cd77c4443b842", "start-1024-1366-2-dark.png": "cf3aaadda50aee2846deac7cab64cabd67bd1da8850210b982cb788c8d79a2f7", "start-1024-1366-2-light.png": "da37c139eb0408959a80edf648b1e5ee0381f48385dfb302ebdca526395ab084", "start-375-667-2-dark.png": "ea9e7966cfdb24808ccf994320c2a892f9705c3a30c5730977c930007cf9f7a5", "start-375-667-2-light.png": "824fe423825c5f64fd1441e8598890959da3dba7bc3ad4841f44212d2b4d611f", "start-375-812-3-dark.png": "255dacaacf3f55027dbf6c5ddab4be3328641989d3534e311f8810f15daa60cb", "start-375-812-3-light.png": "c367ac256c1250dc101a255ab18ac86619c5bba52fe7fd764b47e26b58f990f7", "start-390-844-3-dark.png": "8471b7278bfd39c3cb78c2c44ab0bb1b234b44bc1e3811625e19c54aa55c0460", "start-390-844-3-light.png": "9a9637a74fbfd17114171abd1c1cc375ab85bc07ff9531d226ba6f6518065a51", "start-393-852-3-dark.png": "a1849bf2cbe127841e06a86e8b05ff431fca488ece92f892dd18f387e7028391", "start-393-852-3-light.png": "01b71b024e9cc9280471669b76e95b0d1e94a134a8c5364d663383959f67ca14", "start-402-874-3-dark.png": "00ada46379963a3ef88bce99d202a9eb1346166a90ea9ad3822bc54c2ca0c27a", "start-402-874-3-light.png": "a6877d94161c8b83ecabd58a5a646308b18cd3dc8f4a2bb70242bc37fef49418", "start-414-896-2-dark.png": "347679c8e5bae5a2f519a0dcbf15fdf45178a0e6e1717e20f118aafc65dcbc7b", "start-414-896-2-light.png": "22ca2e958c9b456d19de5ae8f58a60d31ab4727dfe67f2a2bbf65b2743b4aae0", "start-414-896-3-dark.png": "17e2dbe54e6431a094f211d39edc70227309de01cc553bd77662050203916e51", "start-414-896-3-light.png": "4f4e9ea7810a1a1e8551bc366fde6e87967234708eebd77f5298908776c60dbc", "start-428-926-3-dark.png": "ca708d7f9153d633874b66afa2746b120a38ef195fdbe20a7f754614855d5cb0", "start-428-926-3-light.png": "0c9cda64c8a32cd32c3fae40b8868b5c74837b3c7eb8cddde1972d7ef83fc91b", "start-430-932-3-dark.png": "8a2b6a535f50f0db8569f8daef799a42d08e311d4815c6a183d1c38c9f9d8d50", "start-430-932-3-light.png": "d00b2bf4f2d1c3fbcd9c2dabd6c3062075e74182267dd5ee790cf6246eb2570c", "start-440-956-3-dark.png": "23736d0a638608dcd4110e37536a35ac9555a4dad24e21b17e84cf91f4d36f0b", "start-440-956-3-light.png": "0666f5849b4ea5ef66393ebc91c6daf43a60348bc87ef2426f6394d7b04481a3", "start-768-1024-2-dark.png": "a46ddb1b5e4ed1ef17ec2b105c811915cf0463c359fc6e565f3638480882f5f5", "start-768-1024-2-light.png": "279712c7185b0f06c6ecefe53d516f3c3af647f76f485d6afaa9c1747ae04f10", "start-820-1180-2-dark.png": "a5b37d44c568cb4cda4d1060bd79f23ae5cabf294f6d840a25ddb47d7cc1c938", "start-820-1180-2-light.png": "bf9c99dabf657b6f8a2978aa16d1a56eca4c6d47688571fae297b7dbfd029fcc", "start-834-1194-2-dark.png": "0e0f31a6e976ac921b24774089ed9b844bb98941ac745daa7cdf47e8e54dbc46", "start-834-1194-2-light.png": "d8081dfc58d3e0bef01799bf2548594c118d3675a1e04e2a53da2d1356bca6c4"};
const FILES = new Set([...CORE, ...OPTIONAL, ...STARTUP]);
const href = (name) => new URL(name, ROOT).href;
async function getLatest(name) {
  const url = new URL(name, ROOT);
  url.searchParams.set('pinch-build', RELEASE + '-' + BUILD);
  const res = await fetch(url, { cache: 'reload' });
  if (!res.ok) throw Error(name + ' ' + res.status);
  const data = await res.arrayBuffer();
  if (data.byteLength !== SIZES[name]) throw Error(name + ' 大小不符，部署可能仍在更新');
  const actual = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data)), (v) =>
    v.toString(16).padStart(2, '0')
  ).join('');
  if (actual !== HASHES[name]) throw Error(name + ' 部署尚未一致');
  return new Response(data, {
    status: 200,
    headers: { 'Content-Type': res.headers.get('Content-Type') || 'application/octet-stream' },
  });
}
self.addEventListener('install', (event) =>
  event.waitUntil(
    (async () => {
      const html = await getLatest('index.html');
      if (!(await html.clone().text()).includes('name="pinch-release" content="' + RELEASE + '"'))
        throw Error('Pages 更新中');
      // Stage bytes in memory first. A failed fetch cannot leave an install cache half filled.
      const responses = [html, ...(await Promise.all(CORE.slice(1).map(getLatest)))];
      const cache = await caches.open(VERSION);
      for (const [i, name] of CORE.entries()) await cache.put(href(name), responses[i]);
      if (!(await snapshot()).core) throw Error('核心资源未全部写入');
      await self.skipWaiting();
    })()
  )
);
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      if (!(await snapshot()).core) return;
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
  if (!FILES.has(name)) return;
  if (u.searchParams.has('v') && u.searchParams.get('v') !== HASHES[name].slice(0, 12)) return;
  event.respondWith(cached(name).catch(() => new Response('PINCH! 请联网后重试', { status: 503 })));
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
      let state = await snapshot();
      if (!state.core && e.data.warm) {
        await Promise.allSettled(CORE.map(cached));
        state = await snapshot();
      }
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
