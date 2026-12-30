/* Mọi hình ở đây là sơ đồ tự vẽ, giản lược, không đúng tỉ lệ. */
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const tron1=x=>Math.round(x*10)/10;

/* ================= Hình người ================= */
let soTT=0;
const LUI=-60; // kéo hình sau lưng lại gần hình trước
function hinhNguoi(){
  const id='h'+(++soTT);
  const vung=(D,m)=>D.map(([k,a,b])=>{const n=k.endsWith('~');const kk=n?k.slice(0,-1):k;
    // mặt trước: nửa trái hình là bên phải người bệnh; mặt sau thì ngược lại
    const [x,y]=m==='F'?['R','L']:['L','R'];const c=n?' class="kv"':'';
    return `<path${c} data-k="${kk}" data-b="${x}" d="${a}"/><path${c} data-k="${kk}" data-b="${y}" d="${b}"/>`}).join('');
  const co=m=>THAN.co[m].map(([r,s,d])=>`<path data-r="${r}" data-b="${(m==='F')===(s===0)?'R':'L'}" d="${d}"/>`).join('');
  const nua=(r,x)=>`M694 ${1090-r}A${r} ${r} 0 0 ${x} 694 ${1090+r}Z`;
  const yen=[['S2',122],['S3',88],['S4-5',48]].map(([k,r])=>`<path data-k="${k}" data-b="L" d="${nua(r,0)}"/><path data-k="${k}" data-b="R" d="${nua(r,1)}"/>`).join('');
  return el(`<svg class="nguoi" viewBox="38 88 1314 1276" role="img" aria-label="Hình người nhìn trước và nhìn sau, chia theo khoanh da">
  <defs><clipPath id="${id}f"><path d="${THAN.vien[0]}"/></clipPath><clipPath id="${id}b"><path d="${THAN.vien[1]}"/></clipPath>
  <pattern id="${id}k" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="22" class="p1"/><rect width="11" height="22" class="p2"/></pattern></defs>
  <g class="mt"><g class="nen"><path d="${THAN.vien[0]}"/>${[...THAN.dau.F,...THAN.toc.F].map(d=>`<path class="dau" d="${d}"/>`).join('')}</g>
   <g class="da" clip-path="url(#${id}f)">${vung(THAN.da.F,'F')}</g><g class="nen"><path class="dau" d="${THAN.dau.F[0]}"/><path class="toc" d="${THAN.toc.F[0]}"/></g>
   <g class="co">${co('F')}</g><path class="moc" d="M364 572v8M298 398h5M425 398h5"/><path class="vienn" d="${THAN.vien[0]}"/></g>
  <g class="ms" transform="translate(${LUI})"><g class="nen"><path d="${THAN.vien[1]}"/></g>
   <g class="da" clip-path="url(#${id}b)"><g transform="translate(724)">${vung(THAN.da.B,'B')}</g></g><g class="nen"><path class="toc" d="${THAN.toc.B[0]}"/></g><g class="co">${co('B')}</g><path class="vienn" d="${THAN.vien[1]}"/></g>
  <g class="yen da">${yen}<circle class="hm" cx="694" cy="1090" r="9"/></g>
  <text x="364" y="1400" class="n"></text>
  <text x="694" y="1262" class="n">Đáy chậu</text><text x="600" y="978" class="n e">Trái</text><text x="788" y="978" class="n s">Phải</text>
  <text x="250" y="150" class="n e">Phải</text><text x="478" y="150" class="n s">Trái</text><text x="${1084+LUI-114}" y="150" class="n e">Trái</text><text x="${1084+LUI+114}" y="150" class="n s">Phải</text>
  <text x="560" y="250" class="n e">Trước</text><text x="826" y="250" class="n s" >Sau</text>
  <g class="diem"></g></svg>`)}
/* f(khoanh, bên) -> tên lớp; g(rễ[], bên) -> tên lớp */
function toDa(svg,f){svg.querySelectorAll('.da [data-k]').forEach(p=>{const c=f(p.dataset.k,p.dataset.b)||'';const g=p.classList.contains('kv')?'kv ':'';p.setAttribute('class',g+c)})}
function toCo(svg,f){svg.querySelectorAll('.co [data-r]').forEach(p=>{p.setAttribute('class',f(p.dataset.r.split(' '),p.dataset.b)||'')})}
function diemThu(svg,ds){ // [[khoanh, bên]]
  svg.querySelector('.diem').innerHTML=ds.map(([k,b,nhan])=>{const p=THAN.diem[k];if(!p)return'';const F=p[0]==='F',c=F?364:360;let x=p[1];
    if((F&&b==='L')||(!F&&b==='R'))x=2*c-x;if(!F)x+=724+LUI;const trai=x<(F?364:1084+LUI);const y=p[2];
    const tay=!F&&/^C[678]/.test(k);const nx=tay?x+(trai?-20:20):trai?x-26:x+26;return `<circle cx="${x}" cy="${y}" r="13"/>${nhan?`<text class="${tay?(trai?'s':'e'):trai?'e':'s'}" x="${nx}" y="${tay?y-30:y+15}">${nhan}</text>`:''}`}).join('')}

/* ================= Mặt cắt ngang tủy ================= */
const KIEU={
 ht:{t:'Hoàn toàn',v:'<rect x="50" y="0" width="240" height="190"/>',cc:'truot'},
 tt:{t:'Trung tâm',v:'<ellipse cx="170" cy="92" rx="66" ry="40"/>',cc:'uon'},
 bs:{t:'Nửa tủy',v:'<rect x="50" y="0" width="120" height="190"/>',cc:'xuyen'},
 tr:{t:'Trước',v:'<path d="M50 72Q170 118 290 72V190H50Z"/>',cc:'gap'},
 sa:{t:'Sau',v:'<path d="M124 0H216L190 82H150Z"/>',cc:'saudep'}};
