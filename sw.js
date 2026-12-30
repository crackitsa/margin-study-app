// Keeps the app working offline. Newest version when online, saved copy when not.
const C='margin-1.3',F=['./','app/','app/style.css','app/econ.js','app/biz.js','app/graphs.js','app/answers.js','app/native.js','app/app.js','app/fonts/gabarito-latin-wght-normal.woff2','app/fonts/figtree-latin-wght-normal.woff2','app/fonts/shantell-sans-latin-wght-normal.woff2','icon-512.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('margin-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\.apk$|version\.json$/.test(u.pathname))return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
