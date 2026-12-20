const C='sotay-v11',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].concat(['chao','cam-xu','bo-tien','tinh-toan','om-xu','an-mung','vi-rong','bat-ngo','suy-nghi','ngu','khich-le','phan-tich','nhan-luong','sieu-thi','qr','bao-ve','tich-luy','nuoi-duong','chinh-phuc','uu-dai','hoc','kiem-soat','yeu-thuong','du-lich'].map(n=>'mascot/'+n+'.png'));
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.pathname.endsWith('version.json'))return;
  const fresh=e.request.mode==='navigate'||/\.(html|webmanifest)$|\/$/.test(u.pathname);
  e.respondWith((fresh?fetch(u.href,{cache:'no-store',credentials:'same-origin'}):fetch(e.request)).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