function matCat(){const id='c'+(++soTT);
  const n=el(`<svg viewBox="0 0 340 200" role="img" aria-label="Mặt cắt ngang tủy sống, phía trên là phía sau"><defs><clipPath id="${id}"><ellipse cx="170" cy="96" rx="112" ry="78"/></clipPath></defs>
   <ellipse class="v-tuy" cx="170" cy="96" rx="112" ry="78"/>
   <g clip-path="url(#${id})"><path class="v-xam" d="M138 36q-10 30 8 48-34 12-40 38 16 14 40-6 12-10 24-10t24 10q24 20 40 6-6-26-40-38 18-18 8-48-14 18-16 40-8 8-16 8t-16-8q-2-22-16-40Z"/>
   <path class="v-bo b1" d="M148 14H192L184 72H156Z"/><ellipse class="v-bo b2" cx="97" cy="78" rx="26" ry="19"/><ellipse class="v-bo b2" cx="243" cy="78" rx="26" ry="19"/><ellipse class="v-bo b3" cx="104" cy="138" rx="27" ry="13"/><ellipse class="v-bo b3" cx="236" cy="138" rx="27" ry="13"/><g class="v-hong"></g></g>
   <text x="170" y="12">Phía sau</text><text x="170" y="195">Phía trước</text><text class="nho" x="30" y="100">Phải</text><text class="nho" x="310" y="100">Trái</text>
   <text class="nho t" x="97" y="82">Vận động</text><text class="nho t" x="243" y="82">Vận động</text><text class="nho t" x="104" y="142">Đau, nhiệt</text><text class="nho t" x="236" y="142">Đau, nhiệt</text><text class="nho t" x="170" y="38">Sâu</text></svg>`);
  n.dat=(k,t=1,ben='R')=>{const g=n.querySelector('.v-hong');g.innerHTML=KIEU[k]?(k==='bs'&&ben==='L'?KIEU[k].v.replace('x="50"','x="170"'):KIEU[k].v):'';g.style.opacity=Math.min(1,Math.max(0,(t-.35)/.5))};return n}

/* ================= Cơ chế, cắt dọc cột sống cổ ================= */
const R2=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a);return[x*c-y*s,x*s+y*c]};
function catDoc(loai,t){
  // 5 đốt C7..C3, trước ở bên trái, sau ở bên phải
  const N=5,g=Math.PI/180;let y=224,x=128;let a=loai==='gap'?-2*g:0;const d=[];
  const moi={uon:-4-7*t,gap:-3+8*t,truot:-3,saudep:-4-3*t,thoaihoa:-3.5}[loai]*g*-1;
  const buoc=39;
  for(let i=0;i<N;i++){d.push({x,y,a});const m=a+moi/2;x+=Math.sin(m)*buoc;y-=Math.cos(m)*buoc;a+=moi;}
  if(loai==='truot')for(let i=2;i<N;i++){d[i].x-=26*t;d[i].y+=5*t;d[i].a-=8*g*t}
  const P=(i,lx,ly)=>{const v=d[i],[u,w]=R2(lx,ly,v.a);return[tron1(v.x+u),tron1(v.y+w)]};
  const pl=ps=>'M'+ps.map(p=>p.join(' ')).join('L')+'Z';
  const mem=(ps)=>{let s=`M${ps[0].join(' ')}`;for(let i=0;i<ps.length-1;i++){const p0=ps[Math.max(0,i-1)],p1=ps[i],p2=ps[i+1],p3=ps[Math.min(ps.length-1,i+2)];s+=`C${tron1(p1[0]+(p2[0]-p0[0])/6)} ${tron1(p1[1]+(p2[1]-p0[1])/6)} ${tron1(p2[0]-(p3[0]-p1[0])/6)} ${tron1(p2[1]-(p3[1]-p1[1])/6)} ${p2.join(' ')}`}return s};
  let h='';
  // hỏng ở giữa C5 (i=2) và C6 (i=1)
  const gai=loai==='uon'?[0,7,8,3]:loai==='thoaihoa'?[2*t,11*t,10*t,6*t]:[0,0,0,0];
  const vang=loai==='uon'?[2+4*t,3+12*t,3+11*t,2+4*t]:loai==='saudep'?[1,2+15*t,1+7*t,1]:loai==='thoaihoa'?[1+2*t,1+9*t,1+8*t,1+4*t]:[1,1,1,1];
  const lun=loai==='gap'?t:0,xep=loai==='thoaihoa'?t:0;
  // đĩa đệm
  for(let i=0;i<N-1;i++){const k=(i===1||i===2)?xep*2.5:0;const p=[i===2&&lun?P(i,-21+4*lun,-14+9*lun):P(i,-21,-14),P(i,21,-14+(i===2?2*lun:0)),P(i+1,21,14),P(i+1,-21,14)];
    const gx=P(i,21+gai[i],-19.5);h+=`<path class="v-dia" d="M${p[0]}L${p[1]}Q${gx} ${p[2]}L${p[3]}Z"/>`}
  // thân đốt và cung sau
  for(let i=0;i<N;i++){
    let than;
    if(i===2&&lun){const s=14-5*lun;than=pl([P(i,-22+4*lun,-14+9*lun),P(i,21,-14+2*lun),P(i,21,14),P(i,-22,14)]);}
    else than=pl([P(i,-22,-14),P(i,21,-14),P(i,21,14),P(i,-22,14)]);
    h+=`<path class="v-xuong" d="${than}"/>`;
    if(i===2&&lun){h+=`<path class="v-xuong manh" d="${pl([P(i,15+11*lun,-11),P(i,23+13*lun,-7),P(i,22+13*lun,9),P(i,14+11*lun,6)])}"/><path class="gay" d="M${P(i,-4,-12+5*lun)}L${P(i,4,2)}L${P(i,-2,13)}"/>`}
    h+=`<path class="v-xuong" d="${pl([P(i,56,-9),P(i,63,-10),P(i,100,8),P(i,98,17),P(i,58,8)])}"/>`;
    // gai xương
    if(gai[i]&&i<N-1)h+=`<path class="v-xuong gaix" d="M${P(i,18,-14)}L${P(i,22+gai[i]*.9,-15)}L${P(i,21,-6)}Z"/>`;
    if(i>0&&gai[i-1])h+=`<path class="v-xuong gaix" d="M${P(i,18,14)}L${P(i,22+gai[i-1]*.9,15)}L${P(i,21,6)}Z"/>`;
    h+=`<text class="nho" x="${P(i,0,0)[0]}" y="${P(i,0,0)[1]+3.5}">C${7-i}</text>`}
  // dây chằng vàng
  for(let i=0;i<N-1;i++){const a1=P(i,57,-9),b1=P(i+1,57,8),m=[(a1[0]+b1[0])/2,(a1[1]+b1[1])/2];const u=(d[i].a+d[i+1].a)/2,[ex,ey]=R2(-vang[i]*1.9,0,u);
    h+=`<path class="v-vang" d="M${a1}Q${tron1(m[0]+ex)} ${tron1(m[1]+ey)} ${b1}"/>`}
  // tủy: mép trước và mép sau, lõm tại tầng bị ép
  const tr=[],sa=[];const F=loai==='gap'?[0,0,9*lun,0,0]:[0,0,0,0,0];
  for(let i=0;i<N;i++){
    if(i===0){tr.push(P(0,31,26));sa.push(P(0,46,26))}
    tr.push(P(i,31+(F[i]||0),0));sa.push(P(i,46+(loai==='gap'&&i===2?4*lun:0),0));
    if(i<N-1){const f1=P(i,31+Math.max(0,gai[i]-4)*1.0,-19.5),f2=P(i+1,31+Math.max(0,gai[i]-4)*1.0,19.5),s1=P(i,46-Math.max(0,vang[i]-6)*.95,-19.5),s2=P(i+1,46-Math.max(0,vang[i]-6)*.95,19.5);
      {tr.push([(f1[0]+f2[0])/2,(f1[1]+f2[1])/2].map(tron1));sa.push([(s1[0]+s2[0])/2,(s1[1]+s2[1])/2].map(tron1))}}
    if(i===N-1){tr.push(P(i,31,-26));sa.push(P(i,46,-26))}}
  h+=`<path class="v-tuyd" d="${mem(tr)}L${sa.at(-1)}${mem([...sa].reverse()).slice(1).replace(/^[^C]*/,'')}Z"/>`;
  // vùng tổn thương
  const o=Math.max(0,(t-.35)/.65);
  if(o>0&&loai!=='thoaihoa'){const w={uon:[P(1,39,-19),5,17],gap:[P(2,43,0),4.5,15],truot:[[(P(1,38,-14)[0]+P(2,38,14)[0])/2,(P(1,38,-14)[1]+P(2,38,14)[1])/2],11,9],saudep:[P(1,43-6*t,-19),4,14]}[loai];
    if(w)h+=`<ellipse class="v-ton" cx="${w[0][0]}" cy="${w[0][1]}" rx="${w[1]}" ry="${w[2]}" style="opacity:${o}"/>`}
  if(loai==='thoaihoa'&&t>.45){const p=P(1,40,-19),q=P(2,40,-19);[p,q].forEach(z=>h+=`<ellipse class="v-ton" cx="${z[0]}" cy="${z[1]}" rx="4" ry="12" style="opacity:${(t-.45)/.55}"/>`)}
  // mũi tên lực
  if(t>.05){const top=P(N-1,0,-30);const m={uon:`M${top[0]-34} ${top[1]-2}q30 -14 62 2`,gap:`M${top[0]+36} ${top[1]-2}q-30 -14 -62 2`,truot:`M${top[0]+44} ${top[1]+24}h-34`}[loai];if(m)h+=`<path class="lo" d="${m}" marker-end="url(#mtx)" style="opacity:${Math.min(1,t*2)}"/>`}
  return h}
