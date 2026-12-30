/* 껍데기(글, 코드, 글꼴)만 담아 둔다. 화면은 늘 새것을 먼저 받고, 신호가 없을 때만 담아 둔 것을 쓴다. */
const V='od-8b509125',B='/',SHELL=[B,B+'app.8b509125.js',B+'style.8b509125.css',B+'font/jost.8b509125.woff',B+'icon/icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('od-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has("range")||r.destination==="audio"||u.pathname.startsWith(B+"audio/"))return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.match(B)));return}
 if(/\/shelf\.[0-9a-f]{8}\.(json|bin)$/.test(u.pathname)||/\.[0-9a-f]{8}\.(js|css|woff)$/.test(u.pathname))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x})));
});
