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
const S={che:'tuy',tuy:vt('C6'),re:vt('L5'),duoi:3,kieu:'ht',lop:'da',mo:null,vtd:'be'};
let don=null; // dọn thanh cố định khi đổi trang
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
  const n=el(`<div class="hinh"><h3>Cơ chế</h3><div class="b"></div><div class="a co2"></div><label class="keot">${T.keo}<input type="range" min="0" max="100" value="70"></label><p>${T.cc} <span class="phu">Hình vẽ ở cột sống cổ.</span></p>
  <h3>Vì sao mất như vậy</h3>${duongTruyen(k)}<p class="chugiai"><span><i style="background:#b23a2c"></i>Vận động</span><span><i style="background:#2b63ad"></i>Cảm giác sâu</span><span><i style="background:#b58100"></i>Đau, nhiệt</span></p><p class="kq">${T.vi}</p><p class="kq phu">${T.tl}</p></div>`);
  const m=matCat();$('.b',n).append(m);const v=()=>{$('.a',n).innerHTML=veCoChe(loai,t);m.dat(k,t)};
  const r=$('input',n);vach(r);r.addEventListener('input',()=>{t=r.value/100;vach(r);v()});v();return n}

/* ================= Trang 1: thanh trượt mức ================= */
const CHE=[['tuy','Tủy'],['re','Rễ'],['duoi','Đuôi ngựa']];
const DIADUOI=['L1–L2','L2–L3','L3–L4','L4–L5','L5–S1'];
const VITRIDIA={C3:null,C4:['C',0],C5:['C',1],C6:['C',2],C7:['C',3],C8:['C',4],L1:['L',-1],L2:['L',0],L3:['L',1],L4:['L',2],L5:['L',3],S1:['L',4]};
function trangMuc(a,b){
  if(CHE.some(x=>x[0]===a)){S.che=a;if(b&&a!=='duoi'&&vt(b)>=0)S[a]=vt(b)}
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
      batChon($('.kieu .doan'),x=>{S.kieu=x;ve()});nd.innerHTML='<p class="chinhd"></p><div class="ghi"></div><div class="hinh doi1"></div><div class="cc"></div><div class="kham"></div>';dangKieu=null}
    const D2=vt('D2');
    toDa(ng,(q,b)=>{const j=vt(q);if(j<i)return'';
      if(K==='ht')return j===i?'chon1':'mat';
      if(K==='tt')return j<=Math.max(D2,i+2)?'dn':'nhe';
      if(K==='bs')return b==='R'?(j===i?'mat':'sau'):j>=i+2?'dn':'';
      return K==='tr'?'dn':'sau'});
    toCo(ng,(rs,b)=>{const j=vt(goc(rs[0]));if(j<i||K==='sa')return'';if(K==='tt')return j<=vt('D1')?'mat':'giam';if(K==='bs')return b==='R'?'mat':'';return'mat'});
    diemThu(ng,S.lop==='da'?[[k,'R',hien(k)]]:[]);
    if(S.lop==='co')chuGiai(K==='sa'?[['than','Sức cơ còn']]:K==='tt'?[['mat','Yếu nặng'],['giam','Yếu nhẹ hơn']]:[['mat','Liệt'],['than','Còn']]);
    else chuGiai({ht:[['chon1','Mức bắt đầu mất'],['mat','Mất hết']],tt:[['dn','Mất đau, nhiệt'],['nhe','Giảm ít']],bs:[['mat','Mất hết tại mức'],['sau','Mất sâu'],['dn','Mất đau, nhiệt']],tr:[['dn','Mất đau, nhiệt. Sâu còn']],sa:[['sau','Mất sâu. Đau nhiệt còn']]}[K]);
    $('.chinhd').innerHTML=`<b>${T.ten}, từ đoạn ${hien(k)}</b>Ngang thân đốt ${DOT[k]}. Cảm giác bắt đầu đổi ở ${TENDA[k]}. Ghi hồ sơ mức thần kinh ${i?hien(MUC[i-1]):'C1'}, là đoạn cuối cùng còn bình thường.`;
    $('.ghi').innerHTML=K==='tt'&&i>vt('D1')?'<p class="luu">Tủy trung tâm gần như chỉ gặp ở cổ. Ở ngực thì nghĩ rỗng tủy hoặc u trong tủy.</p>':K==='ht'&&i<=vt('C5')?'<p class="gap"><b>Nguy cơ suy hô hấp.</b> Đếm nhịp thở, xem thở bụng, chuẩn bị đường thở.</p>':'';
    veDoi(i);
    if(dangKieu!==K){dangKieu=K;const c=$('.cc');c.innerHTML='<h2>Mặt cắt tủy và cơ chế</h2>';c.append(el(`<div class="hinh">${bang(['','Dưới mức tổn thương'],[['Vận động',T.vd],['Cảm giác sâu',T.s],['Đau, nhiệt',T.d]])}</div>`),khoiCoChe(K))}
    // bảng khám
    const st=q=>{const j=vt(q);if(j<i||K==='sa')return tt('c','Còn');if(K==='tt')return tt(j<=vt('D1')?'m':'x',j<=vt('D1')?'Yếu nặng':'Yếu nhẹ');if(K==='bs')return tt('m','Liệt bên phải');return tt('m',j===i?'Yếu hoặc liệt':'Liệt')};
    const px=q=>{const j=vt(q),z={nd:'C6',tq:'C6',td:'C7',goi:'L4',got:'S1'};if(K==='sa')return tt('x','Giảm hoặc mất');return j>i?tt('x','Mất, rồi tăng'):null};
    const pxs=(kx,q)=>{const lo=vt(q),hi={nd:vt('C6'),tq:vt('C6'),td:vt('C7'),goi:vt('L4'),got:vt('S1')}[kx];if(hi<i)return tt('c','Bình thường');if(K==='sa')return tt('x','Có thể giảm');if(lo<=i&&i<=hi)return tt('m','Giảm hoặc mất');return tt('x','Mất, sau tăng')};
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
    const i=S.re,k=MUC[i],R=RE[k];nhan(hien(k));$('.kieu').innerHTML='';$('.kieu').style.marginTop='0';khung='re';
    toDa(ng,(q,b)=>q===k&&b==='R'?'mat':'');toCo(ng,(rs,b)=>b!=='R'?'':rs[0]===k||rs.includes(k+'!')?'mat':rs.map(goc).includes(k)?'giam':'');
    diemThu(ng,S.lop==='da'?[[k,'R',hien(k)]]:[]);
    chuGiai(S.lop==='da'?[['mat','Vùng đau và tê (vẽ bên phải)']]:[['mat','Cơ yếu nhiều'],['giam','Yếu ít']]);
    const v=VITRIDIA[k],L=v&&v[0]==='L';if(!v||(k==='S1'&&S.vtd==='lo'))S.vtd='be';if(k==='L1'&&S.vtd==='gi')S.vtd='be';
    nd.innerHTML=`<p class="chinhd"><b>Rễ ${hien(k)}</b>${R.dau}.</p>${i>=vt('S2')?'<p class="gap"><b>Đau hoặc tê cả hai bên, kèm bí tiểu:</b> xử trí như hội chứng đuôi ngựa cho tới khi loại trừ được.</p>':''}
    <div class="hinh">${bang(null,[['Thử cảm giác',TENDA[k].charAt(0).toUpperCase()+TENDA[k].slice(1)],['Cơ yếu',R.yeu],['Phản xạ',R.px],...(R.dia?[['Đĩa hay gây',R.dia]]:[])])}
    ${R.co?`<ul class="bac" style="border-top:1px solid var(--ke)">${R.co.map(q=>{const x=KHAMCO[q]||KHAMTHEM[q];return hangKham(KHAMCO[q]?q:x[1].match(/\((..)/)[1],x[0],'<span class="phu">Cách khám</span>','r'+q,'co:'+q)}).join('')}</ul>`:''}</div>
    ${v?'<h2>Đĩa nào ép rễ này</h2><div class="hinh dr"></div>':''}
    <h2>Dễ nhầm với</h2><div class="hinh"><ul class="ds">${R.nham.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
    moLai(nd);if(!v)return;
    const veDr=()=>{const lo=L&&S.vtd==='lo';const ix=lo?v[1]+1:v[1];const o=diaRe(v[0],ix,S.vtd);
      const cc=S.vtd==='gi'?(L?`Khối lớn ở giữa ép cả bao màng cứng: nguy cơ hội chứng đuôi ngựa.`:`Khối ở giữa ép thẳng vào tủy, không phải rễ: tìm Hoffmann, Babinski.`):L?(S.vtd==='be'?`Hay gặp nhất. Dây chằng dọc sau yếu nhất ở hai bên nên nhân đĩa lọt ra đó. Rễ ${k} đang đi xuống ngang qua đĩa ${o.dia} thì bị ép.`:`Ít gặp. Khối thoát vị nằm ngoài lỗ liên hợp, ép rễ ${k} vừa chui ra ở ngay tầng ${o.dia}. Thường đau rát dữ vì ép vào hạch rễ sau.`):`Rễ cổ đi ngang ra ngoài nên thoát vị sau bên hay hẹp lỗ liên hợp ở ${o.dia} đều ép rễ ${k}.`;
      const ds=[['be','Sau bên'],['lo','Ngoài lỗ liên hợp'],['gi','Chính giữa']].filter(([q])=>!(k==='S1'&&q==='lo')&&!(k==='L1'&&q==='gi')).map(([q,t])=>[q,!L&&q==='lo'?'Lỗ liên hợp':t]);
      const d=$('.dr');d.innerHTML=`${chon(ds,S.vtd,'Vị trí thoát vị')}${o.svg}<p><b>Đĩa ${o.dia}.</b> ${cc}</p><p class="phu" style="margin-top:.4rem">Nhìn từ phía sau, đã bỏ cung sau. Khối xanh là nhân đĩa thoát vị.</p>`;batChon($('.chon',d),x=>{S.vtd=x;veDr()})};veDr()}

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
const TRONG=()=>({da:{R:[],L:[]},co:{R:[],L:[]},px:{R:{},L:{}},tuy:[],tron:[]});
let D=TRONG(),cachCham='mot';
function trangTim(){
  document.body.classList.add('cokeo');
  const hang=(ds,l)=>`<div class="dong2 dau2"><span></span><span>Phải</span><span>Trái</span></div>${Object.entries(ds).map(([k,x])=>`<div class="dong2"><span>${x.t}</span>${['R','L'].map(b=>`<button type="button" data-l="${l}" data-k="${k}" data-b="${b}" aria-label="${x.t} bên ${TENBEN[b]}"></button>`).join('')}</div>`).join('')}`;
  app.innerHTML=`<h1>Tìm mức từ dấu hiệu</h1><p class="phu">Chạm vào vùng tê trên hình, rồi chọn cơ yếu và phản xạ.</p><div style="margin:.6rem 0 0">${chon([['mot','Từng vùng'],['ben','Từ đó xuống, một bên'],['hai','Từ đó xuống, hai bên']],cachCham,'Cách chạm')}</div><div class="venguoi"></div><p class="phu te"></p>
  <h2>Cơ yếu</h2><div class="hinh">${hang(DONGTAC,'co')}</div><h2>Phản xạ gân xương</h2><div class="hinh"><p class="phu">Bấm một lần là giảm, hai lần là tăng.</p>${hang(PHANXA,'px')}</div>
  <h2>Dấu tháp, dáng đi</h2><div class="chon nhieu" data-l="tuy">${[['hoffmann','Hoffmann'],['babinski','Babinski'],['clonus','Rung giật bàn chân'],['dang','Đi loạng choạng, tay vụng']].map(([k,t])=>`<button type="button" data-k="${k}">${t}</button>`).join('')}</div>
  <h2>Cơ tròn, đáy chậu</h2><div class="chon nhieu" data-l="tron">${[['bi','Bí tiểu hoặc tiểu không kiểm soát'],['yen','Tê yên ngựa'],['hm','Hậu môn nhão']].map(([k,t])=>`<button type="button" data-k="${k}">${t}</button>`).join('')}</div>
  <h2 id="kqt">Kết quả</h2><div class="kqs"></div><p style="margin-top:1rem"><button type="button" class="nut nhe xoa">Xóa hết, khám người khác</button></p>`;
  const ng=hinhNguoi();ng.classList.add('bam');$('.venguoi').append(ng);
  const bar=thanhCo('<button type="button" class="tomtat"><b></b><span></span></button>');bar.addEventListener('click',()=>$('#kqt').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));don=()=>{bar.remove();document.body.classList.remove('cokeo')};
  batChon($('.chon',app),k=>cachCham=k);
  ng.addEventListener('click',e=>{const p=e.target.closest('.da [data-k]');if(!p)return;const {k,b}=p.dataset,co=D.da[b].includes(k);
    const ks=cachCham==='mot'?[k]:MUC.slice(vt(k));for(const x of cachCham==='hai'?['R','L']:[b]){const s=new Set(cachCham==='mot'?D.da[x]:D.da[x].filter(q=>vt(q)<vt(k)&&!co));ks.forEach(q=>co?s.delete(q):s.add(q));D.da[x]=[...s].sort((a,c)=>vt(a)-vt(c))}ve()});
  app.addEventListener('click',xl);const cu=don;don=()=>{cu();app.removeEventListener('click',xl)};
  function xl(e){const b=e.target.closest('button');if(!b)return;const {l,k}=b.dataset,s=b.dataset.b;
    if(l==='co'){const a=D.co[s];a.includes(k)?a.splice(a.indexOf(k),1):a.push(k);ve()}
    else if(l==='px'){const o=D.px[s];o[k]=o[k]==='giam'?'tang':o[k]==='tang'?undefined:'giam';if(!o[k])delete o[k];ve()}
    else if(b.parentElement.dataset.l){const a=D[b.parentElement.dataset.l];a.includes(k)?a.splice(a.indexOf(k),1):a.push(k);ve()}
    else if(b.classList.contains('xoa')){D=TRONG();ve();scrollTo(0,0)}}
  function ve(){
    toDa(ng,(k,b)=>D.da[b].includes(k)?'mat':'');
    const te=['R','L'].filter(b=>D.da[b].length).map(b=>{const v=D.da[b].map(vt),lien=v.at(-1)-v[0]===v.length-1&&v.length>2;return `bên ${TENBEN[b]}: ${lien?hien(MUC[v[0]])+' tới '+hien(MUC[v.at(-1)]):D.da[b].map(hien).join(', ')}`});
    $('.te').textContent=te.length?'Tê '+te.join('; ')+'.':'Chưa chọn vùng tê nào.';
    $$('.dong2 button').forEach(b=>{const {l,k}=b.dataset,s=b.dataset.b;if(l==='co'){const y=D.co[s].includes(k);b.textContent=y?'Yếu':'';b.className=y?'b1x':'';b.setAttribute('aria-pressed',y)}else{const v=D.px[s][k];b.textContent=v==='giam'?'Giảm':v==='tang'?'Tăng':'';b.className=v==='giam'?'b1x':v==='tang'?'b2x':''}});
    $$('.nhieu button').forEach(b=>b.setAttribute('aria-pressed',D[b.parentElement.dataset.l].includes(b.dataset.k)));
    const r=timMuc(D),q=$('.kqs');
    if(!r.n){q.innerHTML='<p class="phu">Chọn ít nhất một dấu hiệu ở trên.</p>';bar.innerHTML='<b>Chưa có dấu hiệu nào</b>';bar.classList.remove('gapm');return}
    const li=(ds,c)=>ds.map(x=>`<li class="${c}">${x}</li>`).join('');
    const ten=x=>x.loai==='duoi'?(x.umn?'Rối loạn cơ tròn kèm dấu tháp':'Nghi hội chứng đuôi ngựa'):x.loai==='tuy'?mucTuy(x)[0]:`Rễ ${hien(x.k)} bên ${TENBEN[x.b]}`;
    const mucTuy=x=>{const c=x.cao&&(!x.tren||vt(x.cao)<=vt(x.tren.k));
      if(c)return[`Nghi tổn thương tủy, đoạn ${hien(x.cao)}`,`Dấu tại chỗ cao nhất: ${thuong(x.vi.join(', '))}. Đoạn ${hien(x.cao)} nằm ngang thân đốt ${DOT[x.cao]}.`,x.cao];
      if(x.tren)return[`Nghi tổn thương tủy, phía trên đoạn ${hien(x.tren.k)}`,`${x.tren.t}: cung phản xạ còn nguyên nhưng mất kiềm chế, nên tổn thương nằm cao hơn ${hien(x.tren.k)}.`,null];
      return['Nghi tổn thương tủy','Chưa đủ dấu tại chỗ để định mức. Thử cảm giác bằng kim từ dưới lên để tìm ranh giới.',null]};
    q.innerHTML=r.kq.map((x,i)=>{
      if(x.loai==='duoi')return `<div class="kqm gapm"><h3>${ten(x)}</h3><ul>${li(x.kh,'k')}${li(x.kg,'x')}</ul><p><b>Chụp cộng hưởng từ cấp cứu, đo nước tiểu tồn lưu, thăm hậu môn.</b></p><p><a href="#/muc/duoi">Xem đuôi ngựa</a></p></div>`;
      if(x.loai==='tuy'){const m=mucTuy(x);return `<div class="kqm nhat"><h3>${m[0]}</h3><p>${m[1]}</p><ul>${li(x.kh,'k')}${li(x.kg,'x')}</ul>${m[2]?`<p><a href="#/muc/tuy/${m[2]}">Xem tủy ${hien(m[2])}</a></p>`:''}</div>`}
      const them=[...Object.entries(DONGTAC).filter(([k,y])=>(y.r[x.k]||0)>=1.6&&!D.co[x.b].includes(k)).map(([,y])=>thuong(y.t)),...Object.entries(PHANXA).filter(([k,y])=>(y.r[x.k]||0)>=1.4&&!D.px[x.b][k]).map(([,y])=>'phản xạ '+thuong(y.t)),...(D.da[x.b].includes(x.k)?[]:[`cảm giác ở ${TENDA[x.k]}`])];
      return `<div class="kqm${i===0?' nhat':''}"><h3>${ten(x)}</h3><p>Khớp ${x.kh.length} trên ${x.tong} dấu hiệu cùng bên.</p><ul>${li(x.kh,'k')}${li(x.kg,'x')}</ul>${them.length?`<p class="phu">Nên thử thêm: ${them.join(', ')}.</p>`:''}<p><a href="#/muc/re/${x.k}">Xem rễ ${hien(x.k)}</a></p></div>`}).join('')+(r.kq.some(x=>x.loai==='re')?'<p class="phu" style="margin-top:.7rem">Nếu dấu hiệu khớp với một dây thần kinh ngoại biên hơn là một rễ, xem mục "Dễ nhầm với" của rễ đó.</p>':'')||'<p class="phu">Các dấu hiệu chưa khớp với một rễ nào. Nghĩ tới nhiều rễ, đám rối hoặc dây thần kinh ngoại biên.</p>';
    const d=r.kq[0];bar.innerHTML=d?`<b>${ten(d)}</b><span>Vì sao</span>`:'<b>Chưa khớp với một rễ nào</b>';bar.classList.toggle('gapm',d?.loai==='duoi')}
  ve()}

/* ================= Trang 3: chấm điểm ================= */
const benT=()=>({lt:{},pp:{},m:{},phu:false});
let phieu={R:benT(),L:benT(),vac:null,dap:null},nhanh={cg:{R:null,L:null},duoi:null,m:{R:{},L:{}},s45:null,vac:null,dap:null},mj=[5,7,3,3],tabDiem='nhanh',butC=2,butV=5,xuong=true;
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
  function ketQua(x,day){const r=isncsci(x),n=$('.kqd');
    const vi={A:'S4–5 không còn cảm giác lẫn vận động.',B:'S4–5 còn cảm giác, nhưng không có cử động nào thấp hơn mức vận động quá 3 mức.',C:`Còn vận động dưới mức. ${r.nua?`${r.nua[0]} trên ${r.nua[1]} cơ chính dưới mức đạt bậc 3 trở lên, chưa tới một nửa.`:''}`,D:`Còn vận động dưới mức. ${r.nua?`${r.nua[0]} trên ${r.nua[1]} cơ chính dưới mức đạt bậc 3 trở lên, từ một nửa trở lên.`:''}`,E:'Mọi thứ bình thường. Chỉ ghi E khi trước đó đã có tổn thương tủy.',ND:'Có mục không thử được nên chưa xếp độ được.'}[r.ais];
    const z=k=>k==='NA'?'Không áp dụng':mucT(k);
    n.innerHTML=`<div class="hinh"><div class="ket${r.ais==='E'?' e':''}"><span class="ais">${r.ais}</span><div><b>AIS ${r.ais==='ND'?'chưa xác định':r.ais}, mức thần kinh ${mucT(r.nli)}</b><p>${vi}</p></div></div>
    ${bang(['','Phải','Trái'],[['Mức cảm giác',mucT(r.R.cg),mucT(r.L.cg)],['Mức vận động',mucT(r.R.vd),mucT(r.L.vd)],...(r.ais!=='E'?[['Còn sót lại, cảm giác',z(r.R.zc),z(r.L.zc)],['Còn sót lại, vận động',z(r.R.zv),z(r.L.zv)]]:[]),['Điểm vận động tay',`${r.diem.uer}/25`,`${r.diem.uel}/25`],['Điểm vận động chân',`${r.diem.ler}/25`,`${r.diem.lel}/25`],...(day?[['Chạm nhẹ',`${r.diem.ltr}/56`,`${r.diem.ltl}/56`],['Châm kim',`${r.diem.ppr}/56`,`${r.diem.ppl}/56`]]:[])])}
    <p class="phu" style="margin-top:.5rem">"Còn sót lại" là vùng bảo tồn một phần (ZPP): đoạn thấp nhất còn chút chức năng.${r.ais==='A'||r.ais==='B'?' Đang sốc tủy thì chưa chốt độ, khám lại trong 72 giờ đầu.':''}</p>${r.nli!=='INT'&&r.nli!=='ND'&&r.nli!=='C1'&&r.nli!=='S4-5'?`<p style="margin-top:.5rem"><a href="#/muc/tuy/${MUC[vt(r.nli)+1]}">Xem hình tổn thương dưới mức ${hien(r.nli)}</a></p>`:''}</div>`;
    datBar(r.ais==='ND'?`Mức ${mucT(r.nli)}, AIS chưa xác định`:r.nli==='INT'?'Bình thường':`AIS ${r.ais}, mức ${mucT(r.nli)}`,'Xem')}

  function veNhanh(){thanh();const o=nhanh,ds=['Từ C2 đã mất',...MUC.map(hien)];
    const n=$('.nd');n.innerHTML=`<p class="phu" style="margin-top:.7rem">Vài phút tại giường: tìm ranh giới cảm giác, thử 10 cơ mỗi bên, thăm hậu môn. Cần ghi hồ sơ đủ thì dùng ISNCSCI.</p>
    <h2>1. Cảm giác</h2><div class="hinh"><p>Thử kim từ dưới lên. Kéo tới khoanh thấp nhất <b>còn bình thường</b>.</p><div class="muc1" style="margin-top:.6rem">${['R','L'].map(b=>`<div><div class="hang"><span>Bên ${TENBEN[b]}</span><output data-o="${b}"></output></div><input type="range" min="0" max="28" value="${o.cg[b]??14}" data-s="${b}" aria-label="Mức cảm giác bên ${TENBEN[b]}"><p class="phu" data-m="${b}"></p></div>`).join('')}</div><p style="margin:.7rem 0 .4rem">Dưới mức đó thì</p>${doan([['0','Mất hẳn'],['1','Còn nhưng giảm']],o.duoi===null?'':String(o.duoi),'Cảm giác dưới mức','dd')}</div>
    <h2>2. Vận động</h2><div class="hinh"><p class="phu">Chọn bậc cơ, rồi chạm vào ô.</p>${butVD()}<label class="tich"><input type="checkbox" ${xuong?'checked':''}>Điền luôn các cơ bên dưới</label><div class="co10"><span></span><span class="phu" style="text-align:center">Phải</span><span class="phu" style="text-align:center">Trái</span>${COCHINH.map(k=>`<span><b>${k}</b> ${KHAMCO[k][0]}</span>${['R','L'].map(b=>`<button type="button" class="phieuo" data-k="${k}" data-b="${b}" aria-label="${KHAMCO[k][0]} bên ${TENBEN[b]}"></button>`).join('')}`).join('')}</div></div>
    <h2>3. Thăm hậu môn</h2><div class="hinh">${hm(o,CO3)}</div>
    <h2 id="kqd">Kết quả</h2><div class="kqd"></div><p style="margin-top:1rem"><button type="button" class="nut nhe xoa">Xóa hết, khám người khác</button></p>`;
    const f=()=>{for(const b of ['R','L']){$(`[data-o=${b}]`).textContent=o.cg[b]===null?'?':o.cg[b]===28?'Bình thường':o.cg[b]===0?'C1':hien(MUC[o.cg[b]-1]);$(`[data-m=${b}]`).textContent=o.cg[b]===null?'Kéo để chọn':o.cg[b]===28?'Hết cả S4–5':o.cg[b]===0?'Mất từ C2':TENDA[MUC[o.cg[b]-1]]}
      $$('.phieuo').forEach(x=>{const v=o.m[x.dataset.b][x.dataset.k];x.textContent=v??'';x.className='phieuo'+(v===undefined?'':' v-'+v)});
      const th=[];if(o.cg.R===null||o.cg.L===null)th.push('mức cảm giác');const bt=o.cg.R===28&&o.cg.L===28;if(!bt&&o.duoi===null)th.push('cảm giác dưới mức');const nm=['R','L'].reduce((a,b)=>a+COCHINH.filter(k=>o.m[b][k]===undefined).length,0);if(nm)th.push(`${nm} cơ`);if(o.vac===null||o.dap===null||(!bt&&o.s45===null))th.push('thăm hậu môn');
      if(th.length){$('.kqd').innerHTML=`<p class="phu">Còn thiếu: ${th.join(', ')}.</p>`;return datBar('Còn thiếu '+th[0],th.length>1?`và ${th.length-1} mục`:'')}
      const x={vac:o.vac,dap:o.dap};for(const b of ['R','L']){const lt={};MUC.forEach((k,i)=>lt[k]=i<o.cg[b]?2:o.duoi);if(o.cg[b]<28)lt['S4-5']=o.s45?Math.max(1,o.duoi):0;x[b]={lt,pp:{...lt},m:{...o.m[b]},phu:false}}ketQua(x,false)};
    $$('.muc1 input').forEach(r=>{vach(r);r.addEventListener('input',()=>{o.cg[r.dataset.s]=+r.value;vach(r);f()})});batChon($('.dd'),v=>{o.duoi=+v;f()});
    batChon($('.hang .chon',n),v=>butV=v==='NT'?'NT':+v);$('.tich input').addEventListener('change',e=>xuong=e.target.checked);
    $('.co10').addEventListener('click',e=>{const x=e.target.closest('.phieuo');if(!x)return;const {k,b}=x.dataset;(xuong?COCHINH.slice(COCHINH.indexOf(k)):[k]).forEach(q=>o.m[b][q]=butV);f()});
    batHm(o,CO3,f);$('.xoa').addEventListener('click',()=>{nhanh={cg:{R:null,L:null},duoi:null,m:{R:{},L:{}},s45:null,vac:null,dap:null};ve();scrollTo(0,0)});f()}

  function veDay(){thanh();const o=phieu,n=$('.nd');
    const ot=(l,k,b)=>`<button type="button" data-l="${l}" data-k="${k}" data-b="${b}" aria-label="${{lt:'Chạm nhẹ',pp:'Châm kim',m:'Vận động'}[l]} ${hien(k)} ${TENBEN[b]}"></button>`;
    n.innerHTML=`<div class="but"><div class="hang"><span class="phu" style="width:4.4rem">Cảm giác</span><div style="flex:1">${chon([2,1,0,'NT'].map(x=>[String(x),x]),String(butC),'Điểm cảm giác')}</div></div><div class="hang"><span class="phu" style="width:4.4rem">Vận động</span><div style="flex:1">${chon([5,4,3,2,1,0,'NT'].map(x=>[String(x),x]),String(butV),'Bậc cơ')}</div></div><label class="tich"><input type="checkbox" ${xuong?'checked':''}>Chạm một ô là điền luôn các ô bên dưới</label></div>
    <div class="phieu"><span class="d">Cơ<br>phải</span><span class="d">Chạm<br>phải</span><span class="d">Kim<br>phải</span><span></span><span class="d">Chạm<br>trái</span><span class="d">Kim<br>trái</span><span class="d">Cơ<br>trái</span>${MUC.map(k=>{const c=COCHINH.includes(k);return `${c?ot('m',k,'R'):'<span class="tr"></span>'}${ot('lt',k,'R')}${ot('pp',k,'R')}<span class="m">${hien(k)}</span>${ot('lt',k,'L')}${ot('pp',k,'L')}${c?ot('m',k,'L'):'<span class="tr"></span>'}`}).join('')}</div>
    <p class="phu" style="margin-top:.5rem">Cảm giác: 2 bình thường, 1 giảm hoặc tăng cảm, 0 mất. NT là không thử được.</p>
    <h2>Thăm hậu môn</h2><div class="hinh">${hm(o,CO3.slice(1))}</div>
    <h2>Cơ không chính</h2><div class="hinh"><p class="phu">Chỉ cần khi nghi độ B: tìm một cử động bất kỳ thấp hơn mức vận động quá 3 mức, ví dụ khép háng (L2), gấp gối (L5). Có thì thành độ C.</p><label class="tich"><input type="checkbox" data-phu="R" ${o.R.phu?'checked':''}>Có ở bên phải</label><label class="tich"><input type="checkbox" data-phu="L" ${o.L.phu?'checked':''}>Có ở bên trái</label></div>
    <h2 id="kqd">Kết quả</h2><div class="kqd"></div><p style="margin-top:1rem"><button type="button" class="nut nhe xoa">Xóa hết, khám người khác</button></p>`;
    const f=()=>{let t=0;$$('.phieu button').forEach(x=>{const {l,k,b}=x.dataset,v=o[b][l][k];if(v===undefined)t++;x.textContent=v??'';x.className=v===undefined?'':'v-'+(l==='m'&&(v===1||v===2)?'c'+v:v)});
      const th=t+(o.vac===null)+(o.dap===null);if(th){$('.kqd').innerHTML=`<p class="phu">Còn thiếu ${th} ô.</p>`;return datBar(`Còn thiếu ${th} ô`)}ketQua(o,true)};
    const [c1,c2]=$$('.but .chon');batChon(c1,v=>butC=v==='NT'?'NT':+v);batChon(c2,v=>butV=v==='NT'?'NT':+v);$('.but .tich input').addEventListener('change',e=>xuong=e.target.checked);
    $('.phieu').addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;const {l,k,b}=x.dataset,ds=l==='m'?COCHINH:MUC;(xuong?ds.slice(ds.indexOf(k)):[k]).forEach(q=>o[b][l][q]=l==='m'?butV:butC);f()});
    $$('[data-phu]').forEach(x=>x.addEventListener('change',()=>{o[x.dataset.phu].phu=x.checked;f()}));
    batHm(o,CO3.slice(1),f);$('.xoa').addEventListener('click',()=>{phieu={R:benT(),L:benT(),vac:null,dap:null};ve();scrollTo(0,0)});f()}

  function veMjoa(){const n=$('.nd');n.innerHTML=`<p class="phu" style="margin-top:.7rem">Đánh giá mức độ bệnh lý tủy cổ do thoái hóa. Điểm càng thấp càng nặng.</p><div class="hinh"><div class="ket"><span class="ais"></span><div><b class="mt"></b><p class="phu mp"></p></div></div>${MJOA.map(([t,ds],i)=>`<div class="mj"><div class="hang"><b>${t}</b><span class="so2" data-d="${i}"></span></div><input type="range" min="0" max="${ds.length-1}" value="${mj[i]}" data-i="${i}" aria-label="${t}"><p data-t="${i}"></p></div>`).join('')}</div><p style="margin-top:.8rem"><a href="#/benh/tuyco">Khám dấu tủy cổ</a></p>`;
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
  hoichung(){n.innerHTML=doan(Object.entries(KIEU).map(([a,b])=>[a,b.t]),S.kieu==='ht'?'tt':S.kieu,'Hội chứng','khit')+'<div class="venguoi"></div><p class="chugiai"></p><div class="x"></div>';const ng=hinhNguoi(),ng2=ng;$('.venguoi').append(ng);
    const v=k=>{S.kieu=k;const T=TYPE[k],i=vt('C6');
      // hai hình: trước tô liệt, sau tô cảm giác thì dễ lẫn, nên chỉ tô cảm giác; vận động ghi trong bảng
      toDa(ng,(q,b)=>{const j=vt(q);if(j<i)return'';if(k==='ht')return'mat';if(k==='tt')return j<=vt('D2')?'dn':'nhe';if(k==='bs')return b==='R'?(j===i?'mat':'sau'):j>=i+2?'dn':'';return k==='tr'?'dn':'sau'});
      $('.chugiai').innerHTML={ht:[['mat','Mất hết']],tt:[['dn','Mất đau, nhiệt'],['nhe','Giảm ít']],bs:[['mat','Mất hết tại mức'],['sau','Mất sâu'],['dn','Mất đau, nhiệt']],tr:[['dn','Mất đau, nhiệt. Sâu còn']],sa:[['sau','Mất sâu. Đau nhiệt còn']]}[k].map(([c,t])=>`<span><i class="i-${c}"></i>${t}</span>`).join('');
      const x=$('.x');x.innerHTML=`<p class="chinhd"><b>${T.ten}</b>Ví dụ tổn thương ở đoạn C6. <a href="#/muc/tuy">Đổi mức bằng thanh trượt</a></p><div class="hinh">${bang(['','Dưới mức tổn thương'],[['Vận động',T.vd],['Cảm giác sâu',T.s],['Đau, nhiệt',T.d]])}</div>`;x.append(khoiCoChe(k))};
    batChon($('.doan',n),v);v(S.kieu==='ht'?'tt':S.kieu)},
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
const chonLD={};let kieuLD='buoc';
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
  const ve=()=>kieuLD==='ca'?toanbo():buoc();ve()}

/* ---------- điểm gãy ---------- */
const chonDG={tlics:[],aosis:[],slic:[]};
function trangDiemgay(k){if(!DG[k])k='tlics';
  app.innerHTML=`${luiPL}<h1>Máy tính điểm gãy</h1>${doan(Object.entries(DG).map(([a,b])=>[a,b.t]),k,'Thang điểm')}<div class="nd"></div>`;
  batChon($('.doan'),x=>{k=x;history.replaceState(null,'','#/diemgay/'+x);ve()});
  function ve(){const G=DG[k],S_=chonDG[k];const n=el('<div class="nd"></div>');$('.nd').replaceWith(n);
    n.innerHTML=`<p class="phu" style="margin-top:.7rem">${G.v}.</p><div class="hinh"><div class="ket"><span class="ais"></span><div><b class="mt"></b></div></div>${G.g.map(([t,ds],i)=>`<h3>${t}</h3><div class="chon" data-g="${i}">${ds.map(([x,d],q)=>`<button type="button" data-q="${q}" aria-pressed="${S_[i]===q}">${x} <i>${d}</i></button>`).join('')}</div>`).join('')}</div>${nguonNho(G.ng)}<p style="margin-top:.6rem"><a href="#/luudo/gay">Xem lưu đồ mổ hay bảo tồn</a></p>`;
    const f=()=>{const du=G.g.filter((_,i)=>S_[i]===undefined).length;if(du){$('.ais',n).textContent='?';$('.ais',n).style.color='var(--phu)';$('.mt',n).textContent=`Còn ${du} mục chưa chọn`;return}const d=G.g.reduce((a,[,ds],i)=>a+ds[S_[i]][1],0),[t,c]=G.kq(d);$('.ais',n).textContent=d;$('.ais',n).style.color=c==='c'?'var(--dung)':c==='x'?'var(--canh)':'';$('.mt',n).textContent=t};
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
    n.innerHTML=`<div class="hinh thi"><h3>${i+1}. ${t}</h3>${h.map(f=>f()).join('')}<p>${m}</p>${c?`<p class="gap"><b>Coi chừng.</b> ${c}</p>`:''}</div>${h.some(f=>/m-khe|m-nguy|m-cat/.test(f()))?'<p class="phu" style="margin-top:.5rem">Khoảng trống giữa hai van là đường vào. Vòng đỏ là chỗ dễ tổn thương. Viền đỏ đứt là phần đã cắt.</p>':''}`};
  r.addEventListener('input',ve);keo.addEventListener('click',e=>{const x=e.target.closest('.buoc');if(x){r.value=+r.value+ +x.dataset.d;ve()}});ve()}

/* ---------- điều hướng ---------- */
function di(){don&&don();don=null;const [,a='',b,c]=location.hash.split('/');
  $$('nav a').forEach(x=>x.dataset.k===(a==='muc'?'':['luudo','mo','diemgay'].includes(a)?'phuluc':a)?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
  document.title={tim:'Tìm mức',diem:'Chấm điểm',benh:BENH[b]?.[0]||'Bệnh cảnh',phuluc:'Phụ lục',luudo:LD.find(x=>x.id===b)?.t,mo:MO.find(x=>x.id===b)?.t,diemgay:'Máy tính điểm gãy'}[a]||'Khám cột sống';scrollTo(0,0);
  a==='tim'?trangTim():a==='diem'?trangDiem(b):a==='benh'?trangBenh(b):a==='phuluc'?trangPhuluc():a==='luudo'?trangLuudo(b):a==='mo'?trangMo(b):a==='diemgay'?trangDiemgay(b):trangMuc(b,c&&decodeURIComponent(c))}
addEventListener('hashchange',di);di();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
