// Keeps the game on the phone. VERSION changes with every build; an update shows the next time it is opened.
const VERSION='5581a45910',MINE='first-line-game-',NAME=MINE+VERSION,FONTS=MINE+'fonts';
const FILES=['./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./icon-mask-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(NAME);await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(MINE)&&k!==NAME&&k!==FONTS)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(r.url))return e.respondWith((async()=>{const c=await caches.open(FONTS),hit=await c.match(r);if(hit)return hit;const a=await fetch(r);c.put(r,a.clone()).catch(()=>{});return a})());
 if(!r.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(NAME),hit=await c.match(r.mode==='navigate'?'./index.html':r,{ignoreSearch:true});return hit||fetch(r)})())});
