// Service Worker của Bé Heo Hồng – chỉ quản lý cache của chính app này (tiền tố sotay-)
const C='sotay-v17',PFX='sotay-';
const CORE=['./','index.html','i18n.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const MAS=['chao','cam-xu','bo-tien','tinh-toan','om-xu','an-mung','vi-rong','bat-ngo','suy-nghi','ngu','khich-le','phan-tich','nhan-luong','sieu-thi','qr','bao-ve','tich-luy','nuoi-duong','chinh-phuc','uu-dai','hoc','kiem-soat','yeu-thuong','du-lich','ghi-chep','quy-du-phong','het-no','nhac-nho','lo-lang','mua-qua','mua-nha','thanh-tich','thu-gian','het-tien','chia-se','kiem-tra'].map(n=>'mascot/'+n+'.png');
const SCOPE=new URL(self.registration.scope).pathname;
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);
  await c.addAll(CORE.map(u=>new Request(u,{cache:'reload'}))); // tệp lõi: thiếu là hủy cài đặt bản mới, bản cũ vẫn chạy
  await Promise.all(MAS.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))); // ảnh: tải được bao nhiêu giữ bấy nhiêu
  await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith(PFX)&&k!==C).map(k=>caches.delete(k))); // không đụng cache của app khác cùng tên miền
  await self.clients.claim();})());});
const ok=r=>r&&r.ok&&r.type==='basic';
const offline=()=>new Response('Bé Heo Hồng đang ngoại tuyến và chưa có bản lưu của trang này.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
  const u=new URL(q.url);if(u.origin!==location.origin||!u.pathname.startsWith(SCOPE))return; // chỉ xử lý tệp của app
  if(u.pathname.endsWith('/version.json'))return; // luôn hỏi mạng để biết có bản mới
  const nav=q.mode==='navigate',fresh=nav||/\.(html|webmanifest)$/.test(u.pathname)||u.pathname.endsWith('/');
  if(fresh){ // trang chính: ưu tiên mạng, mất mạng thì dùng bản đã lưu
    e.respondWith((async()=>{const c=await caches.open(C);
      try{const r=await fetch(u.href,{cache:'no-store',credentials:'same-origin'});
        if(ok(r)){const key=nav||u.pathname===SCOPE?'./':u.pathname.slice(SCOPE.length);e.waitUntil(c.put(key,r.clone()));}
        if(r.ok||!nav)return r;}catch(err){}
      return (await c.match(q,{ignoreSearch:true}))||(nav?(await c.match('./'))||(await c.match('index.html')):null)||offline();})());return;}
  // ảnh, biểu tượng: ưu tiên bản đã lưu (đổi phiên bản thì cài lại), thiếu thì tải và lưu
  e.respondWith((async()=>{const c=await caches.open(C),m=await c.match(q,{ignoreSearch:true});if(m)return m;
    try{const r=await fetch(q);if(ok(r))e.waitUntil(c.put(q,r.clone()));return r;}catch(err){return offline();}})());});