/* Cơ chế nửa tủy: mặt cắt ngang đốt sống, dao đi từ sau bên */
function catXuyen(t,ben){
  const x=36+72*t,y=30+62*t;const lat=ben==='L'?' transform="translate(340) scale(-1 1)"':'';
  return `<g${lat}><ellipse class="v-co" cx="92" cy="60" rx="54" ry="34"/><ellipse class="v-co" cx="248" cy="60" rx="54" ry="34"/>
  <path class="v-xuong" d="M120 160Q118 208 170 212 222 208 220 160 170 148 120 160Z"/>
  <path class="v-xuong" d="M122 164L104 148 72 146 74 134 108 132 116 112 160 84 165 34h10l5 50 44 28 8 20 34 2 2 12-32 2-18 16-6-10 4-24-32-28h-28l-32 28 4 24Z"/>
  <ellipse class="v-lo" cx="170" cy="129" rx="40" ry="24"/><ellipse class="v-tuy" cx="170" cy="129" rx="30" ry="16"/><path class="v-xam" d="M158 118q3 9-4 18M182 118q-3 9 4 18M156 129h28" style="fill:none;stroke:var(--xam);stroke-width:4"/>
  <path class="v-ton" d="M170 113A30 16 0 0 0 170 145Z" style="opacity:${Math.max(0,(t-.55)/.45)*.75}"/>
  <g transform="translate(${tron1(x)} ${tron1(y)}) rotate(41)"><path class="v-dao" d="M0 -7H52Q66 -4 74 3H0Z"/><rect class="v-can" x="-34" y="-7" width="35" height="11" rx="3"/></g></g>
  <text class="nho" x="170" y="190">Thân đốt</text><text x="170" y="16">Phía sau</text><text class="nho" x="60" y="196">Phải</text><text class="nho" x="280" y="196">Trái</text>`}
const MTX='<defs><marker id="mtx" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto-start-reverse"><path d="M0 0L10 5 0 10Z" class="muit"/></marker><marker id="mtc" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto-start-reverse"><path d="M0 0L10 5 0 10Z" class="muic"/></marker></defs>';
function veCoChe(loai,t,ben){return loai==='xuyen'?`<svg viewBox="0 0 340 222" role="img" aria-label="Cơ chế tổn thương">${MTX}${catXuyen(t,ben)}</svg>`:`<svg viewBox="30 14 260 246" role="img" aria-label="Cơ chế tổn thương, cột sống cổ cắt dọc, bên trái hình là phía trước">${MTX}${catDoc(loai,t)}<text class="nho" x="52" y="256">Trước</text><text class="nho" x="262" y="256">Sau</text></svg>`}

