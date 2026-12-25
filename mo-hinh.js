/* Hình cho các thì mổ. Sơ đồ tự vẽ, giản lược, không đúng tỉ lệ. */
const E_=(c,x,y,a,b,r)=>`<ellipse class="${c}" cx="${x}" cy="${y}" rx="${a}" ry="${b}"${r?` transform="rotate(${r} ${x} ${y})"`:''}/>`;
const O_=(c,x,y,r)=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
/* Lớp của mặt cắt thắt lưng L4–L5, bụng ở trên, bên trái hình là bên phải người bệnh */
const THAT=[
['da',E_('m-da',180,154,172,140)+E_('m-mo',180,154,163,131)],
['thanh',E_('m-thanh',180,150,147,113)+E_('m-kl',180,150,150,116)+E_('m-kl',180,150,144.5,110.5)],
['khoang',E_('m-mo2',180,150,139,105)],
['pm',E_('m-pm',180,98,112,51)+'<path class="m-ruot" d="M92 92q14-18 28 0t28 0 28 0 28 0 28 0 28 0M104 116q14-16 28 0t28 0 28 0 28 0 28 0"/>'],
['tb',E_('v-co',150,41,27,7)+E_('v-co',210,41,27,7)],
['ql',E_('v-co',80,200,15,30)+E_('v-co',280,200,15,30)],
['tlcP',E_('v-co dm',126,178,25,34)],['tlcT',E_('v-co dm',234,178,25,34)],
['dr',O_('v-tk',128,199,4)+O_('v-tk',118,191,3)+O_('v-tk',232,199,4)+O_('v-tk',242,191,3)],
['sau',E_('v-co dm',160,250,14,21)+E_('v-co dm',200,250,14,21)+E_('v-co dm',130,247,17,20)+E_('v-co dm',230,247,17,20)+E_('v-co dm',100,233,14,19)+E_('v-co dm',260,233,14,19)+'<path class="m-can" d="M78 238Q100 272 180 284 260 272 282 238"/>'],
['cung','<path class="v-xuong" transform="translate(180 168) scale(.72) translate(-171 -118)" d="M122 164q-20 8-22 30t24 18q26 4 40 12v46q7 6 14 0v-46q14-8 40-12 22 4 24-18t-22-30q-4 26-26 36-24 6-46 0-22-10-26-36Z"/>'],
['dia',E_('v-dia',180,168,46,31)],
['vang','<path class="v-vang" d="M160 214Q170 224 180 226 190 224 200 214 196 222 181 230H179Q164 222 160 214Z"/>'],
['tkn',E_('v-tkn',180,209,15,9)+O_('v-tk',161,206,3.4)+O_('v-tk',199,206,3.4)+E_('v-tk',143,207,6,3.4)+E_('v-tk',217,207,6,3.4)],
['machP',O_('v-tinh',160,127,12)],['machT',O_('v-dong',201,126,10)],
['nqP',O_('m-nq',128,139,3.6)],['nqT',O_('m-nq',232,139,3.6)],
['gc',O_('v-tk',144,151,2.8)+O_('v-tk',216,151,2.8)]];
/* Mặt cắt cổ ngang đĩa C5–C6, phía trước ở trên */
const COT=[
['da',E_('m-da',180,160,156,150)+E_('m-mo',180,160,148,142)],
['bamda','<path class="m-bamda" d="M58 92Q110 26 180 24 250 26 302 92"/>'],
['sau',E_('v-co dm',124,262,44,22,18)+E_('v-co dm',236,262,44,22,-18)+E_('v-co',78,226,20,36,20)+E_('v-co',282,226,20,36,-20)+'<path class="m-dcg" d="M180 258V304"/>'],
['ucP',E_('v-co dm',88,106,36,15,-52)],['ucT',E_('v-co dm',272,106,36,15,52)],
['xuong','<path class="v-xuong" transform="translate(10 6)" d="M124 170Q124 146 170 146T216 170L244 176Q262 184 258 206T232 226L196 236 178 252H162L144 236 108 226Q86 222 82 206T96 176Z"/>'+O_('v-lo',117,192,9)+O_('v-lo',243,192,9)+O_('v-dong',117,192,5.5)+O_('v-dong',243,192,5.5)+'<path class="v-lo" transform="translate(10 6)" d="M138 200Q170 186 202 200 198 226 170 228 142 226 138 200Z"/>'],
['tkn',E_('v-tkn',180,214,23,11)+E_('v-tk',150,205,7,3.4,20)+E_('v-tk',210,205,7,3.4,-20)],
['dia',E_('v-dia',180,172,38,17)],
['dcP',E_('v-co dm',151,146,14,7)],['dcT',E_('v-co dm',209,146,14,7)],['gc',O_('v-tk',137,140,3)+O_('v-tk',223,140,3)],
['kq',E_('m-giap',153,92,9,17)+E_('m-giap',207,92,9,17)+O_('v-kq',180,86,20)+E_('v-tq',186,118,19,8)+O_('v-tk',161,107,3.4)+O_('v-tk',201,108,3.4)],
['cg',E_('v-co',157,58,18,6)+E_('v-co',203,58,18,6)],
['bcP',O_('v-dong',128,122,9)+O_('v-tinh',109,112,11)+O_('v-tk',116,128,3.5)],['bcT',O_('v-dong',232,122,9)+O_('v-tinh',251,112,11)+O_('v-tk',244,128,3.5)]];
/* o={v:'L'|'C', lat, khe:[[x,y],[x,y],w1,w2,d] hoặc nhiều khe, dich:{lop:[dx,dy]}, an:[], cat:[path], them:'svg', nguy:[[x,y,r]], nhan:[[x,y,chữ,neo]]} */
const THANDOT=E_('v-xuong',180,168,46,31)+'<path class="v-xuong" d="M140 184L158 192V213L144 212Z"/><path class="v-xuong" d="M220 184L202 192V213L216 212Z"/>';
function truc(o){
  const L=o.v==='L'?THAT:COT,H=o.v==='L'?308:320,cy=H/2;let s='';
  const khe=(o.khe||[]).map(([S,T,w1,w2,d,van=true])=>{const dx=T[0]-S[0],dy=T[1]-S[1],l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l,X=S[0]+dx*d,Y=S[1]+dy*d,w=w1+(w2-w1)*d;
    const a=[S[0]+nx*w1,S[1]+ny*w1],b=[S[0]-nx*w1,S[1]-ny*w1],c=[X-nx*w,Y-ny*w],e=[X+nx*w,Y+ny*w];const f=p=>p.map(tron1).join(' ');
    return `<path class="m-khe" d="M${f(a)}L${f(b)}L${f(c)}L${f(e)}Z"/>${van?`<path class="m-van" d="M${f([a[0]-dx/l*9,a[1]-dy/l*9])}L${f(e)}M${f([b[0]-dx/l*9,b[1]-dy/l*9])}L${f(c)}"/>`:''}`}).join('');
  const tren=new Set(o.tren||['cung','dia','vang','tkn','xuong']);const vl=(k,h)=>{if((o.an||[]).includes(k))return'';const d=o.dich&&o.dich[k];return `<g class="${o.sang&&o.sang.includes(k)?'m-sang':''}"${d?` transform="translate(${d[0]} ${d[1]})${d[2]?` translate(180 98) scale(${d[2]} ${d[3]||1}) translate(-180 -98)`:''}"`:''}>${h}</g>`};
  for(const [k,h] of L)if(!tren.has(k))s+=vl(k,h);
  s+=khe;for(const [k,h] of L)if(tren.has(k))s+=k==='dia'&&o.than?THANDOT:vl(k,h);
  s+=(o.cat||[]).map(d=>`<path class="m-cat" d="${d}"/>`).join('')+(o.them||'')+(o.nguy||[]).map(([x,y,r])=>O_('m-nguy',x,y,r)).join('');
  const P=(x,y)=>o.lat?[360-x,H-y]:[x,y];
  const nh=(o.nhan||[]).map(([x,y,t,a='',c=''])=>{const [u,v]=P(x,y);return `<text class="nho ${o.lat&&a?(a==='s'?'e':'s'):a} ${c}" x="${u}" y="${v+3.5}">${t}</text>`}).join('');
  return `<svg viewBox="0 -8 360 ${H+8}" role="img" aria-label="Mặt cắt ngang ${o.v==='L'?'thắt lưng':'cổ'}, phía trên là phía ${o.lat?'sau':'trước'}"><defs><marker id="mtm" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5 0 10Z" class="muit"/></marker></defs><g${o.lat?` transform="rotate(180 180 ${cy})"`:''}>${s}</g>${nh}<text class="nho m-huong" x="180" y="${o.v==='L'?6:4}">${o.lat?'Sau':'Trước'}</text><text class="nho m-huong s" x="4" y="${o.v==='L'?6:4}">${o.lat?'Trái':'Phải'}</text><text class="nho m-huong e" x="356" y="${o.v==='L'?6:4}">${o.lat?'Phải':'Trái'}</text></svg>`}
