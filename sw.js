/* Dùng ngoại tuyến. Mỗi lần đổi ?v= trong index.html thì đổi V cho khớp.
   Lưới 3D, phông và ảnh nặng mà ít đổi nên đánh số riêng: đổi tệp trong 3d/ thì tăng M ở đây và BAN3D trong khung.js. */
const V='16',M='3',C='khamcs-'+V;
const F=['./',...['style.css','than.js','tinh.js','data.js','hinh.js','mo-hinh.js','mo.js','luudo.js','khung.js','giaodien.js','benhly.js','thuoc.js','th41.js','app.js'].map(x=>x+'?v='+V),'manifest.webmanifest','icon-192.png','icon-180.png'];
const N=[...['san-khau.min.js','da.bin','xuong.bin','co.bin','duong.json','khoanh.json','diem.json','nhom.json'].map(x=>'3d/'+x+'?m='+M),...['cm-l','cm-v','bv-l400','bv-v400','bv-l600','bv-v600'].map(x=>'font/'+x+'.woff2'),...['hoichung','soc','tuyco','re','duoi','dongtac','daulung','thoatvi','reco','hep','truot','nhiemtrung','u',...['bandau','ctco','tuycap','gay','phutuy','daulung','thankinhtoa','khapkhieng','truot','reco','tuycotk','nhiemtrung','dican','duoingua'].map(x=>'l-'+x)].map(x=>'anh/'+x+'.webp')];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(F.map(u=>new Request(u,{cache:'reload'})));
  await Promise.all(N.map(async u=>{const cu=await caches.match(u);return cu?c.put(u,cu):c.add(u)}));return self.skipWaiting()})()));
/* cùng tên miền còn các app khác, chỉ dọn bộ nhớ đệm của trang này */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('khamcs-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;
  /* mở trang: lấy bản mới trên mạng, nhưng quá 3 giây hoặc mất mạng thì mở bản lưu sẵn.
     Bản lưu của trang chỉ thay khi cả phiên bản mới tải đủ (lúc install), để trang và các tệp luôn cùng phiên bản. */
  if(r.mode=='navigate')return e.respondWith((async()=>{const san=await (await caches.open(C)).match('./'),mang=fetch(r);if(!san)return mang;
    mang.catch(()=>{});return Promise.race([mang.then(x=>x.ok?x:san,()=>san),new Promise(k=>setTimeout(()=>k(san),3000))])})());
  e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok)c.put(r,x.clone());return x}))});
