/* Khung giao diện: tiện ích, sân khấu 3D, thước kéo, thẻ khám, thông báo.
   Phần tính toán ở tinh.js, nội dung lâm sàng ở data.js, các trang ở app.js. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app'),ITCD=matchMedia('(prefers-reduced-motion:reduce)'),RONG=matchMedia('(min-width:1000px),(orientation:landscape) and (max-height:540px) and (min-width:640px)');
const thuong=s=>s.charAt(0).toLowerCase()+s.slice(1),hoa=s=>s.charAt(0).toUpperCase()+s.slice(1);
const nutc=(ds,cur)=>ds.map(([k,t])=>`<button type="button" data-k="${k}" aria-pressed="${k===cur}">${t}</button>`).join('');
const doan=(ds,cur,ten,cl='')=>`<div class="doan ${cl}" role="group" aria-label="${ten}">${nutc(ds,cur)}</div>`;
const chon=(ds,cur,ten)=>`<div class="chon" role="group" aria-label="${ten}">${nutc(ds,cur)}</div>`;
const the_=(ds,cur,ten)=>`<div class="thetab" role="group" aria-label="${ten}">${nutc(ds,cur)}</div>`;
const batChon=(g,f)=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b));f(b.dataset.k)});
const datChon=(g,k)=>g&&$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===String(k)));
const bang=(dau,ds)=>`<div class="cuon"><table>${dau?`<thead><tr>${dau.map(x=>x?`<th scope="col">${x}</th>`:'<td></td>').join('')}</tr></thead>`:''}<tbody>${ds.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
/* các dòng nhãn, nội dung */
const dongs=ds=>`<dl class="dongs">${ds.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
const vach=r=>r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%');
const tt=(c,t)=>`<span class="tt ${c}">${t}</span>`;
const QUY='<p class="quy"><span><i></i>Bệnh nhân làm hoặc phản ứng</span><span><i class="c"></i>Người khám làm</span></p>';
const CUON=()=>ITCD.matches?'auto':'smooth';
const IC={ // nét 1.7, khung 24
 tru:'<path d="M6 12h12"/>',cong:'<path d="M12 6v12M6 12h12"/>',lui:'<path d="M15 5l-7 7 7 7"/>',toi:'<path d="M9 5l7 7-7 7"/>',dong:'<path d="M6 6l12 12M18 6L6 18"/>',xoa:'<path d="M4.500 12a7.500 7.500 0 1 0 2.400-5.500M4.500 4v4h4"/>',hoi:'<path d="M9.200 9.200a2.900 2.900 0 1 1 4.100 2.600c-.9.4-1.300 1-1.300 2M12 17.200v.1"/><circle cx="12" cy="12" r="9"/>',
 phoi:'<path d="M12 3.500v7M12 10.500c-1 0-2 .6-2.600 1.600M12 10.500c1 0 2 .6 2.600 1.600M9 6.500c-3.400 1.500-5.500 6-5.500 10.800 0 2 1.600 3 3.300 2.500l1.700-.6c1-.4 1.500-1.200 1.500-2.200V8.500c0-1.200-.3-2-1-2zM15 6.500c3.400 1.500 5.500 6 5.500 10.800 0 2-1.600 3-3.300 2.500l-1.700-.6c-1-.4-1.500-1.200-1.500-2.200V8.500c0-1.200.3-2 1-2z"/>',
 tim:'<path d="M12 20s-7.500-4.600-7.500-10.200A4.200 4.200 0 0 1 12 7.300a4.200 4.200 0 0 1 7.500 2.500C19.500 15.400 12 20 12 20z"/><path d="M4.800 12.500h4l1.500-3 2.500 5 1.400-2h5"/>',
 bq:'<path d="M12 5.500c4.600 0 7 2.600 7 6.300 0 3.400-2.400 5.700-5 6.200V21h-4v-3c-2.600-.5-5-2.800-5-6.200 0-3.700 2.400-6.300 7-6.300zM5.300 10.500C7 11.500 9.500 12 12 12s5-.5 6.700-1.500M8 3l1 3M16 3l-1 3"/>'};
const icon=(k,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
let don=null; // dọn thanh cố định khi đổi trang

/* ---------- thông báo ngắn, có thể kèm nút ---------- */
let tbHen=null;
function thongBao(t,nut,f,lau){$('.tbao')?.remove();clearTimeout(tbHen);const n=el(`<div class="tbao" role="status"><span>${t}</span>${nut?`<button type="button">${nut}</button>`:''}</div>`);($('dialog[open]')||document.body).append(n);
  const dong=()=>n.remove();tbHen=setTimeout(dong,lau||(nut?10000:3500));if(nut)$('button',n).addEventListener('click',()=>{dong();f()})}
async function chep(t){let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch{const o=document.createElement('textarea');o.value=t;o.readOnly=true;o.style.cssText='position:fixed;top:0;opacity:0';document.body.append(o);o.select();try{ok=document.execCommand('copy')}catch{}o.remove()}
  thongBao(ok?'Đã chép. Mở hồ sơ rồi dán vào.':'Trình duyệt không cho chép. Bấm giữ phần kết quả để chọn chữ.')}

/* ================= Thước kéo ================= */
/* o={n, nhom:[[chữ, số nấc]], ten, len, xuong, lop, moc:[nấc đầu nhóm]}; trả về phần tử có .dat(i, nhãn, tôMàu(j)) và .khi=i=>… */
function thuoc(o){
  const n=o.n,t=el(`<div class="thuoc ${o.lop||''}"><button type="button" class="buoc" data-d="-1" aria-label="${o.len||'Lên một mức'}">${icon('tru')}</button><div class="ray"><div class="vachs" aria-hidden="true">${'<i></i>'.repeat(n)}</div><div class="nhoms" aria-hidden="true">${(o.nhom||[]).map(([c,k])=>`<span style="flex:${k}">${c}</span>`).join('')}</div><b class="chay" aria-hidden="true"></b><input type="range" min="0" max="${n-1}" step="1" aria-label="${o.ten}"></div><button type="button" class="buoc" data-d="1" aria-label="${o.xuong||'Xuống một mức'}">${icon('cong')}</button></div>`);
  const ray=$('.ray',t),I=$$('.vachs i',t),ch=$('.chay',t),r=$('input',t);let dich=0,p=null,chay=false,keo=null,w=0,rc=0;
  const dau=new Set();let q=0;for(const [,k] of o.nhom||[]){dau.add(q);q+=k}
  I.forEach((x,j)=>dau.has(j)&&q===n&&n>8&&x.classList.add('dau'));if(o.nhom&&o.nhom.length===n)t.classList.add('tung');
  const S0=n>12?3.4:.9,ve=()=>{if(!w)return;const LE=n>12?6:w/n/2,b=(w-2*LE)/(n-1||1);
      I.forEach((x,j)=>{const d=(j-p)/S0;x.style.transform=`translateX(${(LE+j*b).toFixed(2)}px) scaleY(${(.42+.58*Math.exp(-d*d/2)+(dau.has(j)&&n>8?.12:0)).toFixed(3)})`});
      const nua=rc/2;ch.style.transform=`translateX(${Math.min(w-nua+4,Math.max(nua-4,LE+p*b)).toFixed(1)}px) translateX(-50%)`};
  const buoc=()=>{const e=dich-p;if(Math.abs(e)<.012||ITCD.matches){p=dich;ve();chay=false;return}p+=e*.34;ve();requestAnimationFrame(buoc)};
  const goi=()=>{if(!chay){chay=true;requestAnimationFrame(buoc)}};
  new ResizeObserver(()=>{w=ray.clientWidth;rc=ch.offsetWidth;ve()}).observe(ray);
  const doi=i=>{i=Math.max(0,Math.min(n-1,i));if(i!==dich)t.khi?.(i)};
  t.dat=(i,nhan,mau)=>{dich=i;if(p===null)p=i;r.value=i;ch.textContent=nhan;ch.classList.toggle('dai',nhan.length>4);r.setAttribute('aria-valuetext',nhan);if(mau)I.forEach((x,j)=>x.classList.toggle('mat',!!mau(j)));rc=ch.offsetWidth;goi()};
  const tai=x=>{const b=ray.getBoundingClientRect(),LE=n>12?6:b.width/n/2;return Math.round((x-b.left-LE)/((b.width-2*LE)/(n-1||1)))};
  ray.addEventListener('pointerdown',e=>{if(e.button)return;keo=e.pointerId;try{ray.setPointerCapture(keo)}catch{}t.classList.add('keo');t.classList.toggle('cham',e.pointerType!=='mouse');doi(tai(e.clientX));e.preventDefault();r.focus({preventScroll:true})});
  ray.addEventListener('pointermove',e=>{if(e.pointerId===keo)doi(tai(e.clientX))});
  const tha=e=>{if(e.pointerId===keo){keo=null;t.classList.remove('keo','cham')}};ray.addEventListener('pointerup',tha);ray.addEventListener('pointercancel',tha);
  r.addEventListener('input',()=>doi(+r.value));
  t.addEventListener('click',e=>{const b=e.target.closest('.buoc');if(b)doi(dich+ +b.dataset.d)});
  return t}

/* thanh ghim đáy màn hình, ngay trên thanh điều hướng */
function gim(...ns){const d=el('<div class="gim"></div>');d.append(...ns);document.body.append(d);document.body.classList.add('cogim');const cu=don;don=()=>{cu?.();d.remove();document.body.classList.remove('cogim')};return d}

/* ================= Sân khấu ================= */
const BAN3D='?m=3',GOC3D='3d/';
const MAUDA={mat:'#d85c48',chon1:'#9c1f19',giam:'#eda695',nhe:'#f0d3c6',dn:'#e2aa35',sau:'#4a86bd'};
const SAN=(()=>{
  const hop=el('<div class="san-khung"><canvas role="img"></canvas><div class="meo" hidden></div></div>'),cv=$('canvas',hop),meo=$('.meo',hop);
  let may=null,M3=null,phang=null,t=null,lop='da',nhin=null,dang=null;const A={hop,cham:null,ghi:null,khiSan:null};
  /* hình phẳng: khi máy không vẽ được 3D, hoặc mạng quá chậm */
  function dungPhang(){if(phang||may)return;phang=hinhNguoi();phang.classList.add('bam');hop.append(phang);hop.classList.add('phang');window.dispatchEvent(new Event('modelchange'));phang.addEventListener('click',e=>{const p=e.target.closest('.da [data-k]');if(p)A.cham?.({loai:'da',k:p.dataset.k,b:p.dataset.b})});vePhang()}
  function vePhang(){if(!phang||!t)return;toDa(phang,t.da);toCo(phang,t.co||(()=>''));diemThu(phang,lop==='da'?t.diem||[]:[]);phang.classList.toggle('xemco',lop==='co')}
  A.tai=()=>dang??=(async()=>{const hen=setTimeout(dungPhang,4000);
    try{if(typeof DecompressionStream!=='function'&&!window.TAI3D)throw Error('gzip');M3=await import(new URL(GOC3D+'san-khau.min.js'+BAN3D,document.baseURI).href);await M3.khoiDong(GOC3D,window.TAI3D||(u=>fetch(u+BAN3D)));
      may=new M3.SanKhau(cv);if(phang){phang.remove();phang=null;hop.classList.remove('phang')}
      if(t){may.kieuNhin=nhin;may.dat(t,true);await may.datLop(lop,true)}hop.classList.add('xong');window.dispatchEvent(new Event('modelchange'));document.fonts?.ready.then(()=>may?.goi());A.khiSan?.()}
    catch(e){console.warn('Không dựng được 3D',e);may=null;dungPhang();hop.classList.add('xong');A.khiSan?.()}finally{clearTimeout(hen)}})();
  A.gan=(cho,cham,ghi)=>{A.cham=cham;A.ghi=ghi||null;meo.hidden=true;cho.prepend(hop);if(may){may.a.xoay=may.b.xoay=0;may.goi()}A.tai()};
  A.dat=(x,nhanh)=>{t=x;cv.setAttribute('aria-label',x.moTa||'Hình người và cột sống');may?.dat(x,nhanh);vePhang()};
  A.lop=(l,nhanh)=>{lop=l;hop.dataset.lop=l;may?.datLop(l,nhanh);vePhang()};
  A.nhin=k=>{nhin=k;may?.nhin(k)};
  A.co3D=()=>!!may;A.may=()=>may;A.M3=()=>M3;
  /* chạm để chọn, kéo ngang để xoay */
  let g=null;const O=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
  cv.addEventListener('pointerdown',e=>{if(e.button||!may)return;meo.hidden=true;g={id:e.pointerId,x:e.clientX,y:e.clientY,x0:may.a.xoay,s0:may.xoayX||0,keo:false}});
  cv.addEventListener('pointermove',e=>{if(!may)return;if(!g){if(e.pointerType==='mouse')ghiChu(e);return}if(e.pointerId!==g.id)return;const dx=e.clientX-g.x;
    if(!g.keo&&Math.abs(dx)>7&&Math.abs(dx)>Math.abs(e.clientY-g.y)){g.keo=true;hop.classList.add('dangxoay');try{cv.setPointerCapture(g.id)}catch{}}
    if(!g.keo)return;if(lop==='xuong')may.xoayCot(g.s0-dx*.008);else{may.keo=true;may.a.xoay=may.b.xoay=g.x0+dx*.0115;may.goi()}});
  const tha=(e,huy)=>{if(!g||e.pointerId!==g.id)return;const k=g;g=null;hop.classList.remove('dangxoay');if(may.keo){may.keo=false;may.goi()}if(huy||k.keo||Math.hypot(e.clientX-k.x,e.clientY-k.y)>9)return;const r=may.cham(...O(e));if(r)A.cham?.(r)};
  cv.addEventListener('pointerup',e=>tha(e));cv.addEventListener('pointercancel',e=>tha(e,true));cv.addEventListener('pointerleave',()=>meo.hidden=true);
  let ghi=false;function ghiChu(e){if(ghi)return;ghi=true;const [x,y]=O(e);requestAnimationFrame(()=>{ghi=false;const r=may.cham(x,y),s=r&&A.ghi?.(r);cv.style.cursor=r?'pointer':'grab';meo.hidden=!s;if(s){meo.innerHTML=s;const W=hop.clientWidth,w=meo.offsetWidth;meo.style.transform=`translate(${Math.round(Math.max(6,Math.min(W-w-6,x+14)))}px,${Math.round(Math.max(4,y-meo.offsetHeight-10))}px)`}})}
  return A})();
/* Trang có sân khấu. dau: chữ ở đầu, hang: hàng lựa chọn thứ hai */
function dungSan({ten,dau='',hang='',lop='',goc=''}){
  document.body.classList.add('cosan');app.innerHTML=`<section class="san ${lop}">${ten?`<h1 class="an">${ten}</h1>`:''}<div class="san-dau">${dau}</div><div class="san-hang">${hang}</div><div class="san-hinh"><div class="san-goc">${goc}</div></div></section><div class="nd"></div>`;return $('.nd',app)}
/* Trang không có sân khấu: dải tiêu đề cùng màu */
const mu=(ten,{lui='',them=''}={})=>`<header class="mu"><div>${lui?`<a class="lui" href="${lui[0]}">${icon('lui')}${lui[1]}</a>`:''}<h1>${ten}</h1>${them}</div></header>`;
const chamMau=(c,t)=>`<span><i class="i-${c}"></i>${t}</span>`;

/* ================= Cơ trên hình và cách khám ================= */
const COKHAM={C5:['nhidau','canhtay'],C6:['duoicotay'],C7:['tamdau'],C8:['gapsau'],D1:['ngonut'],L2:['chau'],L3:['tudau'],L4:['chaytruoc'],L5:['duoicai'],S1:['bungchan','dep'],vai:['delta'],hd:['mongnho','mongbe'],gg:['duisautrong','duisaungoai']};
const COPX={nd:['nhidau'],tq:['quaytay'],td:['tamdau'],goi:['tudau'],got:['bungchan','dep']};
const CODT={vai:['delta'],kg:['nhidau','canhtay'],cd:['duoicotay'],kd:['tamdau'],nd:['duoingon'],ng:['gapsau','gapnong'],nx:['ngonut','bantay'],hg:['chau'],kh:['khep'],gd:['tudau'],cg:['chaytruoc'],cai:['duoicai'],hd:['mongnho','mongbe'],gg:['duisautrong','duisaungoai'],cn:['bungchan','dep']};
const TENCO={scm:'Ức đòn chũm',thang:'Thang',delta:'Delta',nguc:'Ngực lớn',nhidau:'Nhị đầu cánh tay',canhtay:'Cánh tay',tamdau:'Tam đầu cánh tay',quaytay:'Cánh tay quay',duoicotay:'Duỗi cổ tay quay',gapcotay:'Gấp cổ tay quay',gapnong:'Gấp các ngón nông',trutruoc:'Gấp cổ tay trụ',gapsau:'Gấp các ngón sâu',gapcai:'Gấp ngón cái dài',duoingon:'Duỗi các ngón tay',trusau:'Duỗi cổ tay trụ',khuyu:'Khuỷu',bantay:'Các cơ bàn tay',ngonut:'Dạng ngón út',rang:'Răng trước',b7:'Thành bụng',b8:'Thành bụng',b9:'Thành bụng',b10:'Thành bụng',b11:'Thành bụng',b12:'Thành bụng',duoigai:'Dưới gai',trontO:'Tròn lớn',tram:'Trám',lungrong:'Lưng rộng',ls0:'Cơ cạnh sống',ls1:'Cơ cạnh sống',ls2:'Cơ cạnh sống',ls3:'Cơ cạnh sống',ls4:'Cơ cạnh sống',ls5:'Cơ cạnh sống',ls6:'Cơ cạnh sống',ls7:'Cơ cạnh sống',ls8:'Cơ cạnh sống',ls9:'Cơ cạnh sống',ls10:'Cơ cạnh sống',mongnho:'Mông nhỡ',mongbe:'Mông bé',cangmac:'Căng mạc đùi',monglon:'Mông lớn',chau:'Thắt lưng chậu',may:'May',khep:'Các cơ khép',tudau:'Tứ đầu đùi',duisaungoai:'Nhị đầu đùi',duisautrong:'Bán gân, bán màng',chaytruoc:'Chày trước',duoicai:'Duỗi ngón cái dài',duoichan:'Duỗi các ngón chân',mac:'Mác dài, mác ngắn',bungchan:'Bụng chân',dep:'Dép',chayduoi:'Gấp các ngón chân dài',chaysau:'Chày sau',muchan:'Mu chân',ganchan:'Gan chân',hongsau:'Xoay ngoài háng',cotruoc:'Cơ trước cổ'};
const khamCua=g=>Object.keys(COKHAM).find(k=>COKHAM[k].includes(g));
const reCua=r=>r.split(' ').map(x=>x.replace(/[!?]/,'')).join(', ');

/* ================= Thẻ khám: hình động tác và cơ 3D ================= */
let theKham=null;
function moThe(khoa,ds=[khoa]){
  if(!theKham){theKham=el(`<dialog class="the" autofocus aria-labelledby="the-t"><div class="the-tay" aria-hidden="true"></div><button type="button" class="the-dong" aria-label="Đóng">${icon('dong')}</button><div class="the-nd"></div></dialog>`);document.body.append(theKham);
    theKham.addEventListener('click',e=>{if(e.target===theKham||e.target.closest('.the-dong'))theKham.close();const b=e.target.closest('[data-sang]');if(b)veThe(b.dataset.sang)});
    let y0=null;theKham.addEventListener('touchstart',e=>{y0=theKham.scrollTop<=0?e.touches[0].clientY:null},{passive:true});theKham.addEventListener('touchmove',e=>{if(y0===null)return;const d=e.touches[0].clientY-y0;theKham.style.transform=d>0?`translateY(${d}px)`:''},{passive:true});
    theKham.addEventListener('touchend',e=>{if(y0===null)return;const d=e.changedTouches[0].clientY-y0;y0=null;theKham.style.transform='';if(d>110)theKham.close()});
    theKham.addEventListener('close',()=>{theKham.can=null})}
  theKham.ds=ds;veThe(khoa);if(!theKham.open)theKham.showModal()}
function veThe(khoa){const [l,k]=khoa.split(':'),co=l==='co',x=co?KHAMCO[k]||KHAMTHEM[k]:KHAMPX[k],ds=theKham.ds,i=ds.indexOf(khoa),ten=q=>{const [a,b]=q.split(':');return a==='co'?(KHAMCO[b]||KHAMTHEM[b])[0]:'Phản xạ '+thuong(KHAMPX[b][0])};
  const ma=co?(KHAMCO[k]?k:x[1].match(/\((..)/)[1]):x[1].replace(/–[CL]/,'–'),nh=co?COKHAM[k]:COPX[k],n=$('.the-nd',theKham);
  n.innerHTML=`<div class="the-dau"><span class="ma${ma.length>2?' dai':''}">${ma}</span><div><h2 id="the-t">${co?x[0]:'Phản xạ '+thuong(x[0])}</h2><p>${co?x[1]:'Cung phản xạ '+x[1]}</p></div></div>
   <div class="the-hinh"><div class="the-dt">${CANH[x[3]]()}</div><div class="the-co"><canvas role="img" aria-label="Vị trí cơ ${co?x[1]:TENCO[nh[0]]}"></canvas></div></div>
   <p class="the-cach">${x[2]}</p>${QUY}
   ${ds.length>1?`<div class="the-sang">${i>0?`<button type="button" data-sang="${ds[i-1]}">${icon('lui')}<span>${ten(ds[i-1])}</span></button>`:'<span></span>'}${i<ds.length-1?`<button type="button" class="p" data-sang="${ds[i+1]}"><span>${ten(ds[i+1])}</span>${icon('toi')}</button>`:'<span></span>'}</div>`:''}`;
  theKham.scrollTop=0;const cv=$('canvas',n),M=SAN.M3();if(!M||!SAN.co3D()){$('.the-hinh',n).classList.add('mot');return}
  const c=new M.CanCo(cv);theKham.can=c;let xoay=0;requestAnimationFrame(()=>c.dat(nh).then(()=>{if(theKham.can!==c)return;if(ITCD.matches)return;const t0=performance.now(),q=n=>{if(theKham.can!==c||xoay)return;const s=Math.min(1,(n-t0)/900);c.ve(-.7*(1-s)**3);if(s<1)requestAnimationFrame(q)};requestAnimationFrame(q)}));
  let g=null;cv.addEventListener('pointerdown',e=>{g=[e.clientX,xoay];cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(g){xoay=g[1]+(g[0]-e.clientX)*.012||.0001;c.ve(xoay)}});cv.addEventListener('pointerup',()=>g=null)}
/* bấm vào ô có data-kham thì mở thẻ; các ô cùng khung là dãy trước, sau */
document.addEventListener('click',e=>{const b=e.target.closest('[data-kham]');if(!b)return;const g=b.closest('[data-day]')||b.parentElement;moThe(b.dataset.kham,$$('[data-kham]',g).map(x=>x.dataset.kham))});
const oKham=(ma,ten,ph,khoa)=>`<button type="button" class="ok" data-kham="${khoa}"><span class="ma${ma.length>2?' dai':''}">${ma}</span><span class="ok-t"><b>${ten}</b>${ph||''}</span></button>`;
