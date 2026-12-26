/* Static assets only. Never send form values, fragments or case state. */
(()=>{
  if(!document.currentScript)return;
  const version=new URL(document.currentScript.src).searchParams.get('v');
  const get=id=>document.getElementById(id);
  const btn=get('offlineBtn'),info=get('offlineInfo'),status=get('offlineState'),update=get('updateState');
  const sw=navigator.serviceWorker;
  let reg,seq=0,broken=false;
  function show(label,msg){
    btn.textContent=version+' · '+label;
    status.textContent=msg;
  }
  function model(){
    const node=document.querySelector('.san-khung');
    get('renderState').textContent=!node?'Trang này không mở mô hình.':
      node.classList.contains('phang')?'Đang dùng hình 2D. Mô hình 3D chưa sẵn sàng.':
      node.classList.contains('xong')?'Đang dùng mô hình 3D.':'Đang tải mô hình. Có thể tiếp tục nhập bằng các nút.';
  }
  addEventListener('modelchange',model);
  info.addEventListener('toggle',model);
  btn.onclick=()=>{model();info.showModal()};
  function stop(){
    broken=true;
    document.getElementById('app').innerHTML='<section class="nd"><h1>Chưa tải đủ ứng dụng</h1><p>Kết nối lại mạng và thử mở lại trang trước khi nhập ca.</p><button class="nut">Tải lại</button></section>';
    document.querySelector('nav').hidden=true;
    document.querySelectorAll('.gim').forEach(n=>n.remove());
    document.querySelector('#app button').onclick=()=>location.reload()
  }
  addEventListener('error',e=>{
    if(document.readyState==='loading'&&(e.target?.matches?.('script[src]')||e.target?.matches?.('link[rel=stylesheet]')))broken=true
  },true);
  async function check(repair=false){
    const ticket=++seq;
    if(!sw||!isSecureContext)return show('Chưa có ngoại tuyến','Cần HTTPS hoặc localhost để sử dụng ngoại tuyến.');
    const worker=sw.controller;
    if(!worker)return show('Chưa sẵn sàng','Chưa có bộ tệp được xác nhận cho trang này. Giữ kết nối mạng.');
    const channel=new MessageChannel();
    const res=await new Promise(resolve=>{
      const timer=setTimeout(()=>resolve(null),12000);
      channel.port1.onmessage=e=>{clearTimeout(timer);resolve(e.data)};
      worker.postMessage({type:'verify',repair},[channel.port2])
    }).catch(()=>null);
    channel.port1.close();
    if(ticket!==seq)return;
    if(!res||!res.core||res.version!==version)return show('Chưa sẵn sàng','Chưa xác nhận đủ tệp cùng phiên bản. Kiểm tra lại khi có mạng.');
    if(res.missing.length)return show('Thiếu tài nguyên','Đủ phần nhập và tính. Thiếu '+res.missing.length+' tệp phụ gồm '+[...new Set(res.missing.map(x=>x.startsWith('3d/')?'mô hình 3D':x.startsWith('anh/')?'ảnh':'phông chữ'))].join(', ')+'.');
    show('Sẵn sàng ngoại tuyến','Đã kiểm tra đủ '+res.count+' tệp của bản '+version+'. Liên kết ngoài vẫn cần mạng.')
  }
  function watch(){
    if(reg.waiting)update.textContent='Có bản mới. Hoàn tất ca trước khi đóng tất cả thẻ của ứng dụng để cập nhật.';
    const w=reg.installing;
    if(!w)return;
    w.onstatechange=()=>{
      if(w.state==='redundant')update.textContent='Tải bản mới không thành công. Kiểm tra lại kết nối.';
      if(w.state==='installed'&&sw.controller)update.textContent='Đã tải bản mới. Hoàn tất ca rồi đóng tất cả thẻ của ứng dụng để cập nhật.';
      if(w.state==='activated')update.textContent='';
      check()
    }
  }
  async function setup(){
    try{
      if(!sw||!isSecureContext)return check();
      reg=await sw.register('sw.js',{updateViaCache:'none'});
      reg.onupdatefound=watch;watch();check()
    }catch{update.textContent='Không thể kiểm tra bản mới.';check()}
  }
  get('recheck').onclick=async()=>{
    if(!reg)return setup();
    check(true);
    try{await reg.update();watch()}catch{update.textContent='Chưa kết nối được để kiểm tra bản mới.'}
  };
  sw?.addEventListener('controllerchange',()=>check());
  addEventListener('online',()=>get('recheck').click());
  addEventListener('offline',()=>check());
  addEventListener('DOMContentLoaded',()=>{
    // Load the entry only after mandatory dependencies passed their integrity checks.
    if(broken||![...document.styleSheets].some(x=>x.href?.includes('style.css')))return stop();
    const tag=get('entry'),app=document.createElement('script');
    app.integrity=tag.integrity;app.src=tag.src;
    app.onerror=stop;
    app.onload=()=>{
      if(!document.querySelector('main h1'))return stop();
      setup();model()
    };
    tag.replaceWith(app)
  })
})();
