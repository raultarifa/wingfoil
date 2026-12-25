/* guarda el juego para abrirlo sin internet; con conexión, busca antes la versión nueva */
const C='wingfoil-6fd2f88f',F=['./','manifest.webmanifest','icono-180.png','icono-192.png','icono-512.png','fb.js','p/4d79245770.txt','p/13903794ae.txt','p/ce511a8e42.txt','p/6c5b5e2d5c.txt','p/73f20ea984.txt'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>fuera().catch(()=>{})))});
const fuera=async()=>{const c=await caches.open('fuera'),L='https://fonts.googleapis.com/css2?family=Kanit:ital,wght@0,500;0,600;1,800&display=swap';if(!await c.match('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js'))await c.add('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js');if(!await c.match(L)){const q=await fetch(L),t=await q.clone().text();await c.addAll(t.match(/https:[^)]+/g)||[]);await c.put(L,q)}};
let vieja=false; // las tres primeras versiones no sabían recargarse solas
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>(vieja=k.some(x=>/ef65013c|b27bb3ec|7b1ba852/.test(x)),k)).then(k=>Promise.all(k.filter(x=>x.startsWith('wingfoil-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()).then(()=>{if(vieja)clients.matchAll({type:'window'}).then(l=>l.forEach(c=>c.navigate(c.url).catch(()=>{})))})));
addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const o=new URL(r.url);
 if(/^(fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net)$/.test(o.hostname)){e.respondWith(caches.match(r,{ignoreVary:true}).then(g=>g||fetch(r).then(q=>{if(q.ok){const d=q.clone();e.waitUntil(caches.open('fuera').then(c=>c.put(r,d)))}return q})));return}
 if(o.origin!=location.origin)return;
 if(r.url.includes('/p/')){e.respondWith(caches.match(r).then(g=>g||fetch(r)));return}
 const k=r.mode=='navigate'?'./':r,red=fetch(r.mode=='navigate'?new Request(r.url,{cache:'no-cache'}):r).then(q=>{if(q.ok){const d=q.clone();e.waitUntil(caches.open(C).then(c=>c.put(k,d)))}return q});
 e.respondWith(caches.match(k).then(g=>g?Promise.race([red,new Promise(f=>setTimeout(()=>f(g),2500))]).catch(()=>g):red))});
