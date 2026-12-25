/* Lớp tương tác dùng chung: ô chọn một chạm thay hộp xổ, hình 3D có thanh kéo, thang điểm, mục lục trong trang.
   Chỉ lo cách trình bày. Hộp <select> gốc vẫn nằm trong trang và vẫn phát 'change', nên phần tính toán và cảnh báo không đổi. */
Object.assign(IC,{
 viem:'<path d="M8 3.500h5v4H8zM8 10h5v4H8zM8 16.500h5v4H8z"/><path d="M18 6c-1.500 2 .5 3-1 5M18 13c-1.500 2 .5 3-1 5"/>',
 A:'<path d="M9 3.500h5v4H9zM9 10h5v4H9zM9 16.500h5v4H9z"/><path d="M19.500 5.500l-2.300 4h3l-2.300 4"/>',
 B:'<path d="M5 3.500h5v4H5zM5 10h5v4H5zM5 16.500h5v4H5z"/><circle cx="17" cy="14.500" r="4.300"/><path d="M17 12v2.700l1.700 1"/>',
 C:'<path d="M8 3v18"/><path d="M8 7c4 .3 6 1.700 8.500 4.500M8 12c3.500.3 6 2 8.500 5.500"/><path d="M19 8.500l1.500-1.500M20 13h1.500"/>',
 D:'<path d="M12 3c-4.500 3-6 6-6 9s1.500 6 6 9c4.500-3 6-6 6-9s-1.500-6-6-9z"/><path d="M12 6v12M9 8.500c-.8 2.300-.8 4.700 0 7M15 8.500c.8 2.300.8 4.700 0 7"/>',
 E:'<circle cx="12.500" cy="4.500" r="1.900"/><path d="M11.500 8.500l-1 5.500 3.500 2.500.8 4.500M10.500 14L8 20.500M11.500 8.500l3 2.700 2.700.3M11.500 8.500L8.300 11"/>',
 F:'<ellipse cx="12" cy="12" rx="8.500" ry="6.500"/><path d="M9.500 8.500c-1 2 .8 2.500.4 3.500s-2.600 1.200-2.300 2.800M14.500 8.500c1 2-.8 2.500-.4 3.500s2.600 1.200 2.300 2.800M9.900 12h4.200"/>',
 G:'<path d="M6 7.500c0 7 2 9 6 9s6-2 6-9c-3-1.800-9-1.800-12 0z"/><path d="M12 16.500V21M6 7.500L4.500 4M18 7.500L19.500 4"/>',
 H:'<path d="M5 4.500c4.500.8 9.500.8 14 0M5 19.500c4.500-.8 9.500-.8 14 0M6 8.500l12-1.500c-.6 3.500-.6 6.500 0 10L6 15.500c.4-2.300.4-4.700 0-7z"/>',
 tlics:'<path d="M6 6.500c4 .8 8 .8 12 0-.7 3.700-.7 7.300 0 11-4-.8-8-.8-12 0 .7-3.700.7-7.300 0-11z"/><path d="M12 7l-1.500 3.500 2.500 2-1.500 4.500"/>',
 aosis:'<path d="M4 7.500c3 .7 6 .7 9 0-.6 3-.6 6 0 9-3-.7-6-.7-9 0 .6-3 .6-6 0-9z"/><path d="M13 10.500h2.500l5 4.500v2.500h-3l-3-3.500H13"/>',
 slic:'<path d="M7 4h7v3.500H7zM7 10.200h7v3.500H7zM7 16.400h7v3.500H7z"/><path d="M14 5.700l4 1.300M14 12l5 1.700M14 18.200l5.500 1.800"/>',
 of:'<path d="M6 6.500c4 .8 8 .8 12 0-.7 3.700-.7 7.300 0 11-4-.8-8-.8-12 0 .7-3.700.7-7.300 0-11z"/><path d="M9.500 10.300v.1M13.500 9.800v.1M11.500 12.500v.1M9.300 14.300v.1M14.300 13.800v.1" stroke-width="2.200"/>',
 sins:'<path d="M6 6.500c4 .8 8 .8 12 0-.7 3.700-.7 7.300 0 11-4-.8-8-.8-12 0 .7-3.700.7-7.300 0-11z"/><path d="M12.300 9.200c2-.6 3.500.8 3 2.500s-1.800 2.900-3.300 2.200-2.200-.9-1.900-2.300.9-2 2.200-2.400z" fill="currentColor" stroke="none"/>',
 meyerding:'<path d="M4 5h9.500v6H4zM8 13.500h9.500v6H8z"/><path d="M20.500 5v6M22 7l-1.500-2L19 7" />'});
