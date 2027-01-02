// Keeps the checklist on the phone, and opens the newest one when there is reception. VERSION changes with every build.
// It never touches what people filled in.
const VERSION='a6306aa40a',MINE='ld-skipper-page-',NAME=MINE+'n'+VERSION,PAGE='./index.html';
const FILES=['./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./icon-mask-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(NAME);await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{let old=false;for(const k of await caches.keys())if(k.startsWith(MINE)&&k!==NAME){const a=await(await caches.open(k)).match('./index.html'),t=a?await a.text():'';old=old||!t.includes('const APPV=');await caches.delete(k)}await self.clients.claim();
 // a page from before 1 Jan 2027 20:40 can't tell that there is a newer one: whoever has one open gets the new page now, once. What was filled in is kept as it is typed
 if(old)for(const c of await self.clients.matchAll({type:'window'}))if(!c.url.startsWith(self.registration.scope+'shared'))c.navigate?.(self.registration.scope)?.catch(()=>{})})())); // not awaited: the page it opens waits for this to end
// the page: from the network, and after two and a half seconds, or with no reception, the one that is kept
const page=async net=>{const c=await caches.open(NAME),hit=await c.match(PAGE);if(!hit)return net;return Promise.race([net.catch(()=>hit),new Promise(ok=>setTimeout(ok,2500,hit))])};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 const p=r.url.slice(self.registration.scope.length).split(/[?#]/)[0];if(p==='shared'||p.startsWith('shared/'))return; // the shared boat checks look after themselves
 if(r.mode==='navigate'){const net=fetch(PAGE,{cache:'no-cache'}).then(async a=>{if(!a.ok)throw Error(a.status);const b=a.clone();await(await caches.open(NAME)).put(PAGE,b);return a});e.waitUntil(net.catch(()=>{}));return e.respondWith(page(net))}
 e.respondWith((async()=>{const c=await caches.open(NAME),hit=await c.match(r,{ignoreSearch:true});return hit||fetch(r)})())});
