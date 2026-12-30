/* Các trang. Khung giao diện ở khung.js, tính toán ở tinh.js, nội dung ở data.js, mo.js, luudo.js. */
const goc=s=>s.replace(/[!?]/,''); // ! là rễ chính thứ hai, ? là cơ chỉ yếu ít khi hỏng một rễ
const maPX=x=>x[1].replace(/–[CL]/,'–');
const S={che:'tuy',tuy:vt('C6'),re:vt('L5'),duoi:3,kieu:'ht',ais:'',ben:'R',lop:'da',tab:'kham',vtd:'be',nhin:{tuy:'doc',re:'sau',duoi:'sau'}};
const NUTCHEP='<p style="margin-top:1rem"><button type="button" class="nut chepkq">Xem trước và sao chép</button></p>';
const NUTXOA='<p class="gd-actions"><button type="button" class="nut nhe xoa">Xóa phần này</button><button class="nut moi" type="button">Ca mới</button></p>';
function caMoi(){
  if(!confirm('Xóa dấu khám, điểm và lựa chọn ở tất cả các mục để bắt đầu ca mới?'))return
  KhamLai.xoa();Phien.moi();
  D=TRONG();NB=NBTRONG();DON=[];nhanh=NHANHM();phieu=PHIEUM();mj=JOA.map(()=>null)
  tabTim='te';tabDiem='nhanh';loaiCG='da';cachCham='mot';khoanhKeo=vt('D4')
  for(const k in chonLD)delete chonLD[k]
  for(const k in chonDG)chonDG[k]=[]
  kieuLD='buoc';cuonLD=false;gayTu=null;soDien=0;phanTramTruot=null;document.querySelectorAll('.gd-dialog,.tbao').forEach(n=>n.remove())
  history.replaceState(null,'','#/tim');di()
}
document.addEventListener('click',e=>{if(e.target.closest('.moi'))caMoi()})
function chonGiaTri(ten,ds,fn,hd){
  const dlg=document.createElement('dialog');dlg.className='gd-dialog gd-chon'
  const h=document.createElement('h2');h.textContent=ten;h.tabIndex=-1;h.autofocus=true;dlg.append(h)
  if(hd){
    const b=el('<button type="button" class="p2-link">Cách khám và ghi kết quả</button>');
    b.onclick=()=>hd(b);dlg.append(b)
  }
  for(const [value,label] of ds.concat([[null,'Hủy']])){
    const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.gt=value===null?'huy':value
    b.onclick=()=>{dlg.close();if(value!==null)fn(value)};dlg.append(b)
  }
  dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
  dlg.onclose=()=>dlg.remove();document.body.append(dlg);dlg.showModal()
}
/* bản chép dán vào hồ sơ: viết chữ thay cho biểu tượng, vì phần mềm bệnh viện có thể không hiện được */
const chuHoSo=t=>t.replace(/🚩 (Toàn thân)?/g,(m,k,i)=>(!i||/[\n:.] $|\n$|^- $/.test(t.slice(Math.max(0,i-2),i))?'Cờ đỏ ':'cờ đỏ ')+(k?'toàn thân':''));
// Chỉ so động tác tương ứng. C8, D1 ở Định khu mô tả nhóm ngón khác.
function khacPhieu(){
  const ds=[],diem=v=>v==='NT'?'NT':v+'/5';
  for(const b of ['R','L'])for(const k of COCHINH){
    const a=nhanh.m[b][k],c=phieu[b].m[k],d=['C8','D1'].includes(k)?null:D.co[b][KHAMCO[k][3]];
    const khac=v=>v!=null&&d&&d!==(v==='NT'?'nt':v===5?'bt':'yeu');
    if(!khac(a)&&!khac(c)&&!(a!=null&&c!=null&&a!==c))continue;
    const nguon=[];
    if(d)nguon.push('Định khu '+CHUO[d]);
    if(a!=null)nguon.push('Khám nhanh '+diem(a));
    if(c!=null)nguon.push('ISNCSCI '+diem(c));
    ds.push(hien(k)+' '+TENBEN[b]+' · '+nguon.join(', '));
  }
  const ten=v=>v==='NT'?'NT':v?'Có':'Không';
  for(const [k,t] of [['vac','Co hậu môn chủ động'],['dap','Cảm giác ấn sâu hậu môn'],['nonSCI','Yếu tố ngoài tổn thương tủy']]){
    if(nhanh[k]!=null&&phieu[k]!=null&&nhanh[k]!==phieu[k])
      ds.push(t+' · Khám nhanh '+ten(nhanh[k])+', ISNCSCI '+ten(phieu[k]));
  }
  return ds;
}
function baoKhacPhieu(nd){
  const o=$('.khac-phieu',nd),ds=khacPhieu();
  o.hidden=!ds.length;
  o.textContent=ds.length?'Các bảng ghi khác nhau. Kiểm tra lại bên, kỹ thuật và thời điểm khám.\n'+ds.join('\n'):'';
}
function duLieuPhien(){return duLieuAnToan(D,nhanh,phieu)}
function canhBaoPhien(){return canhBao(duLieuPhien())}
function xemTruoc(t,nguon){
  const boSung=canhBaoPhien().filter(v=>!t.includes(v));
  if(boSung.length)t=['Cần đánh giá khẩn',...boSung,t].join('\n');
  const ds=nguon?khacPhieu():[];
  if(nguon==='Định khu'||nguon==='ISNCSCI'){
    const ls=Phien.xuat(nguon==='Định khu'?'tim':'day');
    if(ls.length)t+='\n'+ls.join('\n');
  }
  if(ds.length)t='Cần đối chiếu các bảng. Bản chép từ '+nguon+'.\n'+ds.join('\n')+'\n\n'+t;
  if(nguon&&KhamLai.coLanTruoc()){
    const ls=KhamLai.banChep();
    t=KhamLai.canhLai().length?ls+'\n\n'+t:t+'\n'+ls
  }
  t=chuHoSo(t);
  const dlg=document.createElement('dialog');dlg.className='gd-dialog gd-xem'
  const p=document.createElement('p');p.style.whiteSpace='pre-wrap';p.textContent=t;dlg.append(p)
  let xacNhan;
  if(ds.length){
    xacNhan=el('<label class="tich"><input type="checkbox">Tôi đã đối chiếu và xác nhận dùng bản '+nguon+'</label>');
    dlg.append(xacNhan);
  }
  for(const label of ['Sao chép','Đóng']){const b=document.createElement('button');b.textContent=label;b.className=label==='Đóng'?'nhe':'';if(xacNhan&&label==='Sao chép'){
      b.disabled=true;
      const check=$('input',xacNhan);
      check.onchange=()=>{b.disabled=!check.checked};
    }
    b.onclick=()=>{dlg.close();if(label==='Sao chép')chep(t)};dlg.append(b)}
  dlg.onclose=()=>dlg.remove();document.body.append(dlg);dlg.showModal()
}
const gioKham=()=>new Date().toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit',year:'numeric'});
const boThe=h=>h.replace(/<br>/g,' ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
/* gộp khoanh liền nhau: C6–D12, S1 */
const khoangKhoanh=ds=>{const v=[...new Set(ds.map(vt))].sort((x,y)=>x-y),r=[];for(const i of v){const c=r.at(-1);c&&c[1]===i-1?c[1]=i:r.push([i,i])}return r.map(([x,y])=>x===y?hien(MUC[x]):y===x+1?`${hien(MUC[x])}, ${hien(MUC[y])}`:`${hien(MUC[x])}–${hien(MUC[y])}`.replace('S4–5','S5')).join(', ')};
const ANHBC={ct:'l-gay',co:'l-reco',lung:'l-daulung',nguc:'l-dican',yeu:'l-tuycap'};
const nhomHoi=(t,o,nd,id='')=>`<div class="nhomh"><div class="nh-d"><h4${id?` id="${id}"`:''}>${t}</h4><label class="tich">${o}<span class="an">Đã hỏi, </span>Không có</label></div>${nd}</div>`;
const NHOM4=[['C',7],['D',12],['L',5],['S',4]];

/* ---------- đồng xu: mặt cắt tủy của từng kiểu tổn thương ---------- */
const xuTuy=(k,ben='R')=>{const id='x'+(++soTT),v=KIEU[k].v,h=k==='bs'&&ben==='L'?v.replace('x="50"','x="170"'):v;
  return `<svg viewBox="50 10 240 172" aria-hidden="true"><defs><clipPath id="${id}"><ellipse cx="170" cy="96" rx="112" ry="78"/></clipPath></defs><ellipse class="vong" cx="170" cy="96" rx="121" ry="87"/><ellipse class="v-tuy" cx="170" cy="96" rx="112" ry="78"/><g clip-path="url(#${id})"><path class="v-xam" d="M138 36q-10 30 8 48-34 12-40 38 16 14 40-6 12-10 24-10t24 10q24 20 40 6-6-26-40-38 18-18 8-48-14 18-16 40-8 8-16 8t-16-8q-2-22-16-40Z"/><g class="v-hong">${h}</g></g></svg>`};
/* vị trí khối thoát vị, nhìn cắt ngang, phía sau ở trên, trái phải theo hình 3D bên dưới */
const xuDia=(o,ben)=>{const s=ben==='R'?1:-1,x=o==='gi'?0:o==='be'?46:88;
  return `<svg viewBox="50 10 240 172" aria-hidden="true"><ellipse class="vong" cx="170" cy="96" rx="119" ry="85"/><ellipse class="xd" cx="170" cy="138" rx="96" ry="42"/><ellipse class="xo" cx="170" cy="66" rx="42" ry="27"/><circle class="xt" cx="112" cy="84" r="12"/><circle class="xt" cx="228" cy="84" r="12"/><ellipse class="xk" cx="${170+s*x}" cy="${o==='gi'?98:o==='be'?100:108}" rx="${o==='gi'?32:26}" ry="17"/></svg>`};
const hangXu=(ds,cur,ten)=>`<div class="xu" role="group" aria-label="${ten}">${ds.map(([k,t,h])=>`<button type="button" data-k="${k}" aria-pressed="${k===cur}">${h}<span>${t}</span></button>`).join('')}</div>`;
const CHONBEN=[['R','Phải'],['L','Trái']];
const nutBen=()=>`<div class="vien ben" role="group" aria-label="Bên bị">${nutc(CHONBEN,S.ben)}</div>`;

/* ---------- cơ chế dùng chung ---------- */
function khoiCoChe(k){
  const T=TYPE[k],loai=KIEU[k].cc;let t=.7;
  const n=el(`<div class="hinh"><div class="haihinh"><div class="a"></div><div class="b"></div></div><label class="keot">${T.keo}<input type="range" min="0" max="100" value="70"></label><p class="kq">${T.cc}${k==='bs'?` Hình vẽ tổn thương bên ${TENBEN[S.ben]}.`:''} <span class="phu">Hình vẽ ở cột sống cổ.</span></p>
  <h3>Vì sao mất như vậy</h3>${duongTruyen(k,S.ben)}<p class="chugiai" style="justify-content:center"><span><i style="background:#b23a2c"></i>Vận động</span><span><i style="background:#2f6699"></i>Cảm giác sâu</span><span><i style="background:#b58100"></i>Đau, nhiệt</span></p><p class="kq">${T.vi}</p><p class="kq phu">${T.tl}</p>${k==='tt'?'<p><a href="https://pubmed.ncbi.nlm.nih.gov/34767532/" target="_blank" rel="noopener noreferrer">Giải phẫu bó vỏ gai</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6512200/" target="_blank" rel="noopener noreferrer">Tủy trung tâm do chấn thương</a></p>':''}</div>`);
  const m=matCat();$('.b',n).append(m);const v=()=>{$('.a',n).innerHTML=veCoChe(loai,t,S.ben);m.dat(k,t,S.ben)};
  const r=$('input',n);vach(r);r.addEventListener('input',()=>{t=r.value/100;vach(r);v()});v();return n}
const bangKieu=T=>dongs([['Vận động',T.vd],['Cảm giác sâu',T.s],['Đau, nhiệt',T.d]]);

/* ghi chú khi rê chuột, chữ khi chạm vào cơ */
const ghiHinh=r=>r.loai==='da'?`<b>${hien(r.k)}</b> ${TENDA[r.k]}`:r.loai==='co'?`<b>${TENCO[r.ten]||''}</b> ${r.re?reCua(r.re):''}`:S.lop!=='xuong'?'Bấm để phóng to cột sống':r.dot?`<b>Đốt ${r.dot}</b>`:'';
function chamCo(r){if(!r.ten||r.ten==='x')return;const k=khamCua(r.ten);thongBao(`<b>${TENCO[r.ten]}</b>${r.re?`: ${reCua(r.re)}`:''}`,k&&'Cách khám',()=>moThe('co:'+k),5000)}
function moCach(){let d=$('.the.cachdung');if(!d){const s=h=>`<svg viewBox="0 0 24 24" aria-hidden="true">${h}</svg>`;
  d=el(`<dialog class="the cachdung" autofocus aria-labelledby="cd-t"><div class="the-tay" aria-hidden="true"></div><button type="button" class="the-dong" aria-label="Đóng">${icon('dong')}</button><div class="the-nd"><h2 id="cd-t" style="margin:.2rem 0 0">Dùng hình này</h2><div class="cachd">
  <div>${s('<path d="M3 15v-2M6.600 15v-4M10.200 15V8M17.400 15v-4M21 15v-2"/><rect x="11.600" y="3" width="4.400" height="12" rx="2.200"/><path d="M5 20h14M7 18l-2 2 2 2M17 18l2 2-2 2"/>')}<p><b>Kéo thước ở đáy</b> để đổi mức. Hình, dấu khám và đốt sống đổi theo.</p></div>
  <div>${s('<circle cx="12" cy="5" r="2.200"/><path d="M12 8v7M7.500 10.500h9M12 15l-2.500 6M12 15l2.500 6"/><circle cx="17.500" cy="16" r="3" stroke-dasharray="1.500 2"/>')}<p><b>Chạm vùng da</b> để nhảy tới mức đó. Ở lớp Cơ, chạm một cơ để xem tên, rễ và cách khám.</p></div>
  <div>${s('<path d="M4 12c0-2.500 3.600-4.500 8-4.500s8 2 8 4.500-3.600 4.500-8 4.500"/><path d="M14 13.500l-2.500 3 3 2.500"/>')}<p><b>Kéo ngang</b> trên người để xoay.</p></div>
  <div>${s('<path d="M9 4h6v4H9zM9 10h6v4H9zM9 16h6v4H9zM15 6h4M15 12h5M15 18h4"/>')}<p><b>Chạm cột sống</b> để phóng to. Khi đang xem tủy, chạm vào đốt gãy để ra đoạn tủy bị ảnh hưởng.</p></div></div></div></dialog>`);
  document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.the-dong'))d.close()})}d.showModal()}

/* ================= Trang 1: Mức ================= */
const CHE=[['tuy','Tủy'],['re','Rễ'],['duoi','Đuôi ngựa']],LOPS=[['da','Da'],['co','Cơ'],['xuong','Xương']];
const DIADUOI=['L1–L2','L2–L3','L3–L4','L4–L5','L5–S1'];
const VITRIDIA={C3:null,C4:['C',0],C5:['C',1],C6:['C',2],C7:['C',3],C8:['C',4],L1:['L',-1],L2:['L',0],L3:['L',1],L4:['L',2],L5:['L',3],S1:['L',4]};
let mucDuoi=70;
function trangMuc(a,b,c){
  if(CHE.some(x=>x[0]===a)){S.che=a;if(b&&a!=='duoi'&&vt(b)>=0)S[a]=vt(b);
    // mở từ Chấm điểm hoặc Tìm mức thì kèm kiểu: ht, tt, tr, sa, bsR, bsL, khtB, khtC, khtD
    if(a==='tuy'&&c){const m=/^(ht|tt|tr|sa|bs|kht)([RLBCD])?$/.exec(c);if(m){S.kieu=m[1];if(m[1]==='bs'&&m[2])S.ben=m[2];if(m[1]==='kht')S.ais=m[2]||'C'}}
    if(a==='re'&&(c==='R'||c==='L'))S.ben=c}
  const nd=dungSan({ten:'Khám thần kinh cột sống',dau:`<div class="che" role="group" aria-label="Loại tổn thương">${nutc(CHE,S.che)}</div><div class="vien lopv" role="group" aria-label="Lớp hiển thị">${nutc(LOPS,S.lop)}</div>`});
  nd.innerHTML=`<div class="be"><p class="chugiai"></p><button type="button" class="hoi" aria-label="Cách dùng hình">${icon('hoi')}</button></div><div class="tua"></div><div class="ghi"></div><div class="x0"></div>`;
  const hang=$('.san-hang'),gocS=$('.san-goc'),tua=$('.tua'),x0=$('.x0');
  const tMuc=thuoc({n:MUC.length,nhom:NHOM4,ten:'Mức tổn thương'}),tDuoi=thuoc({n:5,nhom:DIADUOI.map(x=>[x.replace('–L','–'),1]),ten:'Tầng bị ép',len:'Lên một tầng',xuong:'Xuống một tầng'});
  const g=gim(tMuc,tDuoi);tMuc.khi=i=>{S[S.che]=i;ve()};tDuoi.khi=i=>{S.duoi=i;ve()};
  $('.hoi',nd).addEventListener('click',moCach);
  batChon($('.che'),k=>{S.che=k;ve(true)});batChon($('.lopv'),k=>{S.lop=k;ve(true)});
  const doiLop=k=>{S.lop=k;datChon($('.lopv'),k);ve(true)};
  /* bấm đốt gãy: ra đoạn tủy, từ L2 trở xuống là đuôi ngựa */
  const dotGay=d=>{if(DOTRA[d]){S.tuy=vt(DOTRA[d]);ve()}else{S.che='duoi';S.duoi=Math.max(0,+d[1]-1);datChon($('.che'),'duoi');ve(true)}};
  SAN.gan($('.san-hinh'),r=>{
    if(r.loai==='xuong'){if(S.lop!=='xuong')return doiLop('xuong');if(S.che==='tuy'&&r.dot)dotGay(r.dot);return}
    if(r.loai==='co')return chamCo(r);
    if(S.che==='duoi')return thongBao(`<b>${hien(r.k)}</b>: ${TENDA[r.k]}`);
    if(S.che==='re')S.ben=r.b;S[S.che]=vt(r.k);ve(S.che==='re')},ghiHinh);
  gocS.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;if(b.parentElement.classList.contains('ben'))S.ben=k;else S.nhin[S.che]=k;ve(true)});
  let dangKieu=null,khung=null;const chuGiai=ds=>$('.chugiai',nd).innerHTML=ds.map(x=>chamMau(...x)).join('');
  function ve(lai){if(lai)khung=null;const m=S.che;tMuc.hidden=m==='duoi';tDuoi.hidden=m!=='duoi';
    SAN.nhin(S.lop==='xuong'?S.nhin[m]:null);
    ({tuy:veTuy,re:veRe,duoi:veDuoi})[m]();SAN.lop(S.lop);
    document.title={tuy:`Tủy ${hien(MUC[S.tuy])}`,re:`Rễ ${hien(MUC[S.re])}`,duoi:'Đuôi ngựa'}[m]+' – Khám cột sống'}
  const nhinV=()=>S.lop!=='xuong'?'':`<div class="vien nhinv" role="group" aria-label="Hướng nhìn">${nutc([['doc','Cắt dọc'],['sau','Từ sau'],['nguyen','Nguyên khối']].filter(x=>S.che!=='re'||x[0]!=='doc'),S.nhin[S.che])}</div>`;

  function veTuy(){
    const i=S.tuy,k=MUC[i],K=S.kieu,T=TYPE[K];
    if(khung!=='tuy'){khung='tuy';dangKieu=null;hang.innerHTML=hangXu(Object.entries(KIEU).map(([a,b])=>[a,b.t,xuTuy(a,S.ben)]),K,'Kiểu tổn thương tủy');batChon($('.xu',hang),x=>{S.kieu=x;ve(x==='bs'||K==='bs')});
      gocS.innerHTML=(K==='bs'?nutBen():'<span></span>')+nhinV();
      x0.innerHTML=the_([['kham','Khám'],['coche','Cơ chế'],['dot','Đốt gãy']],S.tab,'Phần xem')+'<div class="x"></div>';batChon($('.thetab',x0),x=>{S.tab=x;dangKieu=null;ve();const t=$('.thetab',x0);if(t.getBoundingClientRect().top<=1)scrollTo(0,t.parentElement.getBoundingClientRect().top+scrollY)})}
    const D2=vt('D2'),B=S.ben,tenB=TENBEN[B],tenO=TENBEN[B==='R'?'L':'R'];
    // đốt D12–L1: rễ thắt lưng cùng đi xuống ngang chỗ gãy nên cũng bị ép
    const epRe=i>=vt('L5')&&K!=='sa',quaRe=j=>epRe&&j>=vt('L1')&&j<i;
    const da=(q,b)=>{const j=vt(q);if(j<i)return quaRe(j)?'nhe':'';
      if(K==='ht')return j===i?'chon1':'mat';if(K==='kht')return j===i?'giam':'nhe';
      if(K==='tt')return j<=Math.max(D2,i+2)?'dn':'nhe';
      if(K==='bs')return b===B?(j===i?'mat':'sau'):j>=i+2?'dn':'';
      return K==='tr'?'dn':'sau'};
    const co=(rs,b)=>{const j=vt(goc(rs[0]));if(j<i)return quaRe(j)&&j>=vt('L2')?'giam':'';if(K==='sa')return'';if(K==='tt')return j<=vt('D1')?'mat':'giam';if(K==='bs')return b===B?'mat':'';if(K==='kht')return S.ais==='B'?'mat':'giam';return'mat'};
    tMuc.dat(i,hien(k),j=>j>=i);
    SAN.dat({che:'tuy',ne:K==='bs'?46:0,muc:i,kieu:K,nhe:K==='kht',ben:B,da,co,diem:S.lop==='da'?[[k,K==='bs'?B:'R',hien(k)]]:[],dot:DOT[k].split('–'),phuDe:[`Đoạn tủy ${hien(k)}`,`ngang đốt ${DOT[k]}`],moTa:`${T.ten} từ đoạn ${hien(k)}, ngang đốt ${DOT[k]}`});
    if(S.lop==='xuong')chuGiai([['ton','Chỗ tổn thương'],['tk','Còn thông với não'],['mo','Dưới chỗ tổn thương']]);
    else if(S.lop==='co')chuGiai(K==='sa'?[['than','Sức cơ còn']]:K==='tt'?[['mat','Yếu nặng'],['giam','Yếu nhẹ hơn']]:K==='kht'&&S.ais!=='B'?[['giam','Yếu'],['than','Còn']]:[['mat','Liệt'],...(epRe?[['giam','Có thể yếu do ép rễ']]:[]),['than','Còn']]);
    else chuGiai({kht:[['giam','Mức bắt đầu giảm'],['nhe','Còn một phần']],ht:[['chon1','Mức bắt đầu mất'],['mat','Mất hết'],...(epRe?[['nhe','Có thể giảm do ép rễ']]:[])],tt:[['dn','Ví dụ giảm đau, nhiệt'],['nhe','Giảm ít']],bs:[['mat','Mất hết tại mức'],['sau','Mất sâu'],['dn','Mất đau, nhiệt']],tr:[['dn','Mất đau, nhiệt. Sâu còn']],sa:[['sau','Mất sâu. Đau nhiệt còn']]}[K]);
    tua.innerHTML=`<h2>${T.ten.replace(/Brown-Séquard|hoàn toàn|trung tâm/,x=>`<span>${x}</span>`)}${K==='bs'?` <span>bên ${tenB},</span>`:','} <span>từ đoạn ${hien(k)}</span></h2>`+dongs([['Ngang thân đốt (ước tính)',DOT[k]],['Cảm giác đổi từ',hoa(TENDA[k])],['Ví dụ minh họa',`Nếu phía trên bình thường · mức thần kinh ${i?hien(MUC[i-1]):'C1'} <small>(đoạn cuối cùng còn bình thường)</small>`]]);
    $('.ghi').innerHTML=(K==='tt'&&i>vt('D1')?'<p class="luu">Tủy trung tâm gần như chỉ gặp ở cổ. Ở ngực thì nghĩ rỗng tủy hoặc u trong tủy.</p>':K==='ht'&&i<=vt('C5')?'<p class="gap"><b>Nguy cơ suy hô hấp.</b> Đếm nhịp thở, xem thở bụng, chuẩn bị đường thở.</p>':'')
     +(epRe?`<p class="luu"><b>Gãy D12–L2: chân thường cũng yếu.</b> Các rễ thắt lưng cùng đi xuống ngay cạnh nón tủy nên bị ép cùng lúc. Yếu và tê hay lệch một bên, phản xạ gối, gót giảm. Hỏng riêng nón tủy, chân bình thường, là hiếm: 8 trên 1.323 ca gãy ngực – thắt lưng được mổ, cả 8 đều gãy L1. <a href="#/muc/duoi">Xem các rễ đuôi ngựa</a></p>`:'');
    const x=$('.x',x0);
    if(S.tab==='dot')return veDot(x,k);
    if(S.tab==='coche'){if(dangKieu===K)return;dangKieu=K;
      if(K==='kht')x.innerHTML=`<h3>Chưa rõ kiểu tổn thương</h3><p>AIS ${S.ais} là không hoàn toàn: dưới mức vẫn còn ${S.ais==='B'?'cảm giác, chưa có vận động':'cảm giác và vận động một phần'}. Chọn kiểu gần nhất ở trên để xem mặt cắt và cơ chế:</p><ul class="ds"><li>Tay yếu hơn chân: trung tâm</li><li>Yếu một bên, mất đau nhiệt bên kia: nửa tủy</li><li>Mất đau nhiệt, còn cảm giác sâu: trước</li><li>Chỉ mất cảm giác sâu: sau</li></ul>`;
      else{x.innerHTML='<h3>Dưới mức tổn thương</h3>'+bangKieu(T);x.append(khoiCoChe(K))}return}
    const st=q=>{const j=vt(q);if(quaRe(j))return tt('x','Có thể yếu do ép rễ');if(j<i||K==='sa')return tt('c','Còn');if(K==='kht')return S.ais==='B'?tt('m','Liệt'):tt('x','Yếu');if(K==='tt')return tt(j<=vt('D1')?'m':'x',j<=vt('D1')?'Yếu nặng':'Yếu nhẹ');if(K==='bs')return tt('m',`Liệt bên ${tenB}`);return tt('m',j===i?'Yếu hoặc liệt':'Liệt')};
    const pxs=(kx,q)=>{const lo=vt(q),hi={nd:vt('C6'),tq:vt('C6'),td:vt('C7'),goi:vt('L4'),got:vt('S1')}[kx];if(hi<i)return epRe&&lo>=vt('L1')?tt('x','Có thể giảm do ép rễ'):tt('c','Bình thường');if(K==='sa')return tt('x','Có thể giảm');const tai=lo<=i&&i<=hi;if(K==='bs')return '<span class="haid">'+tt(tai?'m':'x',`${hoa(tenB)}: ${tai?'giảm hoặc mất':'mất, sau tăng'}`)+`<br>${tt('c',`${hoa(tenO)}: bình thường`)}</span>`;return tai?tt('m','Giảm hoặc mất'):tt('x','Mất, sau tăng')};
    const hh=HOHAP(i),tm=TIM(i),bq=BANGQUANG(i),nhe=K==='sa'?'Thường không ảnh hưởng.':K==='tt'||K==='bs'?'Tổn thương không hoàn toàn nên thường nhẹ hơn mô tả dưới đây.':'';
    const o=q=>oKham(q,KHAMCO[q][0],st(q),'co:'+q),d3=(ic,t,[a,b,c])=>`<div>${icon(ic)}<div><h4>${t}: ${tt(c,thuong(a))}</h4>${b?`<p>${b}</p>`:''}</div></div>`;
    x.innerHTML=`<h3>Sức cơ</h3><p class="phu">Bấm vào từng cơ, từng phản xạ để xem cách khám.</p><div class="luoik" data-day><div><h4>Tay</h4>${COCHINH.slice(0,5).map(o).join('')}</div><div><h4>Chân</h4>${COCHINH.slice(5).map(o).join('')}</div></div>
    <h3>Phản xạ</h3><p class="phu">Dưới mức: mất trong lúc sốc tủy, sau vài ngày đến vài tuần thì tăng.</p><div class="luoik" data-day>${Object.entries(KHAMPX).map(([q,z])=>oKham(maPX(z),z[0],pxs(q,z[4]),'px:'+q)).join('')}</div>
    <h3>Hô hấp, tuần hoàn, bàng quang</h3>${nhe?`<p class="phu" style="margin-bottom:.4rem">${nhe}</p>`:''}<div class="dai3">${d3('phoi','Hô hấp',hh)}${d3('tim','Tuần hoàn',tm)}${d3('bq','Bàng quang',bq)}</div>`}

  function veDot(x,k){const ds=DOT[k].split('–'),j0=DSDOT.indexOf(ds[0]),j1=DSDOT.indexOf(ds.at(-1)),o=(d,j)=>`<button type="button" data-dot="${d}" aria-pressed="${j>=j0&&j<=j1}"><b>${d}</b><small>${DOTRA[d]?'tủy '+DOTRA[d]:'đuôi ngựa'}</small></button>`,nh=(t,a,b)=>`<div><p>${t}</p>${DSDOT.slice(a,b).map((d,q)=>o(d,a+q)).join('')}</div>`;
    const y=j=>12+j*11.2,ym=(y(j0)+y(j1))/2,so=`<svg viewBox="0 0 190 292" role="img" aria-label="Cả cột sống bên trái, tủy sống bên phải">${DSDOT.map((v,j)=>`<rect class="dk${j>=j0&&j<=j1?' dang':''}" data-dot="${v}" x="${62-(j<7?11:j<19?13:16)}" y="${tron1(y(j)-4.4)}" width="${j<7?22:j<19?26:32}" height="8.8" rx="2.4"/><text class="nho" x="22" y="${tron1(y(j)+3)}">${v}</text>`).join('')}
    <path class="v-tuyd" d="M122 6V${y(17)}Q124 ${y(19)} 130 ${y(20)} 136 ${y(19)} 138 ${y(17)}V6Z"/><path class="v-re" d="M127 ${y(19.4)}Q120 ${y(22)} 118 284M130 ${y(20)}V286M133 ${y(19.4)}Q140 ${y(22)} 142 284"/><path class="noi" d="M80 ${ym}H146"/><text class="doant" x="150" y="${ym+4}">${hien(k)}</text></svg>`;
    x.innerHTML=`<div class="doi hinh">${so}<div><p>Đoạn tủy <b>${hien(k)}</b> xấp xỉ ngang thân đốt <b>${DOT[k]}</b>.</p><p style="margin-top:.6rem">Bấm vào đốt gãy để xem đoạn tủy bị ảnh hưởng.</p></div></div><div class="dotg">${nh('Cổ',0,7)}${nh('Ngực',7,19)}${nh('Thắt lưng',19,24)}</div><p class="phu" style="margin-top:1rem">Từ đốt ra đoạn tủy: cổ cộng 1, D1–D6 cộng 2, D7–D9 cộng 3. D10 ngang L1–L2, D11 ngang L3–L4, D12–L1 ngang tủy cùng.</p>`;
    for(const h of $$('.dotg,.doi',x))h.addEventListener('click',e=>{const b=e.target.closest('[data-dot]');if(b)dotGay(b.dataset.dot)})}

  function veRe(){
    const i=S.re,k=MUC[i],R=RE[k],B=S.ben,v=VITRIDIA[k],L=v&&v[0]==='L';if(!v||(k==='S1'&&S.vtd==='lo'))S.vtd='be';if(k==='L1'&&S.vtd==='gi')S.vtd='be';
    const lo=L&&S.vtd==='lo',o=v&&diaRe(v[0],lo?v[1]+1:v[1],S.vtd,B);khung='re';
    hang.innerHTML=v?hangXu([['be','Sau bên'],['lo',L?'Ngoài lỗ liên hợp':'Lỗ liên hợp'],['gi','Chính giữa']].filter(([q])=>!(k==='S1'&&q==='lo')&&!(k==='L1'&&q==='gi')).map(([q,t])=>[q,t,xuDia(q,B)]),S.vtd,'Vị trí thoát vị'):'';
    if(v)batChon($('.xu',hang),x=>{S.vtd=x;ve()});gocS.innerHTML=nutBen()+nhinV();
    const da=(q,b)=>q===k&&b===B?'mat':'',co=(rs,b)=>b!==B?'':rs[0]===k||rs.includes(k+'!')?'mat':rs.map(goc).includes(k)?'giam':'';
    tMuc.dat(i,hien(k),j=>j===i);
    SAN.dat({che:'re',ne:46,muc:i,ben:B,da,co,diem:S.lop==='da'?[[k,B,hien(k)]]:[],dot:[],khoi:v?{dia:o.dia.split('–')[0],o:S.vtd}:null,phuDe:[`Rễ ${hien(k)} ${TENBEN[B]}`,v?`đĩa ${o.dia}`:R.dia?`đĩa ${R.dia}`:''],moTa:`Rễ ${hien(k)} bên ${TENBEN[B]}: ${R.dau}`});
    chuGiai(S.lop==='xuong'?[['ton',`Rễ ${hien(k)}`],...(v?[['khoi','Nhân đĩa thoát vị']]:[])]:S.lop==='da'?[['mat','Vùng đau và tê']]:[['mat','Cơ yếu nhiều'],['giam','Yếu ít']]);
    tua.innerHTML=`<h2>Rễ ${hien(k)} bên ${TENBEN[B]}</h2><p>${R.dau}.</p>`+dongs([['Thử cảm giác',hoa(TENDA[k])],['Cơ yếu',R.yeu],['Phản xạ',R.px],...(R.dia?[['Đĩa hay gây',R.dia]]:[])]);
    $('.ghi').innerHTML=i>=vt('S2')?'<p class="gap"><b>Đau hoặc tê cả hai bên, kèm bí tiểu:</b> xử trí như hội chứng đuôi ngựa cho tới khi loại trừ được.</p>':'';
    const cc=!v?'':S.vtd==='gi'?(L?'Khối lớn ở giữa ép cả bao màng cứng: nguy cơ hội chứng đuôi ngựa.':'Khối ở giữa ép thẳng vào tủy, không phải rễ: tìm Hoffmann, Babinski.'):L?(S.vtd==='be'?`Hay gặp nhất. Dây chằng dọc sau yếu nhất ở hai bên nên nhân đĩa lọt ra đó. Rễ ${k} đang đi xuống ngang qua đĩa ${o.dia} thì bị ép.`:`Ít gặp. Khối thoát vị nằm ngoài lỗ liên hợp, ép rễ ${k} vừa chui ra ở ngay tầng ${o.dia}. Thường đau rát dữ vì ép vào hạch rễ sau.`):`Rễ cổ đi ngang ra ngoài nên thoát vị sau bên hay hẹp lỗ liên hợp ở ${o.dia} đều ép rễ ${k}.`;
    const dsV=[['be','Sau bên'],['lo',L?'Ngoài lỗ liên hợp':'Lỗ liên hợp'],['gi','Chính giữa']].filter(([q])=>!(k==='S1'&&q==='lo')&&!(k==='L1'&&q==='gi'));
    x0.innerHTML=`${R.co?`<h3>Cách khám</h3><div class="luoik" data-day>${R.co.map(q=>{const x=KHAMCO[q]||KHAMTHEM[q];return oKham(KHAMCO[q]?q:x[1].match(/\((..)/)[1],x[0],`<span class="phu">${x[1].replace(/ \(.*/,'')}</span>`,'co:'+q)}).join('')}${{C5:['nd'],C6:['tq','nd'],C7:['td'],L3:['goi'],L4:['goi'],S1:['got']}[k]?.map(q=>oKham(maPX(KHAMPX[q]),'Phản xạ '+thuong(KHAMPX[q][0]),'','px:'+q)).join('')||''}</div>`:''}
    ${v?`<h3>Đĩa nào ép rễ này</h3>${doan(dsV,S.vtd,'Vị trí thoát vị','vtd')}<div class="hinh">${o.svg}</div><p><b>Đĩa ${o.dia}.</b> ${cc}</p><p class="phu" style="margin-top:.4rem">Nhìn từ phía sau, đã bỏ cung sau, nên bên phải người bệnh nằm bên phải hình. Khối xanh là nhân đĩa thoát vị.</p>`:''}
    <h3>Dễ nhầm với</h3><ul class="ds">${R.nham.map(x=>`<li>${x}</li>`).join('')}</ul>`;if(v)batChon($('.vtd',x0),x=>{S.vtd=x;ve()})}

  function veDuoi(){
    const d=S.duoi,t=DIADUOI[d],dau=vt(d===4?'S1':'L'+(d+2)),S3=vt('S3'),mat=MUC.slice(dau).map(hien);khung='duoi';hang.innerHTML='';gocS.innerHTML='<span></span>'+nhinV();
    tDuoi.dat(d,t,j=>j>=d);const canh3=()=>SAN.dat({che:'duoi',muc:dau,tang:d,da:q=>{const j=vt(q);return j<dau?'':j>=S3?'chon1':'mat'},co:rs=>{const j=vt(goc(rs[0]));return j<vt('L2')?'':j>=dau?'mat':rs.some(x=>vt(goc(x))>=dau)?'giam':''},diem:[],dot:[],khoi:{dia:t.split('–')[0],o:'gi',co:.35+mucDuoi/100},phuDe:['Đuôi ngựa',`tầng ${t}`],moTa:`Ép đuôi ngựa ở tầng ${t}, hỏng các rễ từ ${mat[0]} tới S5`});canh3();
    chuGiai(S.lop==='xuong'?[['ton','Rễ đi qua chỗ ép'],['khoi','Khối thoát vị']]:S.lop==='da'?[['chon1','Vùng yên ngựa'],['mat','Tê theo rễ']]:[['mat','Yếu nhiều'],['giam','Yếu ít']]);
    tua.innerHTML=`<h2>Ép đuôi ngựa ở tầng ${t}</h2><p>Các rễ từ ${mat[0]} tới S5 đều đi qua đây. Rễ phía trên đã ra khỏi ống sống nên không bị.</p>`;
    $('.ghi').innerHTML='<p class="gap"><b>Nghi là chụp cộng hưởng từ cấp cứu và gọi phẫu thuật cột sống ngay.</b> Đừng chờ đủ triệu chứng: đã bí tiểu mới mổ thì khó hồi phục hơn.</p>';
    x0.innerHTML=`<h3>Hỏi và khám</h3><ul class="ds"><li>Khó tiểu, mất cảm giác buồn tiểu, bí tiểu không đau</li><li>Tê khi lau hậu môn, tê sinh dục, rối loạn cương</li><li>Đau thần kinh tọa cả hai chân, kèm một dấu ở trên hoặc yếu tăng dần. Chỉ đau hai bên thì khám chuyên khoa trong 2 tuần</li><li>Mất phản xạ gót hai bên</li><li>Hậu môn nhão, mất co thắt chủ động</li></ul><p class="phu" style="margin-top:.5rem">Nước tiểu tồn lưu sau khi tiểu dưới 200 ml làm giảm khả năng nhưng không loại trừ.</p>
    <h3>Cơ chế</h3><div class="hinh cd"></div>
    <h3>Cơ bị ảnh hưởng</h3><div class="luoik" data-day>${COCHINH.slice(5).map(q=>oKham(q,KHAMCO[q][0],vt(q)>=dau?tt('m','Yếu'):q==='L4'&&dau===vt('L5')?tt('x','Yếu ít'):tt('c','Còn'),'co:'+q)).join('')}</div>
    <h3>Nón tủy hay đuôi ngựa</h3>${bangNon()}`;khoiDuoi($('.cd'),canh3)}
  SAN.khiSan=()=>ve(true);ve(true)}
const bangNon=()=>bang(['','Nón tủy','Đuôi ngựa'],[['Tầng đốt','D12–L2','Từ L2 trở xuống'],['Khởi phát','Nhanh, hai bên','Từ từ, hay lệch một bên'],['Đau rễ','Ít','<b>Nhiều</b>, lan xuống chân'],['Yếu chân','Nhẹ, đối xứng','Rõ, <b>không đối xứng</b>, teo cơ'],['Phản xạ','Gót mất, gối còn. Có thể có Babinski','Giảm hoặc mất, không có Babinski'],['Cảm giác','Yên ngựa, hai bên đều nhau','Yên ngựa, có thể lệch bên'],['Cơ thắt (tiểu, đại tiện)','Rối loạn <b>sớm</b>','Thường muộn hơn']]);
function khoiDuoi(n,khi){n.innerHTML=`<div class="a"></div><label class="keot">Kéo để khối thoát vị to lên<input type="range" min="0" max="100" value="${mucDuoi}"></label><p class="kq"></p>`;const r=$('input',n);
  const v=()=>{mucDuoi=+r.value;const t=mucDuoi/100;vach(r);$('.a',n).innerHTML=catDuoi(t);$('.kq',n).innerHTML=t<=.3?'<b>Lồi nhẹ.</b> Chưa ép rễ, có thể chỉ đau lưng.':t<=.6?'<b>Ép các rễ ở phía trước và hai bên (L5, S1).</b> Đau thần kinh tọa, có thể cả hai chân. Chưa rối loạn tiểu.':'<b>Ép tới các rễ cùng S2–S4 ở giữa, phía sau.</b> Tê yên ngựa, bí tiểu, hậu môn nhão. Các rễ này điều khiển bàng quang và cơ thắt.'};
  r.addEventListener('input',()=>{v();khi?.()});v()}

/* ================= Trang 2: tìm mức từ dấu hiệu ================= */
const demNT=d=>['co','px','sau'].reduce((a,l)=>a+['R','L'].reduce((z,b)=>z+Object.values(d[l][b]).filter(v=>v==='nt').length,0),0);
const TRONG=()=>({chanThuong:'?',dienTien:'?',thoiGian:'?',tronAm:false,ces:{tieu:'?',daitien:'?',tinhduc:'?',sinhduc:'?'},ngoai:{dau:'?',soc:'?',chi:'?',dauDauCo:'?',dotMat:'?',dotTay:'?',dotNoi:'?',songThi:'?',thatDieu:'?',rungNhan:'?',yeuChanDot:'?',sauMoDMC:'?',tim:'?'},mscc:{re:'?',di:'?'},khamTK:'?',hanhNao:[],khoTho:false,da:{R:[],L:[]},dn:{R:[],L:[]},sau:{R:{},L:{}},co:{R:{},L:{}},px:{R:{},L:{}},tuy:[],tron:[],
  /* GD7: bệnh cảnh và cờ đỏ. Ô trống không phải âm tính */
  bc:null,dauTroi:'?',dauTang:[],sucCo:'?',coDo:{ut:[],nt:[],gay:[],kdh:[]},coDoAm:{ut:false,nt:false,gay:false,kdh:false},dauHaiBen:false,np:{},lasGoc:{},khapCo:false,khap:{},mach:{R:{},L:{}},abi:null});
let D=TRONG(),cachCham='mot',loaiCG='da',khoanhKeo=vt('D4'),tabTim='te',anHinh=null;
// Dữ liệu tại vùng khám được giữ riêng theo bệnh cảnh, chỉ trong bộ nhớ của ca.
function doiBenhCanh(d,next){
  const fields=['dauTroi','dauTang','np','lasGoc','khapCo','khap','mach','abi'];
  const cache=d.vung??={},old=d.bc;
  if(old)cache[old]=Object.fromEntries(fields.map(k=>[k,d[k]]));
  d.bc=old===next?null:next;
  const seed=cache[d.bc]||TRONG();
  for(const k of fields)d[k]=seed[k];
  if(d.bc==='ct')d.chanThuong='co';
  return d;
}
function loiCanhBao(d,r){
  const links=[];
  if(d.chanThuong==='co')links.push(['bandau','Chấn thương']);
  if(r.kq.some(x=>x.loai==='duoi')||coCES(d)||['R','L'].some(b=>[...d.da[b],...d.dn[b]].some(x=>['S3','S4-5'].includes(x)))||d.dauHaiBen)links.push(['duoingua','Đuôi ngựa']);
  if(coDoCo(d,'ut'))links.push(['dican','Nghi di căn']);
  if(coDoCo(d,'nt'))links.push(['nhiemtrung','Nghi nhiễm trùng']);
  return links.map(([k,t])=>'<a href="#/luudo/'+k+'">'+t+'</a>').join(' · ');
}
const BCCHIP=[['ct','Chấn thương'],['co','Đau cổ, tay'],['lung','Đau lưng, chân'],['nguc','Đau lưng ngực'],['yeu','Yếu, tê chưa rõ']];
const DAUTANG={di:'Đi, đứng lâu',ngoi:'Ngồi, cúi',ho:'Ho, rặn',nam:'Nằm, ban đêm'};
const TENSUC={le3:'từ 3/5 trở xuống','4cn':'4/5, làm giảm chức năng','4kt':'4/5, chưa rõ ảnh hưởng chức năng','4':'4/5, đã xác nhận không ảnh hưởng chức năng',khong:'không yếu'};
const KHAP=[['dau','Đau mông, chân khi đi'],['cui','Đỡ khi cúi hoặc ngồi'],['xe','Đỡ khi đẩy xe hoặc đạp xe'],['dungyen','Đứng yên là đỡ']],VITRI={tren:'Trên gối',bap:'Bắp chân',ca:'Cả hai',ben:'Bẹn, háng'};
const TENMACH={mu:'Mu chân',cs:'Chày sau'},CHUMACH={ro:'Rõ',yeu:'Yếu, mất'};
/* cách làm nghiệm pháp: chỉ mở hộp, không rời trang, nên quay lại đúng ô và vị trí cuộn */
const CACHNP={spur:0,dtay:1,las:2,cdui:3};
/* GD7: dòng bản chép cho bệnh cảnh, cờ đỏ, nghiệm pháp, mạch chân. Chỉ ghi dấu người khám nhập */
function chuBC(d){const o=[];if(d.bc)o.push('Bệnh cảnh: '+Object.fromEntries(BCCHIP)[d.bc]);if(!d.bc&&!coDoHoi(d).da&&!d.dauHaiBen&&!TENSUC[d.sucCo])return o;
  const tr={lung:'lưng',chan:'chân',co:'cổ',tay:'tay',ngang:'ngang nhau'};o.push('Đau trội ở: '+(tr[d.dauTroi]||'chưa rõ'));
  if(d.dauTang.length)o.push('Đau tăng khi: '+d.dauTang.map(k=>thuong(DAUTANG[k])).join(', '));
  const H=coDoHoi(d);o.push(`Cờ đỏ: đã hỏi ${H.da}/${H.tong} nhóm`);
  for(const [g,x] of Object.entries(CODO)){if(d.coDo[g].length)o.push(`Cờ đỏ ${thuong(x.t)}: `+d.coDo[g].map(k=>thuong(x.ds[k])).join(', '));else if(d.coDoAm[g])o.push(`${x.t}: đã hỏi, không có`)}
  if(d.dauHaiBen)o.push('Đau rễ hai bên hoặc luân phiên');
  if(TENSUC[d.sucCo])o.push('Yếu nặng nhất: '+TENSUC[d.sucCo]);
  for(const k of Object.keys(TENNP)){const v=d.np[k]||{},s=['R','L'].filter(b=>v[b]).map(b=>`${TENBEN[b]} ${v[b]==='duong'?'dương':'âm'}${k==='las'&&d.lasGoc[b]?` ${d.lasGoc[b]} độ`:''}`);if(s.length)o.push(`${TENNP[k]}: ${s.join('; ')}`)}
  if(d.bc==='lung'&&(d.dauTang.includes('di')||d.khapCo)){const K=d.khap,s=KHAP.filter(([k])=>K[k]&&K[k]!=='?').map(([k,t])=>`${thuong(t)} ${K[k]==='co'?'có':'không'}`);if(VITRI[K.vitri])s.push('vị trí '+thuong(VITRI[K.vitri]));o.push('Khập khiễng: '+(s.join(', ')||'chưa hỏi chi tiết'))}
  const m=['R','L'].map(b=>{const s=Object.keys(TENMACH).filter(k=>d.mach[b][k]).map(k=>`${thuong(TENMACH[k])} ${thuong(CHUMACH[d.mach[b][k]])}`);return s.length?`${TENBEN[b]} ${s.join(', ')}`:''}).filter(Boolean);if(m.length)o.push('Mạch chân: '+m.join('; '));
  if(typeof d.abi==='number')o.push('ABI: '+String(d.abi).replace('.',','));
  return o}
const TENSAU={tay:'Ngón tay',chan:'Ngón chân cái'};
const TENHN={nuot:'Khó nuốt, nói yếu',co:'Yếu gập cổ',mat:'Yếu mặt',tk:'Mạch, huyết áp dao động'};
const TENTUY={hoffmann:'Hoffmann',babinski:'Babinski',clonus:'Rung giật bàn chân',dang:'Đi loạng choạng, tay vụng'},TENTRON={bi:'Bí tiểu',son:'Són tiểu',dong:'Thay đổi cảm giác dòng tiểu',yen:'Tê yên ngựa',hm:'Hậu môn nhão'};
/* vòng bấm của từng loại ô. bt là đã thử, bình thường */
const VONG={co:['yeu','bt'],px:['giam','tang','bt'],sau:['mat','bt']},CHUO={nt:'NT',yeu:'Yếu',giam:'Giảm',tang:'Tăng',mat:'Mất',bt:'Bình thường'};
const mucTuy=x=>{const dot=k=>`Đoạn ${hien(k)} nằm ngang thân đốt ${DOT[k]}.`,tl=thuong(x.vi.join(', '));
  if(x.kieuMuc==='hoi')return['Khám tìm dấu tủy cổ','Đi loạng choạng, tay vụng có thể là dấu duy nhất của ép tủy cổ. Thử Hoffmann, Babinski, đảo ngược phản xạ trâm quay, nắm mở bàn tay 10 giây, đi nối gót. Có một dấu thì chụp cộng hưởng từ cổ.'];
  if(x.kieu?.k==='bs')return[`Nghi tổn thương nửa tủy bên ${TENBEN[x.kieu.b]}, khoảng đoạn ${x.coDai?hien(x.cao):`${hien(x.khoang[0])}–${hien(x.khoang[1])}`}`,`Mức mất đau, nhiệt bên kia (${hien(x.dnTu)}) thấp hơn chỗ tổn thương 1–2 đoạn. ${dot(x.cao)}`];
  if(x.kieuMuc==='chan')return[`Nghi tổn thương tủy, từ đoạn ${hien(x.cao)} trở lên`,'Chỉ yếu chân thì chưa định được mức. Thử kim ở thân từ dưới lên để tìm ranh giới, và khám cả tay.'];
  if(x.kieuMuc==='doan')return[x.chiTay?`Nghi tủy cổ, khoảng đoạn ${hien(x.cao)}`:`Nghi tổn thương tủy, đoạn ${hien(x.cao)}`,`Dấu cao nhất: ${tl}. ${dot(x.cao)}${x.khoang?` Mức đau, nhiệt thường thấp hơn chỗ tổn thương 1–2 đoạn, nên tìm từ ${hien(x.khoang[0])}.`:''}`];
  if(x.kieuMuc==='tren')return[`Nghi tổn thương tủy, phía trên đoạn ${hien(x.tren.k)}`,`${x.tren.t}: cung phản xạ còn nguyên nhưng mất kiềm chế, nên tổn thương nằm cao hơn ${hien(x.tren.k)}.`];
  return['Nghi tổn thương tủy','Chưa đủ dấu tại chỗ để định mức. Thử cảm giác bằng kim từ dưới lên để tìm ranh giới.']};
const tenNRe=x=>x.lien?`${hien(x.ks[0])}–${hien(x.ks.at(-1))}`:x.ks.map(hien).join(', ');
const tenKQ=x=>x.loai==='thieu'?x.t:x.loai==='soi'?'Phản xạ sôi nổi, chưa đủ để nghĩ tới tủy':x.loai==='dtk'?'Nghĩ bệnh đa dây thần kinh':x.loai==='duoi'?(x.don?'Bí tiểu đơn độc: chưa loại trừ đuôi ngựa':x.canHoiCung?'Dấu hai chân mạn ổn định, cần hoàn tất sàng lọc':x.manOn?'Dấu hai chân mạn ổn định, đã xác nhận không có dấu cơ thắt':x.som?'Coi chừng đuôi ngựa sớm':'Nghi hội chứng đuôi ngựa'):x.loai==='tuy'?mucTuy(x)[0]:x.loai==='dai'?`Dải ${khoangKhoanh(x.k)} bên ${TENBEN[x.b]}: nghĩ rễ hoặc zona`:x.loai==='tk'?`${x.t} bên ${TENBEN[x.b]}`:x.loai==='nre'?`Nhiều rễ ${tenNRe(x)} bên ${TENBEN[x.b]}`:`Rễ ${hien(x.k)} bên ${TENBEN[x.b]}`;
const lamGi=x=>{
  if(x.loai==='nre')return x.tay?'Phân biệt đám rối cánh tay với bệnh nhiều rễ cổ. Tìm sụp mi, đồng tử nhỏ (Horner), xương bả nhô, đau hoặc khối vùng trên đòn. Nhìn mặt, nghe nói, thử dấu tháp để loại trừ tổn thương não, tủy.':'Phân biệt đám rối thắt lưng cùng, dây thần kinh với bệnh nhiều rễ. Thử cơ khép háng, dạng háng, cảm giác yên ngựa, cơ thắt và khám lại chân bên kia.';
  if(x.loai==='soi')return x.lech?'Khám kỹ lại: thử Hoffmann, Babinski, rung giật bàn chân, sức cơ và cảm giác ở cả tay lẫn chân. Có thêm một dấu thì chụp cộng hưởng từ.':'Thử thêm Hoffmann, Babinski, rung giật bàn chân. Không dùng dấu này để loại trừ chấn thương.';
  if(x.loai==='dtk')return'Thử đường huyết, B12, hỏi rượu và thuốc. Vẫn thử Hoffmann, Babinski: ép tủy cổ cũng có thể tê cả tay lẫn chân.';
  if(x.loai==='duoi'){if(x.canHoiCung)return 'Hoàn tất sàng lọc ngay vùng cùng, cấp cứu ngoài cột sống và khám thần kinh. Chưa đủ dữ kiện để chọn hướng điều trị; nếu có dấu báo động hoặc nghi đuôi ngựa, đánh giá cấp cứu theo lưu đồ.';if(x.manOn)return`Khám chuyên khoa cột sống có hẹn, chụp cộng hưởng từ theo kế hoạch${x.dui?', gồm cả cột sống ngực và thắt lưng':''}. Dặn quay lại ngay khi có rối loạn tiểu, tê vùng yên ngựa hoặc yếu tăng.`;
    if(x.don)return'Kèm đau lưng hoặc đau chân: chụp cộng hưởng từ cấp cứu. Không đau: thử cảm giác quanh hậu môn, co thắt hậu môn, phản xạ gót và đo nước tiểu tồn lưu; bất thường thì cũng chụp cấp cứu.';
    if(x.dui)return`Chụp cộng hưởng từ cấp cứu, gồm cả cột sống ngực và thắt lưng. Đo nước tiểu tồn lưu${x.som?', thử cảm giác quanh hậu môn':', thăm hậu môn'}.`;
    return x.som?'Thử ngay cảm giác quanh hậu môn, đo nước tiểu tồn lưu. Có rối loạn tiểu, tê đáy chậu, yếu nặng hoặc yếu tăng dần: chụp cộng hưởng từ cấp cứu. Không có: khám chuyên khoa cột sống trong 2 tuần và dặn dấu quay lại.':'Chụp cộng hưởng từ cấp cứu, đo nước tiểu tồn lưu, thăm hậu môn.'}
  if(x.loai!=='tuy'||x.kieuMuc==='hoi')return'';
  const cho=x.tron?', đánh giá cả vùng nón tủy và đuôi ngựa':x.kieuMuc==='chan'?', gồm cả cột sống cổ và ngực':'';
  return x.gap?(x.tron?`Chụp cộng hưởng từ cấp cứu${cho||', lấy đủ mức nghi ngờ'}. Đo nước tiểu tồn lưu, thăm hậu môn.`:`Liệt mới hoặc nặng dần: chụp cộng hưởng từ cấp cứu${cho}.`):`Chụp cộng hưởng từ sớm${cho}; nặng dần thì chụp cấp cứu.`};
/* chữ để chép vào hồ sơ */
function chuTim(d,r){const o=[`KHÁM THẦN KINH CỘT SỐNG (${gioKham()})`];
  const haiBen=f=>{const p=f('R'),t=f('L');return p&&p===t?`hai bên ${p}`:[p&&`phải ${p}`,t&&`trái ${t}`].filter(Boolean).join('; ')};
  const dong=(t,f)=>{const s=haiBen(f);if(s)o.push(`${t}: ${s}`)};
  dong('Tê, giảm chạm',b=>d.da[b].length?khoangKhoanh(d.da[b]):'');dong('Mất đau, nhiệt',b=>d.dn[b].length?khoangKhoanh(d.dn[b]):'');
  const ds=(q,ten,v)=>b=>Object.entries(d[q][b]).filter(z=>z[1]===v).map(([k])=>thuong(ten[k].t||ten[k])).join(', ');
  dong('Mất cảm giác sâu',ds('sau',TENSAU,'mat'));dong('Yếu',ds('co',DONGTAC,'yeu'));dong('Giảm phản xạ',ds('px',PHANXA,'giam'));dong('Tăng phản xạ',ds('px',PHANXA,'tang'));
  const BC={chanThuong:{co:'có chấn thương gần đây',khong:'không chấn thương'},dienTien:{moi:'mới xuất hiện',dot:'đột ngột',tang:'nặng dần',on:'mạn ổn định'},thoiGian:{gio:'dưới 1 ngày',ngay:'1–7 ngày',tuan:'1–4 tuần',thang:'trên 4 tuần'}},bc=Object.keys(BC).map(k=>BC[k][d[k]]).filter(Boolean);if(bc.length)o.push('Bối cảnh: '+bc.join(', '));o.push(...chuBC(d));
  if(d.hanhNao?.length)o.push('Hành não, cổ: '+d.hanhNao.map(k=>thuong(TENHN[k])).join(', '));if(amCES(d))o.push('Đã hỏi và khám chức năng tiểu, cảm giác quanh hậu môn/vùng yên ngựa: không ghi nhận dấu bất thường.');
  if(d.bc||['ces','ngoai','mscc'].some(g=>Object.values(d[g]||{}).some(v=>v==='co'||v==='khong'))||d.khamTK!=='?'){for(const [g,ds] of [['ngoai',HOINGOAI],['ces',HOICES],['mscc',HOIMSCC]])for(const [k,t] of Object.entries(ds))o.push(t+': '+({co:'có',khong:'không'}[d[g]?.[k]]||'chưa rõ'));o.push('Khám cảm giác, dấu tủy/dáng đi: '+({du:'đã xác nhận khám',thieu:'chưa đầy đủ'}[d.khamTK]||'chưa rõ'));}
  if(d.tuy.length)o.push('Dấu tháp, dáng đi: '+d.tuy.map(k=>thuong(TENTUY[k])).join(', '));if(d.tron.length)o.push('Cơ thắt, đáy chậu: '+d.tron.map(k=>thuong(TENTRON[k])).join(', '));
  dong('Đã thử, bình thường',b=>[ds('co',DONGTAC,'bt')(b),ds('px',PHANXA,'bt')(b)&&'phản xạ '+ds('px',PHANXA,'bt')(b),ds('sau',TENSAU,'bt')(b)&&'cảm giác sâu '+ds('sau',TENSAU,'bt')(b)].filter(Boolean).join(', '));
  if(r.alerts?.length)o.splice(1,0,'Cần đánh giá khẩn',...r.alerts)
  {const l=canhBaoCoDo(d).luu;if(l.length)o.push('Cần lưu ý',...l)}
  if(d.khoTho)o.push('Khó thở')
  for(const [l,ten] of [['co',DONGTAC],['px',PHANXA],['sau',TENSAU]])dong('Không đánh giá được',ds(l,ten,'nt'))
  o.push('Mục không ghi chưa được xác nhận.');
  if(r.n===1)o.push('Chỉ có một dấu bất thường để định khu. Chưa đủ xác định vị trí tổn thương.');
  if(r.kq.length){o.push('Gợi ý:');r.kq.filter((x,i,a)=>x.loai!=='re'||!a.some(y=>y.loai==='nre')).forEach((x,i)=>{const g=lamGi(x);o.push(`${i+1}. ${tenKQ(x)}${x.kieu&&x.kieu.k!=='bs'?'. '+x.kieu.t:''}${g?'. '+g:''}`)})}
  {const g=benhCanh(d,r);if(g.length){o.push('Bệnh cảnh gợi ý (app):');g.forEach((x,i)=>o.push(`${i+1}. ${x.t}. ${x.v.join(' ')}`))}}
  o.push('(Gợi ý tự động theo quy tắc, cần bác sĩ xác nhận)');return o.join('\n')}
/* đọc số trong khoảng cho phép. Ngoài khoảng thì báo, xóa ô, trả về null */
function soTrong(o,a,b,ten){const s=String(o.value).trim().replace(',','.');if(!s)return null;const v=Number(s);if(isFinite(v)&&v>=a&&v<=b)return v;o.value='';thongBao(`${ten} phải từ ${String(a).replace('.',',')} đến ${b}. Nhập lại.`);return null}
function trangTim(){
  const TABT=[['te','Tê'],['co','Cơ'],['px','Phản xạ'],['khac','Báo động']];
  const nd=dungSan({lop:'thap',dau:`<h1 class="san-ten">Định khu</h1><button type="button" class="san-nut moi">${icon('xoa')}Ca mới</button>`,hang:`<div class="vien rong tabt" role="group" aria-label="Loại dấu hiệu">${nutc(TABT,tabTim)}</div>`});
  const o3=(l,k,t)=>['R','L'].map(b=>`<button type="button" data-l="${l}" data-k="${k}" data-b="${b}" data-t="${t} bên ${TENBEN[b]}"></button>`).join('');
  const hang=(ds,l,t0='')=>`<div class="dong2 dau2"><span></span><span>Phải</span><span>Trái</span></div>${Object.entries(ds).map(([k,x])=>`<div class="dong2"><span>${x.t||x}</span>${o3(l,k,t0+(x.t||x))}</div>`).join('')}`;
  const nhieu=(ds,l)=>`<div class="chon nhieu" data-l="${l}">${Object.entries(ds).map(([k,t])=>`<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`;
  const kct=D.bc&&D.bc!=='ct',lung=D.bc==='lung',coT=D.bc==='co',nguc=D.bc==='nguc';
  const sub=(ds,ks)=>Object.fromEntries(ks.map(k=>[k,ds[k]]));
  /* nhóm hỏi: tick “không có” thì nhóm thu lại còn một dòng */
  const khoiCoDo=()=>`<details class="gd-codo" open><summary><span role="img" aria-label="Cờ đỏ">🚩</span>&nbsp;Toàn thân <span class="cdso"></span></summary><p class="phu">🚩 là dấu gợi ý bệnh nguy hiểm như ung thư, nhiễm trùng, gãy xương. Chọn dấu hiện có. Nhóm đã hỏi mà không có thì tick ô của nhóm. Không chọn không đồng nghĩa đã loại trừ.</p>${Object.entries(CODO).map(([g,x])=>nhomHoi(x.t,`<input type="checkbox" class="cdam" data-g="${g}">`,`<div class="chon nhieu" data-cd="${g}">${Object.entries(x.ds).map(([k,t])=>`<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`)).join('')}<p class="phu">Sốt không có ở khoảng một nửa ca nhiễm trùng cột sống, nên không sốt không làm yên tâm. Tiền sử ung thư là 🚩 mạnh nhất cho bệnh ác tính.</p></details>`;
  const npHang=ks=>`<h3>Nghiệm pháp</h3>${coT&&D.chanThuong==='co'?'<p class="gap gd-spur"><b>Không làm Spurling khi nghi gãy hoặc mất vững cổ.</b></p>':''}<p class="phu">Bấm tên nghiệm pháp để xem cách làm.</p><div class="dong2 dau2"><span></span><span>Phải</span><span>Trái</span></div>${ks.map(k=>`<div class="dong2"><span><button type="button" class="link npc" data-np="${k}">${TENNP[k]}</button></span>${['R','L'].map(b=>`<button type="button" data-npk="${k}" data-b="${b}" data-t="${TENNP[k]} bên ${TENBEN[b]}"${k==='spur'&&D.chanThuong==='co'?' disabled':''}></button>`).join('')}</div>`).join('')}${lung?'<div class="gd-goc"><label>Góc Lasègue phải (độ)<input type="number" inputmode="numeric" min="0" max="90" data-goc="R"></label><label>Góc Lasègue trái (độ)<input type="number" inputmode="numeric" min="0" max="90" data-goc="L"></label></div>':''}`;
  /* Sàng lọc cấp cứu ngoài cột sống: nhãn ngắn trên nút, câu đầy đủ nằm trong HOINGOAI và bản sao chép.
     Tick của nhóm chỉ ghi “không” cho đúng các mục đang hiện trong nhóm đó. */
  const NHOMAT=[['Tim mạch, mạch máu','ngoai',{dau:'Đau ngực, bụng, lưng dữ, đột ngột',soc:'Ngất, sốc, tụt huyết áp',chi:'Chi lạnh, nhợt, mất mạch',tim:'Đau ngực kiểu mạch vành',sauMoDMC:'Yếu chân sau mổ động mạch chủ'}],
    ['Đột quỵ, liệt cấp','ngoai',{dotMat:'Méo hoặc tê mặt',dotTay:'Yếu, tê một bên người',dotNoi:'Nói khó',songThi:'Nhìn đôi',thatDieu:'Mất thăng bằng',rungNhan:'Rung giật nhãn cầu, chóng mặt',dauDauCo:'Đau đầu, cổ dữ, đột ngột',yeuChanDot:'Yếu hai chân đột ngột'}],
    ['Đau lan, đi lại','mscc',{re:'Đau lan theo rễ hoặc quanh thân',di:'Đi khó mới hoặc nặng dần'}]];
  const nutAT=(g,ds)=>`<div class="chon nhieu" data-at="${g}">${Object.entries(ds).map(([k,t])=>`<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`;
  const CESTHEM={daitien:'Rối loạn đại tiện mới',tinhduc:'Rối loạn tình dục mới',sinhduc:'Tê vùng sinh dục'};
  const tickCES=c=>`<label class="tich"><input type="checkbox" ${c}>Đã hỏi và khám, đều bình thường: tiểu, đại tiện, tình dục, cảm giác sinh dục, quanh hậu môn và yên ngựa</label>`;
  const khoiBC=()=>!kct?'':D.bc==='yeu'?`<section class="gd-bck">${khoiCoDo()}</section>`:`<section class="gd-bck">${khoiCoDo()}
   ${lung?`<h3>Cơ thắt (tiểu, đại tiện), yên ngựa</h3>${nhieu(TENTRON,'tron')}${nutAT('ces',CESTHEM)}<div class="chon"><button type="button" data-bx="dauHaiBen">Đau rễ hai bên hoặc luân phiên</button></div>${tickCES('class="tronAm2"')}`:`<h3>Dấu tủy</h3>${nhieu(TENTUY,'tuy')}`}
   ${nguc?'<p class="luu">Đoạn ngực là nơi hay gặp lao, di căn và gãy lún. Thử kim ở thân từ dưới lên để tìm mức cảm giác, thử Babinski và sức cơ hai chân. Đau dạng đai một bên: nhìn da tìm mụn nước của zona.</p></section>':'<div class="p1-np">'+npHang(lung?['las','lasc','cdui']:['spur','dtay'])}
   ${nguc?'':(lung?`<h3>Khập khiễng</h3><div class="chon"><button type="button" data-bx="khapCo">Có khập khiễng</button></div><div class="gd-khap gd-context">${KHAP.map(([k,t])=>`<label>${t}<select data-kp="${k}"><option value="?">Chưa rõ</option><option value="co">Có</option><option value="khong">Không</option></select></label>`).join('')}<label>Vị trí đau<select data-kp="vitri"><option value="?">Chưa rõ</option>${Object.entries(VITRI).map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</select></label></div>
    <div class="gd-mach"><h3>Mạch chân</h3><div class="dong2 dau2"><span></span><span>Phải</span><span>Trái</span></div>${Object.entries(TENMACH).map(([k,t])=>`<div class="dong2"><span>${t}</span>${['R','L'].map(b=>`<button type="button" data-mach="${k}" data-b="${b}" data-t="Mạch ${t.toLowerCase()} bên ${TENBEN[b]}"></button>`).join('')}</div>`).join('')}<div class="gd-goc"><label>ABI (tùy chọn)<input type="number" inputmode="decimal" step="0.01" min="0" max="3" class="abi"></label></div></div>`:'')+`
   </div><details class="p1-roots"><summary>Khám nhanh các rễ ${lung?'L2–S1':'C5–C8'}</summary><p class="phu">Dùng chung với bảng Cơ và Phản xạ.</p>${hang(sub(DONGTAC,lung?['hg','gd','cg','cai','cn']:['vai','kg','cd','kd','ng','nx']),'co')}${hang(sub(PHANXA,lung?['goi','got']:['nd','tq','td']),'px','Phản xạ ')}<button type="button" class="link bangthuong">Ghi các ô còn trống trong bảng này là bình thường</button></details><label class="tich p1-tk"><input type="checkbox" class="khamtk">Đã khám cảm giác, dấu tủy và dáng đi</label></section>`}`;
  nd.innerHTML=`<div class="be"><p class="chugiai"></p><button class="zoomBody" aria-pressed="false">Phóng to</button></div>
  <div class="fast" role="group" aria-label="Ghi nhanh dấu hiện có">
    <button data-fast="khoTho">Khó thở</button><button data-fast="yen">Tê yên ngựa</button><button data-fast="bi">Bí tiểu</button>
  </div>
  <div class="gd-bc" role="group" aria-label="Bệnh cảnh">${BCCHIP.map(([k,t])=>`<button type="button" data-bc="${k}" aria-pressed="${D.bc===k}"><img src="anh/${ANHBC[k]}.webp" alt="" width="240" height="240"><span>${t}</span></button>`).join('')}</div><div class="p1-context" aria-live="polite"></div>
  <div class="gd-context">
    <label>Chấn thương gần đây<select name="chanThuong"><option value="?">Chưa rõ</option><option value="co">Có</option><option value="khong">Không</option></select></label>
    <label>Diễn tiến<select name="dienTien"><option value="?">Chưa rõ</option><option value="moi">Mới xuất hiện</option><option value="dot">Đột ngột</option><option value="tang">Nặng dần</option><option value="on">Mạn ổn định</option></select></label>
    <label>Thời gian từ lúc bắt đầu<select name="thoiGian"><option value="?">Chưa rõ</option><option value="gio">Dưới 1 ngày</option><option value="ngay">1–7 ngày</option><option value="tuan">1–4 tuần</option><option value="thang">Trên 4 tuần</option></select></label>
    ${kct&&!nguc?`<label>Đau trội ở<select name="dauTroi"><option value="?">Chưa rõ</option>${coT?'<option value="co">Cổ</option><option value="tay">Tay</option>':'<option value="lung">Lưng</option><option value="chan">Chân</option>'}<option value="ngang">Ngang nhau</option></select></label>`:''}
    ${lung||coT?`<label>Yếu nặng nhất<select name="sucCo"><option value="?">Chưa rõ</option><option value="khong">Không yếu</option><option value="4kt">4/5, chưa rõ ảnh hưởng chức năng</option><option value="4">4/5, đã xác nhận không ảnh hưởng chức năng</option><option value="4cn">4/5, làm giảm chức năng</option><option value="le3">Từ 3/5 trở xuống</option></select></label>`:''}
  </div>
  <details class="gd-safety"${kct?' open':''}><summary>Cấp cứu ngoài cột sống <span class="atso"></span></summary><p class="phu">Chỉ tính dấu mới. Có dấu nào thì chọn dấu đó, hỏi rồi mà không có thì tick ô của nhóm.</p>${NHOMAT.map(([t,g,ds],i)=>nhomHoi(t,`<input type="checkbox" class="atam" data-i="${i}">`,nutAT(g,ds))).join('')}</details>
  ${kct?`<details class="gd-tang"><summary>Đau tăng khi <span></span></summary>${nhieu(DAUTANG,'dauTang')}</details>`:''}
  <div class="gd-alert" role="status"></div>
  ${D.bc==='yeu'?'':khoiBC()}
  ${kct&&D.bc!=='yeu'?'<div class="mlt"></div>':''}<section data-t="te"><p class="phu" style="margin-top:.8rem">Chọn loại cảm giác bị mất, rồi chạm vào vùng đó trên hình.</p><div style="margin-top:.5rem">${doan([['da','Tê, giảm chạm'],['dn','Chỉ mất đau, nhiệt']],loaiCG,'Loại cảm giác','lcg')}</div>
   <div style="margin-top:.45rem">${doan([['mot','Từng khoanh'],['ben','Từ đó xuống, một bên'],['hai','Từ đó xuống, hai bên']],cachCham,'Cách chạm','cch')}</div>
   <div class="kk"><p><b class="kkt"></b><span class="kkd"></span></p><div class="kkr"></div><div class="kkn"></div></div><p class="phu te" style="margin-top:.7rem"></p>
   <h3>Cảm giác sâu</h3><p class="phu">Tư thế ngón, rung âm thoa.</p>${hang(TENSAU,'sau','Cảm giác sâu ')}</section>
  <section data-t="co"><p class="phu" style="margin-top:.9rem">Chạm ô và chọn kết quả khám. Dấu bình thường cũng dùng để phân biệt.</p>${hang(DONGTAC,'co')}<button type="button" class="link conlai" data-c="co">Ghi các cơ còn lại là bình thường</button></section>
  <section data-t="px"><p class="phu" style="margin-top:.9rem">Chạm ô và chọn trực tiếp mức phản xạ.</p>${hang(PHANXA,'px','Phản xạ ')}<button type="button" class="link conlai" data-c="px">Ghi các phản xạ còn lại là bình thường</button></section>
  <section data-t="khac"><h3>Dấu báo động</h3><label class="tich"><input type="checkbox" id="khoTho">Khó thở</label><div class="gd-trong2">${nhieu(TENTRON,'tron')}${nutAT('ces',CESTHEM)}</div><p class="phu">Chỉ chọn dấu hiện có. Không chọn không đồng nghĩa đã loại trừ.</p>${tickCES('id="tronAm"')}<h3>Hành não, cổ</h3>${nhieu(TENHN,'hanhNao')}<h3>Dấu tháp, dáng đi</h3>${nhieu(TENTUY,'tuy')}</section>
  ${D.bc==='yeu'?khoiBC():''}
  <div class="urgent" role="region" aria-label="Cảnh báo tại kết quả"></div><h2 id="kqt">Kết quả định khu</h2>
  <div class="missing"></div><div class="khac-phieu luu" role="status" hidden></div><p class="du-kien phu" hidden></p><div class="kqs"></div><div class="bcs"></div>${NUTCHEP}${NUTXOA}`;
  for(const sel of $$('.gd-context select[name]',nd)){sel.value=D[sel.name];sel.onchange=()=>{D[sel.name]=sel.value;if(sel.name==='chanThuong'){
    if(D.bc==='ct'&&D.chanThuong!=='co')doiBenhCanh(D,'ct');
    return di()
  }ve()}}
  for(const c of $$('.atam',nd))c.onchange=()=>{const [,g,ds]=NHOMAT[+c.dataset.i];forget();for(const k in ds)if(D[g][k]!=='co')D[g][k]=c.checked?'khong':'?';ve()}
  {const t=$('.khamtk',nd);if(t)t.onchange=()=>{D.khamTK=t.checked?'du':'?';ve()}}
  /* một tick cho cả vùng cùng: nhãn liệt kê đủ các mục, nên ghi “không” cho từng mục */
  const datCES=c=>{forget();if(coCES(D))return ve();D.tronAm=c;for(const k in HOICES)D.ces[k]=c?'khong':'?';ve()};
  for(const sel of $$('select[data-kp]',nd)){sel.value=D.khap[sel.dataset.kp]||'?';sel.onchange=()=>{D.khap[sel.dataset.kp]=sel.value;ve()}}
  $$('.gd-context select',nd).forEach(x=>thayHop(x));
  if(kct){const q=(a)=>[...nd.querySelectorAll('.gd-bck h3')].find(h=>a.test(h.textContent)),m=mucLuc(nd,[['Cấp cứu',$('.gd-safety',nd)],['🚩 Toàn thân',$('.gd-codo',nd)],[lung?'Cơ thắt':'Dấu tủy',q(/^(Cơ thắt|Dấu tủy)/)],['Nghiệm pháp',q(/^Nghiệm/)],['Khập khiễng',q(/^Khập/)],['Mạch chân',q(/^Mạch/)],['Rễ',$('.p1-roots',nd)],['Tê, cơ, phản xạ',D.bc==='yeu'?null:$('section[data-t]',nd)?.parentElement&&$('.mlt',nd)]]);if(m)$('.gd-alert',nd).before(m)}
  for(const i of $$('input[data-goc]',nd)){i.value=D.lasGoc[i.dataset.goc]??'';i.onchange=()=>{const v=soTrong(i,0,90,'Góc Lasègue');if(v!==null)D.lasGoc[i.dataset.goc]=v;else delete D.lasGoc[i.dataset.goc];ve()}}
  {const a=$('.abi',nd);if(a){a.value=D.abi??'';a.onchange=()=>{D.abi=soTrong(a,.2,3,'ABI');ve()}}}
  for(const c of $$('.cdam',nd))c.onchange=()=>{const g=c.dataset.g;forget();D.coDoAm[g]=c.checked&&!D.coDo[g].length;ve()}
  {const t=$('.tronAm2',nd);if(t)t.onchange=()=>datCES(t.checked)}
  $('#khoTho').checked=D.khoTho;$('#khoTho').onchange=e=>{D.khoTho=e.target.checked;
    if(D.khoTho)forget();
    else offer('Khó thở',()=>{D.khoTho=true;e.target.checked=true});
    ve()}
  $('#tronAm').onchange=e=>datCES(e.target.checked)
  const nhap=(l,k,b,ten)=>chonGiaTri(ten,[...VONG[l],'nt',''].map(v=>[v,v==='nt'?'Không đánh giá được':CHUO[v]||'Chưa khám']),v=>{if(l==='co')Phien.sua('tim',b,k);if(v)D[l][b][k]=v;else delete D[l][b][k];ve()},l==='sau'?null:t=>KhamLai.theCo(l,k,b,t))
  const tk=thuoc({n:MUC.length,nhom:NHOM4,ten:'Chọn khoanh da',len:'Lên một khoanh',xuong:'Xuống một khoanh',lop:'sangm'});$('.kkr').append(tk);tk.khi=i=>{khoanhKeo=i;veKeo();canh()};
  const bar=el('<button type="button" class="tomtat"><b></b><span></span></button>');
  const zoom=$('.zoomBody',nd);
  zoom.onclick=()=>{
    collapse(anHinh=false);
    const big=stage.classList.toggle('largeBody');
    zoom.setAttribute('aria-pressed',big);
    zoom.textContent=big?'Thu nhỏ':'Phóng to';
    scrollTo(0,0)
  };
  const jump=el('<button class="jump" aria-haspopup="dialog">Mục khám</button>');
  const topBtn=el('<button class="up" aria-label="Về đầu trang">↑</button>');
  topBtn.onclick=()=>scrollTo(0,0);
  const dock=gim(jump,bar,topBtn);
  dock.classList.add('examBar');
  const size=new ResizeObserver(()=>document.body.style.setProperty('--exam-height',dock.offsetHeight+'px'));
  size.observe(dock);
  // Only the most recent removal can be undone, within this view and this case.
  const undo=el('<div class="revert" hidden><span role="status"></span><button type="button">Hoàn tác</button></div>');
  dock.append(undo);
  let expiry;
  function forget(){
    clearTimeout(expiry);undo.hidden=true;
    $('button',undo).onclick=null;
    $('span',undo).textContent=''
  }
  function offer(name,restore){
    forget();
    const current=D;
    undo.hidden=false;
    $('span',undo).textContent='Đã bỏ '+name;
    $('button',undo).onclick=()=>{
      if(!undo.isConnected||undo.hidden||D!==current)return;
      forget();restore();ve()
    };
    expiry=setTimeout(forget,8000)
  }
  function toggleSign(list,key,button,positive){
    if(!list.includes(key)){forget();list.push(key);positive();return}
    const at=list.indexOf(key);
    list.splice(at,1);
    offer(button.textContent.trim(),()=>{if(!list.includes(key))list.splice(at,0,key);positive()})
  }
  const stage=$('.san',app);
  const fold=el('<button class="fold" type="button"></button>');
  $('.be',nd).append(fold);
  function collapse(closed){
    stage.classList.toggle('folded',closed);
    fold.textContent=closed?'Hiện hình':'Ẩn hình';
    fold.setAttribute('aria-expanded',!closed)
  }
  // Hình mở sẵn, kể cả khi đã chọn bệnh cảnh. Chỉ ẩn khi người dùng bấm Ẩn hình hoặc màn hình quá thấp.
  collapse(anHinh??matchMedia('(max-height:640px) and (orientation:portrait)').matches);
  fold.onclick=()=>{collapse(anHinh=!stage.classList.contains('folded'));scrollTo(0,0)};
  const red=$('.gd-codo',nd);
  if(red){
    const skip=el('<button type="button" class="skipFlags">Cờ đỏ toàn thân ↓</button>');
    $('.gd-bc',nd).after(skip);skip.onclick=()=>den(red)
  }
  const datTab=k=>{tabTim=k;document.body.classList.toggle('gd-compact',k==='khac'||k==='px');datChon($('.tabt'),k);$$('section[data-t]',nd).forEach(s=>s.hidden=s.dataset.t!==k);SAN.nhin(null);SAN.lop(k==='co'?'co':'da')};
  function den(node){
    if(node.matches('details'))node.open=true;
    node.tabIndex=-1;
    node.focus({preventScroll:true});
    node.scrollIntoView({block:'start',behavior:'instant'});
  }
  function chonMuc(k){
    if(k==='te'||k==='co')collapse(anHinh=false);
    datTab(k);ve();
    if(k==='te')scrollTo(0,0);
    else den($('section[data-t="'+k+'"]',nd));
  }
  jump.onclick=()=>{
    const d=bangNhanh('Đi tới mục khám');
    const list=el('<div class="jumpList"></div>');d.append(list);
    function add(label,fn){
      const b=el('<button type="button"></button>');
      b.textContent=label;b.onclick=()=>{d.close();fn()};list.append(b)
    }
    add('Báo động',()=>chonMuc('khac'));
    add('Bệnh cảnh',()=>den($('.gd-bc',nd)));
    add('Hình cảm giác',()=>chonMuc('te'));
    add('Khám cảm giác',()=>{datTab('te');ve();den($('section[data-t=te]',nd))});
    add('Sức cơ',()=>chonMuc('co'));
    add('Phản xạ',()=>chonMuc('px'));
    if($('.gd-codo',nd))add('Cờ đỏ toàn thân',()=>den($('.gd-codo',nd)));
    add('Kết quả',()=>bar.click());
    add('Trạng thái ngoại tuyến',()=>document.querySelector('#offlineInfo').showModal());
    add('Tra cứu',()=>moTraCuu());
    d.showModal();
  };
  // Ignore rapid repeat taps only on the same quick action after activation.
  const lastTap=new WeakMap();
  for(const b of $$('.fast button',nd))b.onclick=e=>{
    const now=performance.now();
    if(e.detail>0&&b.getAttribute('aria-pressed')==='true'&&now-lastTap.get(b)<400)return;
    lastTap.set(b,now);
    const k=b.dataset.fast;
    $(k==='khoTho'?'#khoTho':'.gd-trong2 [data-k="'+k+'"]',nd).click()
  };
  batChon($('.tabt'),chonMuc);batChon($('.lcg'),k=>{loaiCG=k;veKeo();canh()});batChon($('.cch'),k=>{cachCham=k;veKeo()});
  /* tô hoặc bỏ một khoanh theo loại cảm giác và cách chạm đang chọn */
  const coK=(b,k)=>D[loaiCG][b].includes(k);
  const doiKhoanh=(k,b,action)=>{const prev=structuredClone({da:D.da,dn:D.dn})
    if(cachCham!=='mot'&&action===undefined)return chonGiaTri('Từ '+hien(k)+' xuống · '+(cachCham==='hai'?'hai bên':TENBEN[b]),[['add','Tô vùng'],['remove','Bỏ tô']],v=>doiKhoanh(k,b,v))
    const co=action?action==='remove':coK(b,k),ks=cachCham==='mot'?[k]:MUC.slice(vt(k)),khac=loaiCG==='da'?'dn':'da';
    for(const x of cachCham==='hai'?['R','L']:[b]){
      const s=new Set(D[loaiCG][x]);ks.forEach(q=>co?s.delete(q):s.add(q));D[loaiCG][x]=[...s].sort((a,c)=>vt(a)-vt(c));
      if(!co)D[khac][x]=D[khac][x].filter(q=>!ks.includes(q))}
    ve();const target=D,after=JSON.stringify([D.da,D.dn]);thongBao('Đã cập nhật vùng cảm giác.','Hoàn tác',()=>{if(target===D&&JSON.stringify([D.da,D.dn])===after){Object.assign(D,prev);ve()}})};
  /* chạm trên hình: lớp da thì tô khoanh, lớp cơ thì đổi các động tác của cơ đó */
  const DTCO=g=>Object.keys(CODT).filter(k=>CODT[k].includes(g));
  SAN.gan($('.san-hinh'),r=>{if(r.loai==='da'){if(tabTim!=='te'){datTab('te')}khoanhKeo=vt(r.k);doiKhoanh(r.k,r.b)}
    else if(r.loai==='co'){const ds=DTCO(r.ten);if(!ds.length)return thongBao(`<b>${TENCO[r.ten]||''}</b>: không có động tác riêng trong danh sách.`);const k=ds[0];nhap('co',k,r.b,DONGTAC[k].t+' bên '+TENBEN[r.b])}
    else $('#kqt').scrollIntoView({behavior:CUON()})},r=>r.loai==='co'?(DTCO(r.ten).length?`<b>${DONGTAC[DTCO(r.ten)[0]].t}</b> ${TENBEN[r.b]}`:TENCO[r.ten]||''):r.loai==='da'?ghiHinh(r):'');
  $('.kkn').addEventListener('click',e=>{const n=e.target.closest('button');if(n)doiKhoanh(MUC[khoanhKeo],n.dataset.b)});
  function veKeo(){const k=MUC[khoanhKeo];tk.dat(khoanhKeo,hien(k),j=>D.da.R.includes(MUC[j])||D.da.L.includes(MUC[j])||D.dn.R.includes(MUC[j])||D.dn.L.includes(MUC[j]));$('.kkt').textContent=hien(k);$('.kkd').textContent=TENDA[k];
    const tu=cachCham==='mot'?`Khoanh ${hien(k)}`:`Từ ${hien(k)} xuống`;$('.kkn').className='kkn '+loaiCG;
    $('.kkn').innerHTML=cachCham==='hai'?`<button type="button" data-b="R" aria-pressed="${coK('R',k)&&coK('L',k)}">${tu}, hai bên</button>`:['R','L'].map(b=>`<button type="button" data-b="${b}" aria-pressed="${coK(b,k)}">${tu}, ${TENBEN[b]}</button>`).join('')}
  app.addEventListener('click',xl);const cu=don;don=()=>{
    size.disconnect();document.body.style.removeProperty('--exam-height');forget();
    cu?.();app.removeEventListener('click',xl)
  };
  function xl(e){const b=e.target.closest('button');if(!b)return;const {l,k,c}=b.dataset,s=b.dataset.b;
    /* GD7: chip bệnh cảnh. Không ghi đè ô chấn thương đã chọn, không xóa dấu đã nhập */
    if(b.dataset.bc){
      const x=b.dataset.bc;doiBenhCanh(D,x);
      if(D.bc)tabTim=x==='yeu'?'khac':x==='nguc'?'te':x==='ct'?tabTim:'co';
      return di()
    }
    if(b.parentElement?.dataset.cd){const g=b.parentElement.dataset.cd,a=D.coDo[g];toggleSign(a,k,b,()=>{D.coDoAm[g]=false});return ve()}
    if(b.parentElement?.dataset.at){const g=b.parentElement.dataset.at,o=D[g];
      if(o[k]!=='co'){forget();o[k]='co'}else{o[k]='?';offer(b.textContent.trim(),()=>{o[k]='co'})}
      return ve()}
    if(b.classList.contains('bangthuong')){if(!confirm('Xác nhận đã khám và thấy bình thường ở mọi ô còn trống của bảng này?'))return;
      for(const x of ['R','L']){for(const q of lung?['hg','gd','cg','cai','cn']:['vai','kg','cd','kd','ng','nx'])D.co[x][q]??='bt';for(const q of lung?['goi','got']:['nd','tq','td'])D.px[x][q]??='bt'}return ve()}
    if(b.dataset.bx){D[b.dataset.bx]=!D[b.dataset.bx];return ve()}
    if(b.dataset.np)return KhamLai.nghiemPhap(b.dataset.np,b);
    if(b.dataset.npk){const q=b.dataset.npk;return chonGiaTri(b.dataset.t,[['duong','Dương tính'],['am','Âm tính'],['','Chưa làm']],v=>{D.np[q]??={};if(v)D.np[q][s]=v;else delete D.np[q][s];ve()})}
    if(b.dataset.mach){const q=b.dataset.mach;return chonGiaTri(b.dataset.t,[['ro','Bắt rõ'],['yeu','Yếu, mất'],['','Chưa khám']],v=>{if(v)D.mach[s][q]=v;else delete D.mach[s][q];ve()})}
    if(VONG[l])nhap(l,k,s,b.dataset.t)
    else if(c){if(!confirm('Xác nhận đã khám và thấy bình thường ở tất cả ô còn trống của mục này?'))return;const ds=c==='co'?DONGTAC:PHANXA;for(const x of ['R','L'])for(const q of Object.keys(ds))D[c][x][q]??='bt';ve()}
    else if(b.parentElement?.dataset.l){const l=b.parentElement.dataset.l,a=D[l];if(['tron','hanhNao','tuy'].includes(l))toggleSign(a,k,b,()=>{if(l==='tron')D.tronAm=false});
      else if(a.includes(k))a.splice(a.indexOf(k),1);
      else a.push(k);
      ve()}
    else if(b.classList.contains('chepkq'))xemTruoc(chuTim(duLieuPhien(),timMuc(duLieuPhien()))+chepThuoc(NB),'Định khu');
    else if(b.classList.contains('xoa')){if(!confirm('Xóa Định khu và bệnh cảnh đã nhập? Các bản sao ở Thang điểm vẫn giữ nguyên.'))return;D=TRONG();di()}}
  let r=null,theBC=null,cdXong=false,atXong=false;
  /* cột sống ở giữa trôi tới chỗ nghi nhất */
  function canh(){const x=r?.kq[0],k=MUC[khoanhKeo],coTen=(g,b)=>Object.keys(CODT).some(q=>CODT[q].includes(g)&&D.co[b][q]==='yeu')?'mat':'';
    const t={da:(k,b)=>D.da[b].includes(k)?'mat':D.dn[b].includes(k)?'dn':'',coTen,co:()=>'',diem:tabTim==='te'?[[k,'R',hien(k)],[k,'L','']]:[],dot:[],che:'khong',phuDe:r?.n?['Chưa rõ chỗ','cần thêm dấu']:['Chưa nhập dấu',''],moTa:'Các dấu đã ghi trên người'};
    if(x?.loai==='tuy'&&x.cao)Object.assign(t,{che:'tuy',muc:vt(x.cao),kieu:x.kieu?.k||'ht',dot:DOT[x.cao].split('–'),phuDe:[`Nghi đoạn ${hien(x.cao)}`,`ngang đốt ${DOT[x.cao]}`]});
    else if(x?.loai==='re'||x?.loai==='dai'){const q=x.loai==='re'?x.k:x.k[0];Object.assign(t,{che:'re',muc:vt(q),ben:x.b,phuDe:[`Nghi rễ ${hien(q)} ${TENBEN[x.b]}`,x.loai==='dai'?'hoặc zona':'']})}
    else if(x?.loai==='duoi')Object.assign(t,{che:'duoi',tang:3,muc:vt('L5'),phuDe:[x.canHoiCung?'Khám vùng cùng':x.manOn?'Dấu hai chân':x.som?'Đuôi ngựa sớm?':'Nghi đuôi ngựa','']});
    else if(x?.loai==='nre')t.phuDe=['Nghi nhiều rễ',`${tenNRe(x)} ${TENBEN[x.b]}`];else if(x?.loai==='tk')t.phuDe=['Dây thần kinh','ngoại biên'];else if(x?.loai==='dtk')t.phuDe=['Đa dây thần kinh',''];else if(x?.loai==='soi')t.phuDe=['Phản xạ sôi nổi','chưa rõ chỗ'];else if(x?.loai==='tuy')t.phuDe=['Nghi tủy','chưa định được mức'];
    if(t.che==='khong')t.toi={lung:'L3',co:'C5',nguc:'D7'}[D.bc]; // chưa định khu được thì cho xem đúng vùng đang khám
    t.moTa+=`. ${t.phuDe.join(' ')}`;SAN.dat(t)}
  function ve(){veKeo();
    const daCoDauCung=coCES(D);
    if(daCoDauCung){D.tronAm=false;for(const k in D.ces)if(D.ces[k]==='khong')D.ces[k]='?'}
    if(D.sucCo==='khong'&&['R','L'].some(b=>Object.values(D.co[b]).includes('yeu'))){
      D.sucCo='?';const sel=$('select[name=sucCo]',nd);
      if(sel){sel.value='?';sel.dispatchEvent(new Event('change'))}
      thongBao('Đã ghi yếu cơ. Chọn lại mức yếu nặng nhất.');
    }
    const cau=(l,t)=>{const x=['R','L'].filter(b=>D[l][b].length).map(b=>`${TENBEN[b]} ${khoangKhoanh(D[l][b])}`);return x.length?`${t}: ${x.join('; ')}.`:''};
    $('.te').textContent=[cau('da','Tê, giảm chạm'),cau('dn','Chỉ mất đau, nhiệt')].filter(Boolean).join(' ')||'Chưa chọn vùng da nào.';
    $('.chugiai',nd).innerHTML=tabTim==='co'?chamMau('mat','Yếu')+chamMau('than','Chưa ghi yếu'):chamMau('mat','Tê, giảm chạm')+chamMau('dn','Chỉ mất đau, nhiệt');
    $('.chugiai',nd).hidden=tabTim==='khac'||tabTim==='px'
    $$('.dong2 button[data-l]').forEach(b=>{const v=D[b.dataset.l][b.dataset.b][b.dataset.k];b.textContent=v==='bt'?'✓':v?CHUO[v]:'';b.className=!v?'':v==='bt'?'btx':v==='tang'?'b2x':'b1x';b.setAttribute('aria-label',`${b.dataset.t}: ${v==='nt'?'NT, không đánh giá được':v?CHUO[v].toLowerCase():'chưa khám'}`)});
    $$('.nhieu[data-l] button').forEach(b=>b.setAttribute('aria-pressed',D[b.parentElement.dataset.l].includes(b.dataset.k)));
    {const t=$('#tronAm');t.checked=D.tronAm&&!daCoDauCung;t.disabled=daCoDauCung}
    /* GD7 */
    $$('.nhieu[data-cd] button').forEach(b=>b.setAttribute('aria-pressed',D.coDo[b.parentElement.dataset.cd].includes(b.dataset.k)));
    $$('.cdam').forEach(c=>{const g=c.dataset.g;c.checked=D.coDoAm[g]&&!D.coDo[g].length;c.disabled=D.coDo[g].length>0});
    {const H=coDoHoi(D),n=$('.cdso');if(n)n.textContent=`· đã hỏi ${H.da}/${H.tong} nhóm`}
    $$('[data-at] button').forEach(b=>b.setAttribute('aria-pressed',D[b.parentElement.dataset.at][b.dataset.k]==='co'));
    {let da=0;$$('.atam').forEach(c=>{const [,g,ds]=NHOMAT[+c.dataset.i],v=Object.keys(ds).map(k=>D[g][k]),co=v.includes('co');c.checked=!co&&v.every(x=>x==='khong');c.disabled=co;if(co||c.checked)da++});
      const n=$('.atso');if(n)n.textContent=`· đã hỏi ${da}/${NHOMAT.length} nhóm`;const c=$('.gd-safety'),xong=da===NHOMAT.length&&!coHoi(D,'ngoai')&&!coHoi(D,'mscc');if(c&&xong&&!atXong)c.open=false;atXong=xong}
    {const t=$('.khamtk',nd);if(t)t.checked=D.khamTK==='du'}
    $$('.tronAm2').forEach(t=>{t.checked=D.tronAm&&!daCoDauCung;t.disabled=daCoDauCung});
    $$('[data-bx]').forEach(b=>b.setAttribute('aria-pressed',!!D[b.dataset.bx]));
    $$('[data-npk]').forEach(b=>{const v=D.np[b.dataset.npk]?.[b.dataset.b];b.textContent=v==='duong'?'Dương':v==='am'?'Âm':'';b.className=!v?'':v==='am'?'btx':'b1x';b.setAttribute('aria-label',`${b.dataset.t}: ${v==='duong'?'dương tính':v==='am'?'âm tính':'chưa làm'}`)});
    $$('[data-mach]').forEach(b=>{const v=D.mach[b.dataset.b][b.dataset.mach];b.textContent=v?CHUMACH[v]:'';b.className=!v?'':v==='ro'?'btx':'b1x';b.setAttribute('aria-label',`${b.dataset.t}: ${v?CHUMACH[v].toLowerCase():'chưa khám'}`)});
    {const k=$('.gd-khap'),can=D.dauTang.includes('di')||D.khapCo;if(k)k.hidden=!can;const m=$('.gd-mach');if(m)m.hidden=!can&&!Object.keys(D.mach.R).length&&!Object.keys(D.mach.L).length&&D.abi===null}
    {const c=$('.gd-codo'),H=coDoHoi(D),xong=H.du&&!H.co.length;if(c&&xong&&!cdXong)c.open=false;cdXong=xong}
    const dem=l=>['R','L'].reduce((a,b)=>a+Object.values(D[l][b]).filter(v=>v!=='bt').length,0),so={te:(D.da.R.length||D.dn.R.length?1:0)+(D.da.L.length||D.dn.L.length?1:0)+dem('sau'),co:dem('co'),px:dem('px'),khac:D.tuy.length+D.tron.length+D.hanhNao.length+Object.values(D.ces).filter(k=>k==='co').length+Object.values(D.ngoai).filter(k=>k==='co').length};
    $$('.tabt button').forEach(b=>{const n=so[b.dataset.k];b.innerHTML=TABT.find(x=>x[0]===b.dataset.k)[1]+(n?`<i>${n}</i>`:'')});
    r=timMuc(duLieuPhien());const q=$('.kqs'),nt=demNT(D);$('.chepkq').parentElement.hidden=!r.n&&!r.alerts.length&&!nt&&!D.khoTho&&!D.bc;canh();
    const luu=canhBaoCoDo(duLieuPhien()).luu,notes=[];
    if(D.bc&&D.chanThuong==='?')notes.push('Chưa rõ chấn thương gần đây. Chọn Có hoặc Không sau khi hỏi.');
    if(D.bc&&D.bc!=='ct'&&D.chanThuong==='co')notes.push('Đang giữ thông tin chấn thương của ca này.');
    if(D.dauHaiBen&&!lung)notes.push('Đã ghi đau rễ hai bên hoặc luân phiên ở mục Đau lưng, chân.');
    if(!lung&&!coT&&TENSUC[D.sucCo])notes.push('Sức cơ đã ghi trong ca này — '+TENSUC[D.sucCo]+'.');
    if(Object.keys(D.vung||{}).some(k=>k!==D.bc))notes.push('Dấu khám và cờ đỏ dùng chung. Trở lại từng vùng để xem nghiệm pháp đã nhập.');
    if(D.chanThuong==='co'||D.bc==='ct')notes.unshift('<a class="nut" href="#/luudo/bandau">Xử trí ban đầu sau chấn thương</a>');
    $('.p1-context').innerHTML=notes.map(x=>'<p class="phu">'+x+'</p>').join('');
    $('.gd-alert').innerHTML=(r.alerts.length?'<div class="gap"><b>Cần đánh giá khẩn</b><p>'+r.alerts.join('</p><p>')+'</p>'+loiCanhBao(D,r)+'</div>':'')+(luu.length?'<div class="luu gd-luu"><b>Cần lưu ý</b><p>'+luu.join('</p><p>')+'</p></div>':'')
    /* GD7: bệnh cảnh gợi ý là thẻ riêng, đứng sau định khu, không bao giờ trên cảnh báo */
    {let g=benhCanh(duLieuPhien(),r);const thieu=g.filter(x=>x.muc==='thieu');
      if(thieu.length>1)g=[...g.filter(x=>x.muc!=='thieu'),{muc:'thieu',t:'Chưa đủ dữ kiện để chọn hướng điều trị',v:['Bấm các mục ở dòng Chưa ghi phía trên để tới chỗ nhập.'],kh:thieu.map(x=>x.t),lk:[]}];const li2=ds=>ds.map(x=>`<li class="k">${x}</li>`).join('');theBC=g.find(x=>x.muc!=='thieu')||g[0];$('.bcs').innerHTML=g.length?`<h3 class="gd-bct">Bệnh cảnh gợi ý</h3>`+g.map(x=>`<div class="kqm gd-bcg ${x.muc==='gap'?'gapm':x.muc}" data-muc="${x.muc}"><h3>${x.t}</h3>${x.v.map(v=>`<p>${v}</p>`).join('')}${x.kh.length?(x.muc==='thieu'?`<ul class="ds">${x.kh.map(k=>`<li>${k}</li>`).join('')}</ul>`:`<ul>${li2(x.kh)}</ul>`):''}${x.lk.length?`<p>${x.lk.map(([t,h])=>`<a href="${h}">${t}</a>`).join(' ')}</p>`:''}${lkThuoc(x,r)}</div>`).join('')+'<p class="phu">Gợi ý theo quy tắc, ghi rõ dấu dẫn tới. Không tính điểm, không xếp hạng. Chưa có bác sĩ chuyên khoa duyệt.</p>':''}
    // Keep the live notice near the form and mirror it before results.
    const urgent=$('.urgent',nd),gap=$('.gd-alert .gap',nd);
    urgent.replaceChildren();
    if(gap)urgent.append(gap.cloneNode(true));
    bar.onclick=()=>den(gap?urgent:$('#kqt',nd));
    for(const b of $$('.fast button',nd)){
      const k=b.dataset.fast;
      b.setAttribute('aria-pressed',k==='khoTho'?D.khoTho:D.tron.includes(k))
    }
    const pain=$('.gd-tang summary span',nd);
    if(pain)pain.textContent=D.dauTang.length?' · '+D.dauTang.map(k=>DAUTANG[k]).join(' · '):' · Chưa ghi';
    const missing=$('.missing',nd);missing.replaceChildren();
    function boSung(label,target){
      if(!missing.childElementCount)missing.append(el('<span>Chưa ghi</span>'));
      const b=el('<button type="button"></button>');
      b.textContent=label;b.onclick=()=>den(target);missing.append(b)
    }
    for(const [k,t] of [['chanThuong','Chấn thương'],['dienTien','Diễn tiến'],['thoiGian','Thời gian'],['dauTroi','Đau trội'],['sucCo','Mức yếu']]){
      const sel=$('select[name="'+k+'"]',nd);
      if(sel&&D[k]==='?')boSung(t,sel.closest('.tc-o')||sel.parentElement)
    }
    if(kct){const chua=$$('.atam',nd).filter(c=>!c.checked&&!c.disabled&&NHOMAT[+c.dataset.i][1]==='ngoai').length;if(chua)boSung('Cấp cứu ngoài cột sống',$('.gd-safety',nd));
      if(lung&&!amCES(D)&&!coCES(D))boSung('Cơ thắt',$('.tronAm2',nd).closest('.tich'));
      if((lung||coT)&&D.khamTK!=='du')boSung('Khám cảm giác, dáng đi',$('.khamtk',nd).closest('.tich'))}
    const cd=coDoHoi(D),flags=$('.gd-codo',nd);
    if(flags&&!cd.du)boSung('Nhóm cờ đỏ '+(cd.tong-cd.da)+'/'+cd.tong,flags);
    Phien.ve(nd,r,nhap);
    baoKhacPhieu(nd);
    const duKien=$('.du-kien',nd);
    duKien.hidden=!r.n;
    const ben=['R','L'],thieuNhom=[];
    if(!ben.some(b=>Object.values(D.co[b]).some(v=>v!=='nt')))thieuNhom.push('vận động');
    if(!ben.some(b=>Object.values(D.px[b]).some(v=>v!=='nt')))thieuNhom.push('phản xạ');
    if(!ben.some(b=>D.da[b].length||D.dn[b].length)&&D.khamTK!=='du')thieuNhom.push('cảm giác da');
    duKien.textContent=(r.n===1?'Chỉ một dấu bất thường để định khu. Chưa đủ xác định vị trí tổn thương.':r.n+' dấu bất thường được dùng để gợi ý định khu.')+
      (nt?' Có '+nt+' mục NT.':'')+
      (thieuNhom.length?' Chưa có dữ kiện về '+thieuNhom.join(', ')+'.':'')+' Mục chưa khám không được tính là bình thường.';
    if(!r.n){const ghiNT=nt?`Đã ghi ${nt} mục không đánh giá được (NT)`:'',label=r.alerts.length?'Cần đánh giá khẩn':nt?ghiNT+' · chưa đủ dữ kiện định khu':r.tot?'Mục đã khám chưa thấy bất thường':'Chưa nhập dấu khám';
      q.innerHTML=`<p>${label}.</p>${!r.alerts.length&&!nt&&!r.tot&&!D.bc?'<p class="phu">Lần đầu dùng? <a href="#/cachdung">Xem cách dùng trong 1 phút</a></p>':''}${nt?'<p class="phu">NT không được tính là bình thường hay bất thường. Khám lại khi người bệnh hợp tác, hoặc ghi lý do trong hồ sơ.</p>':''}${r.tot?`<p class="phu">Đã ghi ${r.tot} mục bình thường. Ô chưa khám không được coi là âm tính.</p>`:''}`;
      bar.innerHTML=!r.alerts.length&&theBC?`<b>${theBC.t}</b><span>Vì sao${icon('toi')}</span>`:'<b>'+label+'</b><span>'+(r.alerts.length?'Xem ngay':'Xem kết quả')+'</span>';bar.classList.toggle('gapm',!!r.alerts.length||theBC?.muc==='gap');return}
    const li=(ds,c)=>ds.map(x=>`<li class="${c}">${x.replace('S4-5','S4–5')}</li>`).join('');
    const nhieu=r.kq.some(x=>x.loai==='nre'),mot=x=>nhieu&&x.loai==='re';
    const the=(x,i)=>{const nhat=i===0?' nhat':'',g=lamGi(x);
      if(x.loai==='thieu')return '<div class="kqm"><h3>'+x.t+'</h3>Khám bổ sung sức cơ, cảm giác và phản xạ hai bên.</div>'
      if(x.loai==='duoi')return `<div class="kqm${x.gap?' gapm':nhat}"><h3>${tenKQ(x)}</h3><ul>${li(x.kh,'k')}${li(x.kg,'l')}</ul><p><b>${g}</b></p><p><a href="#/muc/duoi">Xem đuôi ngựa</a>${x.re?` <a href="#/muc/re/${x.re}">Xem rễ ${x.re}</a>`:''}</p></div>`;
      if(x.loai==='soi'||x.loai==='dtk')return `<div class="kqm${nhat}"><h3>${tenKQ(x)}</h3><p>${x.vi}</p><ul>${li(x.kh,'k')}${li(x.kg,'l')}</ul><p><b>${g}</b></p><p><a href="#/benh/tuyco">Cách khám dấu tủy cổ</a></p></div>`;
      if(x.loai==='tuy'){const m=mucTuy(x),kk=x.kieu?(x.kieu.k==='bs'?'/bs'+x.kieu.b:'/'+x.kieu.k):'';
        return `<div class="kqm${x.gap?' gapm':nhat}"><h3>${m[0]}</h3><p>${m[1]}</p>${x.kieu?`<p style="margin-top:.35rem"><b>${x.kieu.t}.</b> ${x.kieu.v}</p>`:''}${x.goi?`<p style="margin-top:.35rem">${x.goi}</p>`:''}<ul>${x.kieuMuc==='hoi'?'':li(x.kh,'k')+li(x.kg,'l')}</ul>${g?`<p><b>${g}</b></p>`:''}<p>${x.kieuMuc==='hoi'||x.chiTay?'<a href="#/benh/tuyco">Cách khám dấu tủy cổ</a>':x.cao&&x.kieuMuc==='doan'?`<a href="#/muc/tuy/${x.cao}${kk}">Xem tủy ${hien(x.cao)}</a>`:''}</p></div>`}
      if(x.loai==='dai')return `<div class="kqm${nhat}"><h3>${tenKQ(x)}</h3><p>Kiểm tra thêm cảm giác phía dưới dải và dấu tủy. Tìm mụn nước theo dải.</p><p style="margin-top:.35rem">Không có mụn nước mà đau tăng dần: chụp cộng hưởng từ ngực, nghĩ lao, u, xẹp đốt sống trước thoát vị đĩa. ${x.k.length>3?'Dải rộng hơn 3 khoanh khó do một rễ, nên thử thêm Babinski và cảm giác ở chân. ':''}Tê lan xuống dưới hoặc yếu chân thì phải nghĩ lại tới tủy.</p><p><a href="#/muc/re/${x.k[0]}/${x.b}">Xem rễ ${hien(x.k[0])}</a></p></div>`;
      if(x.loai==='tk')return `<div class="kqm${nhat}"><h3>${tenKQ(x)}</h3><p>Nghĩ tới dây thần kinh này nhiều hơn ${x.re}. ${x.vi}</p><p class="phu" style="margin-top:.35rem">${x.hoi}</p></div>`;
      if(x.loai==='nre')return `<div class="kqm${nhat}"><h3>${tenKQ(x)}</h3><p>Đã nhận đủ ${x.tong} dấu bất thường cùng bên. Không rễ đơn lẻ nào giải thích hết.</p><ul>${li(x.kh,'k')}</ul><p><b>${g}</b></p><p class="phu">${x.tay?'Vừa kéo giằng vai, cổ: nghĩ nhổ rễ. Đau vai dữ rồi mới yếu: nghĩ viêm đám rối cánh tay.':'Tiểu đường, sụt cân, đau đùi dữ rồi yếu: nghĩ bệnh đám rối thắt lưng cùng.'}</p></div>`;
      const them=[...Object.entries(DONGTAC).filter(([k,y])=>(y.r[x.k]||0)>=1.6&&!D.co[x.b][k]).map(([,y])=>thuong(y.t)),...Object.entries(PHANXA).filter(([k,y])=>(y.r[x.k]||0)>=1.4&&!D.px[x.b][k]).map(([,y])=>'phản xạ '+thuong(y.t)),...(D.da[x.b].includes(x.k)||D.dn[x.b].includes(x.k)?[]:[`cảm giác ở ${TENDA[x.k]}`])];
      return `<div class="kqm${nhat}"><h3>${tenKQ(x)}</h3><p>${x.kg.length?`Rễ ${hien(x.k)} giải thích ${x.kh.length} trên ${x.tong} dấu đã ghi.`:`${x.tong===1?'Dấu này có thể gặp ở nhiều vị trí.':'Phù hợp với '+x.tong+' dấu đã ghi.'}`}</p><ul>${li(x.kh,'k')}</ul>${x.kg.length?`<p class="phu">Không hợp với rễ ${hien(x.k)}:</p><ul>${li(x.kg,'x')}</ul>`:''}${them.length?`<p class="phu">Nên thử thêm: ${them.join(', ')}.</p>`:''}<p><a href="#/muc/re/${x.k}/${x.b}">Xem rễ ${hien(x.k)}</a></p></div>`};
    q.innerHTML=r.kq.filter(x=>!mot(x)).map(the).join('')+(nhieu&&r.kq.some(mot)?`<details class="tungre"><summary>Xét từng rễ riêng</summary>${r.kq.filter(mot).map(x=>the(x,1)).join('')}</details>`:'')+(r.kq.some(x=>x.loai==='re')&&!r.kq.some(x=>x.loai==='tk')?'<p class="phu" style="margin-top:.7rem">Ghi cả những cơ đã thử mà bình thường: nhờ đó phân biệt được rễ với dây thần kinh ngoại biên.</p>':'')||'<p class="phu">Các dấu hiệu chưa khớp với một rễ nào. Nghĩ tới nhiều rễ, đám rối hoặc dây thần kinh ngoại biên.</p>';
    if(r.alerts.length){bar.classList.add('gapm');bar.innerHTML='<b>Cần đánh giá khẩn</b><span>Xem ngay</span>';return}
    const d=r.kq[0];bar.innerHTML=r.n===1&&!d?.gap?'<b>Một dấu · cần khám thêm</b><span>Xem gợi ý</span>':d?`<b>${tenKQ(d)}</b><span>Vì sao${icon('toi')}</span>`:'<b>Chưa khớp với một rễ nào</b>';bar.classList.toggle('gapm',!!d?.gap)}
  datTab(tabTim);Phien.huongDan(nd,datTab,bar,jump,topBtn,()=>collapse(true));ve()}

/* ================= Trang 3: chấm điểm ================= */
/* phu: cơ không chính thấp hơn mức vận động quá 3 mức. null là chưa thử */
const benT=()=>({lt:{},pp:{},m:{},phu:null}),PHIEUM=()=>({R:benT(),L:benT(),vac:null,dap:null,nonSCI:null,may:new Map()}),NHANHM=()=>({may:new Map(),nonSCI:null,cg:{R:null,L:null},duoi:null,m:{R:{},L:{}},s45:null,vac:null,dap:null,phu:{R:null,L:null}});
/* đoán kiểu tổn thương từ điểm số, chỉ để mở đúng hình */
function doanKieu(x,r){if(r.ais==='A')return['ht',''];if(r.nt)return ['kht'+r.ais,''];const i=vt(r.nli)+1,ds=MUC.slice(i),so=v=>typeof v==='number'?v:0;
  const cg=(l,b)=>ds.reduce((s,k)=>s+so(x[b][l][k]),0)/(2*ds.length),tb=(cs,b)=>{const c=cs.filter(k=>vt(k)>=i);return c.length?c.reduce((s,k)=>s+so(x[b].m[k]),0)/c.length:null};
  const tay=['R','L'].map(b=>tb(COCHINH.slice(0,5),b)),chan=['R','L'].map(b=>tb(COCHINH.slice(5),b));
  if(tay[0]!==null&&chan[0]!==null&&tay.every((v,j)=>v<=chan[j])&&tay[0]+tay[1]<=chan[0]+chan[1]-2)return['tt','tủy trung tâm: tay yếu hơn chân'];
  for(const [b,o,j] of [['R','L',0],['L','R',1]])if(chan[j]!==null&&chan[j]<=chan[1-j]-1.5&&cg('pp',o)<=cg('pp',b)-.25)return['bs'+b,`nửa tủy bên ${TENBEN[b]}: yếu bên đó, mất đau bên kia`];
  if(['R','L'].every(b=>cg('lt',b)-cg('pp',b)>=.35))return['tr','tủy trước: mất đau, còn chạm. Thử thêm cảm giác sâu'];
  return['kht'+r.ais,'']}
let phieu=PHIEUM(),nhanh=NHANHM(),mj=JOA.map(()=>null),tabDiem='nhanh';
const nutBut=(ds,cur,ten)=>`<div class="butc chon" role="group" aria-label="${ten}">${ds.map(x=>`<button type="button" data-k="${x}" aria-pressed="${String(x)===String(cur)}">${x}</button>`).join('')}</div>`;
function trangDiem(t){if(t==='mjoa')t='joa'; // đường dẫn cũ
  if(['nhanh','day','joa'].includes(t))tabDiem=t;
  // Điểm nhanh chỉ có hiệu lực trong bảng đang mở, không suy ra 5 hay 2.
  let butC=null,butV=null,xuong=false;
  function chonBut(g,co){
    batChon(g,v=>{
      const giaTri=v==='NT'?'NT':+v;
      const moi=(co?butV:butC)===giaTri?null:giaTri;
      if(co)butV=moi;else butC=moi;
      datChon(g,moi);
    });
  }
  function nhapO(x,o,day,f){
    const {b,k,l='m'}=x.dataset,co=l==='m',cot=day?o[b][l]:o.m[b];
    const ghi=v=>{
      if(co)Phien.sua(day?'day':'nhanh',b,k);
      if(v===''){delete cot[k];o.may.delete([l,k,b].join('|'))}
      else dien(o.may,l,co?COCHINH:MUC,k,b,cot,v,f);
      const lop=co?'co':'da';
      if(lopD!==lop)datLopD(lop);
      f();
    };
    const but=co?butV:butC;
    if(but!==null&&cot[k]===undefined)return ghi(but);
    const ds=co?[5,4,3,2,1,0]:[2,1,0];
    chonGiaTri(tenO(k,b,l,cot[k],o.may),[
      ...ds.map(v=>[v,co?v+'/5':String(v)]),['NT','NT · Không đánh giá được'],['','Xóa · Chưa khám']
    ],ghi,co?t=>KhamLai.theCo('m',k,b,t):null);
  }
  const tabs=`<div class="vien rong tabd" role="group" aria-label="Bảng điểm">${nutc([['nhanh','Khám nhanh'],['day','ISNCSCI'],['joa','JOA']],tabDiem)}</div>`;let nd;
  if(tabDiem==='joa'){document.body.classList.remove('cosan');app.innerHTML=mu('Thang điểm',{them:`<div class="mu-tab">${tabs}</div>`})+'<div class="nd"></div>';nd=$('.nd',app)}
  else{nd=dungSan({lop:tabDiem==='day'?'gon':'thap',dau:`<h1 class="san-ten">Thang điểm</h1><button type="button" class="san-nut moi">${icon('xoa')}Ca mới</button>`,hang:tabs+'<div style="height:.5rem"></div>'})}
  batChon($('.tabd'),k=>{history.replaceState(null,'','#/diem/'+k);don?.();don=null;tabDiem=k;di()});
  let bar=null,lopD='da',nliC=null;
  const beD=`<div class="be bed"><p class="chugiai"></p>${doan([['da','Da'],['co','Cơ']],'da','Lớp hiển thị','nho lopd')}</div>`;
  const datLopD=k=>{lopD=k;datChon($('.lopd'),k);SAN.lop(k);$('.bed .chugiai').innerHTML=k==='co'?chamMau('mat','Bậc 0–2')+chamMau('giam','Bậc 3–4'):chamMau('mat','Mất')+chamMau('giam','Giảm')};
  const thanh=()=>{bar=el('<button type="button" class="tomtat"><b></b><span></span></button>');gim(bar);bar.addEventListener('click',()=>$('#kqd')?.scrollIntoView({behavior:CUON()}))};
  const datBar=(a,b)=>{
    if(!$('.khac-phieu',nd).hidden){a='Các bảng ghi khác nhau';b='Đối chiếu'}
    if(canhBaoPhien().length)a='Cần đánh giá khẩn · '+a;
    bar.innerHTML=`<b>${a}</b>${b?`<span>${b}${icon('toi')}</span>`:''}`};
  const CO3=[['s45','Còn cảm giác quanh hậu môn (S4–5)?'],['dap','Còn cảm giác khi ấn sâu trong hậu môn?'],['vac','Co thắt hậu môn chủ động được?']];
  const hm=(o,ds)=>ds.map(([k,t])=>`<div class="hmd"><span>${t}</span>${doan([['1','Có'],['0','Không'],...(k==='s45'?[]:[['NT','NT']])],o[k]===null?'':o[k]==='NT'?'NT':o[k]?'1':'0',t,'nho hm'+k)}</div>`).join('');
  const batHm=(o,ds,f)=>ds.forEach(([k])=>batChon($('.hm'+k),v=>{o[k]=v==='NT'?'NT':v==='1';f()}));
  // Non-SCI: record only a screening status in RAM, do not infer an adjusted * score.
  const hoiNonSCI=o=>`<div class="nonsci"><p><b>Có yếu tố khác làm sai kết quả khám không?</b></p><p class="phu">Bó bột, bỏng, co rút khớp, bệnh thần kinh ngoại biên, đau hoặc yếu không do tổn thương tủy.</p>${doan([['0','Không'],['1','Có hoặc nghi ngờ']],o.nonSCI===null?'':o.nonSCI?'1':'0','Yếu tố khác làm sai kết quả khám','non-sci')}</div>`;
  const batNonSCI=(o,f)=>batChon($('.non-sci'),v=>{o.nonSCI=v==='1';f()});
  const thieuNonSCI=()=>{const n=$('.kqd');n.innerHTML='<p class="luu" role="status"><b>Còn một câu hỏi.</b> Trả lời câu “Có yếu tố khác làm sai kết quả khám không?” ở đầu trang để xem AIS và mức thần kinh.</p><button type="button" class="link">Tới câu hỏi</button>';$('button',n).onclick=()=>$('.nonsci').scrollIntoView({block:'center'});datBar('Còn một câu hỏi','Yếu tố khác làm sai kết quả');nliC=null;return null};
  const mucT=k=>k==='INT'?'Bình thường':k==='ND'?'Chưa xác định':hien(k);
  /* tô người theo điểm. cg(k,b): 0,1,2,'NT',undefined; m[b][k]: 0–5 */
  const toDiem=(cg,m,nli)=>SAN.dat({che:nli&&vt(nli)>=0&&vt(nli)<MUC.length-1?'tuy':'khong',muc:nli&&vt(nli)>=0?Math.min(MUC.length-1,vt(nli)+1):undefined,kieu:'ht',nhe:nli&&nliC!=='A',da:(k,b)=>{const v=cg(k,b);return v===0?'mat':v===1?'giam':v==='NT'?'#c3cbc6':''},
    coTen:(g,b)=>{const k=Object.keys(COKHAM).find(q=>COCHINH.includes(q)&&COKHAM[q].includes(g)),v=k&&m[b][k];return v===undefined||v===''||v===5?'':v==='NT'?'#b9c2bd':v<3?'mat':'giam'},co:()=>'',diem:[],dot:[],phuDe:nli?[nli==='INT'?'Bình thường':`Mức ${mucT(nli)}`,nliC?`AIS ${nliC}`:'']:['Chưa đủ',''],moTa:'Người tô theo điểm đã chấm'});
  /* AIS B chỉ chốt được khi đã thử cơ không chính thấp hơn mức vận động quá 3 mức */
  function ketQua(x,day,phu,datPhu){const n=$('.kqd');
    if(x.nonSCI===null||x.nonSCI===undefined)return thieuNonSCI();
    if(x.nonSCI!==false){n.innerHTML='<p class="luu" role="status"><b>AIS và mức thần kinh: ND.</b> Có yếu tố khác ngoài tổn thương tủy: ghi dấu * trên phiếu ISNCSCI chuẩn và đối chiếu thủ công. App không tự phân loại ca này.</p>';datBar('Chưa thể phân loại','Đối chiếu phiếu');nliC=null;return null}
    const r0=isncsci({...x,R:{...x.R,phu:false},L:{...x.L,phu:false}});
    const can=r0.ais==='B'?['R','L'].filter(b=>canThu(r0[b].vd).length):[];
    for(const b of ['R','L'])if(!can.includes(b)||phu[b]&&!canThu(r0[b].vd).includes(phu[b])){phu[b]=null;if(day)x[b].phu=null}
    const r=isncsci({...x,R:{...x.R,phu:phu.R},L:{...x.L,phu:phu.L}}),cho=can.some(b=>phu[b]===null);
    const vi=cho?'Cần thử cơ không chính trước khi kết luận B, C hoặc D.':{NA:'Khám bình thường, không áp dụng AIS ở lần đầu.',A:'S4–5 không còn cảm giác lẫn vận động.',B:'S4–5 còn cảm giác, nhưng không có cử động nào thấp hơn mức vận động quá 3 mức.',C:`Còn vận động dưới mức. ${r.nua?`${r.nua[0]} trên ${r.nua[1]} cơ chính dưới mức đạt bậc 3 trở lên, chưa tới một nửa.`:''}`,D:`Còn vận động dưới mức. ${r.nua?`${r.nua[0]} trên ${r.nua[1]} cơ chính dưới mức đạt bậc 3 trở lên, từ một nửa trở lên.`:''}`,E:'Mọi thứ bình thường. Chỉ ghi E khi trước đó đã có tổn thương tủy.',ND:'Chưa đủ thông tin để xếp độ.'}[r.ais];
    const z=k=>k==='NA'?'Không áp dụng':mucT(k),ten=cho?'chưa xác định':r.ais==='NA'?'không áp dụng':r.ais==='ND'?'chưa xác định':r.ais;nliC=cho||['ND','NA'].includes(r.ais)?null:r.ais;
    const hangKQ=[['Mức cảm giác',mucT(r.R.cg),mucT(r.L.cg)],['Mức vận động',mucT(r.R.vd),mucT(r.L.vd)],...(day&&!cho&&r.nli!=='INT'?[['Còn sót lại, cảm giác',z(r.R.zc),z(r.L.zc)],['Còn sót lại, vận động',z(r.R.zv),z(r.L.zv)]]:[]),['Điểm vận động tay',`${r.diem.uer}/25`,`${r.diem.uel}/25`],['Điểm vận động chân',`${r.diem.ler}/25`,`${r.diem.lel}/25`],...(day?[['Chạm nhẹ',`${r.diem.ltr}/56`,`${r.diem.ltl}/56`],['Châm kim',`${r.diem.ppr}/56`,`${r.diem.ppl}/56`]]:[])];
    const hoi=can.length?'<div class="hoiphu"><h3>Thử cơ không chính</h3><p>Chọn mức thấp nhất còn co chủ động, thấp hơn mức vận động cùng bên trên ba đoạn.</p>'+can.map(b=>'<label>Bên '+TENBEN[b]+'<select class="gd-sel phu'+b+'">'+[['','Chưa thử'],['0','Đã thử, không có'],...canThu(r0[b].vd).map(k=>[k,k+' · '+KHONGCHINH[k]])].map(([v,t])=>'<option value="'+v+'" '+(v===(phu[b]===false?'0':phu[b])?'selected':'')+'>'+t+'</option>').join('')+'</select></label>').join('')+'</div>':'';
    const [kk,ly]=day&&!cho&&!['E','ND','NA'].includes(r.ais)&&!['INT','ND','C1','S4-5'].includes(r.nli)?doanKieu(x,r):[];
    n.innerHTML=`${day?'':'<p class="gap">Ước tính nhanh · Không thay phiếu ISNCSCI. Không tính ZPP từ phiếu nhanh.</p>'}<div class="ket${r.ais==='E'?' e':''}"><span class="ais">${cho?'?':r.ais}</span><div><b>AIS ${ten}, mức thần kinh ${mucT(r.nli)}</b><p>${vi}</p></div></div>
    ${r.nt?'<p class="luu" role="status">'+r.nt+' mục NT (không đánh giá được). '+(r.limited?'Vượt giới hạn 4.096 tổ hợp. App không kết luận AIS hoặc ZPP. Cần đối chiếu phiếu thủ công.':'ND là chưa xác định. Đối chiếu các ô NT trước khi dùng kết quả.')+'</p>':''}
    ${bang(['','Phải','Trái'],hangKQ)}
    <p class="phu" style="margin-top:.5rem">${day?'ZPP là vùng bảo tồn một phần.':''}${r.ais==='A'||r.ais==='B'?' Đang sốc tủy thì chưa chốt độ, khám lại trong 72 giờ đầu.':''}</p>${kk?`<p style="margin-top:.5rem"><a href="#/muc/tuy/${MUC[vt(r.nli)+1]}/${cho?'khtB':kk}">Xem minh họa dưới mức ${hien(r.nli)}</a>${ly&&!cho?` <span class="phu">Gợi ý ${ly}.</span>`:''}</p>`:''}${hoi}${NUTCHEP}`;
    can.forEach(b=>$('.phu'+b,n).onchange=e=>datPhu(b,e.target.value==='0'?false:e.target.value||null))
    $('.chepkq',n).parentElement.hidden=cho||!day||r.ais==='ND'
    $('.chepkq',n).addEventListener('click',()=>{const c=b=>COCHINH.map(k=>`${k} ${x[b].m[k]==='NT'?'NT':x[b].m[k]+'/5'}`).join(', '),ch=v=>v==='NT'?'không thử được':v?'còn':'mất';
      xemTruoc([`ISNCSCI${day?'':' (khám nhanh)'} (${gioKham()})`,`AIS ${ten}, mức thần kinh ${mucT(r.nli)}`,...(r.nt?[r.nt+' mục NT. ND là chưa xác định.']:[]),...(x.may?.size?[`Có ${x.may.size} ô điền theo nhóm (xác nhận theo nhóm, không từng ô)`]:[]),...hangKQ.map(([t,p,tr])=>`${t}: phải ${p}, trái ${tr}`),`Cơ chính bên phải: ${c('R')}`,`Cơ chính bên trái: ${c('L')}`,`Ấn sâu hậu môn: ${ch(x.dap)}. Co thắt hậu môn chủ động: ${ch(x.vac)}`,...(can.length?[`Cơ không chính: ${can.map(b=>`${TENBEN[b]} ${phu[b]===null?'chưa thử':phu[b]?'còn '+phu[b]:'không có'}`).join(', ')}`]:[]),...(r.ais==='A'||r.ais==='B'?['Nếu đang sốc tủy thì chưa chốt độ, khám lại.']:[])].join('\n'),'ISNCSCI')});
    datBar(cho?`Chưa xếp AIS, mức ${mucT(r.nli)}`:r.ais==='ND'?`Mức ${mucT(r.nli)}, AIS chưa xác định`:r.nli==='INT'?'Thần kinh nguyên vẹn':`AIS ${r.ais}, mức ${mucT(r.nli)}`,cho?'Thử thêm':'Xem');return r.nli}
  /* Chạm một ô: ô đó là của người khám (nhập tay), xóa dấu điền nhóm của ô.
     may ghi mã lần điền nhóm theo ô (cột|khoanh|bên). Hoàn tác chỉ gỡ ô còn đúng mã của lần đó,
     nên ô đã sửa tay sau khi điền không bị xóa. Điền nhóm chỉ vào ô trống. */
  function tenO(k,b,l,v,may){
    const name={m:'vận động '+(KHAMCO[k]?.[0]||''),lt:'chạm nhẹ',pp:'châm kim'};
    const value=v===undefined?'chưa khám':(v==='NT'?'NT, không thử được':'điểm '+v)+
      (may.has([l,k,b].join('|'))?', điền theo nhóm':', nhập tay');
    return [hien(k),'bên '+TENBEN[b],name[l],value].join(', ')
  }
  function dien(may,cot,ds,k,b,o,v,refresh){
    o[k]=v;may.delete([cot,k,b].join('|'))
    if(!xuong)return
    const rest=ds.slice(ds.indexOf(k)+1).filter(q=>o[q]===undefined)
    if(!rest.length)return
    const col={lt:'chạm nhẹ',pp:'châm kim',m:'vận động'}[cot]
    chonGiaTri('Điền '+col+' '+TENBEN[b]+' · điểm '+v+' đến đâu?',rest.map((q,i)=>[q,q+' · thêm '+(i+1)+' ô trống']),end=>{
      const group=rest.slice(0,rest.indexOf(end)+1)
      if(!confirm('Xác nhận đã khám '+col+' '+TENBEN[b]+' = '+v+' ở '+group.length+' ô: '+group.join(', ')+'?'))return
      const ma=++soDien;group.forEach(q=>{o[q]=v;may.set([cot,q,b].join('|'),ma)});refresh()
      thongBao('Đã điền '+group.length+' ô theo nhóm. Ô điền nhóm có viền chấm.','Hoàn tác',()=>{let giu=0;for(const q of group){const key=[cot,q,b].join('|');if(may.get(key)===ma){delete o[q];may.delete(key)}else giu++}refresh();if(giu)thongBao('Đã hoàn tác. Giữ '+giu+' ô đã nhập tay sau khi điền.')})
    })
  }

  function veNhanh(){thanh();const o=nhanh,n=nd,TH={};
    n.innerHTML=`${beD}<p class="phu" style="margin-top:1rem">Vài phút tại giường: tìm ranh giới cảm giác, thử 10 cơ mỗi bên, thăm hậu môn. Cần ghi hồ sơ đủ thì dùng ISNCSCI.</p>${hoiNonSCI(o)}
    <h2>1. Cảm giác</h2><p>Thử kim từ dưới lên. Chạm trên hình hoặc kéo tới khoanh thấp nhất <b>còn bình thường</b> ở mỗi bên.</p>${['R','L'].map(b=>`<div class="kk"><p><b class="kkt" data-o="${b}"></b><span class="kkd" data-m="${b}"></span></p><div data-th="${b}"></div></div>`).join('')}<p style="margin:1rem 0 .4rem">Dưới mức đó thì</p>${doan([['0','Mất hẳn'],['1','Còn nhưng giảm']],o.duoi===null?'':String(o.duoi),'Cảm giác dưới mức','dd')}
    <h2>2. Vận động</h2><p class="phu">Điểm được ghi riêng cho từng bên.</p><div class="but" style="top:0">${nutBut([5,4,3,2,1,0,'NT'],butV,'Bậc cơ')}</div><label class="tich"><input type="checkbox" ${xuong?'checked':''}>Chọn phạm vi điền và xác nhận từng nhóm</label><p class="phu">Chạm ô để chọn, sửa hoặc xóa. Nhập nhanh ô trống bằng cách chọn điểm trên thanh, chạm lại điểm để tắt. Viền chấm là ô điền nhóm. Các bảng ghi riêng.</p><div class="co10"><span></span><span class="t">Phải</span><span class="t">Trái</span>${COCHINH.map(k=>`<span><b>${k}</b> ${KHAMCO[k][0]}</span>${['R','L'].map(b=>`<button type="button" class="phieuo" data-k="${k}" data-b="${b}" aria-label="${KHAMCO[k][0]} bên ${TENBEN[b]}"></button>`).join('')}`).join('')}</div>
    <h2>3. Thăm hậu môn</h2>${hm(o,CO3)}
    <h2 id="kqd">Kết quả</h2><div class="khac-phieu luu" role="status" hidden></div><div class="kqd"></div>${NUTXOA}`;
    for(const b of ['R','L']){const t=TH[b]=thuoc({n:29,nhom:[['',1],...NHOM4],ten:`Mức cảm giác bên ${TENBEN[b]}`,lop:'sangm',len:'Lên một khoanh',xuong:'Xuống một khoanh'});$(`[data-th=${b}]`).append(t);t.khi=i=>{o.cg[b]=i;if(lopD!=='da')datLopD('da');f()}}
    const f=()=>{baoKhacPhieu(nd);for(const b of ['R','L']){const v=o.cg[b];$(`[data-o=${b}]`).textContent=`${hoa(TENBEN[b])}: ${v===null?'chưa chọn':v===28?'bình thường':v===0?'C1':hien(MUC[v-1])}`;$(`[data-m=${b}]`).textContent=v===null?'':v===28?'hết cả S4–5':v===0?'mất từ C2':TENDA[MUC[v-1]];TH[b].dat(v??14,v===null?'?':v===0?'C1':hien(MUC[v-1]),j=>v!==null&&j>v)}
      $$('.phieuo').forEach(x=>{const v=o.m[x.dataset.b][x.dataset.k];x.setAttribute('aria-label',tenO(x.dataset.k,x.dataset.b,'m',v,o.may));x.textContent=v??'';x.className='phieuo'+(v===undefined?'':l5(v)+(o.may.has(`m|${x.dataset.k}|${x.dataset.b}`)?' may':''))});
      Phien.capNhat(nd,'nhanh');
      const th=[];if(o.cg.R===null||o.cg.L===null)th.push('mức cảm giác');const bt=o.cg.R===28&&o.cg.L===28;if(!bt&&o.duoi===null)th.push('cảm giác dưới mức');const nm=['R','L'].reduce((a,b)=>a+COCHINH.filter(k=>o.m[b][k]===undefined).length,0);if(nm)th.push(`${nm} cơ`);if(o.vac===null||o.dap===null||o.s45===null)th.push('thăm hậu môn');
      let nli=null;nliC=null;
      if(th.length){$('.kqd').innerHTML=`<p class="phu">Còn thiếu: ${th.join(', ')}.</p>`;datBar('Còn thiếu '+th[0],th.length>1?`và ${th.length-1} mục`:'')}
      else if(o.s45===false&&(o.cg.R===28||o.cg.L===28)){ $('.kqd').innerHTML='<p class="luu" role="alert">Dữ liệu mâu thuẫn: S4–5 được ghi bình thường nhưng cảm giác quanh hậu môn ghi mất. Kiểm tra lại, không xếp AIS.</p>';datBar('Dữ liệu mâu thuẫn','Kiểm tra lại')}
      else{const x={vac:o.vac,dap:o.dap,nonSCI:o.nonSCI};for(const b of ['R','L']){const lt={};MUC.forEach((k,i)=>lt[k]=i<o.cg[b]?2:o.duoi);if(o.cg[b]<28)lt['S4-5']=o.s45?Math.max(1,o.duoi):0;x[b]={lt,pp:{...lt},m:{...o.m[b]},phu:false}}nli=ketQua(x,false,o.phu,(b,v)=>{o.phu[b]=v;f()})}
      toDiem((k,b)=>o.cg[b]===null?2:vt(k)<o.cg[b]?2:k==='S4-5'&&o.s45!==null?(o.s45?1:0):o.duoi===null?1:o.duoi,o.m,nli)};
    batChon($('.dd'),v=>{o.duoi=+v;f()});chonBut($('.butc'),true);$('.tich input').addEventListener('change',e=>xuong=e.target.checked);
    $('.co10').addEventListener('click',e=>{const x=e.target.closest('.phieuo');if(!x)return;nhapO(x,o,false,f)});
    batHm(o,CO3,f);batNonSCI(o,f);SAN.gan($('.san-hinh'),r=>{if(r.loai==='da'){o.cg[r.b]=vt(r.k)+1;f()}else if(r.loai==='co')chamCo(r)},r=>r.loai==='da'?`<b>${hien(r.k)}</b> ${TENDA[r.k]}`:r.loai==='co'?ghiHinh(r):'');
    batChon($('.lopd'),datLopD);SAN.nhin(null);datLopD('da');
    $$('.xoa',app).forEach(b=>b.addEventListener('click',()=>{if(!confirm('Xóa Khám nhanh? Các ô đã chuyển sang bảng khác vẫn giữ nguyên.'))return;xuong=false;nhanh=NHANHM();lamLai();thongBao('Đã xóa phiếu nhanh. Có thể hoàn tác trong phiên khám.')}));f()}
  const l5=v=>` v-${v===1||v===2?'c'+v:v}`,lamLai=()=>{don?.();don=null;if(!/^#\/diem/.test(location.hash))return location.hash='#/diem/'+tabDiem;di()};

  function veDay(){thanh();const o=phieu,n=nd;
    const ot=(l,k,b)=>`<button type="button" data-l="${l}" data-k="${k}" data-b="${b}" aria-label="${{lt:'Chạm nhẹ',pp:'Châm kim',m:'Vận động'}[l]} ${hien(k)} ${TENBEN[b]}"></button>`;
    n.innerHTML=`${beD}${hoiNonSCI(o)}<div class="but"><div class="hang"><span>Cảm giác</span>${nutBut([2,1,0,'NT'],butC,'Điểm cảm giác')}</div><div class="hang"><span>Vận động</span>${nutBut([5,4,3,2,1,0,'NT'],butV,'Bậc cơ')}</div><div class="phieu tieude"><span class="d">Cơ<br>phải</span><span class="d">Chạm<br>phải</span><span class="d">Kim<br>phải</span><span></span><span class="d">Chạm<br>trái</span><span class="d">Kim<br>trái</span><span class="d">Cơ<br>trái</span></div></div>
    <label class="tich"><input type="checkbox" ${xuong?'checked':''}>Chọn phạm vi điền và xác nhận từng nhóm</label><p class="phu">Chạm ô để chọn, sửa hoặc xóa. Nhập nhanh ô trống bằng cách chọn điểm trên thanh, chạm lại điểm để tắt. Viền chấm là ô điền nhóm. Các bảng ghi riêng.</p>
    <div class="phieu o">${MUC.map(k=>{const c=COCHINH.includes(k);return `${c?ot('m',k,'R'):'<span class="tr"></span>'}${ot('lt',k,'R')}${ot('pp',k,'R')}<span class="m">${hien(k)}</span>${ot('lt',k,'L')}${ot('pp',k,'L')}${c?ot('m',k,'L'):'<span class="tr"></span>'}`}).join('')}</div>
    <p class="phu" style="margin-top:.5rem">Cảm giác: 2 bình thường, 1 giảm hoặc tăng cảm, 0 mất. NT là không thử được.</p>
    <h2>Thăm hậu môn</h2>${hm(o,CO3.slice(1))}
    <label class="tiens">Đang theo dõi sau thiếu hụt thần kinh do tổn thương tủy đã ghi nhận? (để xác định AIS E)<select id="tiensu" class="gd-sel"><option value="">Chưa rõ</option><option value="1">Có</option><option value="0">Không</option></select></label>
    <h2 id="kqd">Kết quả</h2><div class="khac-phieu luu" role="status" hidden></div><div class="kqd"></div>${NUTXOA}`;
    const sheet=$('.phieu.o',nd);
    const hint=el('<details class="keys"><summary>Phím nhập nhanh</summary><p>Dùng phím mũi tên để chuyển ô. Nhập số theo thang điểm hoặc N cho NT. Delete xóa riêng ô đang chọn. Home và End đến ô đầu hoặc cuối hàng. Kèm Ctrl để đến đầu hoặc cuối phiếu. Enter mở ô hoặc nhập mức nhanh đang chọn.</p></details>');
    sheet.before(hint);
    sheet.setAttribute('role','group');sheet.setAttribute('aria-label','Phiếu ISNCSCI, dùng mũi tên chuyển ô');
    sheet.addEventListener('keydown',e=>{
      const x=e.target.closest('button');if(!x||e.altKey||e.metaKey||e.isComposing)return;
      const {l,k,b}=x.dataset,key=e.key;
      const cells=[...sheet.children],idx=cells.indexOf(x),row=Math.floor(idx/7);
      const buttons=$$('button',sheet),same=cells.slice(row*7,row*7+7).filter(n=>n.matches('button'));
      let next;
      if(key==='Home'||key==='End')next=(e.ctrlKey?buttons:same).at(key==='Home'?0:-1);
      else if(e.ctrlKey)return;
      else if(key==='ArrowLeft'||key==='ArrowRight')next=same[same.indexOf(x)+(key==='ArrowLeft'?-1:1)];
      else if(key==='ArrowUp'||key==='ArrowDown'){
        const step=key==='ArrowUp'?-7:7;
        for(let i=idx+step;cells[i];i+=step)if(cells[i].matches('button')){next=cells[i];break}
      }else if(key==='Delete'){
        if(l==='m')Phien.sua('day',b,k);
        delete o[b][l][k];o.may.delete([l,k,b].join('|'));f()
      }else if(/^[0-5nN]$/.test(key)){
        const value=/n/i.test(key)?'NT':Number(key);
        if(l!=='m'&&value>2){thongBao('Cảm giác chỉ nhận 0, 1, 2 hoặc NT.');e.preventDefault();return}
        if(!e.repeat&&l==='m')Phien.sua('day',b,k);
        if(!e.repeat)dien(o.may,l,l==='m'?COCHINH:MUC,k,b,o[b][l],value,f);
        f()
      }else return;
      e.preventDefault();if(next)next.focus({preventScroll:true})
    });
    const f=()=>{baoKhacPhieu(nd);let t=0;$$('.phieu button').forEach(x=>{const {l,k,b}=x.dataset,v=o[b][l][k];if(v===undefined)t++;x.textContent=v??'';x.setAttribute('aria-label',tenO(k,b,l,v,o.may));x.className=v===undefined?'':'v-'+(l==='m'&&(v===1||v===2)?'c'+v:v)+(o.may.has([l,k,b].join('|'))?' may':'')});
      Phien.capNhat(nd,'day');
      const th=t+(o.vac===null)+(o.dap===null),nhom=o.may.size;let nli=null;nliC=null;if(th){$('.kqd').innerHTML=`<p class="phu">Đã nhập ${134-th}/134 · còn thiếu ${th} ô${nhom?` · ${nhom} ô điền theo nhóm (viền chấm)`:''}.</p>`;datBar(`Còn thiếu ${th} ô`)}else{nli=ketQua(o,true,{R:o.R.phu,L:o.L.phu},(b,v)=>{o[b].phu=v;f()});if(nhom)$('.kqd').insertAdjacentHTML('afterbegin',`<p class="luu"><b>${nhom} ô điền theo nhóm.</b> Các ô có viền chấm được xác nhận theo nhóm, không phải từng ô. Soát lại trước khi chép.</p>`)}
      toDiem((k,b)=>{const a=o[b].lt[k],c=o[b].pp[k];return a===undefined?c:c===undefined?a:a==='NT'||c==='NT'?'NT':Math.min(a,c)},{R:o.R.m,L:o.L.m},nli)};
    $('#tiensu').value=o.tienSu===undefined?'':o.tienSu?'1':'0';$('#tiensu').onchange=e=>{o.tienSu=e.target.value===''?undefined:e.target.value==='1';f()};thayHop($('#tiensu'));
    const [c1,c2]=$$('.but .butc');chonBut(c1,false);chonBut(c2,true);$('.tich input',n).addEventListener('change',e=>xuong=e.target.checked);
    $('.phieu.o').addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;nhapO(x,o,true,f)});
    batHm(o,CO3.slice(1),f);batNonSCI(o,f);if(RONG.matches){SAN.gan($('.san-hinh'),r=>{if(r.loai==='co')chamCo(r)},ghiHinh);batChon($('.lopd'),datLopD);SAN.nhin(null);datLopD('da')}
    $$('.xoa',app).forEach(b=>b.addEventListener('click',()=>{if(!confirm('Xóa ISNCSCI? Các ô đã chuyển sang bảng khác vẫn giữ nguyên.'))return;xuong=false;phieu=PHIEUM();lamLai();thongBao('Đã xóa phiếu ISNCSCI. Có thể hoàn tác trong phiên khám.')}));f()}

  function veJoa(){const n=nd;n.innerHTML=`<p class="phu">Đánh giá mức độ bệnh lý tủy cổ do thoái hóa. Thang JOA gốc, tối đa 17 điểm. Càng thấp càng nặng.</p><div class="ket"><span class="ais"></span><div><b class="mt"></b><p class="phu mp"></p></div></div>${JOA.map(([t,ds],i)=>`<div class="mj"><div class="hang"><b>${t}</b><span class="so2" data-d="${i}"></span></div><select class="gd-sel" data-i="${i}" aria-label="${t}"><option value="">Chưa đánh giá</option>${ds.map((v,j)=>'<option '+(mj[i]===j?'selected':'')+' value="'+j+'">'+j+' · '+v+'</option>').join('')}</select></div>`).join('')}${NUTCHEP}<p style="margin-top:.8rem"><a href="#/benh/tuyco">Khám dấu tủy cổ</a> · <a href="#/luudo/tuycotk">Lưu đồ bệnh lý tủy cổ</a></p>`;
    n.insertAdjacentHTML('beforeend','<button class="nut moi" type="button">Ca mới</button>')
    $('.chepkq',n).addEventListener('click',()=>xemTruoc([`JOA (${gioKham()}): ${mj.reduce((x,y)=>x+y)}/17. ${$('.mt').textContent}`,...JOA.map(([t,ds],i)=>`${t}: ${mj[i]}/${ds.length-1}, ${thuong(ds[mj[i]])}`)].join('\n')));
    const td=thangDiem(0,17,s=>s===17?'c':s>13?'n':s>=9?'x':'m');$('.ket',n).after(td);
    const f=()=>{Phien.ghi();KhamLai.capNhat();const done=mj.filter(x=>x!==null).length,s=mj.reduce((a,b)=>a+b,0);$('.chepkq',n).parentElement.hidden=done<JOA.length;$('.ais',n).textContent=done<JOA.length?'—':s;$('.ais',n).style.color=done<JOA.length?'var(--phu)':s>13?'var(--dung)':s>=9?'var(--canh)':'';td.dat(done<JOA.length?null:s);$('.mt',n).textContent=done<JOA.length?'Đã đánh giá '+done+'/'+JOA.length:mucJOA(s);$('.mp',n).textContent='14–17 nhẹ, 9–13 vừa, 0–8 nặng. 17 là điểm tối đa. Nếu điểm không phù hợp với dấu tủy, đánh giá lại. Không quyết định mổ chỉ theo điểm.'}
    $$('.mj select',n).forEach(r=>r.onchange=()=>{mj[+r.dataset.i]=r.value===''?null:+r.value;f()});$$('.mj select',n).forEach(r=>thayHop(r,'hang'));$$('.mj',n).forEach((x,i,a)=>{if(i&&!x.classList.contains('tc-xong')&&a.slice(0,i).some(y=>!y.classList.contains('tc-xong')))x.classList.add('tc-cho');$('.hang',x).addEventListener('click',()=>{x.classList.remove('tc-cho');x.classList.toggle('tc-gap',x.classList.contains('tc-xong')&&!x.classList.contains('tc-gap'))})});f()}
  ({nhanh:veNhanh,day:veDay,joa:veJoa})[tabDiem]();
  Phien.thanh(nd,tabDiem);
  if(tabDiem!=='joa'){Phien.nguonBang(nd);Phien.capNhat(nd,tabDiem)}
}

/* ================= Trang 4: bệnh cảnh ================= */
const BENH={
hoichung:['Các hội chứng tủy','Mặt cắt tủy, cơ chế chấn thương và vùng cơ thể bị ảnh hưởng'],
soc:['Sốc tủy, sốc thần kinh','Hai thứ khác nhau, dễ nhầm với sốc mất máu'],
tuyco:['Bệnh lý tủy cổ','Hoffmann, Babinski và cụm 5 dấu'],
re:['Chèn ép rễ','Spurling, Lasègue, căng thần kinh đùi'],
duoi:['Đuôi ngựa và nón tủy','Dấu cần mổ gấp và cách phân biệt'],
dongtac:['Cách khám cơ và phản xạ','Hình động 13 động tác cơ, 5 phản xạ']};
const luiB=['#/benh','Hội chứng'],trangTron=h=>{app.innerHTML=h};
/* GD7: hai nhóm. Giữ đường dẫn cũ */
const NHOMBENH=[['Chấn thương và tủy',['hoichung','soc','dongtac']],['Không chấn thương',['daulung','thoatvi','reco','tuyco','hep','truot','duoi','nhiemtrung','u','re']]];
function trangBenh(id){
  if(BAI[id]){const x=BAI[id];trangTron(mu(x.t,{lui:luiB})+`<div class="nd gd-bai"><p class="gd-dau">${x.dau}</p>${x.canh?`<div class="gap gd-mocanh" role="note"><b>${x.canh[0]}.</b><p>${x.canh[1]}</p></div>`:''}${x.muc.map(([h,c])=>`<h2>${h}</h2>${c}`).join('')}<h2>Liên kết</h2><p class="lk">${x.lk.map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</p><h2>Nguồn</h2>${nguonNho(x.ng)}<p class="phu" style="margin-top:.8rem">Bản nháp có dẫn nguồn, chưa có bác sĩ chuyên khoa duyệt.</p></div>`);ganHinhBai(x,$('.gd-bai'));return}
  const theB=k=>BENH[k]?`<a href="#/benh/${k}"><span class="anh" style="padding:0"><img src="anh/${k}.webp" alt="" width="396" height="300"></span><div><b>${k==='re'?'Chèn ép rễ: các nghiệm pháp':BENH[k][0]}</b><span>${BENH[k][1]}</span></div></a>`:`<a href="#/benh/${k}"><span class="anh" style="padding:0"><img src="anh/${k}.webp" alt="" width="396" height="300" loading="lazy"></span><div><b>${BAI[k].t}</b><span>${BAI[k].m}</span></div></a>`;
  if(!BENH[id]){trangTron(mu('Hội chứng và bệnh')+`<div class="nd">${NHOMBENH.map(([t,ds])=>`<h2>${t}</h2><div class="o6">${ds.map(theB).join('')}</div>`).join('')}
   <div class="cuoi"><details><summary>Nguồn tham khảo</summary><div class="nguon">${NGUON.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</div></details>
   <details><summary>Nguồn hình</summary><div class="nguon"><p>Người, cơ, xương 3D dựng từ BodyParts3D, © The Database Center for Life Science, giấy phép CC BY 4.0, qua bản chuẩn bị của Human Atlas và Dagno. App đã giảm lưới, làm mịn, bỏ nét riêng, đối xứng hai bên và cắt mặt cắt. Tủy, rễ, cơ lưng rộng và các lớp cân là phần tự dựng thêm.</p><a href="https://lifesciencedb.jp/bp3d/" target="_blank" rel="noopener">BodyParts3D</a><a href="https://creativecommons.org/licenses/by/4.0/deed.vi" target="_blank" rel="noopener">Giấy phép CC BY 4.0</a><p style="margin-top:.4rem">Hình người phẳng dùng khi máy không vẽ được 3D: react-native-body-highlighter, giấy phép MIT. Thư viện vẽ: three.js, giấy phép MIT. Các hình còn lại tự vẽ.</p></div></details>
   <p class="phu" style="margin-top:.8rem">Khoanh da vẽ theo phiếu ISNCSCI. Ngoài đời các khoanh chồng lấn nhau và khác nhau giữa từng người. Công cụ này giúp khám cho đủ, không thay cho chẩn đoán của bác sĩ và hình ảnh học. Không lưu dữ liệu bệnh nhân.</p></div></div>`);return}
  if(id!=='hoichung')trangTron(mu(BENH[id][0],{lui:luiB})+'<div class="nd"></div>');const n=$('.nd');
  const the=([t,h,c,so,cc,r],hinh)=>`<div class="the_"><h3>${t}${r?` <span class="so2">${r}</span>`:''}</h3>${hinh||CANH[h]()}<p class="kq">${c}</p><p class="kq"><b>Cơ chế.</b> ${cc}</p><p class="so2" style="margin-top:.3rem">${so}</p></div>`;
  ({
  hoichung(){const nd=dungSan({ten:'',dau:`<div><a class="lui" href="#/benh" style="min-height:1.7rem">${icon('lui')}Hội chứng</a><h1 class="san-ten">Các hội chứng tủy</h1></div>`});nd.innerHTML='<div class="be"><p class="chugiai"></p></div><div class="x"></div>';
    const i=vt('C6');SAN.gan($('.san-hinh'),r=>{if(r.loai==='da')thongBao(`<b>${hien(r.k)}</b>: ${TENDA[r.k]}`)},ghiHinh);SAN.nhin(null);SAN.lop('da');
    const v=k=>{S.kieu=k;const T=TYPE[k];$('.san-hang').innerHTML=hangXu(Object.entries(KIEU).map(([a,b])=>[a,b.t,xuTuy(a,S.ben)]),k,'Hội chứng');batChon($('.xu'),v);
      // chỉ tô cảm giác cho khỏi lẫn; vận động ghi trong bảng
      SAN.dat({che:'tuy',muc:i,kieu:k,ben:S.ben,da:(q,b)=>{const j=vt(q);if(j<i)return'';if(k==='ht')return'mat';if(k==='tt')return j<=vt('D2')?'dn':'nhe';if(k==='bs')return b===S.ben?(j===i?'mat':'sau'):j>=i+2?'dn':'';return k==='tr'?'dn':'sau'},co:()=>'',diem:[],dot:['C5'],phuDe:['Đoạn tủy C6','ngang đốt C5'],moTa:`${T.ten}, ví dụ ở đoạn C6`});
      $('.chugiai',nd).innerHTML={ht:[['mat','Mất hết']],tt:[['dn','Ví dụ giảm đau, nhiệt'],['nhe','Giảm ít']],bs:[['mat','Mất hết tại mức'],['sau','Mất sâu'],['dn','Mất đau, nhiệt']],tr:[['dn','Mất đau, nhiệt. Sâu còn']],sa:[['sau','Mất sâu. Đau nhiệt còn']]}[k].map(x=>chamMau(...x)).join('');
      const x=$('.x',nd);x.innerHTML=`<div class="tua"><h2>${T.ten}</h2><p>Ví dụ tổn thương ở đoạn C6. <a href="#/muc/tuy">Đổi mức bằng thanh trượt</a></p></div>`+bangKieu(T);x.append(khoiCoChe(k))};
    v(['ht','kht'].includes(S.kieu)?'tt':S.kieu)},
  soc(){n.innerHTML=`<div style="margin-top:1rem">${bang(['','Mất máu','Sốc thần kinh','Sốc tủy'],[['Bản chất','Thiếu thể tích','Mất giao cảm, giãn mạch','Tủy tạm ngưng dưới mức'],['Mạch','Nhanh','<b>Chậm</b>','Không dùng để phân biệt'],['Huyết áp','Hạ','Hạ','Không dùng để phân biệt'],['Da','Lạnh, ẩm','<b>Ấm, khô</b>','Không dùng để phân biệt'],['Phản xạ','Còn','Tùy tổn thương','<b>Mất hết</b>, liệt mềm'],['Mức tủy','Bất kỳ','Thường từ D6 trở lên','Mọi mức']])}</div><p class="luu">Đa chấn thương mà tụt huyết áp: coi là mất máu cho tới khi loại trừ được, kể cả khi đã liệt tủy.</p>
    <p style="margin-top:.8rem"><a href="#/luudo/tuycap">Lưu đồ tủy cấp: huyết áp, mổ sớm, corticoid</a></p><h2>Sốc tủy theo thời gian</h2><p class="phu">Kéo theo thời gian sau chấn thương.</p><div class="tg" style="margin-top:.5rem"></div><div class="g"></div>
    <h2>Phản xạ hành hang</h2><p>Khám khi có chỉ định, giải thích, xin đồng thuận khi có thể, bảo đảm riêng tư và người hỗ trợ theo quy trình. Người được đào tạo đánh giá co cơ thắt hậu môn ngoài khi kích thích vùng quy đầu hoặc âm vật. Ghi rõ nếu không thể khám.</p>
    <p>Phản xạ đánh giá cung cùng S2–S4. Có thể giảm, mất hoặc còn khi tổn thương nón tủy hay đuôi ngựa không hoàn toàn. Sự trở lại của phản xạ không đủ để kết luận hết sốc tủy hoặc xếp AIS A.</p>
    <p>Phân biệt co phản xạ với co chủ động. Đánh giá bảo tồn cùng theo ISNCSCI bằng chạm nhẹ và châm kim S4–5 hai bên, áp lực sâu hậu môn (DAP) và co hậu môn chủ động (VAC). Khám lại khi điều kiện thay đổi.</p>
    <p><a href="#/diem/day">Mở ISNCSCI</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8152171/" target="_blank" rel="noopener noreferrer">ISNCSCI 2019</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8152176/" target="_blank" rel="noopener noreferrer">ISAFSCI</a></p>`;
    const G=[['0–24 giờ','Mất phản xạ, liệt mềm','Tủy mất tín hiệu kích thích từ não nên nơ-ron không phóng được.'],['1–3 ngày','Phản xạ da và hành hang trở lại, gân xương còn mất','Thụ thể ở nơ-ron tăng nhạy dần.'],['4 ngày đến 1 tháng','Phản xạ gân xương trở lại, có thể có Babinski','Các nhánh sợi ngắn mọc thêm.'],['1–12 tháng','Tăng phản xạ, co cứng','Các nhánh dài mọc thêm, không còn kiềm chế từ não.']],GN=['24 giờ','3 ngày','1 tháng','12 tháng'];
    const t=thuoc({n:4,nhom:GN.map(x=>[x,1]),ten:'Thời gian sau chấn thương',lop:'sangm',len:'Sớm hơn',xuong:'Muộn hơn'});$('.tg').append(t);const v=i=>{t.dat(i,String(i+1));t.querySelector('input').setAttribute('aria-valuetext',G[i][0]);const g=G[i];$('.g',n).innerHTML=`<div class="tua" style="margin-top:.7rem"><h2>${g[0]}</h2><p>${g[1]}.</p></div><p class="kq"><b>Cơ chế.</b> ${g[2]}</p>`};t.khi=v;v(0)},
  tuyco(){n.innerHTML=`<h2 style="margin-top:1.2rem">Cơ chế</h2><div class="hinh"><div class="a"></div><label class="keot">Kéo để cột sống thoái hóa dần<input type="range" min="0" max="100" value="60"></label><p class="kq">Đĩa xẹp, gai xương mọc ra sau, dây chằng vàng dày lên. Ống sống hẹp từ hai phía, tủy bị ép và thiếu máu. Mỗi lần cúi, ngửa cổ lại ép thêm một chút.</p></div>
    <h2>Hỏi bệnh</h2><ul class="ds"><li>Tay vụng: cài nút, cầm đũa, viết chữ xấu đi</li><li>Đi loạng choạng, hay vấp</li><li>Tê hai bàn tay, dễ nhầm với ống cổ tay</li><li>Tiểu gấp hoặc khó tiểu</li></ul>
    <h2>Cụm 5 dấu của Cook</h2><p class="phu">Xác nhận từng tiêu chí. Không dùng để loại trừ chấn thương.</p><div class="c5 gd-context">${['Dáng đi bất thường','Hoffmann','Đảo ngược trâm quay','Babinski','Trên 45 tuổi'].map(t=>`<label>${t}<select class="gd-sel"><option value="">Chưa rõ</option><option value="1">Có</option><option value="0">Không</option></select></label>`).join('')}</div><p class="kq k5"></p>
    <h2>Dấu tủy</h2>${DAUTUY.map(x=>the(x)).join('')}${QUY}
    <h2>Thử tại giường</h2><ul class="ds"><li><b>Nắm mở bàn tay 10 giây:</b> người lớn khỏe làm được trên 20 lần. Chậm là nghi tủy.</li><li><b>Đi nối gót:</b> loạng choạng là dấu sớm.</li><li><b>Romberg:</b> nhắm mắt thì ngã, gợi ý hỏng cột sau.</li></ul>
    <p style="margin-top:1.4rem"><a class="nut" href="#/diem/joa">Chấm JOA gốc 17 điểm</a></p><p style="margin-top:.8rem"><a href="#/luudo/phutuy">Lưu đồ phù tủy trên cộng hưởng từ</a></p>`;
    const r=$('input',n),v=()=>{vach(r);$('.a',n).innerHTML=veCoChe('thoaihoa',r.value/100)};r.addEventListener('input',v);v();
    const c=$('.c5');$$('select',c).forEach(x=>thayHop(x));const k=()=>{const v=$$('select',c).map(x=>x.value),count=v.filter(Boolean).length;$('.k5').textContent=count<5?'Đã đánh giá '+count+'/5':v.filter(x=>x==='1').length+'/5 tiêu chí. Đối chiếu lâm sàng và hình ảnh.'};c.onchange=k;k()},
  re(){n.innerHTML=`<p class="phu">Xem vùng đau, cơ yếu và đĩa gây ép của từng rễ bằng <a href="#/muc/re">thanh trượt rễ</a>.</p><p class="phu" style="margin-top:.4rem">Bài riêng: <a href="#/benh/thoatvi">Thoát vị đĩa, bệnh rễ thắt lưng</a> · <a href="#/benh/reco">Bệnh rễ cổ</a></p><h2>Cổ</h2>${NGHIEMPHAP.slice(0,2).map(x=>the(x)).join('')}
    <h2>Thắt lưng</h2>${the(NGHIEMPHAP[2],'<div class="sl hinh"></div><label class="keot">Kéo để nâng chân<input type="range" min="0" max="90" value="45"></label><p class="slt"></p>')}${the(NGHIEMPHAP[3])}
    <h2>So nhanh các rễ hay gặp</h2>${bang(['Rễ','Yếu','Phản xạ','Tê'],[['C5','Dạng vai','Nhị đầu','Ngoài cánh tay'],['C6','Duỗi cổ tay','Trâm quay','Ngón cái'],['C7','Duỗi khuỷu','Tam đầu','Ngón giữa'],['C8','Gấp ngón','Không có','Ngón út'],['L3','Duỗi gối','Gối','Trong gối'],['L4','Gập mu, duỗi gối','Gối','Mắt cá trong'],['L5','Duỗi ngón cái, dạng háng','Không có','Mu chân'],['S1','Kiễng chân','Gót','Bờ ngoài bàn chân']])}`;
    const r=$('.sl~.keot input',n),v=()=>{vach(r);const g=+r.value;$('.sl',n).innerHTML=CANH.nangchan(g);$('.slt',n).innerHTML=g<30?'<b>Dưới 30 độ:</b> thần kinh tọa chưa căng nhiều. Đau ngay ở góc này thì khối ép lớn, hoặc đau do nguyên nhân khác.':g<=70?'<b>30 đến 70 độ:</b> rễ L5, S1 bị kéo căng. Đau lan dưới gối ở đây là dương tính.':'<b>Trên 70 độ:</b> đau thường do cơ sau đùi căng hoặc khớp cùng chậu, ít giá trị cho rễ.'};r.addEventListener('input',v);v()},
  duoi(){n.innerHTML=`<p class="gap"><b>Nghi là chụp cộng hưởng từ cấp cứu.</b> Dấu gợi ý mạnh nhất: đau cả hai chân và mất phản xạ gót hai bên, trên nền có rối loạn tiểu hoặc tê yên ngựa.</p><p style="margin-top:.8rem"><a href="#/luudo/duoingua">Lưu đồ nghi đuôi ngựa</a></p><h2>Cơ chế</h2><div class="hinh cd"></div><h2>Nón tủy hay đuôi ngựa</h2>${bangNon()}<p style="margin-top:1.4rem"><a class="nut" href="#/muc/duoi">Xem từng tầng bằng thanh trượt</a></p>`;khoiDuoi($('.cd'))},
  dongtac(){const o=(k,x,ma)=>oKham(ma,x[0],`<span class="phu">${x[1].replace(/ \(.*/,'')}</span>`,'co:'+k);
    n.innerHTML=`<p class="phu">Bấm vào từng ô để xem hình động, vị trí cơ và cách làm.</p><h2>Cơ chính ISNCSCI</h2><div class="luoik" data-day><div><h4>Tay</h4>${COCHINH.slice(0,5).map(q=>o(q,KHAMCO[q],q)).join('')}</div><div><h4>Chân</h4>${COCHINH.slice(5).map(q=>o(q,KHAMCO[q],q)).join('')}</div></div><h2>Cơ nên thử thêm</h2><div class="luoik" data-day>${Object.entries(KHAMTHEM).map(([k,x])=>o(k,x,x[1].match(/\((..)/)[1])).join('')}</div><h2>Phản xạ gân xương</h2><div class="luoik" data-day>${Object.entries(KHAMPX).map(([k,x])=>oKham(maPX(x),x[0],'','px:'+k)).join('')}</div>
    <h2>Bậc cơ</h2>${bang(null,[['0','Không co'],['1','Sờ hoặc nhìn thấy co cơ, không cử động'],['2','Cử động hết tầm khi đã loại bỏ trọng lực'],['3','Cử động hết tầm chống trọng lực'],['4','Chống được một phần sức cản'],['5','Chống được sức cản bình thường']])}`}
  })[id]()}

/* ================= Trang 5: phụ lục ================= */
const luiPL=['#/phuluc','Hướng dẫn'],luiMo=['#/phuluc/mo','Đường mổ'];
const nguonNho=ds=>ds&&ds.length?`<p class="nguonn">${ds.map(k=>`<a href="${NG[k][1]}" target="_blank" rel="noopener">${NG[k][0]}</a>`).join('')}</p>`:'';
const NHOMMO=[['Cổ',['acdf','cosau']],['Ngực và thắt lưng, vào từ phía sau',['vitcuong','nhandia','plif','tlif','wiltse']],['Thắt lưng, vào từ phía trước hoặc bên',['alif','olif','llif','thandot']]];
const BIAMO={acdf:4,cosau:2,vitcuong:4,nhandia:4,plif:5,tlif:5,wiltse:3,alif:5,olif:5,llif:5,thandot:5};
/* la bàn: mặt cắt ngang với các hướng vào. [mã, tên, x nhãn, y nhãn, rộng, từ điểm, tới điểm] */
/* mỗi hướng: [đường mổ, chữ, x, y, rộng của nhãn, đường đi]. Đường đi theo đúng khe trong hình từng thì ở mo.js.
   dich: đẩy túi phúc mạc, niệu quản, bao cảnh, khí quản như lúc đã vén, để thấy khe */
const LABAN={L:{vb:'-14 -46 430 432',dich:{pm:[-20,-15,.82,.56],nqT:[-10,-15],tlcT:[7,9]},ds:[['alif','ALIF',206,-26,58,'M208 -4L214 45C240 47 288 72 272 95 256 113 204 106 184 114Q181 122 181 133'],['olif','OLIF',326,8,58,'M318 28L305 84Q288 124 217 146'],['thandot','Cắt thân đốt',364,98,104,'M330 116L316 122Q282 140 226 154'],['llif','LLIF',384,166,52,'M352 167L228 168'],['vitcuong','Vít cuống',326,322,84,'M288 308Q254 300 243 278L222 229'],['tlif','TLIF',270,354,54,'M256 335Q232 310 226 286L210 209'],['plif','PLIF',206,354,54,'M204 335L194 215'],['nhandia','Lấy nhân đĩa',122,354,104,'M154 335Q169 320 169 296L161 223'],['wiltse','Wiltse',58,318,64,'M86 304Q130 300 136 284L146 225']],hg:[]},
 C:{vb:'-14 -46 422 404',dich:{kq:[-15,1],cg:[-12,0],bcT:[9,0]},ds:[['acdf','Cổ trước (ACDF)',262,-22,132,'M250 2L238 22Q226 84 212 112L189 150'],['cosau','Cổ sau, đường giữa',180,336,152,'M180 316L180 244']],hg:[]}};
function laBan(v){const o=LABAN[v],nen=truc({v,dich:o.dich}).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'').replace(/<text[^>]*m-huong[^>]*>.*?<\/text>/g,'');
  return `<div class="laban"><svg viewBox="${o.vb}" role="group" aria-label="Mặt cắt ngang ${v==='L'?'thắt lưng':'cổ'} với các hướng vào mổ, bụng ở trên">${nen}<text class="hg" x="14" y="${v==='L'?22:20}">Phải</text><text class="hg" x="${v==='L'?396:372}" y="${v==='L'?232:20}">Trái</text>${o.ds.map(([id,t,x,y,w,d])=>`<a href="#/mo/${id}" aria-label="${MO.find(m=>m.id===id).t}"><path class="duongv" d="${d}" marker-end="url(#mtm)"/><rect x="${x-w/2-6}" y="${y-24}" width="${w+12}" height="48" fill="transparent"/><rect class="nen_" x="${x-w/2}" y="${y-15}" width="${w}" height="30" rx="15"/><text x="${x}" y="${y+4.6}">${t}</text></a>`).join('')}</svg></div>`}
let tabPL='ld';
const NHOMLD=[['Chấn thương và tủy',['bandau','ctco','tuycap','gay','phutuy']],['Không chấn thương',['daulung','thankinhtoa','khapkhieng','truot','reco','tuycotk','nhiemtrung','dican','duoingua']]];
function trangPhuluc(t){tabPL=['mo','thuoc','tinh'].includes(t)?t:'ld';
  trangTron(mu('Hướng dẫn',{them:`<div class="che" role="group" aria-label="Phần xem">${nutc([['ld','Lưu đồ'],['mo','Đường mổ'],['thuoc','Thuốc'],['tinh','Công cụ tính']],tabPL)}</div>`})+'<div class="nd"></div>');
  batChon($('.mu .che'),k=>{history.replaceState(null,'','#/phuluc'+(k==='ld'?'':'/'+k));di()});const n=$('.nd'),d=(h,t,m,anh='')=>`<li><a href="${h}">${anh}<div><b>${t}</b><span>${m}</span></div>${icon('toi')}</a></li>`;
  if(tabPL==='ld')n.innerHTML=`<p class="cd-loi"><a href="#/hoc">Luyện tập · OSCE</a><span>Ca mô phỏng và 10 câu định khu</span></p><p class="cd-loi"><a href="#/cachdung">Cách dùng app</a><span>Từ 1 phút đến chi tiết</span></p>${NHOMLD.map(([t,ds])=>`<h2>${t}</h2><ul class="muc coanh">${ds.map(id=>LD.find(l=>l.id===id)).filter(Boolean).map(l=>d('#/luudo/'+l.id,l.t,l.ng,oAnh('l-'+l.id))).join('')}</ul>`).join('')}<div class="cuoi"><p class="phu">Lưu đồ tóm tắt từ hướng dẫn ghi ở từng bước; nơi bạn làm có phác đồ riêng thì theo phác đồ đó.</p></div>`;
  else if(tabPL==='thuoc')n.innerHTML=tabThuoc();
  else if(tabPL==='tinh')n.innerHTML=tabTinh(d);
  else n.innerHTML=`<h2 style="margin-top:1.2rem">Thắt lưng</h2><p class="phu">Mặt cắt ngang qua đĩa L4–L5, bụng ở trên. Túi phúc mạc vẽ như lúc đã đẩy sang phải để thấy khe vào. Chạm vào hướng vào để xem từng thì.</p>${laBan('L')}<h2>Cổ</h2><p class="phu">Mặt cắt ngang qua đĩa C5–C6, phía trước ở trên. Khí quản và bao cảnh vẽ như lúc đã kéo sang hai bên.</p>${laBan('C')}
   ${NHOMMO.map(([t,ds])=>`<h2>${t}</h2><ul class="muc coanh">${ds.map(id=>{const m=MO.find(x=>x.id===id);return d('#/mo/'+id,m.t,m.ng,`<div class="anh">${m.thi[BIAMO[id]][3][0]()}</div>`)}).join('')}</ul>`).join('')}
   <div class="cuoi"><p class="phu">Hình mổ là sơ đồ tự vẽ, giản lược, để nhớ đường vào và chỗ dễ tổn thương. Không thay cho sách mổ và người hướng dẫn.</p></div>`}

/* ---------- lưu đồ ---------- */
let soDien=0; // mã lần điền nhóm
const chonLD={};let kieuLD='buoc',cuonLD=false,gayTu=null;
/* đặt sẵn câu trả lời rồi mở lưu đồ ở đúng nhánh. tl: {nút: câu trả lời} */
function moNhanh(id,targets){
  const choices=luaChonTheoDich(LD.find(l=>l.id===id),targets);
  if(!choices){gayTu=null;thongBao('Không xác định được nhánh. Mở lưu đồ từ đầu.')}
  chonLD[id]=choices||{};kieuLD='buoc';cuonLD=true;location.hash='#/luudo/'+id
}
function trangLuudo(id){const L=LD.find(x=>x.id===id);if(!L)return trangPhuluc();const C=chonLD[id]=chonLD[id]||{};
  trangTron(mu(L.t,{lui:luiPL,them:`<div class="che" role="group" aria-label="Cách xem">${nutc([['buoc','Từng bước'],['ca','Toàn bộ']],kieuLD)}</div>`})+'<div class="nd"></div>');const n=$('.nd');
  batChon($('.mu .che'),k=>{kieuLD=k;ve()});
  const lk=x=>x.lk?`<p class="lk">${x.lk.map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</p>`:'';
  const hop=(x,them='')=>`<div class="nut_ ${x.k}"><b>${x.t}</b>${x.nd?`<p>${x.nd}</p>`:''}${them}${lk(x)}${nguonNho(x.ng)}</div>`;
  function duong(){const d=[];let i=L.dau;while(i){const x=L.n[i];d.push(i);if(x.k==='hoi'){if(C[i]===undefined)break;i=x.ra[C[i]][1]}else i=x.tiep}return d}
  function buoc(cuon){const d=duong();
    n.innerHTML=boiCanh()+`<ol class="ld">${d.map((i,j)=>{const x=L.n[i],p=d[j-1],px=p&&L.n[p];
      const xh=x.ndTheo?.[p]?{...x,nd:x.ndTheo[p]}:x;
      return `<li data-i="${i}">${px?`<span class="noil">${px.k==='hoi'?`<i>${px.ra[C[p]][0]}</i>`:''}</span>`:''}${hop(xh,x.k==='hoi'?`<div class="chon">${x.ra.map(([t],q)=>`<button type="button" data-i="${i}" data-q="${q}" aria-pressed="${C[i]===q}">${t}</button>`).join('')}</div>`:'')}</li>`}).join('')}</ol>${Object.keys(C).length?'<p style="margin-top:1.3rem"><button type="button" class="nut nhe lai">Làm lại từ đầu</button></p>':''}`;
    if(cuon){const c=n.querySelector(`[data-i="${cuon}"]`)?.closest('li')?.nextElementSibling;if(c){c.tabIndex=-1;c.focus({preventScroll:true});c.scrollIntoView({block:'nearest',behavior:CUON()})}}}
  function toanbo(){const vao={};Object.values(L.n).forEach(x=>{(x.ra||[]).forEach(r=>vao[r[1]]=(vao[r[1]]||0)+1);if(x.tiep)vao[x.tiep]=(vao[x.tiep]||0)+1});
    const xong=new Set(),cho=[];const ten=i=>L.n[i].t;
    const re=(i,goc)=>{if(!goc&&vao[i]>1){if(!xong.has(i)&&!cho.includes(i))cho.push(i);return `<p class="tiepl">Đi tiếp: ${ten(i)}</p>`}
      xong.add(i);const x=L.n[i];return hop(x)+(x.ra?`<div class="nhanhs">${x.ra.map(([t,k])=>`<div class="nhanhl"><span class="noil"><i>${t}</i></span>${re(k)}</div>`).join('')}</div>`:x.tiep?`${vao[x.tiep]>1?'':'<span class="noil"></span>'}${re(x.tiep)}`:'')};
    const thu=Object.keys(L.n);let h=re(L.dau,true);while(cho.length){cho.sort((a,b)=>thu.indexOf(a)-thu.indexOf(b));const i=cho.shift();if(!xong.has(i))h+=`<span class="noil"></span>${re(i,true)}`}
    n.innerHTML=boiCanh()+`<div class="ld ca">${h}</div>`}
  n.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.classList.contains('lai')){Object.keys(C).forEach(k=>delete C[k]);buoc();scrollTo(0,0);return}
    const d=duong(),v=d.indexOf(b.dataset.i);d.slice(v+1).forEach(k=>delete C[k]);C[b.dataset.i]=+b.dataset.q;buoc(b.dataset.i)});
  /* tóm tắt chỉ đọc khi mở từ máy tính điểm gãy: lấy lại từ lựa chọn hiện tại, không điền hộ tình trạng liệt */
  function boiCanh(){if(id!=='gay'||!gayTu)return'';const G=DG[gayTu],c=chonDG[gayTu];
    if(!G)return'';const du=G.g.every((_,i)=>c[i]!==undefined),loi=loiDiem(gayTu,c);
    if(!du||loi)return`<div class="luu gd-boicanh"><b>Điểm ${G.t} đã thay đổi.</b><p>${loi||'Còn mục chưa chọn.'} Mở lại công cụ tính để cập nhật trước khi đi tiếp.</p><p><a href="#/diemgay/${gayTu}">Mở ${G.t}</a></p></div>`;
    const s=G.g.reduce((a,[,ds],i)=>a+ds[c[i]][1],0),kh=G.khac?.(c),[t]=kh||G.kq(s),vung=G.vungId==='c'?'C3–C7':'Ngực, thắt lưng',chonVung=C.a===undefined?null:L.n.a.ra[C.a];
    const tk=G.tkIndex,tkT=tk>=0?G.g[tk][1][c[tk]][0]:'';
    return`<div class="gd-boicanh" role="note"><b>Từ công cụ tính ${G.t}: ${s} điểm · ${t}</b><ul>${G.g.map(([q,ds],i)=>`<li>${q}: ${ds[c[i]][0]}</li>`).join('')}<li>Vùng: ${vung}${chonVung&&chonVung[1]!==G.vungId?` · <b>đang chọn ${chonVung[0]}, khác vùng của thang điểm</b>`:''}</li></ul><p class="phu">Chỉ đọc. Thần kinh theo thang điểm (${tkT}) không được tự chuyển thành “có liệt” hay “không liệt”. Câu hỏi về tình trạng liệt trong lưu đồ cần chọn sau khi khám.</p><p><a href="#/diemgay/${gayTu}">Sửa điểm ${G.t}</a></p></div>`}
  const ve=()=>kieuLD==='ca'?toanbo():buoc();ve();if(cuonLD){cuonLD=false;const c=$$('.ld>li',n).at(-1);c&&setTimeout(()=>c.scrollIntoView({block:'center'}),0)}}

/* ---------- điểm gãy ---------- */
const chonDG={tlics:[],aosis:[],slic:[],sins:[],of:[],viem:[]};let phanTramTruot=null;
function trangDiemgay(k){if(!DG[k]&&!DGX[k]&&k!=='meyerding')k='tlics';
  trangTron(mu('Công cụ tính',{lui:luiTinh,them:`<div class="che" role="group" aria-label="Thang điểm">${nutc([...Object.entries(DG),...Object.entries(DGX)].map(([a,b])=>[a,b.t]).concat([['meyerding','Meyerding']]),k)}</div>`})+'<div class="nd"></div>');
  batChon($('.mu .che'),x=>{k=x;history.replaceState(null,'','#/diemgay/'+x);ve()});
  const bar=el('<button type="button" class="tomtat"><b></b><span></span></button>');gim(bar);bar.addEventListener('click',()=>$('.ket').scrollIntoView({behavior:CUON(),block:'center'}));
  function ve(){if(DGX[k]||k==='meyerding')return veX();const G=DG[k],S_=chonDG[k];const n=el('<div class="nd"></div>');$('.nd').replaceWith(n);
    n.innerHTML=`<p class="phu">${G.v}.</p><p class="luu">${KHONGDG}</p>${G.g.map(([t,ds],i)=>`<h3>${t}</h3><div class="chon" data-g="${i}">${ds.map(([x,d],q)=>`<button type="button" data-q="${q}" aria-pressed="${S_[i]===q}">${x} <i>${d}</i></button>`).join('')}</div>`).join('')}<h2>Kết quả</h2><div class="ket"><span class="ais"></span><div><b class="mt"></b><p class="toi"></p></div></div><div class="chepg">${NUTCHEP}</div>${nguonNho(G.ng)}`;
    const td=thangCua(G);$('.ket',n).after(td);$$('.chon[data-g]',n).forEach(g=>g.classList.add('cham',$$('button',g).every(b=>b.textContent.length<24)?'cham2':'cham1'));
    const f=()=>{td.dat(null);const du=G.g.filter((_,i)=>S_[i]===undefined).length,A=$('.ais',n),M=$('.mt',n),P=$('.toi',n);$('.chepg',n).hidden=du>0;
      const loi=loiDiem(k,S_)
      if(loi){$('.chepg',n).hidden=true;$('.chepkq',n).onclick=null;A.textContent='!';M.textContent=loi;P.textContent='';bar.textContent='Dữ kiện mâu thuẫn · sửa trước khi tính';return}
      if(du){A.textContent='?';A.style.color='var(--phu)';M.textContent=`Còn ${du} mục chưa chọn`;P.innerHTML='';bar.innerHTML=`<b>Còn ${du} mục chưa chọn</b>`;return}
      const d=G.g.reduce((a,[,ds],i)=>a+ds[S_[i]][1],0),kh=G.khac&&G.khac(S_),[t,c]=kh||G.kq(d);td.dat(kh?null:d);A.textContent=kh&&c==='m'?'!':d;A.style.color=c==='c'?'var(--dung)':c==='x'?'var(--canh)':'';M.textContent=t;bar.innerHTML=`<b>${kh&&c==='m'?'':d+' điểm. '}${t}</b>`;
      const dich=G.den(d,S_),nh=dich.a0==='a1'?'Xem hướng xử trí cột sống dính khớp':dich.d1||dich.c1||(c==='m'&&!kh)?'Xem nhánh này trong lưu đồ':'Mở lưu đồ để cân nhắc tiếp';
      P.innerHTML=`<button type="button" class="link">${nh}</button>`;$('button',P).onclick=()=>{gayTu=k;moNhanh('gay',dich)};
      $('.chepkq',n).onclick=()=>xemTruoc([`${G.t} (${gioKham()}): ${d} điểm. ${t}.`,...G.g.map(([q,ds],i)=>`${q}: ${ds[S_[i]][0]}`)].join('\n'))};
    $$('.chon',n).forEach(g=>batChon(g,()=>{S_[+g.dataset.g]=$$('button',g).findIndex(b=>b.getAttribute('aria-pressed')==='true');f()}));f()}
  /* GD7: SINS, điểm OF (cùng kiểu máy tính trên), bảng tra Meyerding */
  function veX(){const n=el('<div class="nd"></div>');$('.nd').replaceWith(n);
    if(k==='meyerding'){n.innerHTML=`<p class="phu">Phần trăm thân đốt trên trượt ra trước so với thân đốt dưới, đo trên phim nghiêng tư thế đứng.</p><div class="gd-context"><label>Phần trăm trượt<input type="number" inputmode="decimal" min="0" max="200" step="1" class="gd-sel mey"></label></div><h2>Kết quả</h2><div class="ket"><span class="ais"></span><div><b class="mt"></b><p class="toi"></p></div></div>${bang(['Độ','Phần trăm trượt'],[['I','đến 25%'],['II','trên 25% đến 50%'],['III','trên 50% đến 75%'],['IV','trên 75% đến 100%'],['V (trượt hoàn toàn)','trên 100%']])}<p class="phu" style="margin-top:.4rem">Đúng ngưỡng thì thuộc độ thấp hơn: 25% là độ I, 50% là độ II, 75% là độ III (quy ước của app). Chưa có định nghĩa mất vững thống nhất.</p><p style="margin-top:.6rem"><a href="#/luudo/truot">Mở lưu đồ trượt đốt sống</a></p>${nguonNho(['msd','nass16'])}`;
      const i=$('.mey',n),f=()=>{const v=parseFloat(String(i.value).replace(',','.'));phanTramTruot=isFinite(v)?v:null;const g=phanTramTruot===null?null:meyerding(phanTramTruot);
        $('.ais',n).textContent=g||'?';$('.ais',n).style.color=g?'':'var(--phu)';$('.mt',n).textContent=g?(g==='V'?'Trượt hoàn toàn':'Độ '+g):'Nhập phần trăm trượt';$('.toi',n).textContent=g&&g!=='I'&&g!=='II'?'Từ độ III: trượt độ cao, hội chẩn phẫu thuật.':'';bar.innerHTML=`<b>${g?'Meyerding '+g:'Chưa nhập phần trăm'}</b>`};
      const h=hinhTruot({kq:false,khi:p=>{i.value=p;f()}});$('.gd-context',n).after(h);
      i.value=phanTramTruot??'';i.addEventListener('input',()=>{f();h.dat(phanTramTruot??0)});f();h.dat(phanTramTruot??0);return}
    const G=DGX[k],S_=chonDG[k];
    n.innerHTML=`<p class="phu">${G.v}.</p><p class="luu">${G.canh}</p>${G.g.map(([t,ds],i)=>`<h3>${t}</h3><div class="chon" data-g="${i}">${ds.map(([x,d],q)=>`<button type="button" data-q="${q}" aria-pressed="${S_[i]===q}">${x} <i>${d>0?'+'+d:d}</i></button>`).join('')}</div>`).join('')}<h2>Kết quả</h2><div class="ket"><span class="ais"></span><div><b class="mt"></b><p class="toi"></p></div></div><p style="margin-top:.6rem"><a href="${G.lk[1]}">${G.lk[0]}</a></p><div class="chepg">${NUTCHEP}</div>${nguonNho(G.ng)}`;
    const td=thangCua(G);$('.ket',n).after(td);$$('.chon[data-g]',n).forEach(g=>g.classList.add('cham',$$('button',g).every(b=>b.textContent.length<24)?'cham2':'cham1'));
    const f=()=>{td.dat(null);const du=G.g.filter((_,i)=>S_[i]===undefined).length,A=$('.ais',n),M=$('.mt',n),P=$('.toi',n);$('.chepg',n).hidden=du>0;
      if(du){A.textContent='?';A.style.color='var(--phu)';M.textContent=`Còn ${du} mục chưa chọn`;P.textContent='';bar.innerHTML=`<b>Còn ${du} mục chưa chọn</b>`;return}
      const d=G.g.reduce((a,[,ds],i)=>a+ds[S_[i]][1],0),[t,c]=G.kq(d),kh=G.khac?.(S_);td.dat(d);A.textContent=d;A.style.color=c==='c'?'var(--dung)':c==='x'?'var(--canh)':'';M.textContent=t;P.textContent=kh?kh[0]:'Dùng cùng đánh giá lâm sàng đầy đủ.';bar.innerHTML=`<b>${d} điểm. ${t}</b>`;
      if(kh?.[2]){td.dat(null);A.textContent='–';A.style.color='var(--phu)';M.textContent=kh[0];P.textContent='';bar.innerHTML='<b>Không áp dụng</b>'}
      $('.chepkq',n).onclick=()=>xemTruoc([kh?.[2]?`${G.t} (${gioKham()}): ${kh[0]}.`:`${G.t} (${gioKham()}): ${d} điểm. ${t}.${kh?' '+kh[0]+'.':''}`,...G.g.map(([q,ds],i)=>`${q}: ${ds[S_[i]][0]}`)].join('\n'))};
    $$('.chon',n).forEach(g=>batChon(g,()=>{S_[+g.dataset.g]=$$('button',g).findIndex(b=>b.getAttribute('aria-pressed')==='true');f()}));f()}
  ve()}


/* ---------- các thì mổ ---------- */
const thiMo={};
function trangMo(id){const M=MO.find(x=>x.id===id);if(!M)return trangPhuluc('mo');
  trangTron(mu(M.t,{lui:luiMo,them:`<p>${M.ng}</p>`})+`<div class="nd">${M.canh?`<div class="gap gd-mocanh" role="note"><b>${M.canh[0]}.</b>${M.canh.slice(1).map(x=>`<p>${x}</p>`).join('')}</div>`:''}<div class="thi"></div><h2>Tóm tắt</h2>${dongs(M.bang)}<h2>Nguồn</h2><p class="nguonn">${M.ngn.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</p></div>`);
  const N=M.thi.length,t=thuoc({n:N,nhom:M.thi.map((_,i)=>[i+1,1]),ten:'Thì mổ',len:'Thì trước',xuong:'Thì sau'}),n=$('.thi');gim(t);
  const ve=i=>{const [ten,m,c,h]=M.thi[i];thiMo[id]=i;t.dat(i,`${i+1}/${N}`,j=>j<i);t.querySelector('input').setAttribute('aria-valuetext',`${i+1}. ${ten}`);
    n.innerHTML=`<h2>${i+1}. ${ten}</h2>${c?`<p class="gap"><b>Coi chừng.</b> ${c}</p>`:''}<div class="hinh cachinh${h.length>1?' doi2':''}">${h.map(f=>f()).join('')}</div><p>${m}</p>${h.some(f=>/m-khe|m-nguy|m-cat/.test(f()))?'<p class="phu" style="margin-top:.5rem">Khoảng trống giữa hai van là đường vào. Vòng đỏ là chỗ dễ tổn thương. Viền đỏ đứt là phần đã cắt.</p>':''}`};
  t.khi=i=>{const y=$('.thi').getBoundingClientRect().top;ve(i);if(y<0)scrollTo(0,scrollY+y-8)};ve(thiMo[id]||0)}

/* ---------- điều hướng ---------- */
function di(){don&&don();don=null;SAN.khiSan=null;$('.tbao')?.remove();$$('dialog[open]').forEach(d=>d.close());document.body.classList.remove('cosan','gd-compact');const [,a='',b,c,k4]=(location.hash||'#/tim').split('/');
  $$('nav a').forEach(x=>x.dataset.k===(a==='muc'?'':['luudo','mo','thuoc','diemgay','cachdung','hoc'].includes(a)?'phuluc':a)?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
  document.title={tim:'Định khu',diem:'Thang điểm',benh:BENH[b]?.[0]||BAI[b]?.t||'Hội chứng và bệnh',phuluc:'Hướng dẫn',luudo:LD.find(x=>x.id===b)?.t,mo:MO.find(x=>x.id===b)?.t,diemgay:'Công cụ tính',cachdung:'Cách dùng',thuoc:b==='nb'?'Thông tin người bệnh':'Thuốc theo triệu chứng'}[a]||'Khám cột sống';scrollTo(0,0);
  if(a==='hoc'){
    document.title='Luyện tập · Ca mô phỏng';
    trangTron('<div class="nd p3"><h1>Đang mở khu luyện tập…</h1></div>');
    const host=$('.p3',app);
    const mount=()=>{if(host.isConnected)don=window.LuyenTap(host)};
    if(window.LuyenTap)mount();
    else{
      const script=document.createElement('script'),src=$('#p3-src').content.firstElementChild;
      script.src=src.src;script.integrity=src.integrity;
      script.onload=mount;
      script.onerror=()=>{host.innerHTML='<h1>Chưa tải được bài tập</h1><p><a href="#/tim">Về định khu</a></p>'};
      document.head.append(script)
    }
    return
  }
  a==='tim'?trangTim():a==='diem'?trangDiem(b):a==='benh'?trangBenh(b):a==='phuluc'?trangPhuluc(b):a==='luudo'?trangLuudo(b):a==='mo'?trangMo(b):a==='diemgay'?trangDiemgay(b):a==='thuoc'?trangThuoc(b):a==='cachdung'?CachDung.trang(b,c):trangMuc(b,c&&decodeURIComponent(c),k4)
  if(a==='tim'&&b==='khan'){
    history.replaceState(null,'','#/tim');
    const result=$('.examBar .tomtat');
    requestAnimationFrame(()=>{if(result?.isConnected)result.click()})
  }
  thanhCa(a);nutTraCuu();hienTab();HocTaiCho.mount(a);
  if(a==='tim'||a==='diem')KhamLai.gan($('.nd',app),a==='tim'?'tim':tabDiem);
  else KhamLai.capNhat();
  const live=$('.gim .tomtat')||$('.ket .mt',app);
  if(live){live.setAttribute('aria-live','polite');live.setAttribute('aria-atomic','true')} // tab đang chọn luôn nằm trong tầm nhìn
}
function hienTab(){const x=$('.mu .che [aria-pressed=true]');if(x)x.parentNode.scrollLeft=x.offsetLeft-x.parentNode.offsetWidth/2+x.offsetWidth/2}
/* Thanh ca: cảnh báo khẩn và nút Ca mới nằm ngoài vùng nội dung, nên không mất khi lưu đồ, điểm gãy hay thì mổ vẽ lại. */
function thanhCa(a){$$('.gd-ca').forEach(x=>x.remove());
  const al=a==='tim'?[]:canhBaoPhien(),coMoi=!!$('.moi',app);if(!al.length&&coMoi)return;
  const t=el('<div class="gd-ca"></div>');
  if(al.length)t.append(el(`<a class="gd-warn" href="#/tim/khan" role="alert"><span class="gd-wi" aria-hidden="true">!</span><span class="gd-wt"><b>Cần đánh giá khẩn</b><small>${[...new Set(al.map(x=>x.split(' · ')[0]))].join(' · ')}</small></span><span class="gd-wx">Xem ngay</span></a>`));
  if(!coMoi){const cho=$('.mu>div',app)||$('.san-dau',app),b=el(`<button type="button" class="san-nut moi moi-nho" aria-label="Ca mới">${icon('xoa')}<span>Ca mới</span></button>`);if(!cho)t.append(b);else if(cho.classList.contains('san-dau'))cho.append(b);else cho.prepend(b)}
  if(!t.childElementCount)return;
  const nd=$('.nd',app);nd?nd.before(t):app.prepend(t)}
/* không lưu dữ liệu ca: hỏi lại trước khi rời hoặc tải lại trang khi đã nhập */
const daNhapCa=()=>JSON.stringify(D)!==JSON.stringify(TRONG())||JSON.stringify(NB)!==JSON.stringify(NBTRONG())||JSON.stringify([nhanh,phieu])!==JSON.stringify([NHANHM(),PHIEUM()])||mj.some(v=>v!==null)||Object.values(chonLD).some(c=>Object.keys(c).length>0)||Object.values(chonDG).some(c=>Object.values(c).some(v=>v!==undefined&&v!==null))||DON.length>0||phanTramTruot!==null;
addEventListener('beforeunload',e=>{if(daNhapCa()||KhamLai.coLanTruoc()){e.preventDefault();e.returnValue='';}});
addEventListener('hashchange',di);di();
RONG.addEventListener('change',()=>{if(/^#\/diem/.test(location.hash)&&tabDiem==='day')di()}); // xoay máy: bảng đủ mới có hình hoặc bỏ hình
document.addEventListener('focusin',e=>{
  const cell=e.target;
  if(!cell.matches('main button,main input,main select,main a,main summary')||cell.closest('dialog,.san,.but,.mucluc'))return;
  requestAnimationFrame(()=>{
    if(!cell.isConnected||cell!==document.activeElement||document.querySelector('dialog[open]'))return;
    const r=cell.getBoundingClientRect(),v=window.visualViewport;
    let top=(v?.offsetTop||0)+5,bottom=top+(v?.height||innerHeight)-10;
    for(const panel of $$('.but,.mucluc,.gim,nav,.revert:not([hidden])')){
      const b=panel.getBoundingClientRect();
      if(!b.height||b.left>=r.right||b.right<=r.left)continue;
      if(panel.matches('.but,.mucluc')){if(b.top<=top)top=Math.max(top,b.bottom+5)}
      else bottom=Math.min(bottom,b.top-5)
    }
    if(r.bottom>bottom||r.top<top)scrollBy({top:r.top-(top+bottom-Math.min(r.height,bottom-top))/2,behavior:'instant'})
  })
});

/* Tra cứu nội bộ theo tiêu đề. Không đọc hoặc lưu dữ kiện ca. */
function bangNhanh(title){
  const d=el('<dialog class="gd-dialog shortcut"><header><h2></h2><button type="button">Đóng</button></header></dialog>');
  $('h2',d).textContent=title;d.setAttribute('aria-label',title);
  $('button',d).onclick=()=>d.close();
  d.onclose=()=>d.remove();document.body.append(d);return d
}
function nutTraCuu(){
  const head=$('.san-dau',app)||$('.mu>div',app);
  if(!head)return;
  const b=el('<button class="san-nut lookup" aria-label="Tra cứu nhanh" aria-haspopup="dialog"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><span>Tìm</span></button>');
  b.onclick=moTraCuu;
  if(head.matches('.san-dau'))head.insertBefore(b,$(':scope > .moi',head)||null);
  else head.prepend(b)
}
function moTraCuu(){
  const d=bangNhanh('Tra cứu nhanh');
  const inp=el('<input type="search" autofocus autocomplete="off" aria-label="Từ khóa tra cứu" placeholder="Đuôi ngựa, ASIA, TLICS…">');
  const list=el('<div class="hits"></div>');
  d.append(inp,list);
  const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
  const rows=[];
  function add(g,t,url,alias=''){rows.push({g,t,url,key:norm([g,t,url,alias].join(' '))})}
  // Liên kết chỉ mở lưu đồ. Từ khóa tìm kiếm không ghi vào ca.
  const khan=[
    ['luudo/duoingua','Bí tiểu, tê yên ngựa · xem dấu nghi đuôi ngựa',
      ['bí tiểu','tê yên ngựa','tê vùng yên ngựa','tê vùng kín','tê quanh hậu môn','tê tầng sinh môn','tiểu không tự chủ','tiểu khó','không tiểu được','rối loạn cơ thắt','đại tiện không tự chủ']],
    ['luudo/bandau','Chấn thương cột sống · xử trí ban đầu',['chấn thương','tai nạn','ngã cao','té ngã']],
    ['tim','Khó thở · mở Định khu để sàng lọc',['khó thở']]
  ];
  add('Khám','Định khu','tim');
  const cachDung=()=>{for(const [t,u,tu] of CachDung.chiMuc())add('Cách dùng',t,u,tu)};
  add('Thang điểm','ISNCSCI đầy đủ','diem/day','asia ais');
  add('Thang điểm','Khám nhanh','diem/nhanh');
  add('Thang điểm','JOA gốc 17 điểm (bệnh lý tủy cổ)','diem/joa','myelopathy đũa mjoa');
  for(const x of LD)add('Lưu đồ',x.t,'luudo/'+x.id,({ctco:'nexus ccr',duoingua:'ces'})[x.id]);
  for(const [k,x] of Object.entries({...DG,...DGX}))add('Thang điểm',x.t,'diemgay/'+k,x.v);
  add('Phân độ','Meyerding','diemgay/meyerding');
  for(const k of THUTUTC)add('Thuốc',NHOMTC[k].t,'thuoc/'+k);
  add('Thuốc','Thông tin người bệnh','thuoc/nb');
  for(const [k,x] of Object.entries({...BENH,...BAI}))add('Hội chứng và bệnh',x.t||x[0],'benh/'+k);
  for(const x of MO)add('Phẫu thuật',x.t,'mo/'+x.id);
  KhamLai.traCuu(add);
  cachDung();
  inp.oninput=()=>{
    const query=norm(inp.value).replace(/[^a-z0-9]+/g,' ').trim(),words=query.split(' ');
    list.replaceChildren();list.scrollTop=0;
    const uuTien=khan.filter(([,,ds])=>ds.some(t=>(' '+query+' ').includes(' '+norm(t)+' ')))
      .map(([url,t])=>({url,t,g:'Sàng lọc khẩn'}));
    for(const x of [...uuTien,...rows]){
      if(x.key&&(!words.every(w=>x.key.includes(w))||uuTien.some(y=>y.url===x.url)))continue;
      const a=el('<a><small></small><strong></strong></a>');
      a.href='#/'+x.url;$('small',a).textContent=x.g;$('strong',a).textContent=x.t;
      a.onclick=()=>{d.close();if(a.hash===location.hash)scrollTo(0,0)};
      list.append(a)
    }
    HocTaiCho.search(list,words,norm);
    if(!list.childElementCount)list.textContent='Không tìm thấy. Thử từ ngắn hơn hoặc bỏ dấu.'
  };
  inp.onkeydown=e=>{if(e.isComposing)return;if(e.key==='Escape'){e.preventDefault();d.close();return}if(e.key==='Enter')$('button,a',list)?.click()};
  inp.oninput();d.showModal()
}