/* dụng cụ */
const vitD=(x1,y1,x2,y2,w=5)=>{const a=Math.atan2(y2-y1,x2-x1);return `<path class="m-vit" style="stroke-width:${w}" d="M${x1} ${y1}L${x2} ${y2}"/><path class="m-ren" style="stroke-width:${w+2.4}" d="M${x1} ${y1}L${x2} ${y2}"/>${O_('m-dau',tron1(x1-5*Math.cos(a)),tron1(y1-5*Math.sin(a)),w+1.6)}`};
const cage=(x,y,w,h,r=0)=>`<g transform="rotate(${r} ${x} ${y})"><rect class="m-cage" x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="5"/><rect class="m-lo" x="${x-w/4}" y="${y-h/5}" width="${w/2}" height="${h/2.5}" rx="3"/></g>`;
const mui=d=>`<path class="lo" style="stroke-width:3.4" d="${d}" marker-end="url(#mtm)"/>`;

/* ================= Nhìn từ phía sau ================= */
function matSau(o){ // v:'L'|'C', b:[bước…]
  const has=k=>(o.b||[]).includes(k),L=o.v==='L',n=3,Y=i=>L?52+i*84:46+i*62;let s='';
  const ten=o.ten||(L?['L3','L4','L5']:['C4','C5','C6']);
  s+=`<path class="${L?'v-bao':'v-tuyd'}" d="M${L?166:160} 0V${L?272:216}H${L?194:200}V0Z"/>`;
  for(let i=0;i<n;i++){const y=Y(i);
    if(L){ // rễ thoát ra dưới cuống
      for(const b of [-1,1])s+=`<path class="v-reo" style="stroke-width:5" d="M${180+b*14} ${y-30}Q${180+b*20} ${y+2} ${180+b*38} ${y+16}L${180+b*74} ${y+40}"/>`;
      if(i<2)s+=`<rect class="v-dia" x="128" y="${y+32}" width="104" height="17" rx="7"/>`}
    else for(const b of [-1,1])s+=`<path class="v-reo" style="stroke-width:5" d="M${180+b*18} ${y+22}L${180+b*76} ${y+34}"/>`}
  if(L)s+=`<path class="v-bao" d="M166 0V272H194V0Z" style="opacity:.8"/>`;
  for(let i=0;i<n;i++){const y=Y(i),cat=has('bansong')&&(L?i===1:true),cua=has('banle'),nguc=L&&ten[i][0]==='D'; // đốt ngực: mỏm ngang ngắn, chếch lên; điểm vào cao và gần đường giữa hơn
    if(L){
      for(const b of [-1,1]){const mk=has('khop')&&b===1&&i===1; // cắt mấu khớp dưới L4 bên phải hình
        s+=`<path class="v-xuong" d="${nguc?cap(180+b*30,y-13,7.5,180+b*53,y-21,6):cap(180+b*30,y-13,8,180+b*70,y-18,6)}"/>`;
        s+=E_('v-xuong',180+b*27,y-22,10,14);
        if(!(mk)&&!(cat&&has('hai')))s+=E_('v-xuong',180+b*22,y+27,9,15);else s+=`<ellipse class="m-cat" cx="${180+b*22}" cy="${y+27}" rx="9" ry="15"/>`;}
      if(!cat){let d=`M156 ${y-14}Q180 ${y-22} 204 ${y-14}L200 ${y+22}Q180 ${y+30} 160 ${y+22}Z`;s+=`<path class="v-xuong" d="${d}"/>`;
        if(has('cuaso')&&i===1)s+=`<path class="m-cat" d="M184 ${y+8}Q196 ${y+6} 200 ${y+16}L199 ${y+27}Q190 ${y+30} 184 ${y+28}Z"/>`;
        s+=`<rect class="v-xuong" x="174" y="${y-8}" width="12" height="42" rx="5"/>`}
      else s+=`<path class="m-cat" d="M156 ${y-14}Q180 ${y-22} 204 ${y-14}L200 ${y+22}Q180 ${y+30} 160 ${y+22}Z"/>`;
    }else{
      for(const b of [-1,1])s+=`<rect class="v-xuong" x="${b<0?108:216}" y="${y-21}" width="36" height="42" rx="7"/>`;
      if(cat)s+=`<path class="m-cat" d="M147 ${y-14}H213V${y+14}H147Z"/>`;
      else if(cua)s+=`<g transform="translate(-9 0) skewX(-6)"><path class="v-xuong" d="M${152+y*.1} ${y-14}H${206+y*.1}V${y+14}H${152+y*.1}Z"/></g><rect class="m-dau" x="203" y="${y-3}" width="20" height="6" rx="2"/>`;
      else s+=`<path class="v-xuong" d="M144 ${y-13}Q180 ${y-19} 216 ${y-13}V${y+13}Q180 ${y+20} 144 ${y+13}Z"/><path class="v-xuong" d="M174 ${y-4}H186L190 ${y+22}H183L180 ${y+15} 177 ${y+22}H170Z"/>`;
      if(has('ovuong'))for(const b of [-1,1])s+=`<path class="m-luoi" d="M${b<0?126:234} ${y-21}V${y+21}M${b<0?108:216} ${y}H${b<0?144:252}"/>`}
    const ex=nguc?29:L?35:55,ey=nguc?-22:L?-15:-3,bo=has('vitgay')?-1:i===1&&has('tang')?i:-1;
    if(has('diem'))for(const b of [-1,1])s+=`<path class="m-diem" d="M${180+b*(L?ex:52)-6} ${y+ey}h12M${180+b*(L?ex:52)} ${y+ey-6}v12"/>`;
    if(has('huong'))for(const b of [-1,1])s+=L?'':mui(`M${180+b*52} ${y-3}L${180+b*66} ${y-19}`);
    if(has('vit')&&!(o.bo||[]).includes(i))for(const b of [-1,1])s+=O_('m-dau',180+b*(L?ex:52),y+ey,7.5)+`<path class="m-ren" style="stroke-width:3;stroke-dasharray:none" d="M${180+b*(L?ex:52)-4} ${y+ey}h8"/>`}
  if(has('kambin'))s+=`<path class="m-kam" d="M206 ${Y(1)+12}L238 ${Y(1)+33} 206 ${Y(1)+36}Z"/>`;
  if(has('thanh'))for(const b of [-1,1])s+=`<path class="m-thanhd" d="M${180+b*(L?35:52)} ${Y(o.tu||0)+(L?-24:-14)}V${Y(o.den||2)+(L?-6:8)}"/>`;
  if(has('nong')) s+=`<circle class="m-ong" cx="200" cy="${Y(1)+26}" r="20"/>`;
  const nh=ten.map((t,i)=>`<text class="nho" x="${L?180:180}" y="${Y(i)+(L?8:4)}">${t}</text>`).join('')+(o.nhan||[]).map(([x,y,t,a='',c=''])=>`<text class="nho ${a} ${c}" x="${x}" y="${y}">${t}</text>`).join('');
  const pt=`<text class="nho m-huong s" x="28" y="${L?266:210}">Trái</text><text class="nho m-huong e" x="332" y="${L?266:210}">Phải</text>`;
  return `<svg viewBox="24 0 312 ${L?272:216}" role="img" aria-label="Nhìn từ phía sau"><defs><marker id="mtm" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5 0 10Z" class="muit"/></marker></defs>${s}${nh}${pt}</svg>`}

