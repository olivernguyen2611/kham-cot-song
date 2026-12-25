/* Phần tính toán, không đụng tới giao diện để dễ kiểm tra riêng. */
const MUC=['C2','C3','C4','C5','C6','C7','C8',...Array.from({length:12},(_,i)=>'D'+(i+1)),'L1','L2','L3','L4','L5','S1','S2','S3','S4-5'];
const COCHINH=['C5','C6','C7','C8','D1','L2','L3','L4','L5','S1'];
const vt=k=>MUC.indexOf(k);

/* ---------- ISNCSCI, thuật toán 2019. Bản 2026 (lần thứ 9) không đổi cách xếp loại. ----------
   x = {R:{lt:{C2:0|1|2|'NT'},pp:{…},m:{C5:0..5|'NT'},phu:mức cơ phụ hoặc false}, L:{…}, vac:bool|'NT', dap:bool|'NT'}
   phu: có co cơ không chính ở thấp hơn mức vận động trên 3 mức. */
function motLan(x){
  const r={};
  const cg=(b,k)=>x[b].lt[k]===2&&x[b].pp[k]===2;
  for(const b of ['R','L']){
    let s='C1';for(const k of MUC){if(cg(b,k))s=k;else break}
    const nguyen=s==='S4-5';
    let v='C1',het=true;
    for(const k of MUC){
      if(COCHINH.includes(k)){const g=x[b].m[k];if(g>=3)v=k;
        // qua khỏi D1 hoặc S1 thì mức vận động mượn theo cảm giác, nên các khoanh da của khối cơ vừa qua phải bình thường
        const khoi=k==='D1'?MUC.slice(vt('C5'),vt('D1')+1):k==='S1'?MUC.slice(vt('L2'),vt('S1')+1):[];
        if(g===5&&khoi.every(q=>cg(b,q)))continue;het=false;break}
      if(k==='S4-5'){if(cg(b,k)&&x.vac)v=k;else het=false;break}
      if(cg(b,k))v=k;else{het=false;break}
    }
    r[b]={cg:nguyen?'INT':s,vd:het?'INT':v};
  }
  const i=k=>k==='INT'?MUC.length:k==='C1'?-1:vt(k);
  const nliI=Math.min(i(r.R.cg),i(r.L.cg),i(r.R.vd),i(r.L.vd));
  r.nli=nliI===MUC.length?'INT':nliI<0?'C1':MUC[nliI];
  const s45=b=>x[b].lt['S4-5']>0||x[b].pp['S4-5']>0;
  const coCG=s45('R')||s45('L')||x.dap;
  r.hoanToan=!coCG&&!x.vac;
  if(r.nli==='INT')r.ais=x.tienSu===true?'E':x.tienSu===false?'NA':'ND';
  else if(r.hoanToan)r.ais='A';
  else{
    let vd=x.vac;
    if(!vd)for(const b of ['R','L']){const m=i(r[b].vd);if(x[b].phu||COCHINH.some(k=>vt(k)-m>3&&x[b].m[k]>0))vd=true}
    if(!vd)r.ais='B';
    else{let n=0,t=0;for(const b of ['R','L'])for(const k of COCHINH)if(vt(k)>nliI){t++;if(x[b].m[k]>=3)n++}
      r.ais=n*2>=t?'D':'C';r.nua=[n,t]}
  }
  for(const b of ['R','L']){
    // vùng bảo tồn một phần (ZPP)
    if(s45(b)||x.dap)r[b].zc='NA';else{let z=r[b].cg;for(const k of MUC)if(x[b].lt[k]>0||x[b].pp[k]>0)if(vt(k)>i(z))z=k;r[b].zc=z}
    if(x.vac)r[b].zv='NA';else{let z=r[b].vd;for(const k of COCHINH)if(x[b].m[k]>0&&vt(k)>i(z))z=k;// Ngoại lệ khi cơ không chính quyết định phân loại vận động không hoàn toàn.
      const viaPhu=!r.hoanToan && !['R','L'].some(side=>COCHINH.some(q=>vt(q)>i(r[side].vd)+3&&x[side].m[q]>0))
      if(viaPhu&&x[b].phu)z=canThu(r[b].vd).includes(x[b].phu)?x[b].phu:'ND'
      r[b].zv=z}
  }
  return r;
}
function isncsci(x){
  const nt=[];
  for(const b of ['R','L']){for(const k of MUC)for(const t of ['lt','pp'])if(x[b][t][k]==='NT')nt.push([x=>x[b][t],k,[0,2]]);
    for(const k of COCHINH)if(x[b].m[k]==='NT')nt.push([x=>x[b].m,k,[0,3,5]])}
  for(const t of ['vac','dap'])if(x[t]==='NT')nt.push([x=>x,t,[false,true]]);
  const chep=()=>{const y={tienSu:x.tienSu,vac:x.vac,dap:x.dap};for(const b of ['R','L'])y[b]={lt:{...x[b].lt},pp:{...x[b].pp},m:{...x[b].m},phu:x[b].phu};return y};
  const chay=ch=>{const y=chep();nt.forEach(([o,k,v],j)=>o(y)[k]=v[ch(j)]);return motLan(y)};
  const ds=[];
  if(!nt.length)ds.push(motLan(x));
  else if(nt.reduce((a,z)=>a*z[2].length,1)<=3000){const n=nt.reduce((a,z)=>a*z[2].length,1);for(let q=0;q<n;q++){let c=q;const ix=nt.map(z=>{const m=z[2].length,i=c%m;c=(c-i)/m;return i});ds.push(chay(j=>ix[j]))}}
  else{const c=j=>nt[j][2].length-1;ds.push(chay(()=>0),chay(c));for(let q=0;q<nt.length;q++)ds.push(chay(j=>j<q?c(j):0),chay(j=>j<q?0:c(j)),chay(j=>j===q?c(j):0),chay(j=>j===q?0:c(j)))}
  const gop=f=>{const a=f(ds[0]);return ds.every(d=>f(d)===a)?a:'ND'};
  const r={nli:gop(d=>d.nli),ais:gop(d=>d.ais),hoanToan:gop(d=>d.hoanToan),nua:ds.length===1?ds[0].nua:null,nt:nt.length};
  for(const b of ['R','L'])r[b]={cg:gop(d=>d[b].cg),vd:gop(d=>d[b].vd),zc:gop(d=>d[b].zc),zv:gop(d=>d[b].zv)};
  const tong=(o,ks)=>ks.some(k=>o[k]==='NT')?'ND':ks.reduce((a,k)=>a+o[k],0);
  r.diem={uer:tong(x.R.m,COCHINH.slice(0,5)),uel:tong(x.L.m,COCHINH.slice(0,5)),ler:tong(x.R.m,COCHINH.slice(5)),lel:tong(x.L.m,COCHINH.slice(5)),ltr:tong(x.R.lt,MUC),ltl:tong(x.L.lt,MUC),ppr:tong(x.R.pp,MUC),ppl:tong(x.L.pp,MUC)};
  return r;
}

