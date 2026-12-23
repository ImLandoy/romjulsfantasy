// Nett først, lagra kopi når telefonen er utan nett.
const V='rf-18',S=['./','index.html','app.js','config.js','julenotter.js','manifest.webmanifest','icon-192.png','archivo-black.woff'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(S)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
const own=u.origin===location.origin,lib=['www.gstatic.com','fonts.gstatic.com','fonts.googleapis.com'].includes(u.hostname);if(!own&&!lib)return;
const put=x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(V).then(k=>k.put(r,c)))}return x};
e.respondWith(own?fetch(r,{cache:'no-cache'}).then(put).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html'))):caches.match(r).then(x=>x||fetch(r).then(put)))});
