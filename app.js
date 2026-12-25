const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app');
const thuong=s=>s.charAt(0).toLowerCase()+s.slice(1);
const doan=(ds,cur,ten,cl='')=>`<div class="doan ${cl}" role="group" aria-label="${ten}">${ds.map(([k,t])=>`<button type="button" data-k="${k}" aria-pressed="${k===cur}">${t}</button>`).join('')}</div>`;
const chon=(ds,cur,ten)=>`<div class="chon" role="group" aria-label="${ten}">${ds.map(([k,t])=>`<button type="button" data-k="${k}" aria-pressed="${k===cur}">${t}</button>`).join('')}</div>`;
const batChon=(g,f)=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b));f(b.dataset.k)});
const bang=(dau,ds)=>`<div class="cuon"><table>${dau?`<thead><tr>${dau.map(x=>x?`<th scope="col">${x}</th>`:'<td></td>').join('')}</tr></thead>`:''}<tbody>${ds.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const vach=r=>r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%');
const tt=(c,t)=>`<span class="tt ${c}">${t}</span>`;
const QUY='<p class="quy"><span><i></i>Bệnh nhân làm hoặc phản ứng</span><span><i class="c"></i>Người khám làm</span></p>';

const goc=s=>s.replace(/[!?]/,''); // ! là rễ chính thứ hai, ? là cơ chỉ yếu ít khi hỏng một rễ
const maPX=x=>x[1].replace(/–[CL]/,'–');
const S={che:'tuy',tuy:vt('C6'),re:vt('L5'),duoi:3,kieu:'ht',ais:'',ben:'R',lop:'da',mo:null,vtd:'be'};
let don=null; // dọn thanh cố định khi đổi trang
/* thông báo ngắn ở đáy màn hình, có thể kèm nút hoàn tác */
let tbHen=null;
function thongBao(t,nut,f){$('.tbao')?.remove();clearTimeout(tbHen);const n=el(`<div class="tbao" role="status"><span>${t}</span>${nut?`<button type="button">${nut}</button>`:''}</div>`);document.body.append(n);
  const dong=()=>n.remove();tbHen=setTimeout(dong,nut?10000:3500);if(nut)$('button',n).addEventListener('click',()=>{dong();f()})}
async function chep(t){let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch{const o=document.createElement('textarea');o.value=t;o.readOnly=true;o.style.cssText='position:fixed;top:0;opacity:0';document.body.append(o);o.select();try{ok=document.execCommand('copy')}catch{}o.remove()}
  thongBao(ok?'Đã chép. Mở hồ sơ rồi dán vào.':'Trình duyệt không cho chép. Bấm giữ phần kết quả để chọn chữ.')}
const NUTCHEP='<p style="margin-top:.8rem"><button type="button" class="nut chepkq">Chép kết quả để dán vào hồ sơ</button></p>';
const gioKham=()=>new Date().toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit',year:'numeric'});
const boThe=h=>h.replace(/<br>/g,' ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
/* gộp khoanh liền nhau: C6–D12, S1 */
const khoangKhoanh=ds=>{const v=[...new Set(ds.map(vt))].sort((x,y)=>x-y),r=[];for(const i of v){const c=r.at(-1);c&&c[1]===i-1?c[1]=i:r.push([i,i])}return r.map(([x,y])=>x===y?hien(MUC[x]):y===x+1?`${hien(MUC[x])}, ${hien(MUC[y])}`:`${hien(MUC[x])}–${hien(MUC[y])}`.replace('S4–5','S5')).join(', ')};
const CHONBEN=[['R','Bên phải'],['L','Bên trái']];
const thanhCo=h=>{const n=el(h);document.body.append(n);return n};

/* ---------- hàng cơ, phản xạ bấm mở hình ---------- */
function hangKham(ma,ten,ph,k,noidung){return `<li><button type="button" class="mo" aria-expanded="false" data-mo="${k}"><span class="ma">${ma}</span><span>${ten}</span>${ph||'<span></span>'}</button><div class="trong" hidden data-nd="${noidung}"></div></li>`}
function ndKham(nd){const [l,k]=nd.split(':');
  if(l==='co'){const [,co,cach,h]=KHAMCO[k]||KHAMTHEM[k];return `${CANH[h]()}${QUY}<p class="kq"><b>${co}.</b> ${cach}</p>`}
  const [,ch,cach,h]=KHAMPX[k];return `${CANH[h]()}<p class="kq"><b>${ch}.</b> ${cach}</p>`}
function moHang(goc){goc.addEventListener('click',e=>{const b=e.target.closest('button.mo');if(!b)return;const t=b.nextElementSibling,m=t.hidden;
  if(m&&!t.firstChild)t.innerHTML=ndKham(t.dataset.nd);t.hidden=!m;b.setAttribute('aria-expanded',m);if(goc.dataset.nho)S.mo=m?b.dataset.mo:null})}
const moLai=goc=>{if(!S.mo)return;const b=$(`button.mo[data-mo="${S.mo}"]`,goc);if(b){const t=b.nextElementSibling;t.innerHTML=ndKham(t.dataset.nd);t.hidden=false;b.setAttribute('aria-expanded',true)}};

/* ---------- khối cơ chế dùng chung ---------- */
function khoiCoChe(k){
  const T=TYPE[k],loai=KIEU[k].cc;let t=.7;
  const n=el(`<div class="hinh"><h3>Cơ chế</h3><div class="b"></div><div class="a co2"></div><label class="keot">${T.keo}<input type="range" min="0" max="100" value="70"></label><p>${T.cc}${k==='bs'?` Hình vẽ tổn thương bên ${TENBEN[S.ben]}.`:''} <span class="phu">Hình vẽ ở cột sống cổ.</span></p>
  <h3>Vì sao mất như vậy</h3>${duongTruyen(k,S.ben)}<p class="chugiai"><span><i style="background:#b23a2c"></i>Vận động</span><span><i style="background:#2b63ad"></i>Cảm giác sâu</span><span><i style="background:#b58100"></i>Đau, nhiệt</span></p><p class="kq">${T.vi}</p><p class="kq phu">${T.tl}</p></div>`);
  const m=matCat();$('.b',n).append(m);const v=()=>{$('.a',n).innerHTML=veCoChe(loai,t,S.ben);m.dat(k,t,S.ben)};
  const r=$('input',n);vach(r);r.addEventListener('input',()=>{t=r.value/100;vach(r);v()});v();return n}

/* ================= Trang 1: thanh trượt mức ================= */
const CHE=[['tuy','Tủy'],['re','Rễ'],['duoi','Đuôi ngựa']];
const DIADUOI=['L1–L2','L2–L3','L3–L4','L4–L5','L5–S1'];
const VITRIDIA={C3:null,C4:['C',0],C5:['C',1],C6:['C',2],C7:['C',3],C8:['C',4],L1:['L',-1],L2:['L',0],L3:['L',1],L4:['L',2],L5:['L',3],S1:['L',4]};
function trangMuc(a,b,c){
  if(CHE.some(x=>x[0]===a)){S.che=a;if(b&&a!=='duoi'&&vt(b)>=0)S[a]=vt(b);
    // mở từ Chấm điểm hoặc Tìm mức thì kèm kiểu: ht, tt, tr, sa, bsR, bsL, khtB, khtC, khtD
    if(a==='tuy'&&c){const m=/^(ht|tt|tr|sa|bs|kht)([RLBCD])?$/.exec(c);if(m){S.kieu=m[1];if(m[1]==='bs'&&m[2])S.ben=m[2];if(m[1]==='kht')S.ais=m[2]||'C'}}
    if(a==='re'&&(c==='R'||c==='L'))S.ben=c}
  document.body.classList.add('cokeo');
  app.innerHTML=`<h1 class="an">Khám thần kinh cột sống</h1>${doan(CHE,S.che,'Loại tổn thương')}<div class="kieu"></div><div class="venguoi"></div><div class="hang khongxuong"><p class="chugiai"></p>${doan([['da','Vùng da'],['co','Cơ']],S.lop,'Lớp hiển thị','nho')}</div><div class="nd"></div>`;
  const ng=hinhNguoi();$('.venguoi').append(ng);ng.classList.toggle('xemco',S.lop==='co');
  const keo=thanhCo(`<div class="keo"><output></output><button type="button" class="buoc" data-d="-1" aria-label="Lên một mức">−</button><div class="r"><input type="range" aria-label="Mức tổn thương"><div class="vachm" aria-hidden="true"></div></div><button type="button" class="buoc" data-d="1" aria-label="Xuống một mức">+</button></div>`);
  const r=$('input',keo);don=()=>{keo.remove();document.body.classList.remove('cokeo')};
  const datKeo=()=>{const d=S.che==='duoi';r.min=0;r.max=d?4:MUC.length-1;r.value=S[S.che];
    $('.vachm',keo).innerHTML=d?DIADUOI.map(x=>`<span style="flex:1">${x.replace('–L','–')}</span>`).join(''):[['C',7],['D',12],['L',5],['S',4]].map(([t,n])=>`<span style="flex:${n}">${t}</span>`).join('')};
  const doi=i=>{S[S.che]=Math.max(+r.min,Math.min(+r.max,i));r.value=S[S.che];ve()};
  r.addEventListener('input',()=>doi(+r.value));keo.addEventListener('click',e=>{const x=e.target.closest('.buoc');if(x)doi(S[S.che]+ +x.dataset.d)});
  const [gChe,gLop]=[$('.doan',app),$('.doan.nho',app)];
  batChon(gChe,k=>{S.che=k;S.mo=null;datKeo();ve(true)});batChon(gLop,k=>{S.lop=k;ng.classList.toggle('xemco',k==='co');ve()});
  const nd=$('.nd');nd.dataset.nho=1;moHang(nd);
  nd.addEventListener('click',e=>{const x=e.target.closest('.dk');if(x){const d=DSDOT[+x.dataset.j];if(DOTRA[d])S.tuy=vt(DOTRA[d]);else{S.che='duoi';S.duoi=Math.max(0,+d[1]-1);$$('button',gChe).forEach(y=>y.setAttribute('aria-pressed',y.dataset.k==='duoi'));datKeo()}r.value=S[S.che];ve(true)}});
  // chạm vào hình người để nhảy tới mức đó
  ng.classList.add('bam');ng.addEventListener('click',e=>{const p=e.target.closest('.da [data-k]');if(!p||S.che==='duoi')return;doi(vt(p.dataset.k))});
  let dangKieu=null,khung=null;
  function ve(lai){vach(r);if(lai){khung=null}
    if(S.che==='tuy')veTuy();else if(S.che==='re')veRe();else veDuoi();
    document.title={tuy:`Tủy ${hien(MUC[S.tuy])}`,re:`Rễ ${hien(MUC[S.re])}`,duoi:'Đuôi ngựa'}[S.che]+' – Khám cột sống'}
  const chuGiai=ds=>$('.chugiai').innerHTML=ds.map(([c,t])=>`<span><i class="i-${c}"></i>${t}</span>`).join('');
  const nhan=(t,dai)=>{const o=$('output',keo);o.textContent=t;o.className=dai?'dai':''};

  function veTuy(){
    const i=S.tuy,k=MUC[i],K=S.kieu,T=TYPE[K];nhan(hien(k));
    if(khung!=='tuy'){khung='tuy';$('.kieu').innerHTML=doan(Object.entries(KIEU).map(([a,b])=>[a,b.t]),K,'Kiểu tổn thương tủy','khit');$('.kieu').style.marginTop='.45rem';
      batChon($('.kieu .doan'),x=>{S.kieu=x;ve()});$('.kieu').append(el('<div class="chonben"></div>'));nd.innerHTML='<p class="chinhd"></p><div class="ghi"></div><div class="hinh doi1"></div><div class="cc"></div><div class="kham"></div>';dangKieu=null}
    const cb=$('.kieu .chonben');if(K==='bs'){if(!cb.firstChild){cb.innerHTML=doan(CHONBEN,S.ben,'Bên tổn thương');batChon($('.doan',cb),x=>{S.ben=x;dangKieu=null;ve()})}}else cb.innerHTML='';
    const D2=vt('D2'),B=S.ben,tenB=TENBEN[B],tenO=TENBEN[B==='R'?'L':'R'];
    // đốt D12–L1: rễ thắt lưng cùng đi xuống ngang chỗ gãy nên cũng bị ép
    const epRe=i>=vt('L5')&&K!=='sa',quaRe=j=>epRe&&j>=vt('L1')&&j<i;
    toDa(ng,(q,b)=>{const j=vt(q);if(j<i)return quaRe(j)?'nhe':'';
      if(K==='ht')return j===i?'chon1':'mat';if(K==='kht')return j===i?'giam':'nhe';
      if(K==='tt')return j<=Math.max(D2,i+2)?'dn':'nhe';
      if(K==='bs')return b===B?(j===i?'mat':'sau'):j>=i+2?'dn':'';
      return K==='tr'?'dn':'sau'});
    toCo(ng,(rs,b)=>{const j=vt(goc(rs[0]));if(j<i)return quaRe(j)&&j>=vt('L2')?'giam':'';if(K==='sa')return'';if(K==='tt')return j<=vt('D1')?'mat':'giam';if(K==='bs')return b===B?'mat':'';if(K==='kht')return S.ais==='B'?'mat':'giam';return'mat'});
    diemThu(ng,S.lop==='da'?[[k,K==='bs'?B:'R',hien(k)]]:[]);
    if(S.lop==='co')chuGiai(K==='sa'?[['than','Sức cơ còn']]:K==='tt'?[['mat','Yếu nặng'],['giam','Yếu nhẹ hơn']]:K==='kht'&&S.ais!=='B'?[['giam','Yếu'],['than','Còn']]:[['mat','Liệt'],...(epRe?[['giam','Có thể yếu do ép rễ']]:[]),['than','Còn']]);
    else chuGiai({kht:[['giam','Mức bắt đầu giảm'],['nhe','Còn một phần']],ht:[['chon1','Mức bắt đầu mất'],['mat','Mất hết'],...(epRe?[['nhe','Có thể giảm do ép rễ']]:[])],tt:[['dn','Mất đau, nhiệt'],['nhe','Giảm ít']],bs:[['mat','Mất hết tại mức'],['sau','Mất sâu'],['dn','Mất đau, nhiệt']],tr:[['dn','Mất đau, nhiệt. Sâu còn']],sa:[['sau','Mất sâu. Đau nhiệt còn']]}[K]);
    $('.chinhd').innerHTML=`<b>${T.ten}${K==='bs'?` bên ${tenB}`:''}, từ đoạn ${hien(k)}</b>Ngang thân đốt ${DOT[k]}. Cảm giác bắt đầu đổi ở ${TENDA[k]}. Ghi hồ sơ mức thần kinh ${i?hien(MUC[i-1]):'C1'}, là đoạn cuối cùng còn bình thường.`;
    $('.ghi').innerHTML=K==='tt'&&i>vt('D1')?'<p class="luu">Tủy trung tâm gần như chỉ gặp ở cổ. Ở ngực thì nghĩ rỗng tủy hoặc u trong tủy.</p>':K==='ht'&&i<=vt('C5')?'<p class="gap"><b>Nguy cơ suy hô hấp.</b> Đếm nhịp thở, xem thở bụng, chuẩn bị đường thở.</p>':'';
    if(epRe)$('.ghi').innerHTML+=`<p class="luu"><b>Gãy D12–L2: chân thường cũng yếu.</b> Các rễ thắt lưng cùng đi xuống ngay cạnh nón tủy nên bị ép cùng lúc. Yếu và tê hay lệch một bên, phản xạ gối, gót giảm. Hỏng riêng nón tủy, chân bình thường, là hiếm: 8 trên 1.323 ca gãy ngực – thắt lưng được mổ, cả 8 đều gãy L1. <a href="#/muc/duoi">Xem các rễ đuôi ngựa</a></p>`;
    veDoi(i);
    if(K==='kht'){if(dangKieu!==K){dangKieu=K;$('.cc').innerHTML=`<div class="hinh"><h3>Chưa rõ kiểu tổn thương</h3><p>AIS ${S.ais} là không hoàn toàn: dưới mức vẫn còn ${S.ais==='B'?'cảm giác, chưa có vận động':'cảm giác và vận động một phần'}. Chọn kiểu gần nhất ở trên để xem mặt cắt và cơ chế:</p><ul class="ds"><li>Tay yếu hơn chân: trung tâm</li><li>Yếu một bên, mất đau nhiệt bên kia: nửa tủy</li><li>Mất đau nhiệt, còn cảm giác sâu: trước</li><li>Chỉ mất cảm giác sâu: sau</li></ul></div>`}}
    else if(dangKieu!==K){dangKieu=K;const c=$('.cc');c.innerHTML='<h2>Mặt cắt tủy và cơ chế</h2>';c.append(el(`<div class="hinh">${bang(['','Dưới mức tổn thương'],[['Vận động',T.vd],['Cảm giác sâu',T.s],['Đau, nhiệt',T.d]])}</div>`),khoiCoChe(K))}
    // bảng khám
    const st=q=>{const j=vt(q);if(quaRe(j))return tt('x','Có thể yếu do ép rễ');if(j<i||K==='sa')return tt('c','Còn');if(K==='kht')return S.ais==='B'?tt('m','Liệt'):tt('x','Yếu');if(K==='tt')return tt(j<=vt('D1')?'m':'x',j<=vt('D1')?'Yếu nặng':'Yếu nhẹ');if(K==='bs')return tt('m',`Liệt bên ${tenB}`);return tt('m',j===i?'Yếu hoặc liệt':'Liệt')};
    const pxs=(kx,q)=>{const lo=vt(q),hi={nd:vt('C6'),tq:vt('C6'),td:vt('C7'),goi:vt('L4'),got:vt('S1')}[kx];if(hi<i)return epRe&&lo>=vt('L1')?tt('x','Có thể giảm do ép rễ'):tt('c','Bình thường');if(K==='sa')return tt('x','Có thể giảm');const tai=lo<=i&&i<=hi;if(K==='bs')return '<span class="haid">'+tt(tai?'m':'x',`${tenB==='phải'?'Phải':'Trái'}: ${tai?'giảm hoặc mất':'mất, sau tăng'}`)+`<br>${tt('c',`${tenO==='phải'?'Phải':'Trái'}: bình thường`)}</span>`;return tai?tt('m','Giảm hoặc mất'):tt('x','Mất, sau tăng')};
    const hh=HOHAP(i),tm=TIM(i),bq=BANGQUANG(i);
    const nhe=K==='sa'?'Thường không ảnh hưởng.':K==='tt'||K==='bs'?'Tổn thương không hoàn toàn nên thường nhẹ hơn mô tả dưới đây.':'';
    $('.kham').innerHTML=`<h2>Khám gì ở mức này</h2><div class="hinh"><h3>Sức cơ</h3><p class="phu">Bấm vào từng cơ để xem cách khám.</p><ul class="bac">${COCHINH.map(q=>hangKham(q,KHAMCO[q][0],st(q),'c'+q,'co:'+q)).join('')}</ul></div>
    <div class="hinh"><h3>Phản xạ</h3><p class="phu">Dưới mức: mất trong lúc sốc tủy, sau vài ngày đến vài tuần thì tăng.</p><ul class="bac">${Object.entries(KHAMPX).map(([q,x])=>hangKham(maPX(x),x[0],pxs(q,x[4]),'p'+q,'px:'+q)).join('')}</ul></div>
    <div class="hinh"><h3>Hô hấp, tuần hoàn, bàng quang</h3>${nhe?`<p class="phu">${nhe}</p>`:''}${bang(null,[['Hô hấp',`${tt(hh[2],hh[0])}<br>${hh[1]}`],['Tuần hoàn',`${tt(tm[2],tm[0])}<br>${tm[1]}`],['Bàng quang',`${tt(bq[2],bq[0])}<br>${bq[1]}`]])}</div>`;
    moLai(nd)}

  function veDoi(i){const n=$('.doi1'),k=MUC[i],ds=DOT[k].split('–'),j0=DSDOT.indexOf(ds[0]),j1=DSDOT.indexOf(ds.at(-1)),y=j=>12+j*11.2,ym=(y(j0)+y(j1))/2;
    n.innerHTML=`<h3>Đốt sống nào, đoạn tủy nào</h3><div class="doi"><svg viewBox="0 0 190 292" role="img" aria-label="Cột sống bên trái, tủy sống bên phải">
    ${DSDOT.map((v,j)=>`<rect class="dk${j>=j0&&j<=j1?' dang':''}" data-j="${j}" x="${62-(j<7?11:j<19?13:16)}" y="${tron1(y(j)-4.4)}" width="${j<7?22:j<19?26:32}" height="8.8" rx="2"/><text class="nho" x="22" y="${tron1(y(j)+3)}">${v}</text>`).join('')}
    <path class="v-tuyd" d="M122 6V${y(17)}Q124 ${y(19)} 130 ${y(20)} 136 ${y(19)} 138 ${y(17)}V6Z"/><path class="v-re" d="M127 ${y(19.4)}Q120 ${y(22)} 118 284M130 ${y(20)}V286M133 ${y(19.4)}Q140 ${y(22)} 142 284"/><path class="noi" d="M80 ${ym}H146"/><text class="doant" x="150" y="${ym+4}">${hien(k)}</text></svg>
    <div><p>Đoạn tủy <b>${hien(k)}</b> nằm ngang thân đốt <b>${DOT[k]}</b>.</p><p class="phu" style="margin-top:.6rem">Bấm vào đốt gãy trên hình để xem đoạn tủy bị ảnh hưởng.</p><p class="phu" style="margin-top:.6rem">Từ đốt ra đoạn tủy: cổ cộng 1, D1–D6 cộng 2, D7–D9 cộng 3. D10 ngang L1–L2, D11 ngang L3–L4, D12–L1 ngang tủy cùng.</p></div></div>`}

  function veRe(){
    const i=S.re,k=MUC[i],R=RE[k];nhan(hien(k));const B=S.ben;if(khung!=='re'){$('.kieu').innerHTML=doan(CHONBEN,B,'Bên bị');$('.kieu').style.marginTop='.45rem';batChon($('.kieu .doan'),x=>{S.ben=x;ve()})}khung='re';
    toDa(ng,(q,b)=>q===k&&b===B?'mat':'');toCo(ng,(rs,b)=>b!==B?'':rs[0]===k||rs.includes(k+'!')?'mat':rs.map(goc).includes(k)?'giam':'');
    diemThu(ng,S.lop==='da'?[[k,B,hien(k)]]:[]);
    chuGiai(S.lop==='da'?[['mat','Vùng đau và tê']]:[['mat','Cơ yếu nhiều'],['giam','Yếu ít']]);
    const v=VITRIDIA[k],L=v&&v[0]==='L';if(!v||(k==='S1'&&S.vtd==='lo'))S.vtd='be';if(k==='L1'&&S.vtd==='gi')S.vtd='be';
    nd.innerHTML=`<p class="chinhd"><b>Rễ ${hien(k)} bên ${TENBEN[B]}</b>${R.dau}.</p>${i>=vt('S2')?'<p class="gap"><b>Đau hoặc tê cả hai bên, kèm bí tiểu:</b> xử trí như hội chứng đuôi ngựa cho tới khi loại trừ được.</p>':''}
    <div class="hinh">${bang(null,[['Thử cảm giác',TENDA[k].charAt(0).toUpperCase()+TENDA[k].slice(1)],['Cơ yếu',R.yeu],['Phản xạ',R.px],...(R.dia?[['Đĩa hay gây',R.dia]]:[])])}
    ${R.co?`<ul class="bac" style="border-top:1px solid var(--ke)">${R.co.map(q=>{const x=KHAMCO[q]||KHAMTHEM[q];return hangKham(KHAMCO[q]?q:x[1].match(/\((..)/)[1],x[0],'<span class="phu">Cách khám</span>','r'+q,'co:'+q)}).join('')}</ul>`:''}</div>
    ${v?'<h2>Đĩa nào ép rễ này</h2><div class="hinh dr"></div>':''}
    <h2>Dễ nhầm với</h2><div class="hinh"><ul class="ds">${R.nham.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
    moLai(nd);if(!v)return;
    const veDr=()=>{const lo=L&&S.vtd==='lo';const ix=lo?v[1]+1:v[1];const o=diaRe(v[0],ix,S.vtd,B);
      const cc=S.vtd==='gi'?(L?`Khối lớn ở giữa ép cả bao màng cứng: nguy cơ hội chứng đuôi ngựa.`:`Khối ở giữa ép thẳng vào tủy, không phải rễ: tìm Hoffmann, Babinski.`):L?(S.vtd==='be'?`Hay gặp nhất. Dây chằng dọc sau yếu nhất ở hai bên nên nhân đĩa lọt ra đó. Rễ ${k} đang đi xuống ngang qua đĩa ${o.dia} thì bị ép.`:`Ít gặp. Khối thoát vị nằm ngoài lỗ liên hợp, ép rễ ${k} vừa chui ra ở ngay tầng ${o.dia}. Thường đau rát dữ vì ép vào hạch rễ sau.`):`Rễ cổ đi ngang ra ngoài nên thoát vị sau bên hay hẹp lỗ liên hợp ở ${o.dia} đều ép rễ ${k}.`;
      const ds=[['be','Sau bên'],['lo','Ngoài lỗ liên hợp'],['gi','Chính giữa']].filter(([q])=>!(k==='S1'&&q==='lo')&&!(k==='L1'&&q==='gi')).map(([q,t])=>[q,!L&&q==='lo'?'Lỗ liên hợp':t]);
      const d=$('.dr');d.innerHTML=`${chon(ds,S.vtd,'Vị trí thoát vị')}${o.svg}<p><b>Đĩa ${o.dia}.</b> ${cc}</p><p class="phu" style="margin-top:.4rem">Nhìn từ phía sau, đã bỏ cung sau, nên bên phải người bệnh nằm bên phải hình. Khối xanh là nhân đĩa thoát vị.</p>`;batChon($('.chon',d),x=>{S.vtd=x;veDr()})};veDr()}

  function veDuoi(){
    const d=S.duoi,t=DIADUOI[d],dau=vt(d===4?'S1':'L'+(d+2));nhan(t,true);$('.kieu').innerHTML='';$('.kieu').style.marginTop='0';khung='duoi';
    const S3=vt('S3');toDa(ng,q=>{const j=vt(q);return j<dau?'':j>=S3?'chon1':'mat'});toCo(ng,rs=>{const j=vt(goc(rs[0]));return j<vt('L2')?'':j>=dau?'mat':rs.some(x=>vt(goc(x))>=dau)?'giam':''});
    diemThu(ng,[]);chuGiai(S.lop==='da'?[['chon1','Vùng yên ngựa'],['mat','Tê theo rễ']]:[['mat','Yếu nhiều'],['giam','Yếu ít']]);
    const mat=MUC.slice(dau).map(hien);
    nd.innerHTML=`<p class="chinhd"><b>Ép đuôi ngựa ở tầng ${t}</b>Các rễ từ ${mat[0]} tới S5 đều đi qua đây. Rễ phía trên đã ra khỏi ống sống nên không bị.</p>
    <p class="gap"><b>Nghi là chụp cộng hưởng từ cấp cứu và gọi phẫu thuật cột sống ngay.</b> Đừng chờ đủ triệu chứng: đã bí tiểu mới mổ thì khó hồi phục hơn.</p>
    <div class="hinh"><h3>Hỏi và khám</h3><ul class="ds"><li>Khó tiểu, mất cảm giác buồn tiểu, bí tiểu không đau</li><li>Tê khi lau hậu môn, tê sinh dục, rối loạn cương</li><li>Đau thần kinh tọa cả hai chân</li><li>Mất phản xạ gót hai bên</li><li>Hậu môn nhão, mất co thắt chủ động</li></ul><p class="phu" style="margin-top:.5rem">Nước tiểu tồn lưu sau khi tiểu dưới 200 ml làm giảm khả năng nhưng không loại trừ.</p></div>
    <h2>Cơ chế</h2><div class="hinh cd"></div>
    <h2>Cơ bị ảnh hưởng</h2><div class="hinh"><ul class="bac">${COCHINH.slice(5).map(q=>hangKham(q,KHAMCO[q][0],vt(q)>=dau?tt('m','Yếu'):q==='L4'&&dau===vt('L5')?tt('x','Yếu ít'):tt('c','Còn'),'c'+q,'co:'+q)).join('')}</ul></div>
    <h2>Nón tủy hay đuôi ngựa</h2><div class="hinh">${bangNon()}</div>`;
    moLai(nd);khoiDuoi($('.cd'))}
  datKeo();ve(true)}