/* ================= Đường dẫn truyền: vì sao mất bên đó ================= */
function duongTruyen(k,ben='R'){
  // bên trái hình là bên phải người bệnh. làn: vận động ngoài, sâu giữa, đau nhiệt trong
  const cat={ht:{v:'RL',s:'RL',d:'RL'},tt:{v:'rl',s:'',d:'RL'},bs:ben==='R'?{v:'R',s:'R',d:'L'}:{v:'L',s:'L',d:'R'},tr:{v:'RL',s:'',d:'RL'},sa:{v:'',s:'RL',d:''}}[k];
  const m=(b,x)=>b==='R'?x:340-x;const L=132;
  let h=`<path class="nao" d="M108 34Q110 8 170 8T232 34Q230 50 200 50H140Q110 50 108 34Z"/><path class="tuyt" d="M118 50H222L214 84V214H126V84Z"/><path class="gachn" d="M170 12V212"/>`;
  const v=(c,d,hong,dau)=>`<path class="dt ${c}${hong?' hong':''}" d="${d}"${dau?` marker-end="url(#mt${c})"`:''}/>`;
  for(const b of ['R','L']){
    const o=b==='R'?'L':'R';
    const cv=cat.v.toUpperCase().includes(b),nhe=cat.v.includes(b.toLowerCase());
    // vận động: vỏ não đối bên, bắt chéo ở hành não, xuống cùng bên
    h+=v('dv',`M${m(o,138)} 30V58L${m(b,134)} 82V${L}`,0)+v('dv',`M${m(b,134)} ${L}V200L${m(b,96)} 232`,cv||nhe,1);
    // sâu: lên cùng bên, bắt chéo ở hành não
    h+=v('ds',`M${m(b,84)} 226L${m(b,146)} 192V${L}`,0)+v('ds',`M${m(b,146)} ${L}V84L${m(o,150)} 60V30`,cat.s.includes(b),1);
    // đau nhiệt: bắt chéo ngay khi vào tủy
    h+=v('dd',`M${m(b,72)} 214L${m(b,158)} 176L${m(o,158)} 160V${L}`,0)+v('dd',`M${m(o,158)} ${L}V30`,cat.d.includes(b),1);
  }
  const ton={ht:`<rect x="122" y="${L-8}" width="96" height="16"/>`,bs:`<rect x="${ben==='R'?122:170}" y="${L-8}" width="48" height="16"/>`,tr:`<rect x="122" y="${L-8}" width="18" height="16"/><rect x="152" y="${L-8}" width="36" height="16"/><rect x="200" y="${L-8}" width="18" height="16"/>`,sa:`<rect x="141" y="${L-8}" width="10" height="16"/><rect x="189" y="${L-8}" width="10" height="16"/>`,tt:`<rect x="150" y="154" width="40" height="26" rx="6"/><rect x="130" y="${L-6}" width="8" height="12"/><rect x="202" y="${L-6}" width="8" height="12"/>`}[k];
  const kq={ht:['Liệt','Mất sâu','Mất đau nhiệt'],tt:['Yếu, tay nặng hơn','Đau nhiệt mất','theo vai và tay'],tr:['Liệt','Mất đau nhiệt','Còn sâu'],sa:['Còn vận động','Mất sâu','Còn đau nhiệt']}[k];
  const cot=(x,a,ds)=>`<text class="nho ${a}" x="${x}" y="110">${ds.map((s,i)=>`<tspan x="${x}" dy="${i?14:0}"${i===0?' class="dam"':''}>${s}</tspan>`).join('')}</text>`;
  const hong=['Liệt','Mất sâu','Còn đau nhiệt'],lanh=['Còn vận động','Còn sâu','Mất đau nhiệt'];
  h+=k==='bs'?cot(112,'e',['Bên phải',...(ben==='R'?hong:lanh)])+cot(228,'s',['Bên trái',...(ben==='R'?lanh:hong)]):cot(112,'e',['Bên phải',...kq])+cot(228,'s',['Bên trái',...kq]);
  return `<svg viewBox="0 0 340 246" role="img" aria-label="Đường đi của ba bó sợi và chỗ bắt chéo"><defs>${['dv','ds','dd'].map(c=>`<marker id="mt${c}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5 0 10Z" class="m${c}"/></marker>`).join('')}</defs>${h}<g class="v-ton2">${ton}</g><text class="nho" x="170" y="24">Não</text><text class="nho s" x="230" y="73">Hành não</text></svg>`}

/* ================= Đĩa nào ép rễ nào ================= */
function diaRe(vung,i,vt3,ben='R'){
  const D_=ben==='R'?1:-1; // nhìn từ phía sau nên bên phải người bệnh nằm bên phải hình
  // vt3: gi (giữa), be (sau bên), lo (lỗ liên hợp và ngoài lỗ)
  const LV=vung==='L'?['D12','L1','L2','L3','L4','L5','S1','S2']:['C2','C3','C4','C5','C6','C7','D1','D2'];
  const reCo={C3:'C3',C4:'C4',C5:'C5',C6:'C6',C7:'C7',D1:'C8',D2:'D1'};
  const c=i+1; // đốt trên của đĩa chọn, LV[c]–LV[c+1]
  const v=[c-1,c,c+1,c+2].map(j=>LV[j]);const Y=j=>38+j*74;let h='';
  for(let j=0;j<4;j++)if(v[j]){const y=Y(j);
    h+=`<rect class="v-xuong mo" x="${v[j][0]==='S'?118:112}" y="${y-26}" width="${v[j][0]==='S'?104:116}" height="52" rx="8"/>`;if(j<3&&!(v[j][0]==='S'&&v[j+1]&&v[j+1][0]==='S')&&v[j+1])h+=`<rect class="v-dia" x="116" y="${y+28}" width="108" height="18" rx="7"/>`;}
  const rong=vung==='L'?20:25;
  h+=`<path class="${vung==='L'?'v-bao':'v-tuyd'}" d="M${170-rong} 0V310H${170+rong}V0Z"/>`;
  let trung=null;
  const re=(ten,j,b,on)=>{const s=b,y=Y(j);const X=u=>170+s*u;
    const d=vung==='L'?`M${X(18)} ${y-52}Q${X(24)} ${y-22} ${X(34)} ${y-1}T${X(66)} ${y+26}L${X(112)} ${y+50}`:`M${X(22)} ${y-44}Q${X(40)} ${y-39} ${X(62)} ${y-35}L${X(112)} ${y-24}`;
    h+=`<path class="v-reo${on?' on':''}" d="${d}"/>`;
    const ty=vung==='L'?y+54:y-20;if(ty<306&&ty>8)h+=`<text class="${on?'dam do ':''}${s>0?'s':'e'}" x="${X(118)}" y="${ty}">${ten}</text>`};
  const bi=vung==='L'?(vt3==='be'?v[2]:vt3==='lo'?v[1]:null):(vt3==='gi'?null:reCo[v[2]]);
  for(let j=0;j<4;j++)if(v[j]){const t=vung==='L'?v[j]:reCo[v[j]];if(t)for(const b of [-1,1])re(t,j,b,b===D_&&t===bi)}
  for(let j=0;j<4;j++)if(v[j])for(const b of [-1,1])h+=`<ellipse class="v-xuong" cx="${170+b*44}" cy="${Y(j)-13}" rx="9" ry="11"/>`;
  for(let j=0;j<4;j++)if(v[j])h+=`<text class="nho" x="170" y="${Y(j)+4}">${v[j]}</text>`;
  const yd=Y(1)+37;const kh={gi:[170,vung==='L'?19:20,13],be:[170+D_*30,15,11],lo:[170+D_*(vung==='L'?74:56),16,11]}[vt3];
  h+=`<ellipse class="v-thoat" cx="${kh[0]}" cy="${yd}" rx="${kh[1]}" ry="${kh[2]}"/>`;
  h+='<text class="nho e" x="336" y="300">Phải</text><text class="nho s" x="4" y="300">Trái</text>';
  return {svg:`<svg viewBox="0 0 340 304" role="img" aria-label="Nhìn từ phía sau, đã bỏ cung sau">${h}</svg>`,re:bi,dia:`${v[1]}–${v[2]}`,b:bi}}