/* ================= Nhìn nghiêng thắt lưng ================= */
function ben(o){ // vitO: các đốt có vít (mặc định đốt trên và dưới); gay 0..1, b:[vit,thanh,vitgay,catthan,long,nepben,cage], dia: đĩa đặt cage
  const has=k=>(o.b||[]).includes(k),g=o.gay||0;let s='';const ten=o.ten||['D12','L1','L2'];
  const goc=g*13;const X=132,Y=[52,128,204];
  const kh=(i,h)=>i===0?`<g transform="rotate(${-goc} 170 128) translate(0 ${g*13})">${h}</g>`:h;
  s+=kh(0,`<path class="v-dia" d="M98 80H166V100H98Z"/>`)+`<path class="v-dia" d="M98 156H166V176H98Z"/>`;
  for(let i=0;i<3;i++){const y=Y[i];let than=`M96 ${y-28}Q104 ${y} 96 ${y+28}H168Q161 ${y} 168 ${y-28}Z`;
    if(i===1&&g)than=`M98 ${y-28+g*26}L168 ${y-28+g*6}Q161 ${y} 168 ${y+28}H94Q90 ${y+8} 98 ${y-28+g*26}Z`;
    if(i===1&&has('catthan')){s+=`<path class="m-cat" d="M96 82H168V174H96Z"/>`;}
    else s+=kh(i,`<path class="v-xuong" d="${than}"/>`);
    if(i===1&&g>.3&&!has('catthan'))s+=`<path class="v-xuong manh" d="M168 ${y-22}L${176+g*6} ${y-18} ${176+g*6} ${y+2} 166 ${y+4}Z"/><path class="gay" d="M120 ${y-18}L132 ${y} 124 ${y+20}"/>`;
    s+=kh(i,`<path class="v-xuong" d="M166 ${y-14}H190V${y-2}H166Z"/><path class="v-xuong" d="M190 ${y-24}Q200 ${y-26} 200 ${y-12}L206 ${y-2}Q236 ${y+2} 250 ${y+20} 236 ${y+32} 208 ${y+22}L198 ${y+34}Q188 ${y+32} 190 ${y+14}Z"/>`)}
  s=`<path class="v-bao" style="opacity:.8" d="M177 0Q${179+g*5} 128 177 262H187Q${189+g*5} 128 187 0Z"/>`+s;
  for(let i=0;i<3;i++){if(o.vitO?o.vitO.includes(i):i===1?has('vitgay'):has('vit')){const y=Y[i];s+=kh(i,vitD(204,y-9,i===1&&!o.vitO?146:116,y-8,5))}}
  if(has('thanh'))s+=o.vitO?`<path class="m-thanhd" d="M212 ${Y[o.vitO[0]]-20}Q215 ${(Y[o.vitO[0]]+Y[o.vitO.at(-1)])/2} 211 ${Y[o.vitO.at(-1)]+8}"/>`:`<path class="m-thanhd" d="M${211-g*4} ${34+g*8}Q215 120 211 212"/>`;
  if(has('long'))s+=`<rect class="m-cage" x="110" y="84" width="44" height="88" rx="4"/><path class="m-luoi" d="M110 106H154M110 128H154M110 150H154M132 84V172"/>`;
  if(has('nepben'))s+=O_('m-dau',118,56,5)+O_('m-dau',146,60,5)+O_('m-dau',118,200,5)+O_('m-dau',146,196,5)+`<path class="m-thanhd" d="M118 56V200M146 60V196"/>`;
  if(has('cage'))s+=cage(132,o.dia===0?90:166,56,16);
  const nh=ten.map((t,i)=>i===1&&(has('catthan')||has('long'))?'':`<text class="nho" x="132" y="${Y[i]+4}">${t}</text>`).join('')+(o.nhan||[]).map(([x,y,t,a='',c=''])=>`<text class="nho ${a} ${c}" x="${x}" y="${y}">${t}</text>`).join('');
  return `<svg viewBox="60 0 220 262" role="img" aria-label="Nhìn nghiêng, bên trái hình là phía trước">${s}${nh}<text class="nho m-huong" x="78" y="256">Trước</text></svg>`}