const bangNon=()=>bang(['','Nón tủy','Đuôi ngựa'],[['Tầng đốt','D12–L2','Từ L2 trở xuống'],['Khởi phát','Nhanh, hai bên','Từ từ, hay lệch một bên'],['Đau rễ','Ít','<b>Nhiều</b>, lan xuống chân'],['Yếu chân','Nhẹ, đối xứng','Rõ, <b>không đối xứng</b>, teo cơ'],['Phản xạ','Gót mất, gối còn. Có thể có Babinski','Giảm hoặc mất, không có Babinski'],['Cảm giác','Yên ngựa, hai bên đều nhau','Yên ngựa, có thể lệch bên'],['Cơ tròn','Rối loạn <b>sớm</b>','Thường muộn hơn']]);
let mucDuoi=70;
function khoiDuoi(n){n.innerHTML=`<div class="a"></div><label class="keot">Kéo để khối thoát vị to lên<input type="range" min="0" max="100" value="${mucDuoi}"></label><p class="kq"></p>`;const r=$('input',n);
  const v=()=>{mucDuoi=+r.value;const t=mucDuoi/100;vach(r);$('.a',n).innerHTML=catDuoi(t);$('.kq',n).innerHTML=t<=.3?'<b>Lồi nhẹ.</b> Chưa ép rễ, có thể chỉ đau lưng.':t<=.6?'<b>Ép các rễ ở phía trước và hai bên (L5, S1).</b> Đau thần kinh tọa, có thể cả hai chân. Chưa rối loạn tiểu.':'<b>Ép tới các rễ cùng S2–S4 ở giữa, phía sau.</b> Tê yên ngựa, bí tiểu, hậu môn nhão. Các rễ này điều khiển bàng quang và cơ thắt.'};
  r.addEventListener('input',v);v()}

