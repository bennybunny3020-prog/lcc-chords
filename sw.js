const C='lcc-v5',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','poster-top.jpg','poster-foot.jpg'],FC='https://fonts.googleapis.com/css2?family=Permanent+Marker&display=swap';
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(F.map(u=>new Request(u,{cache:'reload'})));try{const r=await fetch(FC),css=await r.clone().text();await c.put(FC,r);for(const u of css.match(/https:[^)'"\s]+\.(?:woff2|woff|ttf)/g)||[]){try{await c.add(u)}catch(_){}}}catch(_){}await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin===location.origin&&(u.pathname.endsWith('lineup.json')||u.pathname.endsWith('admin.json'))){
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())));
  return;
 }
 if(u.origin===location.origin&&(e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html'))){
  const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put('index.html',cp))}return r});
  const wait=new Promise(res=>setTimeout(()=>res(null),3000));
  e.respondWith(Promise.race([net.catch(()=>null),wait]).then(r=>r||caches.match('index.html',{ignoreSearch:true})).then(r=>r||net));
  return;
 }
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(m=>m||fetch(e.request).then(r=>{if(r.ok&&u.origin===location.origin)caches.open(C).then(c=>c.put(e.request,r.clone()));return r})));
});