/* ================= Khối thoát vị ép đuôi ngựa, cắt ngang ================= */
function catDuoi(t){
  const e=6+42*t;const y0=128-e;// mép sau khối thoát vị
  const re=[[-26,2,'L5'],[26,2,'L5'],[-19,-8,'S1'],[19,-8,'S1'],[-10,-16,'S2'],[10,-16,'S2'],[-4,-23,'S3'],[4,-23,'S3'],[0,-13,'S4']];
  const day=Math.max(0,(t-.18)*30);
  const ep={L5:t>.3&&t<=1,S1:t>.42,S2:t>.6,S3:t>.7,S4:t>.65};
  return `<svg viewBox="0 0 340 232" role="img" aria-label="Mặt cắt ngang ống sống thắt lưng, phía trên là phía sau">
  <ellipse class="v-dia" cx="170" cy="172" rx="104" ry="52"/>
  <path class="v-xuong" d="M96 134Q84 112 104 100L122 92 160 58 164 12h12l4 46 38 34 18 8q20 12 8 34L228 122 214 96 186 74h-32l-28 22-14 26Z"/>
  <path class="v-bao2" d="M${128+8*t} ${116-20*t}Q170 ${132-52*t} ${212-8*t} ${116-20*t} ${206-6*t} 82 170 76 ${134+6*t} 82 ${128+8*t} ${116-20*t}Z"/>
  <path class="v-thoat" d="M${120} 126Q${132} ${y0} 170 ${y0-2}T220 126Q196 134 170 134T120 126Z"/>
  ${re.map(([x,y,k])=>{const yy=Math.min(108+y,y0-7-Math.abs(x)*-.18)-(k==='S4'?0:0)+ (0);const f=Math.max(82,Math.min(112+y*.8-day*.35,y0-6+Math.abs(x)*.28));return `<circle class="v-tk${ep[k]?' bi':''}" cx="${170+x*(1-.12*t)}" cy="${tron1(f)}" r="${k==='L5'||k==='S1'?4.6:3.5}"/>`}).join('')}
  <text class="nho" x="170" y="190">Đĩa đệm</text><text class="nho s" x="184" y="22">Mỏm gai</text></svg>`}

/* ================= Động tác khám ================= */
const cap=(x1,y1,r1,x2,y2,r2)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,a=Math.atan2(dy,dx),b=Math.acos(Math.max(-1,Math.min(1,(r1-r2)/l)));const p=(x,y,r,t)=>`${tron1(x+r*Math.cos(t))} ${tron1(y+r*Math.sin(t))}`;
  return `M${p(x1,y1,r1,a+b)}A${r1} ${r1} 0 1 1 ${p(x1,y1,r1,a-b)}L${p(x2,y2,r2,a-b)}A${r2} ${r2} 0 ${b>Math.PI/2?1:0} 1 ${p(x2,y2,r2,a+b)}Z`};
/* nút: {s:[cap…], p:[x,y], tu, den, k:kiểu động, c:[con], x:chi tiết} */
function canh(vb,nut,them='',nen=''){
  const di=(n,cl)=>{const t=(n.s||[]).map(a=>`<path class="${cl}${n.l?' '+n.l:''}" d="${typeof a==='string'?a:cap(...a)}"/>`).join('')+(cl==='of'&&n.x||'')+(n.c||[]).map(z=>di(z,cl)).join('');
    return n.p?`<g class="dg ${n.k||'lac'}" style="transform-origin:${n.p[0]}px ${n.p[1]}px;--tu:${n.tu||0}deg;--den:${n.den}deg">${t}</g>`:t};
  return `<svg viewBox="0 0 ${vb}" class="canh" aria-hidden="true">${MTX}${nen}${nut.map(n=>di(n,'ov')).join('')}${nut.map(n=>di(n,'of')).join('')}${them}</svg>`}