/* ================= Trang 2: tìm mức từ dấu hiệu ================= */
const TRONG=()=>({da:{R:[],L:[]},dn:{R:[],L:[]},sau:{R:{},L:{}},co:{R:{},L:{}},px:{R:{},L:{}},tuy:[],tron:[]});
let D=TRONG(),cachCham='mot',loaiCG='da',khoanhKeo=vt('D4');
const TENSAU={tay:'Ngón tay',chan:'Ngón chân cái'};
const TENTUY={hoffmann:'Hoffmann',babinski:'Babinski',clonus:'Rung giật bàn chân',dang:'Đi loạng choạng, tay vụng'},TENTRON={bi:'Bí tiểu hoặc tiểu không kiểm soát',yen:'Tê yên ngựa',hm:'Hậu môn nhão'};
/* vòng bấm của từng loại ô. bt là đã thử, bình thường */
const VONG={co:['yeu','bt'],px:['giam','tang','bt'],sau:['mat','bt']},CHUO={yeu:'Yếu',giam:'Giảm',tang:'Tăng',mat:'Mất',bt:'Bình thường'};
const mucTuy=x=>{const dot=k=>`Đoạn ${hien(k)} nằm ngang thân đốt ${DOT[k]}.`,tl=thuong(x.vi.join(', '));
  if(x.kieuMuc==='hoi')return['Khám tìm dấu tủy cổ','Đi loạng choạng, tay vụng có thể là dấu duy nhất của ép tủy cổ. Thử Hoffmann, Babinski, đảo ngược phản xạ trâm quay, nắm mở bàn tay 10 giây, đi nối gót. Có một dấu thì chụp cộng hưởng từ cổ.'];
  if(x.kieu?.k==='bs')return[`Nghi tổn thương nửa tủy bên ${TENBEN[x.kieu.b]}, khoảng đoạn ${x.coDai?hien(x.cao):`${hien(x.khoang[0])}–${hien(x.khoang[1])}`}`,`Mức mất đau, nhiệt bên kia (${hien(x.dnTu)}) thấp hơn chỗ tổn thương 1–2 đoạn. ${dot(x.cao)}`];
  if(x.kieuMuc==='chan')return[`Nghi tổn thương tủy, từ đoạn ${hien(x.cao)} trở lên`,'Chỉ yếu chân thì chưa định được mức. Thử kim ở thân từ dưới lên để tìm ranh giới, và khám cả tay.'];
  if(x.kieuMuc==='doan')return[x.chiTay?`Nghi tủy cổ, khoảng đoạn ${hien(x.cao)}`:`Nghi tổn thương tủy, đoạn ${hien(x.cao)}`,`Dấu cao nhất: ${tl}. ${dot(x.cao)}${x.khoang?` Mức đau, nhiệt thường thấp hơn chỗ tổn thương 1–2 đoạn, nên tìm từ ${hien(x.khoang[0])}.`:''}`];
  if(x.kieuMuc==='tren')return[`Nghi tổn thương tủy, phía trên đoạn ${hien(x.tren.k)}`,`${x.tren.t}: cung phản xạ còn nguyên nhưng mất kiềm chế, nên tổn thương nằm cao hơn ${hien(x.tren.k)}.`];
  return['Nghi tổn thương tủy','Chưa đủ dấu tại chỗ để định mức. Thử cảm giác bằng kim từ dưới lên để tìm ranh giới.']};
const tenKQ=x=>x.loai==='duoi'?(x.som?'Coi chừng đuôi ngựa sớm':'Nghi hội chứng đuôi ngựa'):x.loai==='tuy'?mucTuy(x)[0]:x.loai==='dai'?`Dải ${khoangKhoanh(x.k)} bên ${TENBEN[x.b]}: nghĩ rễ hoặc zona`:x.loai==='tk'?`${x.t} bên ${TENBEN[x.b]}`:`Rễ ${hien(x.k)} bên ${TENBEN[x.b]}`;
const lamGi=x=>x.loai==='duoi'?(x.som?'Thử ngay cảm giác quanh hậu môn, đo nước tiểu tồn lưu. Có rối loạn tiểu, tê đáy chậu hoặc yếu tăng dần: chụp cộng hưởng từ cấp cứu. Không có: khám chuyên khoa cột sống trong 2 tuần và dặn dấu quay lại.':'Chụp cộng hưởng từ cấp cứu, đo nước tiểu tồn lưu, thăm hậu môn.'):x.loai==='tuy'&&x.gap?(x.tron?'Chụp cộng hưởng từ cấp cứu, lấy đủ mức nghi ngờ. Đo nước tiểu tồn lưu, thăm hậu môn.':'Liệt mới hoặc nặng dần: chụp cộng hưởng từ cấp cứu.'):x.loai==='tuy'&&x.kieuMuc!=='hoi'?'Chụp cộng hưởng từ sớm; nặng dần thì chụp cấp cứu.':'';
/* chữ để chép vào hồ sơ */
function chuTim(d,r){const o=[`KHÁM THẦN KINH CỘT SỐNG (${gioKham()})`];
  const haiBen=f=>{const p=f('R'),t=f('L');return p&&p===t?`hai bên ${p}`:[p&&`phải ${p}`,t&&`trái ${t}`].filter(Boolean).join('; ')};
  const dong=(t,f)=>{const s=haiBen(f);if(s)o.push(`${t}: ${s}`)};
  dong('Tê, giảm chạm',b=>d.da[b].length?khoangKhoanh(d.da[b]):'');dong('Mất đau, nhiệt',b=>d.dn[b].length?khoangKhoanh(d.dn[b]):'');
  const ds=(q,ten,v)=>b=>Object.entries(d[q][b]).filter(z=>z[1]===v).map(([k])=>thuong(ten[k].t||ten[k])).join(', ');
  dong('Mất cảm giác sâu',ds('sau',TENSAU,'mat'));dong('Yếu',ds('co',DONGTAC,'yeu'));dong('Giảm phản xạ',ds('px',PHANXA,'giam'));dong('Tăng phản xạ',ds('px',PHANXA,'tang'));
  if(d.tuy.length)o.push('Dấu tháp, dáng đi: '+d.tuy.map(k=>thuong(TENTUY[k])).join(', '));if(d.tron.length)o.push('Cơ tròn, đáy chậu: '+d.tron.map(k=>thuong(TENTRON[k])).join(', '));
  dong('Đã thử, bình thường',b=>[ds('co',DONGTAC,'bt')(b),ds('px',PHANXA,'bt')(b)&&'phản xạ '+ds('px',PHANXA,'bt')(b),ds('sau',TENSAU,'bt')(b)&&'cảm giác sâu '+ds('sau',TENSAU,'bt')(b)].filter(Boolean).join(', '));
  if(r.kq.length){o.push('Gợi ý:');r.kq.forEach((x,i)=>{const g=lamGi(x);o.push(`${i+1}. ${tenKQ(x)}${x.kieu&&x.kieu.k!=='bs'?'. '+x.kieu.t:''}${g?'. '+g:''}`)})}
  o.push('(Gợi ý tự động theo quy tắc, cần bác sĩ xác nhận)');return o.join('\n')}
