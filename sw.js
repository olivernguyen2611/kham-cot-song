/* Dùng ngoại tuyến. Mỗi lần đổi ?v= trong index.html thì đổi V cho khớp. */
const V='3',C='kcs-'+V;
const F=['./','style.css?v='+V,'than.js?v='+V,'tinh.js?v='+V,'data.js?v='+V,'hinh.js?v='+V,'mo-hinh.js?v='+V,'mo.js?v='+V,'luudo.js?v='+V,'app.js?v='+V,'manifest.webmanifest','icon-192.png','icon-180.png','font/ar-l.woff2','font/ar-v.woff2','font/bv-l400.woff2','font/bv-v400.woff2','font/bv-l600.woff2','font/bv-v600.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
/* cùng tên miền còn các app khác, chỉ dọn bộ nhớ đệm của trang này */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kcs-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;
  /* mở trang: lấy bản mới trên mạng, nhưng quá 3 giây hoặc mất mạng thì mở bản lưu sẵn.
     Bản lưu của trang chỉ thay khi cả phiên bản mới tải đủ (lúc install), để trang và các tệp luôn cùng phiên bản. */
  if(r.mode=='navigate')return e.respondWith((async()=>{const san=await (await caches.open(C)).match('./'),mang=fetch(r);if(!san)return mang;
    mang.catch(()=>{});return Promise.race([mang.then(x=>x.ok?x:san,()=>san),new Promise(k=>setTimeout(()=>k(san),3000))])})());
  e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok)c.put(r,x.clone());return x}))});