const oIcon=k=>`<span class="anh bt" aria-hidden="true">${icon(k)}</span>`;
const oAnh=k=>`<span class="anh"><img src="anh/${k}.webp" alt="" width="240" height="240" loading="lazy"></span>`;

/* ---------- ô chọn một chạm ----------
   kieu 'chip': các ô nằm ngang, chạm lại ô đang chọn thì về chưa chọn. Giá trị đầu của select là chưa rõ.
   kieu 'hang': từng dòng đủ chữ, chọn xong tự gập và mở câu kế tiếp. */
function thayHop(s,kieu='chip'){
  if(s.dataset.thay)return;s.dataset.thay=kieu;s.classList.add('an');s.tabIndex=-1;s.setAttribute('aria-hidden','true');
  const nhan=s.closest('label'),ten=s.getAttribute('aria-label')||[...(nhan?.childNodes||[])].filter(x=>x.nodeType===3).map(x=>x.textContent.trim()).join(' '),trong=s.options[0].value,ds=[...s.options].slice(1);
  const g=el(`<div class="chon tc ${kieu==='hang'?'tc-hang':ds.length===2&&ds.every(o=>o.text.length<7)?'tc-hai':''}" role="group">${ds.map(o=>`<button type="button" data-v="${o.value}"></button>`).join('')}</div>`);g.setAttribute('aria-label',ten);
  $$('button',g).forEach((b,i)=>{const t=ds[i].text,m=kieu==='hang'&&/^(\d+) · (.*)$/.exec(t);if(m)b.innerHTML=`<i>${m[1]}</i><span></span>`,$('span',b).textContent=m[2];else b.textContent=t});
  let khung;if(nhan){khung=el('<div class="tc-o"><span class="tc-t"></span></div>');$('.tc-t',khung).textContent=ten;nhan.replaceWith(khung);khung.append(s,g)}else{khung=s.parentElement;s.after(g)}
  khung.classList.add('tc-k');khung.classList.toggle('tc-ngang',g.classList.contains('tc-hai'));
  const ve=()=>{$$('button',g).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===s.value));khung.classList.toggle('tc-xong',s.value!==trong)};
  s.addEventListener('change',ve);
  g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();
    if(kieu==='hang'&&khung.classList.contains('tc-gap')){khung.classList.remove('tc-gap');return}
    const bo=kieu==='chip'&&s.value===b.dataset.v;s.value=bo?trong:b.dataset.v;s.dispatchEvent(new Event('change',{bubbles:true}));
    if(kieu==='hang'){khung.classList.add('tc-gap');const k=$$('.tc-k',khung.parentElement).find(x=>!x.classList.contains('tc-xong'));if(k){k.classList.remove('tc-cho');k.scrollIntoView({block:'nearest',behavior:CUON()})}}});
  ve();if(kieu==='hang'&&khung.classList.contains('tc-xong'))khung.classList.add('tc-gap');return g}

/* ---------- mục lục dính trong trang dài ---------- */
function mucLuc(nd,ds){ds=ds.filter(x=>x[1]);if(ds.length<3)return;
  const m=el(`<div class="mucluc" role="navigation" aria-label="Các phần trong trang">${ds.map(([t],i)=>`<button type="button" data-i="${i}">${t}</button>`).join('')}</div>`);
  ds.forEach(([,n])=>n.classList.add('ml-dich'));let khoa=0;
  const dat=i=>$$('button',m).forEach((b,j)=>{const c=i===j;if(c&&b.getAttribute('aria-current')!=='true')m.scrollTo({left:b.offsetLeft-m.clientWidth/2+b.offsetWidth/2,behavior:CUON()});c?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')});
  m.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;khoa=Date.now()+700;dat(+b.dataset.i);ds[b.dataset.i][1].scrollIntoView({block:'start',behavior:CUON()})});
  const nghe=()=>{if(Date.now()<khoa||!m.isConnected)return;let k=-1;ds.forEach(([,n],i)=>{if(!n.closest('[hidden]')&&n.getBoundingClientRect().top<110)k=i});dat(k)};
  addEventListener('scroll',nghe,{passive:true});const cu=don;don=()=>{cu?.();removeEventListener('scroll',nghe)};return m}