const bua=(x,y,g,tu)=>`<g class="dg bua" style="transform-origin:${x+44*Math.cos(g)}px ${y+44*Math.sin(g)}px;--tu:${tu}deg"><g transform="translate(${x} ${y}) rotate(${g*180/Math.PI})"><path class="v-can" d="M4 -2H58V2H4Z"/><path class="v-dao" d="M0 -9L10 -5V5L0 9Q-4 0 0 -9Z"/></g></g>`;
const bn=d=>`<path class="lo" d="${d}" marker-end="url(#mtx)"/>`,kh=d=>`<path class="lc" d="${d}" marker-end="url(#mtc)"/>`;
const giuong=(y,a=0,b=200)=>`<path class="giuong" d="M${a} ${y}H${b}"/>`;
const CANH={
 // Nhìn nghiêng khi duỗi khớp bàn ngón, nhìn từ trên xuống khi khép háng.
 boSungnd:()=>canh('200 124',[{s:[[12,59,15,62,59,10],[65,59,10,110,59,9]]},{p:[110,59],tu:42,den:0,s:[[110,59,8,141,59,7],[141,59,7,171,59,5]]}],bn('M151 108Q180 100 181 68')+kh('M137 15V44')),
 boSungkh:()=>canh('200 165',[{s:[[63,22,18,116,22,18],[64,26,16,62,92,10],[62,92,10,61,149,6]],l:'xa'},{p:[115,25],tu:-26,den:0,s:[[115,25,16,115,92,10],[115,92,10,115,149,6]]}],bn('M178 125Q156 139 130 137')+kh('M78 82H98')),
 kg:()=>canh('200 136',[{s:[[48,10,20,46,110,24]],l:'xa'},{s:[[70,34,14,72,84,11]]},{p:[72,84],tu:-4,den:-62,s:[[72,84,10,126,88,7.5],[136,89,10,142,89,9]]}],bn('M160 78Q158 52 142 38')+kh('M150 104Q168 100 176 84')),
 vai:()=>canh('200 136',[{s:[[74,16,13,74,18,12.5],[74,34,8,74,44,9],[74,62,24,74,118,20]],l:'xa'},{p:[98,54],tu:4,den:-76,s:[[98,54,12,103,98,8],[104,102,7.5,106,124,6]]}],bn('M138 112Q162 98 168 74')+kh('M150 26V50')),
 cd:()=>canh('200 120',[{s:[[8,74,14,96,72,9]]},{p:[98,72],tu:22,den:-34,s:[[106,72,9,126,72,8],[128,71,5.5,154,74,4.5],[112,66,5,126,58,4]]}],bn('M172 78Q172 56 160 40')+kh('M136 16L140 38'),giuong(90,0,94)),
 kd:()=>canh('200 150',[{s:[[30,118,14,32,118,14],[76,118,17,190,120,18]],l:'xa'},{s:[[72,114,14,72,66,10]]},{p:[72,66],tu:-112,den:-4,s:[[72,66,10,72,24,7],[72,14,9,72,12,9]]}],bn('M22 60Q28 32 50 18')+kh('M116 26Q106 16 92 15'),giuong(139)),
 ng:()=>canh('200 120',[{s:[[10,60,26,62,58,21],[74,52,11,106,52,10],[106,52,10,134,52,9]]},{s:[[56,78,10,86,94,8]]},{p:[134,52],tu:-4,den:58,s:[[134,52,9,160,52,8]],x:'<path class="mong" d="M156 45.5q9 1 11 5"/>'}],bn('M182 48Q184 70 166 86')+kh('M136 92L144 76')),
 nx:()=>canh('200 140',[{s:[[98,136,17,98,112,18],[84,92,17,114,92,17],[98,88,20,98,100,22],[78,74,8,73,34,6.5],[93,70,8,92,24,6.5],[108,72,8,112,30,6.5],[74,102,9,48,78,7]]},{p:[121,82],tu:-6,den:26,s:[[121,82,7.5,127,46,5.5]]}],bn('M136 26Q152 32 160 46')+kh('M168 74L150 68')),
 hg:()=>canh('200 140',[{s:[[18,104,12,20,104,12],[48,106,16,92,108,17]],l:'xa'},{p:[96,108],tu:0,den:-64,s:[[96,108,16,146,108,11]],c:[{p:[146,108],tu:0,den:78,s:[[146,108,10,184,110,7],[188,106,6,190,96,5]]}]}],bn('M170 78Q164 48 142 34')+kh('M112 18L118 38'),giuong(127)),
 gd:()=>canh('200 140',[{s:[[36,16,20,36,68,21]],l:'xa'},{s:[[42,74,17,104,70,13]]},{p:[106,72],tu:4,den:-58,s:[[106,72,12,110,118,8],[112,124,8,128,128,5.5]]}],bn('M146 116Q172 98 174 72')+kh('M186 40L172 52'),giuong(96,14,92)),
 cg:()=>canh('200 120',[{s:[[4,78,18,108,80,11]]},{p:[116,82],tu:30,den:-10,s:[[116,84,12,122,70,9],[120,72,9.5,126,34,6]]}],bn('M160 34Q142 14 118 14')+kh('M92 26L110 34'),giuong(100)),
 cn:()=>canh('200 120',[{s:[[4,78,18,108,80,11]]},{p:[116,82],tu:-2,den:42,s:[[116,84,12,122,70,9],[120,72,9.5,126,34,6]]}],bn('M130 14Q160 18 174 44')+kh('M190 78Q184 66 174 60'),giuong(100)),
 cai:()=>canh('200 124',[{s:[[54,4,15,52,72,13],[48,92,15,56,88,16],[58,84,14,122,100,9]]},{p:[124,102],tu:6,den:-38,s:[[124,102,9,150,104,7]],x:'<path class="mong" d="M146 97q8 1 10 5"/>'}],bn('M172 100Q172 76 158 64')+kh('M132 50L140 68'),giuong(112)),
 hd:()=>canh('200 140',[{s:[[86,10,24,86,42,22]],l:'xa'},{s:[[76,56,14,74,98,10],[74,100,10,74,130,7]],l:'xa'},{p:[98,56],tu:0,den:-30,s:[[98,56,14,101,98,10],[101,100,10,102,130,7]]}],bn('M122 132Q148 126 162 106')+kh('M176 76L156 88')),
 gg:()=>canh('200 140',[{s:[[8,90,18,60,90,17],[62,90,15,120,96,11]]},{p:[122,96],tu:0,den:-82,s:[[122,96,11,168,98,7],[174,92,6.5,178,80,5]]}],bn('M192 66Q184 40 160 30')+kh('M104 24Q116 14 128 16'),giuong(110)),
 // phản xạ
 pnd:()=>canh('200 136',[{s:[[48,10,20,46,110,24]],l:'xa'},{s:[[70,34,14,72,84,11]]},{p:[72,84],den:-13,k:'giat',s:[[72,84,10,126,88,7.5],[136,89,10,142,89,9]]}],bua(88,71,-.75,26)),
 ptq:()=>canh('200 136',[{s:[[48,10,20,46,110,24]],l:'xa'},{s:[[70,34,14,72,84,11]]},{p:[72,84],den:-12,k:'giat',s:[[72,84,10,126,88,7.5],[136,89,10,142,89,9]]}],bua(120,76,-1.0,26)),
 ptd:()=>canh('200 136',[{s:[[34,30,20,34,110,22]],l:'xa'},{s:[[44,50,13,112,50,10]]},{p:[112,50],den:-15,k:'giat',s:[[112,50,10,114,96,7],[114,108,9,114,111,9]]}],bua(96,36,-.7,26)),
 pgoi:()=>canh('200 140',[{s:[[36,16,20,36,68,21]],l:'xa'},{s:[[42,74,17,104,70,13]]},{p:[106,72],den:-24,k:'giat',s:[[106,72,12,110,118,8],[112,124,8,128,128,5.5]]}],bua(124,82,-.35,26),giuong(96,14,92)),
 pgot:()=>canh('200 136',[{s:[[104,8,17,102,82,10]]},{p:[104,92],den:14,k:'giat',s:[[100,96,11,108,94,11],[108,94,10,152,108,6]]}],bua(87,78,3.4,-26)),
 // dấu bệnh lý
 hoffmann:()=>canh('200 130',[{s:[[4,54,17,58,54,14],[60,54,16,88,52,14],[92,44,8,150,44,6]]},{p:[78,68],den:-30,k:'giat',s:[[78,66,8,112,84,6.5]]},{p:[92,60],den:26,k:'giat',s:[[92,60,7,138,64,5.5]]}],'<path class="mong" d="M148 38.5q8 1 9 5"/>'+kh('M168 22Q172 36 162 50')+bn('M128 104Q134 94 128 84')),
 babinski:()=>canh('200 130',[{s:[[54,4,15,52,66,13],[48,84,15,56,80,16],[58,78,14,122,92,9]]},{p:[124,94],den:-42,k:'giat2',s:[[124,94,9,152,96,7]],x:'<path class="mong" d="M148 89q8 1 10 5"/>'}],kh('M44 112Q84 114 128 108')+bn('M174 90Q174 66 160 56')),
 clonus:()=>canh('200 120',[{s:[[4,78,18,108,80,11]]},{p:[116,82],tu:-10,den:14,k:'rung',s:[[116,84,12,122,70,9],[120,72,9.5,126,34,6]]}],kh('M164 30Q150 12 128 12')+'<path class="lo" d="M150 74Q168 64 172 46" marker-end="url(#mtx)" marker-start="url(#mtx)"/>',giuong(100)),
 daotq:()=>canh('200 130',[{s:[[6,70,17,104,70,10],[108,70,11,126,70,10]]},{s:[[116,62,5.5,132,52,4.5]]},{p:[130,72],den:64,k:'giat',s:[[130,70,8,150,72,6.5]],c:[{p:[150,72],den:50,k:'giat',s:[[150,72,6.5,168,74,5.5]]}]}],bua(96,59,-1.1,26)+bn('M184 86Q178 104 160 108'),giuong(90,0,100)),
 // nghiệm pháp
 spurling:()=>canh('200 140',[{s:['M86 102Q62 110 44 117 28 124 26 144H174Q172 124 156 117 138 110 114 102Z'],l:'xa'},{p:[100,100],tu:0,den:18,s:[[100,104,12,100,78,12],[100,48,23,100,58,19]]}],`<g class="hienr">${kh('M118 0V20')}</g>`+'<path class="v-lan" d="M118 104Q142 108 154 122T168 140"/>'),
 dangvai:()=>canh('200 140',[{s:['M86 100Q62 108 44 115 28 122 26 144H174Q172 122 156 115 138 108 114 100Z'],l:'xa'},{s:[[100,96,12,100,82,12],[100,52,22,100,62,18]]},{s:[[152,126,13,176,78,9],[176,78,8.5,128,34,6.5],[124,32,7,108,29,6]]}],''),
 nangchan:(g=0)=>`<svg viewBox="0 0 300 176" class="canh" aria-hidden="true">${MTX}${giuong(158,0,300)}<path class="cung" d="M${110+168*Math.cos(-30*Math.PI/180)} ${136+168*Math.sin(-30*Math.PI/180)}A168 168 0 0 0 ${110+168*Math.cos(-70*Math.PI/180)} ${136+168*Math.sin(-70*Math.PI/180)}"/>${['ov','of'].map(c=>`<path class="${c} xa" d="${cap(20,132,15,22,132,15)}"/><path class="${c} xa" d="${cap(54,136,18,104,138,19)}"/><path class="${c} xa" d="${cap(110,142,15,182,145,10)}"/><path class="${c} xa" d="${cap(182,145,10,244,146,7)}"/><path class="${c} xa" d="${cap(250,142,7,254,124,5)}"/>`).join('')}<g transform="rotate(${-g} 110 136)">${['ov','of'].map(c=>`<path class="${c}" d="${cap(110,136,17,184,136,12)}"/><path class="${c}" d="${cap(184,136,12,248,136,8)}"/><path class="${c}" d="${cap(254,132,8,258,112,5.5)}"/>`).join('')}<path class="v-reo2${g>=30?' on':''}" d="M74 128Q100 142 130 140T244 140"/></g><text x="60" y="60" class="so">${g}°</text></svg>`,
 cangdui:()=>canh('220 140',[{s:[[20,104,13,22,104,13],[50,106,16,98,108,17]],l:'xa'},{p:[104,108],tu:0,den:-14,s:[[104,108,16,154,112,11]],c:[{p:[156,110],tu:-20,den:-104,s:[[156,110,11,200,112,7],[206,116,7,212,126,5]]}]}],kh('M196 60Q192 34 168 22'),giuong(128,0,220)),
};