/* ---------- Từ dấu hiệu ra mức ---------- */
const DONGTAC={
 vai:{t:'Dạng vai',r:{C5:2,C6:.8}}, kg:{t:'Gấp khuỷu',r:{C5:2,C6:1.6}}, cd:{t:'Duỗi cổ tay',r:{C6:2,C7:1.2}},
 kd:{t:'Duỗi khuỷu',r:{C7:2,C8:.8,C6:.4}}, nd:{t:'Duỗi các ngón tay',r:{C7:2,C8:1.2}}, ng:{t:'Gấp các ngón tay',r:{C8:2,C7:.5,D1:.6}}, nx:{t:'Dạng ngón út và ngón trỏ',r:{D1:2,C8:1.2}},
 hg:{t:'Gấp háng',r:{L2:2,L1:.8,L3:1.3}}, kh:{t:'Khép háng',r:{L2:1.6,L3:1.6,L4:.8}}, gd:{t:'Duỗi gối',r:{L3:2,L4:1.7,L2:.8}}, cg:{t:'Gập mu bàn chân',r:{L4:1.8,L5:1.8}},
 cai:{t:'Duỗi ngón chân cái',r:{L5:2,S1:.4}}, hd:{t:'Dạng háng',r:{L5:2,L4:.6,S1:.8}}, gg:{t:'Gấp gối',r:{S1:1.6,L5:1.6,S2:.8}}, cn:{t:'Gập lòng bàn chân',r:{S1:2,S2:1}}};
const PHANXA={nd:{t:'Nhị đầu',r:{C5:2,C6:1.4}},tq:{t:'Trâm quay',r:{C6:2,C5:1}},td:{t:'Tam đầu',r:{C7:2,C8:.6}},goi:{t:'Gối',r:{L4:2,L3:1.6,L2:.6}},got:{t:'Gót',r:{S1:2,S2:.6}}};
const TENBEN={R:'phải',L:'trái'};
/* Dây thần kinh ngoại biên hay nhầm với một rễ: cơ yếu (y), cơ phải còn mạnh (bt), các dấu được phép có (co, da, px). */
const DAYTK=[
 {t:'Liệt thần kinh mác',re:'rễ L5',y:['cg','cai'],bt:['hd'],co:['cg','cai'],da:['L4','L5'],px:[],vi:'Dạng háng còn mạnh. Cơ mông nhỡ do rễ L5 chi phối nhưng không do thần kinh mác, nên rễ L5 hỏng thì dạng háng cũng yếu.',hoi:'Thử thêm lật trong bàn chân: thần kinh mác thì còn mạnh. Hỏi bó bột, nằm lâu, ngồi vắt chân, gãy chỏm mác.'},
 {t:'Liệt thần kinh quay',re:'rễ C7',y:['cd','nd'],bt:['kd'],co:['cd','nd'],da:['C6','C7'],px:['tq'],vi:'Duỗi khuỷu còn mạnh nên chỗ hỏng nằm dưới nhánh tới cơ tam đầu, không phải rễ C7.',hoi:'Thử thêm gấp cổ tay: thần kinh quay thì còn mạnh. Hỏi gãy xương cánh tay, ngủ đè tay.'},
 {t:'Liệt thần kinh trụ',re:'rễ C8, D1',y:['nx'],bt:['nd'],co:['nx'],da:['C8'],px:[],vi:'Duỗi các ngón còn mạnh. Cơ này nhận rễ C7, C8 qua thần kinh quay, nên rễ C8 hỏng thì cũng yếu theo.',hoi:'Thần kinh trụ thì tê không lên quá cổ tay và chia đôi ngón nhẫn. Gõ rãnh sau mỏm trên lồi cầu trong.'},
 {t:'Liệt thần kinh đùi',re:'rễ L3, L4',y:['gd'],bt:['kh'],co:['gd','hg'],da:['L2','L3','L4'],px:['goi'],vi:'Khép háng còn mạnh. Cơ khép cũng nhận rễ L2–L4 nhưng qua thần kinh bịt.',hoi:'Thử thêm gập mu bàn chân. Hỏi mổ vùng chậu, máu tụ cơ thắt lưng chậu.'},
 {t:'Liệt thần kinh nách hoặc rách chóp xoay',re:'rễ C5',y:['vai'],bt:['kg'],co:['vai'],da:['C5'],px:[],vi:'Gấp khuỷu còn mạnh, trong khi rễ C5 hỏng thì cả hai cùng yếu.',hoi:'Rách chóp xoay thì đau vai và không tê. Hỏi trật khớp vai.'},
 {t:'Hội chứng ống cổ tay',re:'rễ C6, C7',y:[],bt:['cd','kd'],co:[],da:['C6','C7'],px:[],vi:'Tê ngón cái tới ngón giữa mà duỗi cổ tay, duỗi khuỷu đều mạnh.',hoi:'Làm Phalen, Tinel. Hỏi tê nặng về đêm, phải vẩy tay.'}];