/* ================= Tư thế và đường rạch ================= */
function tuThe(k){
  const G=(a,l)=>['ov','of'].map(c=>a.map(q=>`<path class="${c}${l?' '+l:''}" d="${cap(...q)}"/>`).join('')).join('');
  const goi=(x,y,w,h)=>`<rect class="m-goi" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`;
  const r=d=>`<path class="m-rach" d="${d}"/>`;
  const H={
  nguaco:()=>goi(84,86,34,16)+goi(20,92,38,10)+G([[42,78,16,48,80,14]])+G([[62,82,8,78,78,9],[92,80,20,176,82,19],[186,84,14,238,88,10],[238,88,10,292,92,7],[298,84,6,300,72,4.5]])+G([[96,92,8,146,96,6]])+r('M70 71q4 3 9 1')+`<text class="nho" x="76" y="58">Cổ ưỡn nhẹ</text>`,
  ngua:()=>goi(22,90,40,10)+G([[42,78,16,48,80,14],[62,82,8,74,82,8],[90,82,19,172,84,18],[182,84,15,238,88,10],[238,88,10,292,92,7],[298,84,6,300,72,4.5]])+G([[92,94,8,146,98,6]])+r('M146 65q12 -1 24 0'),
  sap:()=>goi(74,92,34,18)+goi(152,94,34,16)+goi(26,92,32,18)+goi(262,96,34,14)+G([[42,78,16,48,80,14],[62,78,8,74,76,8],[92,72,19,172,74,18],[184,76,16,238,84,11],[238,84,10,286,82,7],[288,88,6,296,98,4.5]])+r('M112 53q24 -2 48 2')+`<text class="nho" x="130" y="106">Bụng tự do</text>`,
  sapco:()=>goi(74,92,34,18)+goi(152,94,34,16)+goi(262,96,34,14)+G([[42,80,16,48,82,14],[62,78,8,74,76,8],[92,72,19,172,74,18],[184,76,16,238,84,11],[238,84,10,286,82,7],[288,88,6,296,98,4.5]])+'<path class="m-khung" d="M24 60L34 70M24 104L36 92M18 56V108"/>'+r('M58 67q8 2 14 1')+`<text class="nho s" x="14" y="124">Khung giữ đầu</text>`,
  nghieng:()=>goi(20,88,44,14)+goi(150,96,40,10)+G([[178,86,15,236,104,10],[236,104,10,284,96,7]],'xa')+G([[42,74,16,48,76,14],[62,76,8,76,76,9],[94,74,21,170,76,20],[180,78,17,232,66,11],[232,66,10,280,84,7]])+G([[92,82,9,120,104,6],[122,106,6,92,112,5]])+r('M132 58q10 -2 22 2')+`<text class="nho" x="142" y="42">Bên trái ở trên</text>`};
  return `<svg viewBox="0 0 310 130" class="canh m-tuthe" role="img" aria-label="Tư thế bệnh nhân">${giuong(110,4,306)}${H[k]()}</svg>`}