function trangTim(){
  document.body.classList.add('cokeo');
  const o3=(l,k,t)=>['R','L'].map(b=>`<button type="button" data-l="${l}" data-k="${k}" data-b="${b}" data-t="${t} bên ${TENBEN[b]}"></button>`).join('');
  const hang=(ds,l,t0='')=>`<div class="dong2 dau2"><span></span><span>Phải</span><span>Trái</span></div>${Object.entries(ds).map(([k,x])=>`<div class="dong2"><span>${x.t||x}</span>${o3(l,k,t0+(x.t||x))}</div>`).join('')}`;
  app.innerHTML=`<h1>Tìm mức từ dấu hiệu</h1><p class="phu">Chọn loại cảm giác bị mất, chạm vào vùng đó trên hình, rồi thử cơ và phản xạ.</p>
  <div style="margin-top:.6rem">${doan([['da','Tê, giảm chạm'],['dn','Chỉ mất đau, nhiệt']],loaiCG,'Loại cảm giác','lcg')}</div>
  <div style="margin-top:.5rem">${chon([['mot','Từng khoanh'],['ben','Từ đó xuống, một bên'],['hai','Từ đó xuống, hai bên']],cachCham,'Cách chạm')}</div>
  <div class="venguoi"></div><p class="chugiai"><span><i class="i-mat"></i>Tê, giảm chạm</span><span><i class="i-dn"></i>Chỉ mất đau, nhiệt</span></p>
  <div class="hinh kk"><p><b class="kkt"></b> <span class="kkd"></span></p><div class="kkr"><button type="button" class="buoc" data-d="-1" aria-label="Lên một khoanh">−</button><div class="r"><input type="range" min="0" max="${MUC.length-1}" value="${khoanhKeo}" aria-label="Chọn khoanh da"><div class="vachm" aria-hidden="true">${[['C',7],['D',12],['L',5],['S',4]].map(([t,n])=>`<span style="flex:${n}">${t}</span>`).join('')}</div></div><button type="button" class="buoc" data-d="1" aria-label="Xuống một khoanh">+</button></div><div class="kkn"></div></div>
  <p class="phu te"></p>
  <h2>Cảm giác sâu</h2><div class="hinh"><p class="phu">Tư thế ngón, rung âm thoa.</p>${hang(TENSAU,'sau','Cảm giác sâu ')}</div>
  <h2>Sức cơ</h2><div class="hinh"><p class="phu">Bấm một lần là yếu, hai lần là đã thử và bình thường. Dấu bình thường cũng dùng để phân biệt.</p>${hang(DONGTAC,'co')}<button type="button" class="link conlai" data-c="co">Ghi các cơ còn lại là bình thường</button></div>
  <h2>Phản xạ gân xương</h2><div class="hinh"><p class="phu">Bấm một lần là giảm, hai lần là tăng, ba lần là bình thường.</p>${hang(PHANXA,'px','Phản xạ ')}<button type="button" class="link conlai" data-c="px">Ghi các phản xạ còn lại là bình thường</button></div>
  <h2>Dấu tháp, dáng đi</h2><div class="chon nhieu" data-l="tuy">${Object.entries(TENTUY).map(([k,t])=>`<button type="button" data-k="${k}">${t}</button>`).join('')}</div>
  <h2>Cơ tròn, đáy chậu</h2><div class="chon nhieu" data-l="tron">${Object.entries(TENTRON).map(([k,t])=>`<button type="button" data-k="${k}">${t}</button>`).join('')}</div>
  <h2 id="kqt">Kết quả</h2><div class="kqs"></div>${NUTCHEP}<p style="margin-top:.6rem"><button type="button" class="nut nhe xoa">Xóa hết, khám người khác</button></p>`;
  const ng=hinhNguoi();ng.classList.add('bam');$('.venguoi').append(ng);
  const bar=thanhCo('<button type="button" class="tomtat"><b></b><span></span></button>');bar.addEventListener('click',()=>$('#kqt').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));don=()=>{bar.remove();document.body.classList.remove('cokeo')};
  batChon($('.lcg'),k=>{loaiCG=k;veKeo()});batChon($('.chon',app),k=>{cachCham=k;veKeo()});
  /* tô hoặc bỏ một khoanh theo loại cảm giác và cách chạm đang chọn */
  const coK=(b,k)=>D[loaiCG][b].includes(k);
  const doiKhoanh=(k,b)=>{const co=coK(b,k),ks=cachCham==='mot'?[k]:MUC.slice(vt(k)),khac=loaiCG==='da'?'dn':'da';
    for(const x of cachCham==='hai'?['R','L']:[b]){
      const s=new Set(cachCham==='mot'?D[loaiCG][x]:D[loaiCG][x].filter(q=>vt(q)<vt(k)&&!co));ks.forEach(q=>co?s.delete(q):s.add(q));D[loaiCG][x]=[...s].sort((a,c)=>vt(a)-vt(c));
      if(!co)D[khac][x]=D[khac][x].filter(q=>!ks.includes(q))}
    ve()};
  ng.addEventListener('click',e=>{const p=e.target.closest('.da [data-k]');if(!p)return;khoanhKeo=vt(p.dataset.k);doiKhoanh(p.dataset.k,p.dataset.b)});
  const rk=$('.kk input');rk.addEventListener('input',()=>{khoanhKeo=+rk.value;veKeo()});
  $('.kk').addEventListener('click',e=>{const x=e.target.closest('.buoc');if(x){khoanhKeo=Math.max(0,Math.min(MUC.length-1,khoanhKeo+ +x.dataset.d));return veKeo()}const n=e.target.closest('.kkn button');if(n)doiKhoanh(MUC[khoanhKeo],n.dataset.b)});
  function veKeo(){const k=MUC[khoanhKeo];rk.value=khoanhKeo;vach(rk);$('.kkt').textContent=hien(k);$('.kkd').textContent=TENDA[k];
    $$('.da .dangkeo',ng).forEach(p=>p.classList.remove('dangkeo'));$$(`.da [data-k="${k}"]`,ng).forEach(p=>p.classList.add('dangkeo'));
    const tu=cachCham==='mot'?`Khoanh ${hien(k)}`:`Từ ${hien(k)} xuống`;
    $('.kkn').innerHTML=cachCham==='hai'?`<button type="button" data-b="R" aria-pressed="${coK('R',k)&&coK('L',k)}">${tu}, hai bên</button>`:['R','L'].map(b=>`<button type="button" data-b="${b}" aria-pressed="${coK(b,k)}">${tu}, ${TENBEN[b]}</button>`).join('')}
  app.addEventListener('click',xl);const cu=don;don=()=>{cu();app.removeEventListener('click',xl)};
  function xl(e){const b=e.target.closest('button');if(!b)return;const {l,k,c}=b.dataset,s=b.dataset.b;
    if(VONG[l]){const o=D[l][s],v=VONG[l],i=v.indexOf(o[k]);if(i===v.length-1)delete o[k];else o[k]=v[i+1];ve()}
    else if(c){const ds=c==='co'?DONGTAC:PHANXA;for(const x of ['R','L'])for(const q of Object.keys(ds))D[c][x][q]??='bt';ve()}
    else if(b.parentElement?.dataset.l){const a=D[b.parentElement.dataset.l];a.includes(k)?a.splice(a.indexOf(k),1):a.push(k);ve()}
    else if(b.classList.contains('chepkq'))chep(chuTim(D,timMuc(D)));
    else if(b.classList.contains('xoa')){const giu=D;D=TRONG();ve();scrollTo(0,0);thongBao('Đã xóa hết.','Hoàn tác',()=>{D=giu;ve()})}}
  function ve(){
    toDa(ng,(k,b)=>D.da[b].includes(k)?'mat':D.dn[b].includes(k)?'dn':'');veKeo();
    const cau=(l,t)=>{const x=['R','L'].filter(b=>D[l][b].length).map(b=>`${TENBEN[b]} ${khoangKhoanh(D[l][b])}`);return x.length?`${t}: ${x.join('; ')}.`:''};
    $('.te').textContent=[cau('da','Tê, giảm chạm'),cau('dn','Chỉ mất đau, nhiệt')].filter(Boolean).join(' ')||'Chưa chọn vùng da nào.';
    $$('.dong2 button').forEach(b=>{const v=D[b.dataset.l][b.dataset.b][b.dataset.k];b.textContent=v==='bt'?'✓':v?CHUO[v]:'';b.className=!v?'':v==='bt'?'btx':v==='tang'?'b2x':'b1x';b.setAttribute('aria-label',`${b.dataset.t}: ${v?CHUO[v].toLowerCase():'chưa thử'}`)});
    $$('.nhieu button').forEach(b=>b.setAttribute('aria-pressed',D[b.parentElement.dataset.l].includes(b.dataset.k)));
    const r=timMuc(D),q=$('.kqs');$('.chepkq').parentElement.hidden=!r.n;
    if(!r.n){q.innerHTML=`<p class="phu">${r.tot?'Chưa có dấu bất thường nào.':'Chọn ít nhất một dấu hiệu ở trên.'}</p>`;bar.innerHTML='<b>Chưa có dấu bất thường</b>';bar.classList.remove('gapm');return}
    const li=(ds,c)=>ds.map(x=>`<li class="${c}">${x.replace('S4-5','S4–5')}</li>`).join('');
    q.innerHTML=r.kq.map((x,i)=>{const nhat=i===0?' nhat':'',g=lamGi(x);
      if(x.loai==='duoi')return `<div class="kqm gapm"><h3>${tenKQ(x)}</h3><ul>${li(x.kh,'k')}${li(x.kg,'l')}</ul><p><b>${g}</b></p><p><a href="#/muc/duoi">Xem đuôi ngựa</a></p></div>`;
      if(x.loai==='tuy'){const m=mucTuy(x),kk=x.kieu?(x.kieu.k==='bs'?'/bs'+x.kieu.b:'/'+x.kieu.k):'';
        return `<div class="kqm${x.gap?' gapm':nhat}"><h3>${m[0]}</h3><p>${m[1]}</p>${x.kieu?`<p style="margin-top:.35rem"><b>${x.kieu.t}.</b> ${x.kieu.v}</p>`:''}${x.goi?`<p style="margin-top:.35rem">${x.goi}</p>`:''}<ul>${x.kieuMuc==='hoi'?'':li(x.kh,'k')+li(x.kg,'l')}</ul>${g?`<p><b>${g}</b></p>`:''}<p>${x.kieuMuc==='hoi'||x.chiTay?'<a href="#/benh/tuyco">Cách khám dấu tủy cổ</a>':x.cao&&x.kieuMuc==='doan'?`<a href="#/muc/tuy/${x.cao}${kk}">Xem tủy ${hien(x.cao)}</a>`:''}</p></div>`}
      if(x.loai==='dai')return `<div class="kqm${nhat}"><h3>${tenKQ(x)}</h3><p>Chỉ tê một dải, một bên, dưới dải vẫn còn cảm giác nên không gợi ý tổn thương tủy. Tìm mụn nước theo dải.</p><p style="margin-top:.35rem">Không có mụn nước mà đau tăng dần: chụp cộng hưởng từ ngực, nghĩ lao, u, xẹp đốt sống trước thoát vị đĩa. ${x.k.length>3?'Dải rộng hơn 3 khoanh khó do một rễ, nên thử thêm Babinski và cảm giác ở chân. ':''}Tê lan xuống dưới hoặc yếu chân thì phải nghĩ lại tới tủy.</p><p><a href="#/muc/re/${x.k[0]}/${x.b}">Xem rễ ${hien(x.k[0])}</a></p></div>`;
      if(x.loai==='tk')return `<div class="kqm${nhat}"><h3>${tenKQ(x)}</h3><p>Nghĩ tới dây thần kinh này nhiều hơn ${x.re}. ${x.vi}</p><p class="phu" style="margin-top:.35rem">${x.hoi}</p></div>`;
      const them=[...Object.entries(DONGTAC).filter(([k,y])=>(y.r[x.k]||0)>=1.6&&!D.co[x.b][k]).map(([,y])=>thuong(y.t)),...Object.entries(PHANXA).filter(([k,y])=>(y.r[x.k]||0)>=1.4&&!D.px[x.b][k]).map(([,y])=>'phản xạ '+thuong(y.t)),...(D.da[x.b].includes(x.k)||D.dn[x.b].includes(x.k)?[]:[`cảm giác ở ${TENDA[x.k]}`])];
      return `<div class="kqm${nhat}"><h3>${tenKQ(x)}</h3><p>Khớp ${x.kh.length} trên ${x.tong} dấu bất thường cùng bên.</p><ul>${li(x.kh,'k')}${li(x.kg,'x')}</ul>${them.length?`<p class="phu">Nên thử thêm: ${them.join(', ')}.</p>`:''}<p><a href="#/muc/re/${x.k}/${x.b}">Xem rễ ${hien(x.k)}</a></p></div>`}).join('')+(r.kq.some(x=>x.loai==='re')&&!r.kq.some(x=>x.loai==='tk')?'<p class="phu" style="margin-top:.7rem">Ghi cả những cơ đã thử mà bình thường: nhờ đó phân biệt được rễ với dây thần kinh ngoại biên.</p>':'')||'<p class="phu">Các dấu hiệu chưa khớp với một rễ nào. Nghĩ tới nhiều rễ, đám rối hoặc dây thần kinh ngoại biên.</p>';
    const d=r.kq[0];bar.innerHTML=d?`<b>${tenKQ(d)}</b><span>Vì sao</span>`:'<b>Chưa khớp với một rễ nào</b>';bar.classList.toggle('gapm',!!d?.gap)}
  ve()}

