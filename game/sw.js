// Keeps the game on the phone, and opens the newest one when there is reception. VERSION changes with every build.
const VERSION='24b65ea092',MINE='first-line-game-',NAME=MINE+VERSION,FONTS=MINE+'fonts',LOOK=MINE+'look',PAGE='./index.html';
const FILES=[PAGE,'./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./icon-mask-512.png','./knots.js','./sea3d.js','./art-7c464cec.js','./open-bbf7fc6f.webp','./way-d0-3374ef31.webp','./way-d1-ca2b9577.webp','./way-d2-6c164bcc.webp','./way-d3-b6621cf5.webp','./way-e0-11aff47a.webp','./way-e1-c943bc42.webp','./way-e2-5b4c2cd1.webp','./way-e3-badb8a90.webp','./way-f0-cc5dae95.webp','./way-f1-c42273ec.webp','./way-f2-251e5785.webp','./way-f3-95d3a20a.webp','./way-i-d55e77b1.webp','./way-j-2a7fef11.webp'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(NAME);await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(MINE)&&k!==NAME&&k!==FONTS&&k!==LOOK)await caches.delete(k);await self.clients.claim();
 // an open page that knows how answers, and moves to the new one by itself when nothing is cut. a page from before that stays silent, and is moved here
 self.clients.matchAll({type:'window'}).then(a=>a.forEach(async c=>{if(!c.url.startsWith(self.registration.scope))return;const p=new MessageChannel(),here=await new Promise(ok=>{p.port1.onmessage=()=>ok(1);setTimeout(ok,1200,0);c.postMessage({game:VERSION},[p.port2])});
  if(!here&&c.navigate)await c.navigate(self.registration.scope)})).catch(()=>{})})())); // not awaited: the page it opens waits for this to end
// the page: from the network, and after three seconds, or with no reception, the one that is kept
const page=async net=>{const c=await caches.open(NAME),hit=await c.match(PAGE);if(!hit)return net;return Promise.race([net.catch(()=>hit),new Promise(ok=>setTimeout(ok,3000,hit))])};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(r.url))return e.respondWith((async()=>{const c=await caches.open(FONTS),hit=await c.match(r);if(hit)return hit;const a=await fetch(r);c.put(r,a.clone()).catch(()=>{});return a})());
 if(!r.url.startsWith(self.registration.scope))return;
 // the pictures of the 3D: they come down only when somebody chooses 3D, and then they stay on the phone, also through the next versions, until they change
 if(/\/look3d\.js\?/.test(r.url))return e.respondWith((async()=>{const c=await caches.open(LOOK),hit=await c.match(r);if(hit)return hit;const a=await fetch(r);if(a.ok){const b=a.clone();e.waitUntil((async()=>{for(const k of await c.keys())await c.delete(k);await c.put(r,b)})().catch(()=>{}))}return a})());
 if(r.mode==='navigate'){const net=fetch(PAGE,{cache:'no-cache'}).then(async a=>{if(!a.ok)throw Error(a.status);const b=a.clone();await(await caches.open(NAME)).put(PAGE,b);return a});e.waitUntil(net.catch(()=>{}));return e.respondWith(page(net))}
 e.respondWith((async()=>{const c=await caches.open(NAME),hit=await c.match(r,{ignoreSearch:true});return hit||fetch(r)})())});