const RACH={
 co:['F','250 230 228 190','M352 272Q376 278 404 266','M412 236Q402 270 386 300'],
 gay:['B','970 190 228 190','M1084 258V352'],
 lungngan:['B','970 520 228 190','M1084 588V640'],
 lungdai:['B','970 440 228 240','M1084 500V640'],
 ria:['B','970 520 228 190','M1062 586V640M1106 586V640'],
 bung:['F','250 520 228 220','M330 674Q364 682 398 674'],
 canh:['B','970 520 228 190','M1090 590V624']};
function rach(k){const [m,vb,d,d2]=RACH[k],F=m==='F';
  return `<svg viewBox="${vb}" class="m-rachh" role="img" aria-label="Đường rạch da"><g class="nguoi">${`<g class="nen"><path d="${THAN.vien[F?0:1]}"/>${F?THAN.dau.F.map(x=>`<path class="dau" d="${x}"/>`).join(''):THAN.toc.B.map(x=>`<path class="toc" d="${x}"/>`).join('')}</g><g class="co" style="display:inline">${THAN.co[m].map(x=>`<path d="${x[2]}"/>`).join('')}</g><path class="vienn" d="${THAN.vien[F?0:1]}"/>`}</g><path class="m-rach" style="stroke-width:6" d="${d}"/>${d2?`<path class="m-rach phu2" style="stroke-width:5" d="${d2}"/>`:''}</svg>`}