/* ---------- thang điểm: các khoảng lấy thẳng từ hàm kết luận của từng bảng điểm ---------- */
function thangDiem(lo,hi,loai){const doan=[];for(let d=lo;d<=hi;d++){const c=loai(d),x=doan.at(-1);x&&x.c===c?x.b=d:doan.push({c,a:d,b:d})}
  const n=el(`<div class="tdiem" aria-hidden="true"><div class="td-ray">${doan.map(x=>`<span class="td-${x.c}" style="flex:${x.b-x.a+1}"></span>`).join('')}<i></i></div><div class="td-so">${doan.map(x=>`<span style="flex:${x.b-x.a+1}">${x.a<0?'đến '+x.b:x.a===x.b?x.a:x.a+'–'+x.b}</span>`).join('')}</div></div>`);
  n.dat=d=>{const co=typeof d==='number'&&isFinite(d);n.classList.toggle('co',co);if(co)$('i',n).style.left=((d-lo+.5)/(hi-lo+1)*100)+'%'};n.dat(null);return n}
const thangCua=G=>{const t=f=>G.g.reduce((a,[,ds])=>a+f(...ds.map(x=>x[1])),0);return thangDiem(t(Math.min),t(Math.max),d=>G.kq(d)[1])};

/* ---------- hình 3D có thanh kéo trong bài ----------
   o.phang(): trả về sơ đồ phẳng; o.ba(): trả về trạng thái cho sân khấu; o.nhin; o.mo; o.phong */
let kieuHinh='3d';
function hinh3D(o){
  const n=el(`<div class="h3"><div class="h3-san"><canvas role="img"></canvas><p class="h3-meo">Kéo ngang để xoay</p></div><div class="h3-phang" hidden></div><div class="vien h3-doi" role="group" aria-label="Kiểu hình">${nutc([['3d','3D'],['sd','Sơ đồ']],kieuHinh)}</div></div>`),cv=$('canvas',n),san=$('.h3-san',n),ph=$('.h3-phang',n);let may=null,hong=false,tay=null;
  const ve=nhanh=>{const ba=kieuHinh==='3d'&&!hong;san.hidden=!ba;ph.hidden=ba;n.classList.toggle('la3d',ba);o.doi?.(ba);if(ba){cv.setAttribute('aria-label',o.mo?.()||'Hình cột sống');if(may){may.kieuNhin=o.nhin;may.dat({da:()=>'',co:()=>'',dot:[],diem:[],...o.ba()},nhanh)}}else ph.innerHTML=o.phang()};
  const huy=()=>{hong=true;$('.h3-doi',n).hidden=true;ve()};
  SAN.tai().then(()=>{const M=SAN.M3();if(!M||!SAN.co3D())return huy();may=new M.SanKhau(cv,{chiXuong:true,tl:.12});may.lop='xuong';ve(true);san.classList.add('xong')}).catch(huy);
  batChon($('.h3-doi',n),k=>{kieuHinh=k;ve()});
  cv.addEventListener('pointerdown',e=>{if(may)tay={id:e.pointerId,x:e.clientX,y:e.clientY,g:may.xoayX||0,k:false}});
  cv.addEventListener('pointermove',e=>{if(!tay||e.pointerId!==tay.id)return;const dx=e.clientX-tay.x;if(!tay.k&&Math.abs(dx)>6&&Math.abs(dx)>Math.abs(e.clientY-tay.y)){tay.k=true;san.classList.add('daxoay');try{cv.setPointerCapture(tay.id)}catch{}}if(tay.k)may.xoayCot(tay.g-dx*.008)});
  const tha=()=>tay=null;cv.addEventListener('pointerup',tha);cv.addEventListener('pointercancel',tha);
  n.ve=ve;ve(true);return n}