/* ================= GD8 · TH41: ba hình có thanh kéo (sơ đồ giản lược, không đúng tỉ lệ) ================= */
/* H1 · cắt dọc giữa L3–S1, phía trước ở bên trái. t: 0 cúi người, 0,5 đứng thẳng, 1 ưỡn lưng */
function catHep(t){
  const e=t-.5; // âm khi cúi, dương khi ưỡn
  const dia=[{y:90,b:3+5*t,lf:2+6*t},{y:160,b:4+11*t,lf:3+14*t}]; // L3–4, L4–5: đĩa lồi ra sau, dây chằng vàng phồng vào
  const than=[[30,80,'L3'],[100,150,'L4'],[170,220,'L5']];let h='';
  /* cung sau: khi ưỡn các mỏm gai sát lại, khi cúi tách ra */
  than.forEach(([a,b],i)=>{const g=(i-1)*e*-10;h+=`<path class="v-xuong" d="M222 ${a+6+g}H262L300 ${a+14+g}V${b-14+g}L262 ${b-6+g}H222Z"/>`});
  than.forEach(([a,b,ten])=>{h+=`<rect class="v-xuong" x="60" y="${a}" width="90" height="${b-a}" rx="7"/><text class="nho" x="105" y="${(a+b)/2+4}">${ten}</text>`});
  dia.forEach(({y,b})=>{h+=`<path class="v-dia" d="M62 ${y-10}H148Q${tron1(150+b*1.6)} ${y} 148 ${y+10}H62Z"/>`});
  /* bao màng cứng: mép trước theo đĩa, mép sau theo dây chằng vàng */
  const tr=y=>{let x=155;for(const d of dia){const k=Math.max(0,1-Math.abs(y-d.y)/14);x+=d.b*k*1.5}return tron1(x)};
  const sa=y=>{let x=214;for(const d of dia){const k=Math.max(0,1-Math.abs(y-d.y)/16);x-=d.lf*k*1.9}return tron1(x)};
  const Y=[];for(let y=14;y<=240;y+=6)Y.push(y);
  h+=`<path class="v-bao2" d="M${Y.map(y=>tr(y)+' '+y).join('L')}L${[...Y].reverse().map(y=>sa(y)+' '+y).join('L')}Z"/>`;
  dia.forEach(({y,lf})=>{h+=`<path class="v-vang" d="M222 ${y-16}Q${tron1(220-lf*1.9)} ${y} 222 ${y+16}Z"/>`});
  /* rễ đuôi ngựa trong bao: đổi màu khi bao hẹp dưới ngưỡng ở L4–5 */
  const hep=sa(160)-tr(160),bi=t>=.7;
  [0,1,2,3].forEach(i=>{const x=y=>tron1(tr(y)+(sa(y)-tr(y))*(.2+.2*i));h+=`<path class="v-reo2${bi?' on':''}" d="M${Y.map(y=>x(y)+' '+y).join('L')}"/>`});
  if(t>.7)h+=`<ellipse class="v-ton" cx="${tron1((tr(160)+sa(160))/2)}" cy="160" rx="7" ry="13" style="opacity:${tron1((t-.7)/.3*.6)}"/>`;
  return {svg:`<svg viewBox="40 6 280 252" role="img" aria-label="Cột sống thắt lưng cắt dọc, bên trái hình là phía trước">${h}<text class="nho" x="64" y="252">Trước</text><text class="nho" x="300" y="252">Sau</text><text class="nho" x="272" y="164">Dây chằng vàng</text></svg>`,hep:tron1(hep)}}