const trongKhoang=(k,a,b)=>vt(k)>=vt(a)&&vt(k)<=vt(b);
/* Tìm mức. d:
   da {R:[],L:[]}  vùng tê, giảm chạm (coi như mất mọi loại)
   dn {R:[],L:[]}  vùng chỉ mất đau, nhiệt
   sau {R:{tay,chan},L:{}}  cảm giác sâu ở ngón tay, ngón chân cái: 'mat' | 'bt'
   co {R:{vai:'yeu'|'bt'},L:{}}   px {R:{nd:'giam'|'tang'|'bt'},L:{}}
   tuy [hoffmann,babinski,clonus,dang]   tron [bi,yen,hm]
   Trọng số tự đặt theo rễ chi phối, chưa được kiểm định trên bệnh nhân. */
const laTayPX=k=>k==='nd'||k==='tq'||k==='td';
/* Mức mất cảm giác liên tục: khoanh cao nhất (không thấp hơn L1) mà từ đó tới S1 đã ghi ít nhất 80% số khoanh.
   Dùng chung cho cảnh báo và định khu để hai nơi nhận diện vùng cùng giống nhau. */
function mucLienTuc(ds){const h=[...new Set(ds.map(vt))].sort((x,y)=>x-y),S1=vt('S1'),L1=vt('L1');
  for(const v of h){if(v>L1)break;if(h.filter(i=>i>=v&&i<=S1).length>=.8*(S1-v+1))return v}return null}
