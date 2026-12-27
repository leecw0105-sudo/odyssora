/* 껍데기(글, 코드, 글꼴)만 담아 둔다. 화면은 늘 새것을 먼저 받고, 신호가 없을 때만 담아 둔 것을 쓴다. */
const V='od-058aaf0f',B='/',SHELL=[B,B+'app.058aaf0f.js',B+'style.058aaf0f.css',B+'font/jost.058aaf0f.woff',B+'icon/icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.match(B)));return}
 if(/\.[0-9a-f]{8}\.(js|css|woff)$/.test(u.pathname))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x})));
});
