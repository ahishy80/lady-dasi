// Keeps the checklist on the phone. VERSION changes with every build, so an update is fetched
// in the background and shows the next time it is opened. It never touches what people filled in.
const VERSION='82ddcc7961',NAME='ld-skipper-page-'+VERSION,MINE='ld-skipper-page-';
const FILES=['./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./icon-mask-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(NAME);await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(MINE)&&k!==NAME)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(NAME),hit=await c.match(r.mode==='navigate'?'./index.html':r,{ignoreSearch:true});return hit||fetch(r)})())});