/* ================= Trang 3: chấm điểm ================= */
/* phu: cơ không chính thấp hơn mức vận động quá 3 mức. null là chưa thử */
const benT=()=>({lt:{},pp:{},m:{},phu:null}),PHIEUM=()=>({R:benT(),L:benT(),vac:null,dap:null}),NHANHM=()=>({cg:{R:null,L:null},duoi:null,m:{R:{},L:{}},s45:null,vac:null,dap:null,phu:{R:null,L:null}});
/* đoán kiểu tổn thương từ điểm số, chỉ để mở đúng hình */
function doanKieu(x,r){if(r.ais==='A')return['ht',''];const i=vt(r.nli)+1,ds=MUC.slice(i),so=v=>typeof v==='number'?v:0;
  const cg=(l,b)=>ds.reduce((s,k)=>s+so(x[b][l][k]),0)/(2*ds.length),tb=(cs,b)=>{const c=cs.filter(k=>vt(k)>=i);return c.length?c.reduce((s,k)=>s+so(x[b].m[k]),0)/c.length:null};
  const tay=['R','L'].map(b=>tb(COCHINH.slice(0,5),b)),chan=['R','L'].map(b=>tb(COCHINH.slice(5),b));
  if(tay[0]!==null&&chan[0]!==null&&tay.every((v,j)=>v<=chan[j])&&tay[0]+tay[1]<=chan[0]+chan[1]-2)return['tt','tủy trung tâm: tay yếu hơn chân'];
  for(const [b,o,j] of [['R','L',0],['L','R',1]])if(chan[j]!==null&&chan[j]<=chan[1-j]-1.5&&cg('pp',o)<=cg('pp',b)-.25)return['bs'+b,`nửa tủy bên ${TENBEN[b]}: yếu bên đó, mất đau bên kia`];
  if(['R','L'].every(b=>cg('lt',b)-cg('pp',b)>=.35))return['tr','tủy trước: mất đau, còn chạm. Thử thêm cảm giác sâu'];
  return['kht'+r.ais,'']}
