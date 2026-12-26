// Keeps the game on the phone, and opens the newest one when there is reception. VERSION changes with every build.
const VERSION='d72579a3f3',MINE='first-line-game-',NAME=MINE+VERSION,FONTS=MINE+'fonts',PAGE='./index.html';
const FILES=[PAGE,'./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./icon-mask-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(NAME);await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(MINE)&&k!==NAME&&k!==FONTS)await caches.delete(k);await self.clients.claim();
 for(const c of await self.clients.matchAll({type:'window'}))c.postMessage({game:VERSION})})()));
// the page: from the network, and after three seconds, or with no reception, the one that is kept
const page=async net=>{const c=await caches.open(NAME),hit=await c.match(PAGE);if(!hit)return net;return Promise.race([net.catch(()=>hit),new Promise(ok=>setTimeout(ok,3000,hit))])};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(r.url))return e.respondWith((async()=>{const c=await caches.open(FONTS),hit=await c.match(r);if(hit)return hit;const a=await fetch(r);c.put(r,a.clone()).catch(()=>{});return a})());
 if(!r.url.startsWith(self.registration.scope))return;
 if(r.mode==='navigate'){const net=fetch(PAGE,{cache:'no-cache'}).then(async a=>{if(!a.ok)throw Error(a.status);const b=a.clone();await(await caches.open(NAME)).put(PAGE,b);return a});e.waitUntil(net.catch(()=>{}));return e.respondWith(page(net))}
 e.respondWith((async()=>{const c=await caches.open(NAME),hit=await c.match(r,{ignoreSearch:true});return hit||fetch(r)})())});