/* H2 · trượt đốt sống nhìn nghiêng, phía trước ở bên trái. p: phần trăm trượt 0–120. kieu: th (L4 trên L5) hoặc eo (L5 trên S1) */
function catTruot(p,kieu){
  const W=110,x0=110,yD=150,P=Math.max(0,Math.min(120,p||0)),dx=W*P/100,xu=x0-dx,rot=P>100?(P-100)*.4:0;
  const [tren,duoi]=kieu==='eo'?['L5','S1']:['L4','L5'];let h='';
  /* đốt dưới, cố định */
  h+=kieu==='eo'?`<path class="v-xuong" d="M${x0} ${yD}H${x0+W}L${x0+W-10} ${yD+70}H${x0+18}Z"/>`:`<rect class="v-xuong" x="${x0}" y="${yD}" width="${W}" height="56" rx="6"/>`;
  h+=`<path class="v-xuong" d="M${x0+W+6} ${yD+6}H${x0+W+50}L${x0+W+86} ${yD+16}V${yD+40}L${x0+W+50} ${yD+50}H${x0+W+6}Z"/>`;
  /* vạch 25, 50, 75, 100% trên mặt trên thân đốt dưới, tính từ bờ sau */
  [25,50,75,100].forEach(q=>{const x=tron1(x0+W-W*q/100);h+=`<path class="noi" d="M${x} ${yD-3}V${yD+10}" style="stroke-dasharray:2 2"/><text class="nho" x="${x}" y="${yD+20}">${q}</text>`});
  /* đĩa và đốt trên dịch ra trước */
  h+=`<path class="v-dia" d="M${tron1(Math.max(xu,x0-20))} ${yD-2}H${x0+W}L${tron1(xu+W)} ${yD-14}H${tron1(xu)}Z" style="opacity:${P>60?.5:1}"/>`;
  h+=`<g transform="rotate(${tron1(rot)} ${tron1(xu+W/2)} ${yD-40})"><rect class="v-xuong" x="${tron1(xu)}" y="${yD-70}" width="${W}" height="56" rx="6"/><text class="nho" x="${tron1(xu+W/2)}" y="${yD-38}">${tren}</text></g>`;
  /* cung sau: thoái hóa thì đi theo thân đốt, khớp liên mấu phì đại. Eo thì cung sau ở lại, khe hở ở eo */
  const xc=kieu==='eo'?x0:xu;
  h+=`<path class="v-xuong" d="M${tron1(xc+W+6)} ${yD-64}H${tron1(xc+W+50)}L${tron1(xc+W+86)} ${yD-54}V${yD-30}L${tron1(xc+W+50)} ${yD-20}H${tron1(xc+W+6)}Z"/>`;
  if(kieu==='eo')h+=`<path class="gay" d="M${tron1(xu+W+4)} ${yD-60}L${tron1(x0+W+4)} ${yD-60}M${tron1(xu+W+4)} ${yD-24}L${tron1(x0+W+4)} ${yD-24}"/><text class="nho" x="${tron1((xu+x0)/2+W+4)}" y="${yD-66}">Khe ở eo</text>`;
  else h+=`<ellipse class="gaix" cx="${tron1(xu+W+48)}" cy="${yD-14}" rx="${tron1(7+3*Math.min(1,P/50))}" ry="6"/>`;
  /* thước đo: bờ sau đốt dưới tới bờ sau đốt trên */
  if(P>0)h+=`<path class="lo" d="M${x0+W} ${yD-80}H${tron1(xu+W+3)}" marker-end="url(#mtx)"/><text class="nho" x="${tron1(x0+W-dx/2)}" y="${yD-86}">${Math.round(p)}%</text>`;
  h+=`<text class="nho" x="${x0+W/2}" y="${yD+(kieu==='eo'?52:44)}">${duoi}</text><text class="nho" x="${x0+W/2}" y="${yD+(kieu==='eo'?84:72)}">Vạch: phần trăm thân đốt dưới</text>`;
  return `<svg viewBox="-30 40 360 200" role="img" aria-label="Trượt đốt sống nhìn nghiêng, bên trái hình là phía trước">${MTX}${h}<text class="nho" x="-12" y="234">Trước</text><text class="nho" x="312" y="234">Sau</text></svg>`}

/* H3 · cắt ngang ngang mức đĩa, phía sau ở trên, nhìn từ phía chân lên: bên phải người bệnh nằm bên phải hình, cùng phía với diaRe (nhìn từ sau).
   nac: 1 trung tâm, 2 cạnh trung tâm, 3 trong lỗ liên hợp, 4 ngoài lỗ. Tên rễ lấy từ reBiEp để khớp bảng trong bài */
function catThoatVi(nac,tang,ben){
  const D=ben==='L'?-1:1,R=reBiEp(tang,nac),[n,n1]=RETANG[tang];
  const [hx,hy,rx,ry]={1:[170,123,21,11],2:[170+D*42,127,14,10],3:[170+D*74,135,13,10],4:[170+D*101,141,13,10]}[nac];
  let h=`<ellipse class="v-dia" cx="170" cy="176" rx="96" ry="48"/>
  <path class="v-xuong" d="M84 132Q78 102 104 88L148 62 160 16h20l12 46 44 26q26 14 20 44l-24-3q-4-34-34-55h-56q-30 21-34 55Z"/>
  <path class="v-bao2" d="M132 102Q132 84 170 83 208 84 208 102 208 119 170 120 132 119 132 102Z"/>`;
  for(const x of [150,160,170,180,190])h+=`<circle class="v-tk${nac===1?' bi':''}" cx="${x}" cy="101" r="3"/>`;
  for(const s of [-1,1]){const on=s===D;
    h+=`<circle class="v-tk${on&&R.diQua?' bi':''}" cx="${170+s*48}" cy="117" r="6"/><text class="nho" x="${170+s*48}" y="146">${n1}</text>`;
    h+=`<circle class="v-tk${on&&R.thoatRa?' bi':''}" cx="${170+s*90}" cy="136" r="7"/><text class="nho" x="${170+s*90}" y="160">${n}</text>`}
  h+=`<ellipse class="v-thoat" cx="${hx}" cy="${hy}" rx="${rx}" ry="${ry}"/>`;
  return `<svg viewBox="0 0 340 240" role="img" aria-label="Mặt cắt ngang ống sống thắt lưng ngang mức đĩa ${tang.replace('-','–')}, phía trên là phía sau">${h}<text class="nho" x="170" y="198">Đĩa đệm</text><text class="nho" x="30" y="234">Trái</text><text class="nho" x="310" y="234">Phải</text><text class="nho" x="170" y="234">Phía trước</text></svg>`}