/* Dấu vùng cùng một bên: có S3 hoặc S4–5 mà không nằm trong một mức mất cảm giác liên tục từ trên xuống. Thêm S1 hay L5 rời rạc vẫn giữ. */
const vungCungBen=(d,b)=>{const v=[...d.da[b],...(d.dn?.[b]||[])];return v.some(x=>x==='S3'||x==='S4-5')&&mucLienTuc(v)===null}
// Cảnh báo được tính riêng, không phụ thuộc thứ tự gợi ý định khu.
function canhBao(d){
  const co=[], B=['R','L'], moi=['moi','tang','dot'].includes(d.dienTien)
  const yeuBen=b=>Object.values(d.co[b]).includes('yeu')||Array.isArray(d.co[b])&&d.co[b].length>0
  const yeu=B.some(yeuBen)
  const mat=B.some(b=>d.da[b].length||d.dn?.[b]?.length||Object.values(d.sau?.[b]||{}).includes('mat'))
  if(d.khoTho)co.push('Khó thở · Đánh giá đường thở và hô hấp ngay.')
  if(d.hanhNao?.length)co.push('Dấu hành não hoặc yếu cổ · Đánh giá hô hấp ngay, đo dung tích sống nhiều lần, chuẩn bị hỗ trợ thở. Nghĩ cả Guillain-Barré, tủy cổ cao, nhược cơ.')
  if(d.dienTien==='dot'&&(yeu||mat))co.push('Khởi phát đột ngột · Ưu tiên loại trừ đột quỵ và nguyên nhân thần kinh cấp.')
  if((moi||d.chanThuong==='co')&&(yeu||mat||d.tuy.length))
    co.push(d.chanThuong==='co'?'Dấu thần kinh sau chấn thương · Đánh giá cấp cứu cột sống.':'Dấu thần kinh mới hoặc tiến triển · Đánh giá khẩn.')
  /* thoiGian: thời gian từ lúc bắt đầu tới nay. gio dưới 1 ngày, ngay 1–7 ngày, tuan 1–4 tuần, thang trên 4 tuần, ? chưa rõ */
  const tg=d.thoiGian||'?'
  if(['tang','dot'].includes(d.dienTien)&&B.every(yeuBen)&&tg!=='thang')
    co.push(['gio','ngay'].includes(tg)?'Yếu hai bên nặng nhanh · Đánh giá ngay hô hấp (dung tích sống nhiều lần, ho, nói, nuốt) và dấu hành não. Nghĩ cả tủy cổ cao và Guillain-Barré.':'Yếu hai bên đang nặng lên · Nặng trong vài giờ đến vài ngày: đánh giá ngay hô hấp (dung tích sống, ho, nói, nuốt) và dấu hành não. Nghĩ cả tủy cổ cao và Guillain-Barré.')
  const cungRoi=B.some(b=>vungCungBen(d,b))
  if(d.tron.length||cungRoi)
    co.push('Dấu vùng cùng · Đánh giá khẩn nón tủy và đuôi ngựa, kể cả khi có dấu tủy phía trên.')
  /* mức mất cảm giác liên tục kéo tới S3–S5: kiểu nón tủy hoặc tủy. Không báo khi đã chọn mạn ổn định, không chấn thương */
  else if(B.some(b=>{const v=[...d.da[b],...(d.dn?.[b]||[])];return v.some(x=>x==='S3'||x==='S4-5')})&&!(d.dienTien==='on'&&d.chanThuong!=='co'))
    co.push('Mức cảm giác kéo tới vùng cùng · Khám hậu môn (cảm giác S4–5, ấn sâu, co thắt chủ động) và chụp gồm cả nón tủy.')
  return co
}
function timMuc(d){
  const alerts=canhBao(d);
  const B=['R','L'],kia={R:'L',L:'R'},kq=[];
  const trangCo=b=>Array.isArray(d.co[b])?Object.fromEntries(d.co[b].map(k=>[k,'yeu'])):d.co[b];
  const dn=d.dn||{R:[],L:[]},sau=d.sau||{R:{},L:{}};
  const S1=vt('S1'),L1=vt('L1'),D1=vt('D1'),D2=vt('D2'),D12=vt('D12');
  /* 1. gom dấu bất thường (dau), dấu bình thường (tot), phản xạ tăng (tang) */
  const dau=[],tot=[],tang=[];
  for(const b of B){
    for(const k of d.da[b])dau.push({b,t:`Tê vùng ${k}`,loai:'da',k,r:{[k]:2}});
    for(const k of dn[b])if(!d.da[b].includes(k))dau.push({b,t:`Mất đau, nhiệt vùng ${k}`,loai:'da',dn:true,k,r:{[k]:2}});
    for(const [k,v] of Object.entries(trangCo(b))){const x={b,loai:'co',k,r:DONGTAC[k].r};if(v==='yeu')dau.push({...x,t:`Yếu ${DONGTAC[k].t.toLowerCase()}`});else if(v==='bt')tot.push({...x,t:`${DONGTAC[k].t} bình thường`})}
    for(const [k,v] of Object.entries(d.px[b])){const x={b,loai:'px',k,r:PHANXA[k].r};if(v==='giam')dau.push({...x,t:`Giảm phản xạ ${PHANXA[k].t.toLowerCase()}`});else if(v==='tang')tang.push(x);else if(v==='bt')tot.push({...x,t:`Phản xạ ${PHANXA[k].t.toLowerCase()} bình thường`})}
  }
  const matSau=B.flatMap(b=>['tay','chan'].filter(q=>sau[b]?.[q]==='mat').map(q=>[b,q]));
  const n=dau.length+tang.length+d.tuy.length+d.tron.length+matSau.length;
  if(!n)return{alerts,n:0,tot:tot.length+B.flatMap(b=>Object.values(sau[b]||{})).filter(x=>x==='bt').length,kq};
  const bi=f=>B.every(b=>dau.some(x=>x.b===b&&f(x)));            // có ở cả hai bên
  const ai=f=>dau.some(f);
  const laTay=x=>Object.keys(x.r).some(k=>x.r[k]>=1.4&&trongKhoang(k,'C5','D1')),laChan=x=>Object.keys(x.r).some(k=>x.r[k]>=1.4&&trongKhoang(k,'L2','S2'));
  const yeuTay=x=>x.loai==='co'&&laTay(x),yeuChan=x=>x.loai==='co'&&laChan(x),vd=x=>x.loai!=='da';
  const dem=(b,f)=>dau.filter(x=>x.b===b&&f(x)).length;

  /* 2. cảm giác: mất "từ mức đó trở xuống" hay chỉ một dải */
  const hop={},muc={},than={};
  for(const b of B){
    hop[b]=[...new Set([...d.da[b],...dn[b]].map(vt))].sort((x,y)=>x-y);
    muc[b]=mucLienTuc([...d.da[b],...dn[b]]);
    than[b]=hop[b].filter(i=>i>=D2&&i<=D12);
  }
  /* tô S3–S5 riêng thì tính là tê yên ngựa; nằm trong vùng mất từ một mức cao trở xuống thì không */
  const yen=d.tron.includes('yen')||B.some(b=>vungCungBen(d,b));
  const tron=d.tron.length>0||yen,bt=d.tron.includes('bi');
  const chiDN=b=>muc[b]!==null&&d.da[b].map(vt).filter(i=>i>=muc[b]&&i<=S1).length<.5*(S1-muc[b]+1); // mức này chỉ mất đau, nhiệt
  const coMuc=B.some(b=>muc[b]!==null),coThan=B.some(b=>than[b].length),thanHai=B.every(b=>than[b].length);

  /* 3. dấu nào nói lên tủy */
  const thapRo=d.tuy.some(x=>x!=='dang'),umn=thapRo||tang.length>0,dang=d.tuy.includes('dang');
  /* chỉ có phản xạ tăng, không kèm dấu nào khác: nhiều người khỏe cũng vậy, chưa gọi là tủy */
  if(tang.length===n){
    const ten=k=>PHANXA[k].t.toLowerCase(),ks=[...new Set(tang.map(x=>x.k))],co=(k,b)=>tang.some(x=>x.k===k&&x.b===b),mot=ks.filter(k=>!(co(k,'R')&&co(k,'L'))),lech=mot.length>0;
    const chan=ks.some(k=>k==='goi'||k==='got'),tay=ks.some(k=>['nd','tq','td'].includes(k)),tayTot=tot.some(x=>x.loai==='px'&&laTayPX(x.k));
    kq.push({loai:'soi',lech,gap:false,vi:lech?'Phản xạ tăng ở một bên thì đáng chú ý hơn tăng đều hai bên.':'Phản xạ tăng đều hai bên gặp ở nhiều người khỏe. Trong nghiên cứu có đối chứng của Rhee (2009), riêng phản xạ tăng không phân biệt được người ép tủy cổ với người thường.',
      kh:ks.map(k=>`Phản xạ ${ten(k)} tăng ${mot.includes(k)?'bên '+TENBEN[co(k,'R')?'R':'L']:'hai bên'}`),
      kg:[...mot.filter(k=>!tot.some(x=>x.loai==='px'&&x.k===k)).map(k=>`Chưa ghi phản xạ ${ten(k)} bên ${TENBEN[co(k,'R')?'L':'R']}: gõ lại để so hai bên`),...(chan&&!tay&&tayTot?['Tay bình thường mà chân tăng: khám kỹ mức cảm giác ở thân']:[])]});
    return{alerts,n,kq,nghiTuy:false,tron:false}}
  const tayHai=B.every(b=>dau.some(x=>x.b===b&&laTay(x))||sau[b]?.tay==='mat');
  const tayChan=ai(x=>vd(x)&&laTay(x))&&ai(x=>vd(x)&&laChan(x));
  const thanChan=coThan&&ai(yeuChan);
  const tronTuy=tron&&(ai(yeuTay)||coThan||tayHai);
  const sauChanHai=B.every(b=>sau[b]?.chan==='mat');
  const cotSau=sauChanHai&&!ai(yeuChan)&&!ai(x=>x.loai==='px'&&laChan(x))&&!tron;
  /* nửa tủy: một bên yếu hoặc mất sâu, bên kia mất riêng đau nhiệt */
  let bs=null;
  for(const b of B){const o=kia[b],y=dem(b,x=>yeuChan(x)||yeuTay(x)),yo=dem(o,x=>yeuChan(x)||yeuTay(x));
    const doiBen=chiDN(o)&&!chiDN(b)||(muc[o]===null&&muc[b]===null&&dn[o].length>=3&&hop[o].at(-1)-hop[o][0]+1===dn[o].length&&!dn[b].length);
    if(doiBen&&sau[o]?.chan!=='mat'&&(sau[b]?.chan==='mat'||(y>0&&y>2*yo)))bs=b}
  /* tê kiểu găng và tất: hai bàn tay và hai chân cùng tê ở ngọn, không yếu cơ gốc chi, không dấu tủy */
  const teTay=B.every(b=>hop[b].some(i=>i>=vt('C6')&&i<=vt('C8'))),teChan=B.every(b=>hop[b].some(i=>i>=vt('L4')&&i<=vt('S2')));
  const gotHai=bi(x=>x.loai==='px'&&x.k==='got'),matPX=gotHai||bi(x=>x.loai==='px');
  const gangTat=teTay&&teChan&&!umn&&!coMuc&&!coThan&&!tron&&!ai(x=>x.loai==='da'&&(vt(x.k)<vt('C6')||(vt(x.k)>D1&&vt(x.k)<vt('L4'))));
  const daDay=gangTat&&matPX&&!ai(x=>x.loai==='co'&&!['ng','nx','cg','cai','cn'].includes(x.k));
  const khongTe=!B.some(b=>hop[b].length)&&!matSau.length&&!tron;
  const gbs=!umn&&khongTe&&bi(yeuChan)&&bi(x=>x.loai==='px');
  /* mất sâu hai chân, có dấu tháp mà mất phản xạ gót: tủy sau bên kèm dây thần kinh, kiểu thiếu B12 */
  const b12=sauChanHai&&thapRo&&gotHai&&!coMuc&&!coThan;
  const manh=!daDay&&(umn||coMuc||thanHai||thanChan||tayChan||tayHai||tronTuy||cotSau||!!bs);
  if(daDay)kq.push({loai:'dtk',gap:false,vi:'Tê ở ngọn cả tay lẫn chân, đều hai bên, mất phản xạ. Hay gặp nhất là do tiểu đường.',kh:['Tê hai bàn tay và hai chân kiểu găng và tất',...(gotHai?['Mất hoặc giảm phản xạ gót hai bên']:['Giảm phản xạ hai bên'])],
    kg:['Có đau lưng, rối loạn tiểu hoặc tê đáy chậu: nghĩ lại tới đuôi ngựa',...(dang?['Đi loạng choạng cũng gặp ở bệnh đa dây thần kinh, nhưng phải loại trừ ép tủy cổ trước']:[]),...(ai(x=>x.loai==='co')?['Yếu tăng trong vài ngày: nghĩ Guillain-Barré, theo dõi hô hấp']:[])]});

  const GBS='Yếu tăng nhanh trong vài ngày, giảm phản xạ, chưa ghi nhận tê: nghĩ Guillain-Barré. Theo dõi hô hấp, đo dung tích sống';
  if(manh){
    const y={loai:'tuy',kh:[],kg:[],gap:false,umn,tron};
    /* mức cao nhất có dấu tại chỗ. Cơ do hai rễ chi phối thì lấy rễ thấp hơn, trừ khi rễ đó đã thử là bình thường */
    const rotTot=Object.fromEntries(B.map(b=>[b,new Set(tot.filter(x=>x.b===b&&x.loai==='co').flatMap(x=>Object.keys(x.r).filter(k=>x.r[k]>=2)))])); // riêng từng bên
    const noi=x=>{const c=Object.keys(x.r).filter(k=>x.r[k]>=1.4),l=c.filter(k=>!rotTot[x.b].has(k));return Math.max(...(l.length?l:c).map(vt))};
    let cao=null,vi=[],caoChiChan=true,caoDN=false;
    const xet=(i,t,chan,z)=>{if(cao===null||i<cao){cao=i;vi=[t];caoChiChan=chan;caoDN=!!z}else if(i===cao){if(!vi.includes(t))vi.push(t);caoChiChan=caoChiChan&&chan;caoDN=caoDN&&!!z}};
    for(const x of dau)if(!(bs&&x.dn)&&!(b12&&laChan(x)))xet(noi(x),x.t,x.loai==='co'&&laChan(x),x.dn);
    if(cao===null&&!b12)for(const x of dau)xet(noi(x),x.t,false,x.dn);
    const tren={nd:'C5',tq:'C6',td:'C7',goi:'L2',got:'S1'};let tr=null;const xt=(k,t)=>{const i=vt(k);if(tr===null||i<tr.i)tr={i,t}};
    tang.forEach(x=>xt(tren[x.k],`Phản xạ ${PHANXA[x.k].t.toLowerCase()} tăng`));
    if(d.tuy.includes('hoffmann'))xt('C8','Hoffmann dương tính');if(d.tuy.includes('babinski'))xt('L5','Babinski dương tính');if(d.tuy.includes('clonus'))xt('S1','Rung giật bàn chân');
    /* nửa tủy: mức đau nhiệt bên kia thấp hơn chỗ hỏng 1–2 đoạn */
    if(bs){const o=kia[bs],m=muc[o]??vt(dn[o][0]),ds=dau.filter(x=>x.b===bs&&!yeuChan(x)&&!(x.loai==='px'&&laChan(x))).map(noi).filter(i=>i<=m&&i>=m-3);
      y.khoang=[MUC[Math.max(0,m-2)],MUC[Math.max(0,m-1)]];y.dnTu=MUC[m];cao=ds.length?Math.min(...ds):Math.max(0,m-2);y.coDai=!!ds.length;caoChiChan=false;caoDN=false;
      vi=[ds.length?`Dấu cùng bên ở ${MUC[cao]}`:`Mất đau, nhiệt bên ${TENBEN[o]} từ ${MUC[m]}`]}
    else if(caoDN&&coMuc){y.dnTu=MUC[cao];y.khoang=[MUC[Math.max(0,cao-2)],MUC[Math.max(0,cao-1)]]}
    Object.assign(y,{vi,cao:cao===null?null:MUC[cao],tren:tr&&{k:MUC[tr.i],t:tr.t}});
    /* định được mức tại chỗ, hay chỉ biết là ở phía trên */
    const taiCho=cao!==null&&(!tr||cao<tr.i||ai(x=>x.loai==='px'&&noi(x)===cao));
    y.kieuMuc=caoChiChan&&!coMuc&&!coThan&&(umn||tron)&&cao!==null&&cao>D12?'chan':taiCho?'doan':tr?'tren':'chua';
    /* kiểu tổn thương */
    const yT=dem('R',yeuTay)+dem('L',yeuTay),yC=dem('R',yeuChan)+dem('L',yeuChan),dnHai=B.every(b=>chiDN(b)||(muc[b]===null&&dn[b].length>=3)),sauTot=B.every(b=>sau[b]?.chan==='bt'),chanTot=B.every(b=>tot.some(x=>x.b===b&&x.loai==='co'&&laChan(x)));
    if(b12)y.kieu={k:'sa',t:'Nghĩ thiếu vitamin B12',v:'Mất cảm giác sâu hai chân, có dấu tháp mà lại mất phản xạ gót: cột sau, bó tháp và dây thần kinh cùng bị. Thử B12, đồng; hỏi ăn chay trường, cắt dạ dày, hít khí cười. Vẫn chụp cộng hưởng từ để loại trừ ép tủy.'};
    else if(bs)y.kieu={k:'bs',b:bs,t:`Gợi ý nửa tủy bên ${TENBEN[bs]} (Brown-Séquard)`,v:`Bên ${TENBEN[bs]} ${sau[bs]?.chan==='mat'?'mất cảm giác sâu':'yếu'}, bên ${TENBEN[kia[bs]]} mất đau, nhiệt.`};
    else if(dnHai&&coMuc&&sauTot)y.kieu={k:'tr',t:'Gợi ý hội chứng tủy trước',v:'Mất đau, nhiệt hai bên mà cảm giác sâu còn.'};
    else if(cotSau&&!coMuc)y.kieu={k:'sa',t:'Gợi ý hội chứng tủy sau',v:'Chỉ mất cảm giác sâu hai bên. Không do chấn thương thì nghĩ thiếu vitamin B12, giang mai thần kinh.'};
    else if(B.every(b=>dem(b,yeuTay))&&!coMuc&&(yC?yT>=yC+3:chanTot))y.kieu={k:'tt',t:'Gợi ý hội chứng tủy trung tâm',v:yC?'Đối chiếu mức yếu tay và chân hai bên.':'Chưa đủ để khẳng định chân còn mạnh. Khám đủ các nhóm cơ chân hai bên.'};
    else if(!coMuc&&dn.R.length>=2&&dn.L.length>=2)y.kieu={k:'tt',t:'Gợi ý tổn thương ở giữa tủy',v:'Kiểm tra tính liên tục của vùng mất đau, nhiệt và cảm giác phía dưới. Gặp ở tủy trung tâm, rỗng tủy, u trong tủy.'};
    else if(B.every(b=>dem(b,yeuTay))&&!coMuc&&!yC)y.goi='Thử sức cơ chân. Chân còn mạnh, tay yếu thì nghĩ hội chứng tủy trung tâm.';
    else if(dnHai&&coMuc&&!sauChanHai)y.goi='Thử cảm giác sâu ở ngón chân cái. Còn thì nghĩ hội chứng tủy trước.';
    else{const m1=B.find(b=>muc[b]!==null&&muc[kia[b]]===null&&dem(kia[b],yeuChan)>2*dem(b,yeuChan));if(m1)y.goi=`Yếu bên ${TENBEN[kia[m1]]} mà tê bên ${TENBEN[m1]}: nghĩ nửa tủy. Thử riêng đau nhiệt (kim) và cảm giác sâu (ngón chân cái) ở từng bên.`}
    /* lý lẽ */
    if(umn)y.kh.push(thapRo?'Có dấu tháp':'Phản xạ tăng');if(b12)y.kh.push('Mất cảm giác sâu ở hai ngón chân cái','Mất phản xạ gót hai bên');
    for(const b of B)if(muc[b]!==null&&!(b==='L'&&muc.R===muc.L))y.kh.push(`${chiDN(b)?'Mất đau, nhiệt':'Mất cảm giác'} từ ${MUC[muc[b]]} trở xuống, ${muc.R===muc.L&&chiDN('R')===chiDN('L')?'hai bên':'bên '+TENBEN[b]}`);
    if(!coMuc&&thanHai)y.kh.push('Dải mất cảm giác ở thân cả hai bên');else if(!coMuc&&coThan)y.kh.push('Mất cảm giác ở thân');
    if(tayChan)y.kh.push('Cả tay và chân cùng bị');else if(tayHai)y.kh.push('Hai tay cùng bị');
    if(!tayChan&&bi(yeuChan))y.kh.push('Yếu cả hai chân');
    if(cotSau)y.kh.push('Mất cảm giác sâu ở hai ngón chân cái');
    if(dang)y.kh.push('Đi loạng choạng, tay vụng');
    if(tron)y.kh.push(`Dấu kèm: ${[bt&&'bí tiểu',d.tron.includes('son')&&'són tiểu',d.tron.includes('dong')&&'thay đổi cảm giác dòng tiểu',yen&&'tê yên ngựa',d.tron.includes('hm')&&'hậu môn nhão'].filter(Boolean).join(', ')}`);
    const chiTay=tayHai&&!umn&&!coMuc&&!coThan&&!tron&&!ai(x=>laChan(x)&&!laTay(x));y.chiTay=chiTay;
    if(!umn&&!chiTay&&(ai(yeuTay)||ai(yeuChan)))y.kg.push('Chưa thấy dấu tháp. Vừa mới chấn thương thì có thể đang sốc tủy');
    if(chiTay)y.kg.push('Ống cổ tay hai bên hoặc hẹp lỗ liên hợp hai bên cũng làm hai tay cùng tê');
    if(gbs)y.kg.push(GBS);
    else if(!umn&&!coMuc&&!coThan&&B.every(b=>dau.filter(x=>x.b===b&&x.loai==='px').length>=2))y.kg.push('Mất phản xạ nhiều nơi mà không có mức cảm giác: nghĩ thêm bệnh đa dây thần kinh, Guillain-Barré nếu liệt lan nhanh trong vài ngày');
    if(gangTat)y.kg.push('Tê kiểu găng và tất: nghĩ thêm bệnh đa dây thần kinh (tiểu đường, rượu, thiếu B12). Thử phản xạ gót');
    if(sauChanHai&&!b12&&!coMuc)y.kg.push('Mất cảm giác sâu hai chân: thử thêm B12');
    if(umn&&khongTe&&ai(x=>x.loai==='co'&&['ng','nx','nd'].includes(x.k)))y.kg.push('Yếu bàn tay, có dấu tháp, chưa ghi nhận tê: nghĩ thêm bệnh nơron vận động. Tìm teo cơ, giật bó cơ ở lưỡi, tay và chân');
    if(!bs&&B.some(b=>!dau.some(x=>x.b!==b)&&dem(b,yeuTay)&&dem(b,yeuChan)))y.kg.push('Tay và chân cùng một bên: loại trừ tổn thương não trước, nhìn mặt và nghe nói');
    if(coMuc&&!taiCho)y.kg.push('Mức cảm giác ở thân có thể thấp hơn chỗ tổn thương nhiều đoạn');
    y.gap=tron||alerts.length>0||((ai(yeuTay)||ai(yeuChan))&&!chiTay&&d.dienTien!=='on');
    if(tron)y.kg.push('Không bỏ qua nón tủy hoặc đuôi ngựa khi xác định vùng khảo sát.');
    kq.push(y);
  }
  /* 4. đuôi ngựa */
  const haiChan=B.every(b=>dau.some(x=>x.b===b&&laChan(x)));
  if(!manh&&!daDay&&!tron&&haiChan&&dau.every(x=>x.loai==='px')){
    kq.push({loai:'thieu',t:'Giảm phản xạ hai bên · chưa đủ dữ kiện định khu',kh:[],kg:[]})
  }else if(!manh&&!daDay&&(tron||haiChan)){
    /* mạn ổn định, không chấn thương, ĐÃ XÁC NHẬN hỏi và khám không có dấu cơ tròn, không cảnh báo khác: không tự gán khẩn.
       Ô cơ tròn để trống không được coi là âm tính. */
    const tronAm=d.tronAm===true&&!tron,manOn=d.dienTien==='on'&&d.chanThuong!=='co'&&tronAm&&!alerts.length;
    const y={loai:'duoi',som:!tron,kh:[],kg:[],gap:!manOn,manOn};
    y.don=n===1&&d.tron.length===1&&bt;                                   // chỉ bí tiểu, không dấu nào khác
    y.dui=bi(x=>x.loai==='co'&&['hg','kh','gd'].includes(x.k))||B.some(b=>hop[b].includes(vt('L2'))&&hop[b].length>5);
    /* mọi dấu ở chân hai bên cùng hợp một rễ thì gọi tên rễ và đĩa */
    if(haiChan&&!y.dui){const ds=dau.filter(laChan),hop1=['L4','L5','S1'].filter(k=>ds.every(x=>(x.r[k]||0)>=.8)).map(k=>[k,ds.reduce((a,x)=>a+x.r[k],0)]).sort((a,b)=>b[1]-a[1])[0];
      if(hop1&&!(ds.every(x=>x.loai==='px')))y.re=hop1[0]}
    if(yen)y.kh.push('Tê vùng yên ngựa');if(bt)y.kh.push('Bí tiểu');if(d.tron.includes('son'))y.kh.push('Són tiểu');if(d.tron.includes('dong'))y.kh.push('Thay đổi cảm giác dòng tiểu');if(d.tron.includes('hm'))y.kh.push('Giảm trương lực hậu môn');
    if(bi(x=>x.loai==='px'&&x.k==='got'))y.kh.push('Giảm phản xạ gót hai bên');
    if(haiChan&&bi(x=>laChan(x)&&x.loai!=='px'))y.kh.push('Có dấu vận động hoặc cảm giác ở cả hai chân');
    if(y.re)y.kh.push(`Hợp với rễ ${y.re} hai bên: nghĩ đĩa ${{L4:'L3–L4',L5:'L4–L5',S1:'L5–S1'}[y.re]} thoát vị giữa hoặc hẹp ống sống`);
    if(y.don)y.kg.push('Không kèm dấu nào khác: nghĩ thêm tuyến tiền liệt, nhiễm trùng tiểu, táo bón, thuốc (opioid, kháng cholinergic, kháng histamin)');
    if(gbs)y.kg.push(GBS);
    if(y.dui)y.kg.push('Bị lên tới đùi: có thể là nón tủy hoặc tủy ngực. Thử kim ở thân để tìm mức cảm giác');
    if(manOn)y.kg.push('Đã chọn mạn ổn định: hỏi lại thay đổi trong vài ngày gần đây. Mới có rối loạn tiểu, tê đáy chậu hoặc yếu tăng thì xử trí như đuôi ngựa cấp');
    if(tronAm)y.kg.push('Đã hỏi và khám: không có dấu cơ tròn, vùng yên ngựa. Khám lại khi triệu chứng thay đổi');
    else if(!tron)y.kg.push(`Chưa ghi nhận thông tin đầy đủ về cơ tròn. Hỏi kỹ: buồn tiểu, dòng tiểu, cảm giác khi lau hậu môn${d.dienTien==='on'?'. Mạn ổn định chỉ hạ mức khẩn khi đã xác nhận hỏi và khám':''}`);
    if(!tron&&ai(yeuChan))y.kg.push('Yếu hai chân chưa có dấu tháp: nghĩ thêm tủy ngực giai đoạn sớm hoặc sốc tủy, Guillain-Barré, bệnh dây thần kinh, bệnh cơ. Tìm mức cảm giác ở thân và thử phản xạ hai chân');
    if(!tron&&bi(x=>x.k==='S1'||x.k==='S2'||x.k==='got'||x.k==='cn'))y.kg.push('Tê kiểu đi tất, không đau lưng: nghĩ thêm bệnh đa dây thần kinh (tiểu đường, rượu, thiếu B12)');
    kq.push(y);
  }
  /* 5. chỉ đi loạng choạng, tay vụng */
  if(!manh&&dang)kq[daDay?'unshift':'push']({loai:'tuy',kieuMuc:'hoi',kh:['Đi loạng choạng, tay vụng'],kg:[],gap:false,umn:false,tron:false,cao:null,tren:null,vi:[]});
  /* 6. một bên: dải ở thân, dây thần kinh ngoại biên, rễ */
  const boRe=manh||haiChan||daDay;
  if(!manh)for(const b of B)if(than[b].length&&!(hop[b].includes(D1)&&than[b].every(i=>i<=D2+1)))kq.push({loai:'dai',b,k:than[b].map(i=>MUC[i])});
  if(!boRe){
    for(const b of B){const ds=dau.filter(x=>x.b===b&&!(x.loai==='da'&&trongKhoang(x.k,'D2','D12')));if(!ds.length)continue;const c=trangCo(b);
      const p=DAYTK.find(p=>(p.y.length?p.y.some(k=>c[k]==='yeu'):ds.some(x=>x.loai==='da'))&&p.bt.every(k=>c[k]==='bt')&&ds.every(x=>x.loai==='co'?p.co.includes(x.k):x.loai==='da'?p.da.includes(x.k):p.px.includes(x.k)));
      if(p)kq.push({loai:'tk',b,t:p.t,re:p.re,vi:p.vi,hoi:p.hoi,kh:ds.map(x=>x.t)})}
    const re=[];
    for(const b of B){const ds=dau.filter(x=>x.b===b&&!(x.loai==='da'&&trongKhoang(x.k,'D2','D12')));if(!ds.length)continue;const tt=tot.filter(x=>x.b===b);
      for(const k of MUC){let s=0;const kh=[],kg=[];
        for(const x of ds){const w=x.r[k]||0;if(w>=.4){s+=w;kh.push(x)}else{s-=1.3;kg.push(x)}}
        if(!kh.length)continue;
        const nguoc=tt.filter(x=>(x.r[k]||0)>=1.6);s-=nguoc.length*1.2+tt.filter(x=>(x.r[k]||0)>=.8&&(x.r[k]||0)<1.6).length*.4;
        re.push({b,k,s,kh,kg,nguoc,manh:kh.reduce((a,x)=>a+(x.r[k]>=1.6?1:0),0)})}}
    re.sort((a,b)=>b.s-a.s||b.manh-a.manh);
    const lay=[];for(const x of re.filter((x,i)=>x.s>0&&i<8)){if(lay.length>=3)break;if(lay.length&&x.s<lay[0].s*.45)continue;lay.push(x)}
    lay.forEach(x=>kq.push({loai:'re',b:x.b,k:x.k,s:x.s,kh:x.kh.map(z=>z.t),kg:[...x.kg.map(z=>z.t),...x.nguoc.map(z=>z.t)],tong:x.kh.length+x.kg.length}));
  }
  if(!kq.length)kq.push({loai:'thieu',t:'Có bất thường, chưa đủ dữ kiện định khu',kh:[],kg:[]})
  return{alerts,n,kq,nghiTuy:manh,tron};
}
/* Cơ không chính theo phiếu ASIA 2026: mức thấp nhất mà mỗi cử động đại diện. Dùng khi phân biệt AIS B với C. */
const KHONGCHINH={C5:'cử động vai, ngửa cẳng tay',C6:'sấp cẳng tay, gấp cổ tay',C7:'gấp và duỗi các ngón ở khớp gần, gấp và duỗi ngón cái',C8:'gấp ngón ở khớp bàn đốt, đối và khép ngón cái',D1:'dạng ngón trỏ',L2:'khép háng',L3:'xoay ngoài háng',L4:'duỗi, dạng, xoay trong háng; gấp gối; lật trong, lật ngoài bàn chân; duỗi các ngón chân',L5:'gấp ngón cái và các ngón chân, dạng ngón cái',S1:'khép ngón chân cái'};
/* các cử động nằm thấp hơn mức vận động quá 3 mức */
const canThu=vdong=>{const i=vdong==='INT'||vdong==='ND'?null:vdong==='C1'?-1:vt(vdong);return i===null?[]:Object.keys(KHONGCHINH).filter(k=>vt(k)>i+3)};
if(typeof module!=='undefined')module.exports={MUC,COCHINH,vt,isncsci,motLan,timMuc,canhBao,mucLienTuc,DONGTAC,PHANXA,DAYTK,KHONGCHINH,canThu};