let phieu=PHIEUM(),nhanh=NHANHM(),mj=[5,7,3,3],tabDiem='nhanh',butC=2,butV=5,xuong=true;
function trangDiem(t){if(['nhanh','day','mjoa'].includes(t))tabDiem=t;
  app.innerHTML=`<h1>Chấm điểm</h1>${doan([['nhanh','Khám nhanh'],['day','ISNCSCI'],['mjoa','mJOA']],tabDiem,'Bảng điểm')}<div class="nd"></div>`;
  batChon($('.doan'),k=>{tabDiem=k;history.replaceState(null,'','#/diem/'+k);ve()});
  let bar=null;don=()=>{bar?.remove();document.body.classList.remove('cokeo')};
  function ve(){bar?.remove();bar=null;document.body.classList.remove('cokeo');$('.nd').replaceWith(el('<div class="nd"></div>'));({nhanh:veNhanh,day:veDay,mjoa:veMjoa})[tabDiem]()}
  const thanh=()=>{document.body.classList.add('cokeo');bar=thanhCo('<button type="button" class="tomtat"><b></b><span></span></button>');bar.addEventListener('click',()=>$('#kqd')?.scrollIntoView({behavior:'smooth'}))};
  const datBar=(t,s)=>{bar.innerHTML=`<b>${t}</b>${s?`<span>${s}</span>`:''}`};
  const butVD=()=>`<div class="hang">${chon([5,4,3,2,1,0,'NT'].map(x=>[String(x),x]),String(butV),'Bậc cơ')}</div>`;
  const CO3=[['s45','Còn cảm giác quanh hậu môn (S4–5)?'],['dap','Còn cảm giác khi ấn sâu trong hậu môn?'],['vac','Co thắt hậu môn chủ động được?']];
  const hm=(o,ds)=>ds.map(([k,t])=>`<div class="hang" style="padding:.35rem 0"><span style="flex:1;min-width:11rem">${t}</span>${doan([['1','Có'],['0','Không'],...(k==='s45'?[]:[['NT','NT']])],o[k]===null?'':o[k]==='NT'?'NT':o[k]?'1':'0',t,'nho hm'+k)}</div>`).join('');
  const batHm=(o,ds,f)=>ds.forEach(([k])=>batChon($('.hm'+k),v=>{o[k]=v==='NT'?'NT':v==='1';f()}));
  const mucT=k=>k==='INT'?'Bình thường':k==='ND'?'Chưa xác định':hien(k);
  /* AIS B chỉ chốt được khi đã thử cơ không chính thấp hơn mức vận động quá 3 mức */
  function ketQua(x,day,phu,datPhu){const n=$('.kqd'),r0=isncsci({...x,R:{...x.R,phu:false},L:{...x.L,phu:false}});
    const can=r0.ais==='B'?['R','L'].filter(b=>canThu(r0[b].vd).length):[],thieu=can.filter(b=>phu[b]===null);
    const r=isncsci({...x,R:{...x.R,phu:phu.R===true},L:{...x.L,phu:phu.L===true}}),cho=thieu.length>0&&r.ais==='B';
    const vi=cho?'Dưới mức còn cảm giác, chưa thấy vận động ở cơ chính. Thử thêm cơ không chính bên dưới rồi mới phân biệt được B với C.':{A:'S4–5 không còn cảm giác lẫn vận động.',B:'S4–5 còn cảm giác, nhưng không có cử động nào thấp hơn mức vận động quá 3 mức.',C:`Còn vận động dưới mức. ${r.nua?`${r.nua[0]} trên ${r.nua[1]} cơ chính dưới mức đạt bậc 3 trở lên, chưa tới một nửa.`:''}`,D:`Còn vận động dưới mức. ${r.nua?`${r.nua[0]} trên ${r.nua[1]} cơ chính dưới mức đạt bậc 3 trở lên, từ một nửa trở lên.`:''}`,E:'Mọi thứ bình thường. Chỉ ghi E khi trước đó đã có tổn thương tủy.',ND:'Có mục không thử được nên chưa xếp độ được.'}[r.ais];
    const z=k=>k==='NA'?'Không áp dụng':mucT(k),ten=cho?'B hoặc C':r.ais==='ND'?'chưa xác định':r.ais;
    const hangKQ=[['Mức cảm giác',mucT(r.R.cg),mucT(r.L.cg)],['Mức vận động',mucT(r.R.vd),mucT(r.L.vd)],...(r.ais!=='E'?[['Còn sót lại, cảm giác',z(r.R.zc),z(r.L.zc)],['Còn sót lại, vận động',z(r.R.zv),z(r.L.zv)]]:[]),['Điểm vận động tay',`${r.diem.uer}/25`,`${r.diem.uel}/25`],['Điểm vận động chân',`${r.diem.ler}/25`,`${r.diem.lel}/25`],...(day?[['Chạm nhẹ',`${r.diem.ltr}/56`,`${r.diem.ltl}/56`],['Châm kim',`${r.diem.ppr}/56`,`${r.diem.ppl}/56`]]:[])];
    const hoi=can.length?`<div class="hinh hoiphu"><h3>Thử cơ không chính</h3><p>Có co cơ chủ động nào trong các cử động này không, dù chỉ nhúc nhích?</p>${can.map(b=>`<div style="margin-top:.6rem"><p><b>Bên ${TENBEN[b]}:</b> ${canThu(r0[b].vd).map(k=>`${KHONGCHINH[k]} (${k})`).join('; ')}.</p>${doan([['1','Có'],['0','Không']],phu[b]===null?'':phu[b]?'1':'0',`Cơ không chính bên ${TENBEN[b]}`,'nho phu'+b)}</div>`).join('')}<p class="phu" style="margin-top:.5rem">Đây là các cử động thấp hơn mức vận động cùng bên quá 3 mức. Có một cử động là thành độ C.</p></div>`:'';
    const [kk,ly]=!['E','ND'].includes(r.ais)&&!['INT','ND','C1','S4-5'].includes(r.nli)?doanKieu(x,r):[];
    n.innerHTML=`<div class="hinh"><div class="ket${r.ais==='E'?' e':''}"><span class="ais">${cho?'?':r.ais}</span><div><b>AIS ${ten}, mức thần kinh ${mucT(r.nli)}</b><p>${vi}</p></div></div>
    ${bang(['','Phải','Trái'],hangKQ)}
    <p class="phu" style="margin-top:.5rem">"Còn sót lại" là vùng bảo tồn một phần (ZPP): đoạn thấp nhất còn chút chức năng.${r.ais==='A'||r.ais==='B'?' Đang sốc tủy thì chưa chốt độ, khám lại trong 72 giờ đầu.':''}</p>${kk?`<p style="margin-top:.5rem"><a href="#/muc/tuy/${MUC[vt(r.nli)+1]}/${cho?'khtB':kk}">Xem hình tổn thương dưới mức ${hien(r.nli)}</a>${ly&&!cho?` <span class="phu">Gợi ý ${ly}.</span>`:''}</p>`:''}</div>${hoi}${NUTCHEP}`;
    can.forEach(b=>batChon($('.phu'+b,n),v=>datPhu(b,v==='1')));
    $('.chepkq',n).addEventListener('click',()=>{const c=b=>COCHINH.map(k=>`${k} ${x[b].m[k]==='NT'?'NT':x[b].m[k]+'/5'}`).join(', '),ch=v=>v==='NT'?'không thử được':v?'còn':'mất';
      chep([`ISNCSCI${day?'':' (khám nhanh)'} (${gioKham()})`,`AIS ${ten}, mức thần kinh ${mucT(r.nli)}`,...hangKQ.map(([t,p,tr])=>`${t}: phải ${p}, trái ${tr}`),`Cơ chính bên phải: ${c('R')}`,`Cơ chính bên trái: ${c('L')}`,`Ấn sâu hậu môn: ${ch(x.dap)}. Co thắt hậu môn chủ động: ${ch(x.vac)}`,...(can.length?[`Cơ không chính: ${can.map(b=>`${TENBEN[b]} ${phu[b]===null?'chưa thử':phu[b]?'còn':'không có'}`).join(', ')}`]:[]),...(r.ais==='A'||r.ais==='B'?['Nếu đang sốc tủy thì chưa chốt độ, khám lại.']:[])].join('\n'))});
    datBar(cho?`AIS B hoặc C, mức ${mucT(r.nli)}`:r.ais==='ND'?`Mức ${mucT(r.nli)}, AIS chưa xác định`:r.nli==='INT'?'Bình thường':`AIS ${r.ais}, mức ${mucT(r.nli)}`,cho?'Thử thêm':'Xem')}
  /* điền các ô bên dưới, chỉ những ô còn trống. Ô vừa chạm thì luôn đổi */
  const dien=(ds,k,ghi,trong)=>ds.slice(ds.indexOf(k),xuong?undefined:ds.indexOf(k)+1).forEach((q,i)=>{if(!i||trong(q))ghi(q)});

  function veNhanh(){thanh();const o=nhanh,ds=['Từ C2 đã mất',...MUC.map(hien)];
    const n=$('.nd');n.innerHTML=`<p class="phu" style="margin-top:.7rem">Vài phút tại giường: tìm ranh giới cảm giác, thử 10 cơ mỗi bên, thăm hậu môn. Cần ghi hồ sơ đủ thì dùng ISNCSCI.</p>
    <h2>1. Cảm giác</h2><div class="hinh"><p>Thử kim từ dưới lên. Kéo tới khoanh thấp nhất <b>còn bình thường</b>.</p><div class="muc1" style="margin-top:.6rem">${['R','L'].map(b=>`<div><div class="hang"><span>Bên ${TENBEN[b]}</span><output data-o="${b}"></output></div><input type="range" min="0" max="28" value="${o.cg[b]??14}" data-s="${b}" aria-label="Mức cảm giác bên ${TENBEN[b]}"><p class="phu" data-m="${b}"></p></div>`).join('')}</div><p style="margin:.7rem 0 .4rem">Dưới mức đó thì</p>${doan([['0','Mất hẳn'],['1','Còn nhưng giảm']],o.duoi===null?'':String(o.duoi),'Cảm giác dưới mức','dd')}</div>
    <h2>2. Vận động</h2><div class="hinh"><p class="phu">Chọn bậc cơ, rồi chạm vào ô.</p>${butVD()}<label class="tich"><input type="checkbox" ${xuong?'checked':''}>Điền luôn các cơ bên dưới còn trống</label><div class="co10"><span></span><span class="phu" style="text-align:center">Phải</span><span class="phu" style="text-align:center">Trái</span>${COCHINH.map(k=>`<span><b>${k}</b> ${KHAMCO[k][0]}</span>${['R','L'].map(b=>`<button type="button" class="phieuo" data-k="${k}" data-b="${b}" aria-label="${KHAMCO[k][0]} bên ${TENBEN[b]}"></button>`).join('')}`).join('')}</div></div>
    <h2>3. Thăm hậu môn</h2><div class="hinh">${hm(o,CO3)}</div>
    <h2 id="kqd">Kết quả</h2><div class="kqd"></div><p style="margin-top:1rem"><button type="button" class="nut nhe xoa">Xóa hết, khám người khác</button></p>`;
    const f=()=>{for(const b of ['R','L']){$(`[data-o=${b}]`).textContent=o.cg[b]===null?'?':o.cg[b]===28?'Bình thường':o.cg[b]===0?'C1':hien(MUC[o.cg[b]-1]);$(`[data-m=${b}]`).textContent=o.cg[b]===null?'Kéo để chọn':o.cg[b]===28?'Hết cả S4–5':o.cg[b]===0?'Mất từ C2':TENDA[MUC[o.cg[b]-1]]}
      $$('.phieuo').forEach(x=>{const v=o.m[x.dataset.b][x.dataset.k];x.textContent=v??'';x.className='phieuo'+(v===undefined?'':' v-'+v)});
      const th=[];if(o.cg.R===null||o.cg.L===null)th.push('mức cảm giác');const bt=o.cg.R===28&&o.cg.L===28;if(!bt&&o.duoi===null)th.push('cảm giác dưới mức');const nm=['R','L'].reduce((a,b)=>a+COCHINH.filter(k=>o.m[b][k]===undefined).length,0);if(nm)th.push(`${nm} cơ`);if(o.vac===null||o.dap===null||(!bt&&o.s45===null))th.push('thăm hậu môn');
      if(th.length){$('.kqd').innerHTML=`<p class="phu">Còn thiếu: ${th.join(', ')}.</p>`;return datBar('Còn thiếu '+th[0],th.length>1?`và ${th.length-1} mục`:'')}
      const x={vac:o.vac,dap:o.dap};for(const b of ['R','L']){const lt={};MUC.forEach((k,i)=>lt[k]=i<o.cg[b]?2:o.duoi);if(o.cg[b]<28)lt['S4-5']=o.s45?Math.max(1,o.duoi):0;x[b]={lt,pp:{...lt},m:{...o.m[b]},phu:false}}ketQua(x,false,o.phu,(b,v)=>{o.phu[b]=v;f()})};
    $$('.muc1 input').forEach(r=>{vach(r);r.addEventListener('input',()=>{o.cg[r.dataset.s]=+r.value;vach(r);f()})});batChon($('.dd'),v=>{o.duoi=+v;f()});
    batChon($('.hang .chon',n),v=>butV=v==='NT'?'NT':+v);$('.tich input').addEventListener('change',e=>xuong=e.target.checked);
    $('.co10').addEventListener('click',e=>{const x=e.target.closest('.phieuo');if(!x)return;const {k,b}=x.dataset;dien(COCHINH,k,q=>o.m[b][q]=butV,q=>o.m[b][q]===undefined);f()});
    batHm(o,CO3,f);$('.xoa').addEventListener('click',()=>{const giu=nhanh;nhanh=NHANHM();ve();scrollTo(0,0);thongBao('Đã xóa hết.','Hoàn tác',()=>{nhanh=giu;tabDiem='nhanh';trangDiem('nhanh')})});f()}

  function veDay(){thanh();const o=phieu,n=$('.nd');
    const ot=(l,k,b)=>`<button type="button" data-l="${l}" data-k="${k}" data-b="${b}" aria-label="${{lt:'Chạm nhẹ',pp:'Châm kim',m:'Vận động'}[l]} ${hien(k)} ${TENBEN[b]}"></button>`;
    n.innerHTML=`<div class="but"><div class="hang"><span class="phu" style="width:4.4rem">Cảm giác</span><div style="flex:1">${chon([2,1,0,'NT'].map(x=>[String(x),x]),String(butC),'Điểm cảm giác')}</div></div><div class="hang"><span class="phu" style="width:4.4rem">Vận động</span><div style="flex:1">${chon([5,4,3,2,1,0,'NT'].map(x=>[String(x),x]),String(butV),'Bậc cơ')}</div></div><div class="phieu tieude"><span class="d">Cơ<br>phải</span><span class="d">Chạm<br>phải</span><span class="d">Kim<br>phải</span><span></span><span class="d">Chạm<br>trái</span><span class="d">Kim<br>trái</span><span class="d">Cơ<br>trái</span></div></div>
    <label class="tich"><input type="checkbox" ${xuong?'checked':''}>Chạm một ô là điền luôn các ô bên dưới còn trống</label>
    <div class="phieu o">${MUC.map(k=>{const c=COCHINH.includes(k);return `${c?ot('m',k,'R'):'<span class="tr"></span>'}${ot('lt',k,'R')}${ot('pp',k,'R')}<span class="m">${hien(k)}</span>${ot('lt',k,'L')}${ot('pp',k,'L')}${c?ot('m',k,'L'):'<span class="tr"></span>'}`}).join('')}</div>
    <p class="phu" style="margin-top:.5rem">Cảm giác: 2 bình thường, 1 giảm hoặc tăng cảm, 0 mất. NT là không thử được.</p>
    <h2>Thăm hậu môn</h2><div class="hinh">${hm(o,CO3.slice(1))}</div>
    <h2 id="kqd">Kết quả</h2><div class="kqd"></div><p style="margin-top:1rem"><button type="button" class="nut nhe xoa">Xóa hết, khám người khác</button></p>`;
    const f=()=>{let t=0;$$('.phieu button').forEach(x=>{const {l,k,b}=x.dataset,v=o[b][l][k];if(v===undefined)t++;x.textContent=v??'';x.className=v===undefined?'':'v-'+(l==='m'&&(v===1||v===2)?'c'+v:v)});
      const th=t+(o.vac===null)+(o.dap===null);if(th){$('.kqd').innerHTML=`<p class="phu">Còn thiếu ${th} ô.</p>`;return datBar(`Còn thiếu ${th} ô`)}ketQua(o,true,{R:o.R.phu,L:o.L.phu},(b,v)=>{o[b].phu=v;f()})};
    const [c1,c2]=$$('.but .chon');batChon(c1,v=>butC=v==='NT'?'NT':+v);batChon(c2,v=>butV=v==='NT'?'NT':+v);$('.tich input',n).addEventListener('change',e=>xuong=e.target.checked);
    $('.phieu.o').addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;const {l,k,b}=x.dataset;dien(l==='m'?COCHINH:MUC,k,q=>o[b][l][q]=l==='m'?butV:butC,q=>o[b][l][q]===undefined);f()});
    batHm(o,CO3.slice(1),f);$('.xoa').addEventListener('click',()=>{const giu=phieu;phieu=PHIEUM();ve();scrollTo(0,0);thongBao('Đã xóa hết.','Hoàn tác',()=>{phieu=giu;tabDiem='day';trangDiem('day')})});f()}

  function veMjoa(){const n=$('.nd');n.innerHTML=`<p class="phu" style="margin-top:.7rem">Đánh giá mức độ bệnh lý tủy cổ do thoái hóa. Điểm càng thấp càng nặng.</p><div class="hinh"><div class="ket"><span class="ais"></span><div><b class="mt"></b><p class="phu mp"></p></div></div>${MJOA.map(([t,ds],i)=>`<div class="mj"><div class="hang"><b>${t}</b><span class="so2" data-d="${i}"></span></div><input type="range" min="0" max="${ds.length-1}" value="${mj[i]}" data-i="${i}" aria-label="${t}"><p data-t="${i}"></p></div>`).join('')}</div>${NUTCHEP}<p style="margin-top:.8rem"><a href="#/benh/tuyco">Khám dấu tủy cổ</a></p>`;
    $('.chepkq',n).addEventListener('click',()=>chep([`mJOA (${gioKham()}): ${mj.reduce((x,y)=>x+y)}/18. ${$('.mt').textContent}`,...MJOA.map(([t,ds],i)=>`${t}: ${mj[i]}/${ds.length-1}, ${thuong(ds[mj[i]])}`)].join('\n')));
    const f=()=>{const s=mj.reduce((a,b)=>a+b);$('.ket').classList.toggle('e',s===18);$('.ais').textContent=s;$('.mt').textContent=s===18?'Bình thường':s>=15?'Nhẹ (15–17)':s>=12?'Vừa (12–14)':'Nặng (0–11)';$('.mp').textContent=s===18?'Kéo các thanh theo lời bệnh nhân kể.':s>=15?'Hướng dẫn 2017: mổ, hoặc tập phục hồi có theo dõi. Nặng lên thì mổ.':'Hướng dẫn 2017: khuyên mổ giải ép.';mj.forEach((v,i)=>{$(`[data-d="${i}"]`).textContent=`${v} trên ${MJOA[i][1].length-1}`;$(`[data-t="${i}"]`).textContent=MJOA[i][1][v]})};
    $$('.mj input').forEach(r=>{vach(r);r.addEventListener('input',()=>{mj[+r.dataset.i]=+r.value;vach(r);f()})});f()}
  ve()}

