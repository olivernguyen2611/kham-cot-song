// Cache only allowlisted static assets for this deployment.
const scope=self.registration.scope;
const prefix='khamcs3@'+scope+'@';
const cacheName=prefix+version+'-'+files['./'];
const absolute=key=>new URL(key,scope).href;
const map=new Map(Object.keys(files).map(k=>[absolute(k),k]));
async function valid(key,response){
  if(!response?.ok||response.redirected)return false;
  const hash=await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer());
  return btoa(String.fromCharCode(...new Uint8Array(hash)))===files[key]
}
async function get(cache,key){
  const res=await fetch(absolute(key),{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(10000)});
  if(!await valid(key,res))throw Error('Unexpected resource '+key);
  await cache.put(absolute(key),res.clone());return res
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  try{
    const batch=await Promise.allSettled(core.map(k=>get(cache,k)));
    if(batch.some(x=>x.status==='rejected'))throw Error('Incomplete core');
    await Promise.allSettled(optional.map(k=>get(cache,k)))
  }catch(err){await caches.delete(cacheName);throw err}
  // Let open pages finish their current cases before switching versions.
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const k of await caches.keys())if((k.startsWith(prefix)||k.startsWith('khamcs-'))&&k!==cacheName)await caches.delete(k);
  await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET')return;
  const key=r.mode==='navigate'&&[scope,absolute('index.html')].includes(r.url.split(/[?#]/)[0])?'./':map.get(r.url);
  if(!key)return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    const res=await cache.match(absolute(key));
    if(res&&await valid(key,res))return res;
    try{return await get(cache,key)}catch{
      if(key!=='./')return Response.error();
      return new Response('Ứng dụng thiếu tệp. Kết nối lại mạng và mở lại trang.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})
    }
  })())
});
self.addEventListener('message',event=>{
  if(event.data?.type!=='verify'||!event.ports[0])return;
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    const missing=[];
    await Promise.all(Object.keys(files).map(async key=>{
      try{
        if(await valid(key,await cache.match(absolute(key))))return;
        if(event.data.repair){await get(cache,key);return}
      }catch{}
      missing.push(key)
    }));
    event.ports[0].postMessage({version,core:!core.some(k=>missing.includes(k)),missing,count:map.size})
  })())
});
