/* guarda el juego para abrirlo sin internet; con conexión, busca antes la versión nueva */
const C='wingfoil-f246b3bd',F=['./','manifest.webmanifest','icono-180.png','icono-192.png','icono-512.png','fb.js'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('wingfoil-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 const k=r.mode=='navigate'?'./':r,red=fetch(r).then(q=>{if(q.ok){const d=q.clone();e.waitUntil(caches.open(C).then(c=>c.put(k,d)))}return q});
 e.respondWith(caches.match(k).then(g=>g?Promise.race([red,new Promise(f=>setTimeout(()=>f(g),2500))]).catch(()=>g):red))});