/* ================= Trang 4: bệnh cảnh ================= */
const lui='<a class="lui" href="#/benh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Bệnh cảnh</a>';
const BENH={
hoichung:['Các hội chứng tủy','Mặt cắt tủy, cơ chế chấn thương và vùng cơ thể bị ảnh hưởng',()=>{const m=matCat();m.dat('tt');return m.outerHTML}],
soc:['Sốc tủy, sốc thần kinh','Hai thứ khác nhau, dễ nhầm với sốc mất máu',()=>CANH.pgoi()],
tuyco:['Bệnh lý tủy cổ','Hoffmann, Babinski và cụm 5 dấu',()=>CANH.hoffmann()],
re:['Chèn ép rễ','Spurling, Lasègue, căng thần kinh đùi',()=>CANH.nangchan(50).replace('class="so"','class="so" style="display:none"')],
duoi:['Đuôi ngựa và nón tủy','Dấu cần mổ gấp và cách phân biệt',()=>catDuoi(.7).replace(/<text.*?<\/text>/g,'')],
dongtac:['Cách khám cơ và phản xạ','Hình động 13 động tác cơ, 5 phản xạ',()=>CANH.kg()]};
function trangBenh(id){
  if(!BENH[id]){app.innerHTML=`<h1>Bệnh cảnh</h1><ul class="muc">${Object.entries(BENH).map(([k,[t,m,h]])=>`<li><a href="#/benh/${k}">${h()}<div><b>${t}</b><span>${m}</span></div></a></li>`).join('')}</ul>
   <div class="cuoi"><details><summary>Nguồn tham khảo</summary><div class="nguon" style="margin-top:.5rem">${NGUON.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}<p style="margin-top:.6rem">Hình người và cơ: react-native-body-highlighter, giấy phép MIT. Các hình còn lại tự vẽ.</p></div></details>
   <p class="phu" style="margin-top:.8rem">Khoanh da vẽ theo phiếu ISNCSCI. Ngoài đời các khoanh chồng lấn nhau và khác nhau giữa từng người. Công cụ này giúp khám cho đủ, không thay cho chẩn đoán của bác sĩ và hình ảnh học. Không lưu dữ liệu bệnh nhân.</p></div>`;return}
  app.innerHTML=lui+`<h1>${BENH[id][0]}</h1><div class="nd"></div>`;const n=$('.nd');
  const the=([t,h,c,so,cc,r],hinh)=>`<div class="the"><h3>${t}${r?` <span class="so2">${r}</span>`:''}</h3>${hinh||CANH[h]()}<p class="kq">${c}</p><p class="kq"><b>Cơ chế.</b> ${cc}</p><p class="so2" style="margin-top:.3rem">${so}</p></div>`;
  ({
  hoichung(){n.innerHTML=doan(Object.entries(KIEU).map(([a,b])=>[a,b.t]),['ht','kht'].includes(S.kieu)?'tt':S.kieu,'Hội chứng','khit')+'<div class="venguoi"></div><p class="chugiai"></p><div class="x"></div>';const ng=hinhNguoi(),ng2=ng;$('.venguoi').append(ng);
    const v=k=>{S.kieu=k;const T=TYPE[k],i=vt('C6');
      // hai hình: trước tô liệt, sau tô cảm giác thì dễ lẫn, nên chỉ tô cảm giác; vận động ghi trong bảng
      toDa(ng,(q,b)=>{const j=vt(q);if(j<i)return'';if(k==='ht')return'mat';if(k==='tt')return j<=vt('D2')?'dn':'nhe';if(k==='bs')return b===S.ben?(j===i?'mat':'sau'):j>=i+2?'dn':'';return k==='tr'?'dn':'sau'});
      $('.chugiai').innerHTML={ht:[['mat','Mất hết']],tt:[['dn','Mất đau, nhiệt'],['nhe','Giảm ít']],bs:[['mat','Mất hết tại mức'],['sau','Mất sâu'],['dn','Mất đau, nhiệt']],tr:[['dn','Mất đau, nhiệt. Sâu còn']],sa:[['sau','Mất sâu. Đau nhiệt còn']]}[k].map(([c,t])=>`<span><i class="i-${c}"></i>${t}</span>`).join('');
      const x=$('.x');x.innerHTML=`<p class="chinhd"><b>${T.ten}</b>Ví dụ tổn thương ở đoạn C6. <a href="#/muc/tuy">Đổi mức bằng thanh trượt</a></p><div class="hinh">${bang(['','Dưới mức tổn thương'],[['Vận động',T.vd],['Cảm giác sâu',T.s],['Đau, nhiệt',T.d]])}</div>`;x.append(khoiCoChe(k))};
    batChon($('.doan',n),v);v(['ht','kht'].includes(S.kieu)?'tt':S.kieu)},
  soc(){n.innerHTML=`<div class="hinh">${bang(['','Mất máu','Sốc thần kinh','Sốc tủy'],[['Bản chất','Thiếu thể tích','Mất giao cảm, giãn mạch','Tủy tạm ngưng dưới mức'],['Mạch','Nhanh','<b>Chậm</b>','Không dùng để phân biệt'],['Huyết áp','Hạ','Hạ','Không dùng để phân biệt'],['Da','Lạnh, ẩm','<b>Ấm, khô</b>','Không dùng để phân biệt'],['Phản xạ','Còn','Tùy tổn thương','<b>Mất hết</b>, liệt mềm'],['Mức tủy','Bất kỳ','Thường từ D6 trở lên','Mọi mức']])}<p class="luu">Đa chấn thương mà tụt huyết áp: coi là mất máu cho tới khi loại trừ được, kể cả khi đã liệt tủy.</p></div>
    <p style="margin-top:.8rem"><a href="#/luudo/tuycap">Lưu đồ tủy cấp: huyết áp, mổ sớm, corticoid</a></p><h2>Sốc tủy theo thời gian</h2><div class="hinh"><label class="keot" style="margin-top:0">Kéo theo thời gian sau chấn thương<input type="range" min="0" max="3" value="0"></label><div class="g"></div></div>
    <h2>Phản xạ hành hang</h2><div class="hinh"><p>Bóp quy đầu hoặc âm vật, hay kéo nhẹ ống thông tiểu. Ngón tay trong hậu môn thấy cơ thắt co lại là dương tính.</p><p class="kq"><b>Cơ chế.</b> Cung phản xạ nằm gọn ở S2–S4, không cần đường lên não. Vì vậy nó trở lại sớm khi hết sốc tủy. Trở lại mà vùng S4–5 vẫn mất hết thì nhiều khả năng là tổn thương hoàn toàn. Tổn thương nón tủy hoặc đuôi ngựa thì phản xạ này mất luôn.</p></div>`;
    const G=[['0–24 giờ','Mất phản xạ, liệt mềm','Tủy mất tín hiệu kích thích từ não nên nơ-ron không phóng được.'],['1–3 ngày','Phản xạ da và hành hang trở lại, gân xương còn mất','Thụ thể ở nơ-ron tăng nhạy dần.'],['4 ngày đến 1 tháng','Phản xạ gân xương trở lại, có thể có Babinski','Các nhánh sợi ngắn mọc thêm.'],['1–12 tháng','Tăng phản xạ, co cứng','Các nhánh dài mọc thêm, không còn kiềm chế từ não.']];
    const r=$('input',n),v=()=>{vach(r);const g=G[+r.value];$('.g',n).innerHTML=`<p class="chinhd" style="margin-top:.2rem"><b>${g[0]}</b>${g[1]}.</p><p class="kq"><b>Cơ chế.</b> ${g[2]}</p>`};r.addEventListener('input',v);v()},
  tuyco(){n.innerHTML=`<div class="hinh"><h3>Cơ chế</h3><div class="a"></div><label class="keot">Kéo để cột sống thoái hóa dần<input type="range" min="0" max="100" value="60"></label><p>Đĩa xẹp, gai xương mọc ra sau, dây chằng vàng dày lên. Ống sống hẹp từ hai phía, tủy bị ép và thiếu máu. Mỗi lần cúi, ngửa cổ lại ép thêm một chút.</p></div>
    <h2>Hỏi bệnh</h2><div class="hinh"><ul class="ds"><li>Tay vụng: cài nút, cầm đũa, viết chữ xấu đi</li><li>Đi loạng choạng, hay vấp</li><li>Tê hai bàn tay, dễ nhầm với ống cổ tay</li><li>Tiểu gấp hoặc khó tiểu</li></ul></div>
    <h2>Cụm 5 dấu của Cook</h2><div class="hinh"><p class="phu">Bấm những dấu người bệnh có.</p><div class="chon c5" style="margin-top:.5rem">${['Dáng đi bất thường','Hoffmann','Đảo ngược trâm quay','Babinski','Trên 45 tuổi'].map(t=>`<button type="button" aria-pressed="false">${t}</button>`).join('')}</div><p class="kq k5"></p></div>
    <h2>Dấu tủy</h2><div class="hinh">${DAUTUY.map(x=>the(x)).join('')}${QUY}</div>
    <h2>Thử tại giường</h2><div class="hinh"><ul class="ds"><li><b>Nắm mở bàn tay 10 giây:</b> người lớn khỏe làm được trên 20 lần. Chậm là nghi tủy.</li><li><b>Đi nối gót:</b> loạng choạng là dấu sớm.</li><li><b>Romberg:</b> nhắm mắt thì ngã, gợi ý hỏng cột sau.</li></ul></div>
    <p style="margin-top:1rem"><a class="nut" href="#/diem/mjoa">Chấm thang mJOA</a></p><p style="margin-top:.6rem"><a href="#/luudo/phutuy">Lưu đồ phù tủy trên cộng hưởng từ</a></p>`;
    const r=$('input',n),v=()=>{vach(r);$('.a',n).innerHTML=veCoChe('thoaihoa',r.value/100)};r.addEventListener('input',v);v();
    const c=$('.c5'),k=()=>{const s=$$('[aria-pressed=true]',c).length;$('.k5').innerHTML=`<b>${s} trên 5 dấu.</b> ${s>=3?'Rất gợi ý bệnh lý tủy cổ (tỉ số khả dĩ dương khoảng 31). Chụp cộng hưởng từ cổ.':s===0?'Không có dấu nào thì ít khả năng (tỉ số khả dĩ âm 0,18). Nghi trên lâm sàng thì vẫn chụp.':'Chưa kết luận được. Khám kỹ thêm và cân nhắc chụp cộng hưởng từ.'}`};c.addEventListener('click',e=>{const b=e.target.closest('button');if(b){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');k()}});k()},
  re(){n.innerHTML=`<p class="phu">Xem vùng đau, cơ yếu và đĩa gây ép của từng rễ bằng <a href="#/muc/re">thanh trượt rễ</a>.</p><h2>Cổ</h2><div class="hinh">${NGHIEMPHAP.slice(0,2).map(x=>the(x)).join('')}</div>
    <h2>Thắt lưng</h2><div class="hinh">${the(NGHIEMPHAP[2],'<div class="sl"></div><label class="keot">Kéo để nâng chân<input type="range" min="0" max="90" value="45"></label><p class="slt"></p>')}${the(NGHIEMPHAP[3])}</div>
    <h2>So nhanh các rễ hay gặp</h2><div class="hinh">${bang(['Rễ','Yếu','Phản xạ','Tê'],[['C5','Dạng vai','Nhị đầu','Ngoài cánh tay'],['C6','Duỗi cổ tay','Trâm quay','Ngón cái'],['C7','Duỗi khuỷu','Tam đầu','Ngón giữa'],['C8','Gấp ngón','Không có','Ngón út'],['L3','Duỗi gối','Gối','Trong gối'],['L4','Gập mu, duỗi gối','Gối','Mắt cá trong'],['L5','Duỗi ngón cái, dạng háng','Không có','Mu chân'],['S1','Kiễng chân','Gót','Bờ ngoài bàn chân']])}</div>`;
    const r=$('.sl~.keot input',n),v=()=>{vach(r);const g=+r.value;$('.sl',n).innerHTML=CANH.nangchan(g);$('.slt',n).innerHTML=g<30?'<b>Dưới 30 độ:</b> thần kinh tọa chưa căng nhiều. Đau ngay ở góc này thì khối ép lớn, hoặc đau do nguyên nhân khác.':g<=70?'<b>30 đến 70 độ:</b> rễ L5, S1 bị kéo căng. Đau lan dưới gối ở đây là dương tính.':'<b>Trên 70 độ:</b> đau thường do cơ sau đùi căng hoặc khớp cùng chậu, ít giá trị cho rễ.'};r.addEventListener('input',v);v()},
  duoi(){n.innerHTML=`<p class="gap"><b>Nghi là chụp cộng hưởng từ cấp cứu.</b> Dấu gợi ý mạnh nhất: đau cả hai chân và mất phản xạ gót hai bên, trên nền có rối loạn tiểu hoặc tê yên ngựa.</p> <p style="margin-top:.6rem"><a href="#/luudo/duoingua">Lưu đồ nghi đuôi ngựa</a></p><h2>Cơ chế</h2><div class="hinh cd"></div><h2>Nón tủy hay đuôi ngựa</h2><div class="hinh">${bangNon()}</div><p style="margin-top:1rem"><a class="nut" href="#/muc/duoi">Xem từng tầng bằng thanh trượt</a></p>`;khoiDuoi($('.cd'))},
  dongtac(){n.innerHTML=`${QUY}<h2>Cơ chính ISNCSCI</h2><div class="hinh"><ul class="bac">${COCHINH.map(q=>hangKham(q,KHAMCO[q][0],'','c'+q,'co:'+q)).join('')}</ul></div><h2>Cơ nên thử thêm</h2><div class="hinh"><ul class="bac">${Object.entries(KHAMTHEM).map(([k,x])=>hangKham(x[1].match(/\((..)/)[1],x[0],'','t'+k,'co:'+k)).join('')}</ul></div><h2>Phản xạ gân xương</h2><div class="hinh"><ul class="bac">${Object.entries(KHAMPX).map(([k,x])=>hangKham(maPX(x),x[0],'','p'+k,'px:'+k)).join('')}</ul></div>
    <h2>Bậc cơ</h2><div class="hinh">${bang(null,[['0','Không co'],['1','Sờ hoặc nhìn thấy co cơ, không cử động'],['2','Cử động hết tầm khi đã loại bỏ trọng lực'],['3','Cử động hết tầm chống trọng lực'],['4','Chống được một phần sức cản'],['5','Chống được sức cản bình thường']])}</div>`;moHang(n);$('button.mo',n)?.click()}
  })[id]()}

/* ================= Trang 5: phụ lục ================= */
const luiPL='<a class="lui" href="#/phuluc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Phụ lục</a>';
const nguonNho=ds=>ds&&ds.length?`<p class="nguonn">${ds.map(k=>`<a href="${NG[k][1]}" target="_blank" rel="noopener">${NG[k][0]}</a>`).join('')}</p>`:'';
const NHOMMO=[['Cổ',['acdf','cosau']],['Ngực và thắt lưng, vào từ phía sau',['vitcuong','nhandia','plif','tlif','wiltse']],['Thắt lưng, vào từ phía trước hoặc bên',['alif','olif','llif','thandot']]];
const BIAMO={acdf:4,cosau:2,vitcuong:4,nhandia:4,plif:5,tlif:5,wiltse:3,alif:5,olif:5,llif:5,thandot:5};
function trangPhuluc(){
  app.innerHTML=`<h1>Phụ lục</h1><h2 style="margin-top:.4rem">Lưu đồ xử trí</h2><ul class="muc mucld">${LD.map(l=>`<li><a href="#/luudo/${l.id}"><div><b>${l.t}</b><span>${l.ng}</span></div></a></li>`).join('')}<li><a href="#/diemgay/tlics"><div><b>Máy tính điểm gãy</b><span>TLICS, TL AOSIS, SLIC</span></div></a></li></ul>
  ${NHOMMO.map(([t,ds])=>`<h2>${t}</h2><ul class="muc">${ds.map(id=>{const m=MO.find(x=>x.id===id);return `<li><a href="#/mo/${id}">${m.thi[BIAMO[id]][3][0]()}<div><b>${m.t}</b><span>${m.ng}</span></div></a></li>`}).join('')}</ul>`).join('')}
  <div class="cuoi"><p class="phu">Hình mổ là sơ đồ tự vẽ, giản lược, để nhớ đường vào và chỗ dễ tổn thương. Không thay cho sách mổ và người hướng dẫn. Lưu đồ tóm tắt từ hướng dẫn ghi ở từng bước; nơi bạn làm có phác đồ riêng thì theo phác đồ đó.</p></div>`}

/* ---------- lưu đồ ---------- */
const chonLD={};let kieuLD='buoc',cuonLD=false;
/* đặt sẵn câu trả lời rồi mở lưu đồ ở đúng nhánh. tl: {nút: câu trả lời} */
function moNhanh(id,tl){const N=LD.find(x=>x.id===id).n;chonLD[id]=Object.fromEntries(Object.entries(tl).map(([k,t])=>[k,N[k].ra.findIndex(r=>r[0]===t)]));kieuLD='buoc';cuonLD=true;location.hash='#/luudo/'+id}
function trangLuudo(id){const L=LD.find(x=>x.id===id);if(!L)return trangPhuluc();const C=chonLD[id]=chonLD[id]||{};
  app.innerHTML=`${luiPL}<h1>${L.t}</h1>${doan([['buoc','Từng bước'],['ca','Toàn bộ']],kieuLD,'Cách xem')}<div class="nd"></div>`;const n=$('.nd');
  batChon($('.doan'),k=>{kieuLD=k;ve()});
  const lk=x=>x.lk?`<p class="lk">${x.lk.map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</p>`:'';
  const hop=(x,them='')=>`<div class="nut_ ${x.k}"><b>${x.t}</b>${x.nd?`<p>${x.nd}</p>`:''}${them}${lk(x)}${nguonNho(x.ng)}</div>`;
  function duong(){const d=[];let i=L.dau;while(i){const x=L.n[i];d.push(i);if(x.k==='hoi'){if(C[i]===undefined)break;i=x.ra[C[i]][1]}else i=x.tiep}return d}
  function buoc(cuon){const d=duong();
    n.innerHTML=`<ol class="ld">${d.map((i,j)=>{const x=L.n[i],p=d[j-1],px=p&&L.n[p];
      return `<li data-i="${i}">${px?`<span class="noil">${px.k==='hoi'?`<i>${px.ra[C[p]][0]}</i>`:''}</span>`:''}${hop(x,x.k==='hoi'?`<div class="chon">${x.ra.map(([t],q)=>`<button type="button" data-i="${i}" data-q="${q}" aria-pressed="${C[i]===q}">${t}</button>`).join('')}</div>`:'')}</li>`}).join('')}</ol>${Object.keys(C).length?'<p style="margin-top:1.1rem"><button type="button" class="nut nhe lai">Làm lại từ đầu</button></p>':''}`;
    if(cuon){const c=n.querySelector(`[data-i="${cuon}"]`)?.closest('li')?.nextElementSibling;c&&c.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
  function toanbo(){const vao={};Object.values(L.n).forEach(x=>{(x.ra||[]).forEach(r=>vao[r[1]]=(vao[r[1]]||0)+1);if(x.tiep)vao[x.tiep]=(vao[x.tiep]||0)+1});
    const xong=new Set(),cho=[];const ten=i=>L.n[i].t;
    const re=(i,goc)=>{if(!goc&&vao[i]>1){if(!xong.has(i)&&!cho.includes(i))cho.push(i);return `<p class="tiepl">Đi tiếp: ${ten(i)}</p>`}
      xong.add(i);const x=L.n[i];return hop(x)+(x.ra?`<div class="nhanhs">${x.ra.map(([t,k])=>`<div class="nhanhl"><span class="noil"><i>${t}</i></span>${re(k)}</div>`).join('')}</div>`:x.tiep?`${vao[x.tiep]>1?'':'<span class="noil"></span>'}${re(x.tiep)}`:'')};
    const thu=Object.keys(L.n);let h=re(L.dau,true);while(cho.length){cho.sort((a,b)=>thu.indexOf(a)-thu.indexOf(b));const i=cho.shift();if(!xong.has(i))h+=`<span class="noil"></span>${re(i,true)}`}
    n.innerHTML=`<div class="ld ca">${h}</div>`}
  n.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.classList.contains('lai')){Object.keys(C).forEach(k=>delete C[k]);buoc();scrollTo(0,0);return}
    const d=duong(),v=d.indexOf(b.dataset.i);d.slice(v+1).forEach(k=>delete C[k]);C[b.dataset.i]=+b.dataset.q;buoc(b.dataset.i)});
  const ve=()=>kieuLD==='ca'?toanbo():buoc();ve();if(cuonLD){cuonLD=false;const c=$$('.ld>li',n).at(-1);c&&setTimeout(()=>c.scrollIntoView({block:'center'}),0)}}

/* ---------- điểm gãy ---------- */
const chonDG={tlics:[],aosis:[],slic:[]};
function trangDiemgay(k){if(!DG[k])k='tlics';
  app.innerHTML=`${luiPL}<h1>Máy tính điểm gãy</h1>${doan(Object.entries(DG).map(([a,b])=>[a,b.t]),k,'Thang điểm')}<div class="nd"></div>`;
  batChon($('.doan'),x=>{k=x;history.replaceState(null,'','#/diemgay/'+x);ve()});
  function ve(){const G=DG[k],S_=chonDG[k];const n=el('<div class="nd"></div>');$('.nd').replaceWith(n);
    n.innerHTML=`<p class="phu" style="margin-top:.7rem">${G.v}.</p><p class="luu">${KHONGDG}</p><div class="hinh"><div class="ket"><span class="ais"></span><div><b class="mt"></b><p class="toi"></p></div></div>${G.g.map(([t,ds],i)=>`<h3>${t}</h3><div class="chon" data-g="${i}">${ds.map(([x,d],q)=>`<button type="button" data-q="${q}" aria-pressed="${S_[i]===q}">${x} <i>${d}</i></button>`).join('')}</div>`).join('')}</div><div class="chepg">${NUTCHEP}</div>${nguonNho(G.ng)}`;
    const f=()=>{const du=G.g.filter((_,i)=>S_[i]===undefined).length,A=$('.ais',n),M=$('.mt',n),P=$('.toi',n);$('.chepg',n).hidden=du>0;
      if(du){A.textContent='?';A.style.color='var(--phu)';M.textContent=`Còn ${du} mục chưa chọn`;P.innerHTML='';return}
      const d=G.g.reduce((a,[,ds],i)=>a+ds[S_[i]][1],0),kh=G.khac&&G.khac(S_),[t,c]=kh||G.kq(d);A.textContent=kh&&c==='m'?'!':d;A.style.color=c==='c'?'var(--dung)':c==='x'?'var(--canh)':'';M.textContent=t;
      const dich=G.den(d,S_),nh=dich.a0==='Có'?'Xem hướng xử trí cột sống dính khớp':dich.d1||dich.c1||(c==='m'&&!kh)?'Xem nhánh này trong lưu đồ':'Mở lưu đồ để cân nhắc tiếp';
      P.innerHTML=`<button type="button" class="link">${nh}</button>`;$('button',P).onclick=()=>moNhanh('gay',dich);
      $('.chepkq',n).onclick=()=>chep([`${G.t} (${gioKham()}): ${d} điểm. ${t}.`,...G.g.map(([q,ds],i)=>`${q}: ${ds[S_[i]][0]}`)].join('\n'))};
    $$('.chon',n).forEach(g=>batChon(g,()=>{S_[+g.dataset.g]=$$('button',g).findIndex(b=>b.getAttribute('aria-pressed')==='true');f()}));f()}
  ve()}

/* ---------- các thì mổ ---------- */
const thiMo={};
function trangMo(id){const M=MO.find(x=>x.id===id);if(!M)return trangPhuluc();
  document.body.classList.add('cokeo');
  app.innerHTML=`${luiPL}<h1>${M.t}</h1><div class="nd"></div><h2>Tóm tắt</h2><div class="hinh">${bang(null,M.bang)}</div><h2>Nguồn</h2><p class="nguonn">${M.ngn.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</p>`;
  const N=M.thi.length,keo=thanhCo(`<div class="keo"><output></output><button type="button" class="buoc" data-d="-1" aria-label="Thì trước">−</button><div class="r"><input type="range" min="0" max="${N-1}" value="${thiMo[id]||0}" aria-label="Thì mổ"><div class="vachm" aria-hidden="true">${M.thi.map((_,i)=>`<span style="flex:1">${i+1}</span>`).join('')}</div></div><button type="button" class="buoc" data-d="1" aria-label="Thì sau">+</button></div>`);
  don=()=>{keo.remove();document.body.classList.remove('cokeo')};
  const r=$('input',keo),n=$('.nd');
  const ve=()=>{const i=+r.value,[t,m,c,h]=M.thi[i];thiMo[id]=i;vach(r);$('output',keo).textContent=`${i+1}/${N}`;
    n.innerHTML=`<div class="hinh thi"><h3>${i+1}. ${t}</h3>${c?`<p class="gap"><b>Coi chừng.</b> ${c}</p>`:''}<div class="cachinh${h.length>1?' doi2':''}">${h.map(f=>f()).join('')}</div><p>${m}</p></div>${h.some(f=>/m-khe|m-nguy|m-cat/.test(f()))?'<p class="phu" style="margin-top:.5rem">Khoảng trống giữa hai van là đường vào. Vòng đỏ là chỗ dễ tổn thương. Viền đỏ đứt là phần đã cắt.</p>':''}`};
  r.addEventListener('input',ve);keo.addEventListener('click',e=>{const x=e.target.closest('.buoc');if(x){r.value=+r.value+ +x.dataset.d;ve()}});ve()}

/* ---------- điều hướng ---------- */
function di(){don&&don();don=null;$('.tbao')?.remove();const [,a='',b,c,k4]=location.hash.split('/');
  $$('nav a').forEach(x=>x.dataset.k===(a==='muc'?'':['luudo','mo','diemgay'].includes(a)?'phuluc':a)?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
  document.title={tim:'Tìm mức',diem:'Chấm điểm',benh:BENH[b]?.[0]||'Bệnh cảnh',phuluc:'Phụ lục',luudo:LD.find(x=>x.id===b)?.t,mo:MO.find(x=>x.id===b)?.t,diemgay:'Máy tính điểm gãy'}[a]||'Khám cột sống';scrollTo(0,0);
  a==='tim'?trangTim():a==='diem'?trangDiem(b):a==='benh'?trangBenh(b):a==='phuluc'?trangPhuluc():a==='luudo'?trangLuudo(b):a==='mo'?trangMo(b):a==='diemgay'?trangDiemgay(b):trangMuc(b,c&&decodeURIComponent(c),k4)}
addEventListener('hashchange',di);di();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
