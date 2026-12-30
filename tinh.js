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
  // Non-key muscle evidence must actually be >3 segments below the same-side
  // motor level. Do not classify B until that examination is documented.
  const phuLoi=['R','L'].some(b=>typeof x[b].phu==='string'&&!canThu(r[b].vd).includes(x[b].phu));
  const phuThieu=['R','L'].some(b=>x[b].phu==null&&canThu(r[b].vd).length);
  if(phuLoi||(r.ais==='B'&&phuThieu))r.ais='ND';
  for(const b of ['R','L']){
    // vùng bảo tồn một phần (ZPP)
    if(s45(b)||x.dap)r[b].zc='NA';else{let z=r[b].cg;for(const k of MUC)if(x[b].lt[k]>0||x[b].pp[k]>0)if(vt(k)>i(z))z=k;r[b].zc=z}
    if(x.vac)r[b].zv='NA';else{let z=r[b].vd;for(const k of COCHINH)if(x[b].m[k]>0&&vt(k)>i(z))z=k;// Ngoại lệ khi cơ không chính quyết định phân loại vận động không hoàn toàn.
      const viaPhu=!r.hoanToan && !['R','L'].some(side=>COCHINH.some(q=>vt(q)>i(r[side].vd)+3&&x[side].m[q]>0))
      if(viaPhu&&x[b].phu)z=canThu(r[b].vd).includes(x[b].phu)?x[b].phu:'ND'
      r[b].zv=z}
  }
  if(phuLoi)for(const b of ['R','L'])r[b].zv='ND';
  return r;
}
// Fail closed for malformed input or possible non-SCI confounders. The * taxonomy
// requires a clinician's documented assumptions; this calculator does not infer them.
function isncsci(x){
  const unknown=(reason)=>{const side=()=>({cg:'ND',vd:'ND',zc:'ND',zv:'ND'});return {nli:'ND',ais:'ND',hoanToan:'ND',R:side(),L:side(),nua:null,nt:0,limited:false,reason,diem:Object.fromEntries(['uer','uel','ler','lel','ltr','ltl','ppr','ppl'].map(k=>[k,'ND']))}};
  if(!x||typeof x!=='object')return unknown('invalid');
  if(Object.hasOwn(x,'nonSCI')&&x.nonSCI!==false)return unknown('nonSCI');
  const allowed=(o,keys,values)=>o&&keys.every(k=>Object.hasOwn(o,k)&&values.includes(o[k]));
  if(!['R','L'].every(b=>x[b]&&allowed(x[b].lt,MUC,[0,1,2,'NT'])&&allowed(x[b].pp,MUC,[0,1,2,'NT'])&&allowed(x[b].m,COCHINH,[0,1,2,3,4,5,'NT'])&&[false,null,undefined,...COCHINH].concat(Object.keys(KHONGCHINH)).includes(x[b].phu))||![true,false,'NT'].includes(x.vac)||![true,false,'NT'].includes(x.dap))return unknown('invalid');
  const nt=[];
  for(const b of ['R','L']){for(const k of MUC)for(const t of ['lt','pp'])if(x[b][t][k]==='NT')nt.push([x=>x[b][t],k,[0,1,2]]);
    for(const k of COCHINH)if(x[b].m[k]==='NT')nt.push([x=>x[b].m,k,[0,1,3,5]])}
  for(const t of ['vac','dap'])if(x[t]==='NT')nt.push([x=>x,t,[false,true]]);
  const chep=()=>{const y={tienSu:x.tienSu,vac:x.vac,dap:x.dap};for(const b of ['R','L'])y[b]={lt:{...x[b].lt},pp:{...x[b].pp},m:{...x[b].m},phu:x[b].phu};return y};
  const chay=ch=>{const y=chep();nt.forEach(([o,k,v],j)=>o(y)[k]=v[ch(j)]);return motLan(y)};
  // Các lớp điểm tương đương cho phân loại: 1/2 và 3/4 vận động.
  // Không lấy mẫu để chốt kết quả nếu vượt giới hạn tính tại giường.
  const ds=[],n=nt.reduce((a,z)=>a*z[2].length,1),limited=n>4096;
  if(!nt.length)ds.push(motLan(x));
  else if(!limited)for(let q=0;q<n;q++){let c=q;const ix=nt.map(z=>{const m=z[2].length,i=c%m;c=(c-i)/m;return i});ds.push(chay(j=>ix[j]))}
  else ds.push(chay(()=>0),chay(j=>nt[j][2].length-1));
  const gop=f=>{const a=f(ds[0]);return ds.every(d=>f(d)===a)?a:'ND'};
  const r={nli:gop(d=>d.nli),ais:gop(d=>d.ais),hoanToan:gop(d=>d.hoanToan),nua:ds.length===1?ds[0].nua:null,nt:nt.length};
  for(const b of ['R','L'])r[b]={cg:gop(d=>d[b].cg),vd:gop(d=>d[b].vd),zc:gop(d=>d[b].zc),zv:gop(d=>d[b].zv)};
  r.limited=limited;
  if(limited){
    // Hai biên chỉ dùng cho các mức tăng đơn điệu và tình trạng bảo tồn cùng.
    r.ais='ND'; for(const b of ['R','L'])r[b].zc=r[b].zv='ND';
  }
  if(r.ais==='B'&&['R','L'].some(b=>r[b].vd==='ND'&&x[b].phu!==false))r.ais='ND';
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
/* B1: chỉ tê một khoanh L2–S1 ở một bên, mới xuất hiện, cơ thắt đã xác nhận bình thường, không dấu nào khác: lưu ý, không báo khẩn.
   Tê từ S2 trở xuống, nặng dần, đột ngột hoặc có thêm bất kỳ dấu nào thì vẫn báo khẩn. */
const yeuDaGhi=d=>['4','4cn','4kt','le3'].includes(d.sucCo);
/* Safety gate: explicit tri-state values; missing values never mean no.
   NICE NG127 1.7.3, NG234 Box 1, NG156 1.1.7 and GIRFT suspected CES. */
const HOICES={tieu:'Thay đổi mới chức năng tiểu (bí, tiểu khó, mất cảm giác dòng tiểu hoặc són)',daitien:'Rối loạn đại tiện mới (mất cảm giác đầy trực tràng, són phân)',tinhduc:'Rối loạn chức năng tình dục mới',sinhduc:'Giảm/mất cảm giác sinh dục hoặc vùng yên ngựa mới'};
/* NG127/NG128: signs suggesting acute stroke, including posterior circulation;
   CG95: acute coronary syndrome; ACC/AHA 2022 §6.5.4.3: spinal cord dysfunction after TAAA repair. */
const HOINGOAI={dau:'Đau ngực, bụng hoặc lưng khởi phát đột ngột, dữ dội khác thường',soc:'Ngất, sốc hoặc huyết động không ổn',chi:'Chi lạnh, nhợt, đau cấp hoặc mất mạch mới',
 dauDauCo:'Đau đầu/cổ mới khởi phát đột ngột, dữ dội khác thường',
 dotMat:'Tê hoặc yếu/liệt mặt khởi phát đột ngột',
 dotTay:'Yếu hoặc tê tay/chân một bên đột ngột, hoặc nghiệm pháp giơ tay thấy tay rơi',
 dotNoi:'Nói khó, nói đớ, khó hiểu hoặc mất ngôn ngữ khởi phát đột ngột',
 songThi:'Song thị mới khởi phát đột ngột',
 thatDieu:'Mất thăng bằng/thất điều mới đột ngột, đi loạng choạng rõ',
 rungNhan:'Rung giật nhãn cầu mới kèm chóng mặt cấp dai dẳng hoặc thất điều',
 yeuChanDot:'Yếu hai chân đột ngột (không cần có điểm MRC)',
 sauMoDMC:'Yếu hai chân mới sau mổ hoặc can thiệp động mạch chủ',
 tim:'Đau/đè nặng ngực, cổ, hàm, vai hoặc tay kiểu nghi thiếu máu cơ tim cấp, nhất là kèm vã mồ hôi, buồn nôn, khó thở hoặc khi gắng sức'};
const HOIMSCC={re:'Đau lan theo rễ (tay/chân hoặc quanh thân)',di:'Đi khó mới hoặc nặng dần'};
const coHoi=(d,g)=>Object.values(d[g]||{}).includes('co');
const duAm=(d,g,keys)=>Object.keys(keys).every(k=>d[g]?.[k]==='khong');
const coCES=d=>coHoi(d,'ces')||(d.tron||[]).length>0||['R','L'].some(b=>vungCungBen(d,b));
const amCES=d=>d.tronAm===true&&!coCES(d)&&duAm(d,'ces',HOICES);
const amNgoai=d=>duAm(d,'ngoai',HOINGOAI);
const coYeu=d=>yeuDaGhi(d)||['R','L'].some(b=>Object.values(d.co?.[b]||{}).includes('yeu'));
const coPXtang=d=>['R','L'].some(b=>Object.values(d.px?.[b]||{}).includes('tang'));
const coPXlech=d=>Object.keys(PHANXA).some(k=>{const a=d.px?.R?.[k],b=d.px?.L?.[k];return (a==='tang'&&(b==='bt'||b==='giam'))||(b==='tang'&&(a==='bt'||a==='giam'))});
const coDauRe=d=>d.mscc?.re==='co'||d.dauHaiBen||['R','L'].some(b=>(d.bc==='co'?['spur']:['las','lasc','cdui']).some(k=>d.np?.[k]?.[b]==='duong'));
function duKhamTK(d) {
  if(!['lung','co'].includes(d.bc)||d.khamTK!=='du'||!['moi','dot','tang','on'].includes(d.dienTien)||!['gio','ngay','tuan','thang'].includes(d.thoiGian)||!['khong','4','4cn','le3'].includes(d.sucCo))return false;
  if(coYeu(d)&&d.sucCo==='khong'||d.dienTien==='dot'||d.dienTien==='tang')return false;
  const cs=d.bc==='lung'?['hg','gd','cg','cai','cn']:['vai','kg','cd','kd','ng','nx'],ps=d.bc==='lung'?['goi','got']:['nd','tq','td'];
  return ['R','L'].every(b=>cs.every(k=>['yeu','bt'].includes(d.co?.[b]?.[k]))&&ps.every(k=>['giam','tang','bt'].includes(d.px?.[b]?.[k])));
}
function dangTeMotRe(d){
  if(d.dauPhieu||d.chanThuong!=='khong'||yeuDaGhi(d)||coDoHoi(d).co.length)return false;
  const B=['R','L'];if(d.bc!=='lung'||d.dienTien!=='moi'||coCES(d)||coHoi(d,'ngoai')||d.tuy.length||d.khoTho||d.hanhNao?.length||d.dauHaiBen||d.mscc?.di==='co')return false;
  if(B.some(b=>Object.values(d.co[b]).includes('yeu')||Object.values(d.px[b]).some(v=>v==='giam'||v==='tang')||Object.values(d.sau?.[b]||{}).includes('mat')))return false;
  const v=B.map(b=>[...new Set([...d.da[b],...(d.dn?.[b]||[])])]);if(v.filter(x=>x.length).length!==1)return false;const k=v.flat();return k.length===1&&trongKhoang(k[0],'L2','S1')}
const chiTeMotRe=d=>dangTeMotRe(d)&&amCES(d)&&amNgoai(d)&&duKhamTK(d)&&coDoHoi(d).du;
// Cảnh báo được tính riêng, không phụ thuộc thứ tự gợi ý định khu.
function canhBao(d){
  const co=[], B=['R','L'], moi=['moi','tang','dot'].includes(d.dienTien)
  const yeuBen=b=>Object.values(d.co[b]).includes('yeu')||Array.isArray(d.co[b])&&d.co[b].length>0
  const yeu=B.some(yeuBen)||yeuDaGhi(d)
  const mat=B.some(b=>d.da[b].length||d.dn?.[b]?.length||Object.values(d.sau?.[b]||{}).includes('mat'))
  if(d.khoTho)co.push('Khó thở · Đánh giá đường thở và hô hấp ngay.')
  const ngoaiCo=ks=>ks.some(k=>d.ngoai?.[k]==='co');
  if(ngoaiCo(['dau','soc','chi']))co.push('Cấp cứu ngoài cột sống có thể xảy ra · Đánh giá ABC và huyết động ngay; loại trừ nguyên nhân mạch máu cấp (động mạch chủ, thiếu máu chi) hoặc tạng. Không đưa vào đường bảo tồn cột sống trước khi đánh giá. Chuyển cấp cứu nếu cơ sở không đủ khả năng.');
  if(ngoaiCo(['dotMat','dotTay','dotNoi','songThi','thatDieu','rungNhan','dauDauCo']))co.push('Nghi đột quỵ hoặc bệnh mạch máu thần kinh cấp · Kích hoạt đánh giá cấp cứu theo quy trình đột quỵ, kể cả tuần hoàn sau/bóc tách động mạch cổ khi phù hợp; ghi thời điểm khởi phát hoặc lần cuối còn bình thường, kiểm tra đường huyết và chẩn đoán hình ảnh theo chuyên khoa. Không trì hoãn vì định khu hay đo cơ lực; không nắn vận động cổ khi chưa đánh giá.');
  if(ngoaiCo(['yeuChanDot','sauMoDMC']))co.push('Yếu hai chân cấp · Cấp cứu thần kinh/tủy: nghĩ nguyên nhân thiếu máu tủy, mạch máu hoặc chèn ép. Nếu sau can thiệp động mạch chủ, báo ngay ê-kíp mạch máu/phẫu thuật, hồi sức; không chờ đủ điểm MRC hoặc ISNCSCI.');
  if(ngoaiCo(['tim']))co.push('Nghi hội chứng vành cấp · Đánh giá cấp cứu tim mạch ngay, điện tim 12 chuyển đạo sớm theo quy trình cơ sở; không trì hoãn vì khám cột sống. Chuyển cấp cứu nếu không đủ khả năng.');
  if(d.mscc?.di==='co')co.push('Đi khó mới hoặc nặng dần · Đánh giá nguyên nhân thần kinh/tủy và các nguyên nhân cấp khác kịp thời; nếu không đi được hoặc có thiếu hụt tiến triển, xử trí cấp cứu.');
  if(d.hanhNao?.length)co.push('Dấu hành não hoặc yếu cổ · Đánh giá hô hấp ngay, đo dung tích sống nhiều lần, chuẩn bị hỗ trợ thở. Nghĩ cả Guillain-Barré, tủy cổ cao, nhược cơ.')
  if((moi||d.chanThuong==='co')&&(yeu||mat||d.tuy.length)&&!dangTeMotRe(d))
    co.push(d.chanThuong==='co'?'Dấu thần kinh sau chấn thương · Đánh giá cấp cứu cột sống.':'Dấu thần kinh mới hoặc tiến triển · Đánh giá khẩn.')
  /* đột ngột: nghĩ đột quỵ trước, trừ khi có chấn thương thì cấp cứu cột sống đứng trước */
  if(d.dienTien==='dot'&&(yeu||mat)){const s='Khởi phát đột ngột · Ưu tiên loại trừ đột quỵ và nguyên nhân thần kinh cấp.',i=co.findIndex(x=>x.startsWith('Dấu thần kinh'));
    if(d.chanThuong==='co'||i<0)co.push(d.chanThuong==='co'?'Khởi phát đột ngột · Sau khi lo cột sống, nghĩ thêm đột quỵ nếu dấu không khớp với chấn thương.':s);else co.splice(i,0,s)}
  /* thoiGian: thời gian từ lúc bắt đầu tới nay. gio dưới 1 ngày, ngay 1–7 ngày, tuan 1–4 tuần, thang trên 4 tuần, ? chưa rõ */
  const tg=d.thoiGian||'?'
  if(['tang','dot'].includes(d.dienTien)&&B.every(yeuBen)&&tg!=='thang')
    co.push(['gio','ngay'].includes(tg)?'Yếu hai bên nặng nhanh · Đánh giá ngay hô hấp (dung tích sống nhiều lần, ho, nói, nuốt) và dấu hành não. Nghĩ cả tủy cổ cao và Guillain-Barré.':'Yếu hai bên đang nặng lên · Nặng trong vài giờ đến vài ngày: đánh giá ngay hô hấp (dung tích sống, ho, nói, nuốt) và dấu hành não. Nghĩ cả tủy cổ cao và Guillain-Barré.')
  if(coCES(d))
    co.push('Dấu vùng cùng · Đánh giá khẩn nón tủy và đuôi ngựa, kể cả khi có dấu tủy phía trên. Nếu nghi hội chứng đuôi ngựa: cộng hưởng từ cấp cứu, hội chẩn; chuyển tuyến khẩn nếu không đủ phương tiện.')
  /* mức mất cảm giác liên tục kéo tới S3–S5: kiểu nón tủy hoặc tủy. Không báo khi đã chọn mạn ổn định, không chấn thương */
  else if(B.some(b=>{const v=[...d.da[b],...(d.dn?.[b]||[])];return v.some(x=>x==='S3'||x==='S4-5')})&&!(d.dienTien==='on'&&d.chanThuong!=='co'))
    co.push('Mức cảm giác kéo tới vùng cùng · Khám hậu môn (cảm giác S4–5, ấn sâu, co thắt chủ động) và chụp gồm cả nón tủy.')
  /* GD7: yếu rễ nặng hoặc nặng dần, chỉ khi đã chọn bệnh cảnh đau cổ, tay hoặc đau lưng, chân */
  if((d.bc==='lung'||d.bc==='co')&&B.some(yeuBen)&&(d.dienTien==='tang'||d.sucCo==='le3'&&d.dienTien!=='on'))
    if(!coDoCo(d,'ut')&&!coDoCo(d,'nt'))co.push(d.tuy.length?'Yếu nặng hoặc nặng dần kèm dấu tủy · Cộng hưởng từ và hội chẩn ngoại khoa sớm, không chờ như bệnh rễ.':d.bc==='lung'?'Yếu rễ nặng hoặc nặng dần · Cộng hưởng từ và hội chẩn ngoại khoa sớm. Xác minh nguyên nhân và độ nặng trước khi quyết định can thiệp.':'Yếu rễ nặng hoặc nặng dần · Cộng hưởng từ cổ và hội chẩn ngoại khoa sớm. Rễ cổ chưa có mốc giờ có chứng cứ.')
  if(yeuDaGhi(d)&&!B.some(yeuBen)&&d.sucCo==='le3'&&!moi&&d.dienTien!=='on'&&d.chanThuong!=='co')
    co.push('Yếu từ 3/5 trở xuống · Đánh giá ngay diễn tiến, bên yếu và nhóm cơ. Chưa đủ dữ kiện định khu.');
  /* B5: đau rễ hai bên, mất phản xạ gót hai bên mà chưa xác nhận cơ thắt */
  if(d.dauHaiBen&&!amCES(d)&&!coCES(d))
    co.push('Coi chừng đuôi ngựa · Đau rễ hai bên mà chưa hoàn tất sàng lọc: hỏi và khám ngay chức năng tiểu, đại tiện, tình dục và cảm giác vùng yên ngựa. Không chờ lịch hẹn thường quy khi chưa loại trừ dấu báo động.');
  if(coPXtang(d)&&(moi||coPXlech(d))&&!d.tuy.length)
    co.push('Phản xạ tăng mới, tiến triển hoặc bất đối xứng · Khám thần kinh bổ sung sớm, so bên, đánh giá dấu tháp, cảm giác và dáng đi. Không chẩn đoán chèn ép tủy chỉ từ phản xạ tăng.');
  /* GD7: cờ đỏ toàn thân mức cần chụp sớm. Không có trường coDo thì không thêm gì */
  co.push(...canhBaoCoDo(d).gap,...(d.canhTuPhieu||[]))
  return co
}
/* ---------- GD7: cờ đỏ toàn thân (Finucane 2020, NICE NG234, IDSA 2015) ----------
   d.coDo {ut:[],nt:[],gay:[],kdh:[]} dấu đã chọn. d.coDoAm {ut:true…} đã hỏi, không có. Ô trống không phải âm tính. */
const CODO={
 ut:{t:'Ung thư',ds:{tsut:'Tiền sử ung thư (nhất là vú, tiền liệt tuyến, phổi, thận, tuyến giáp)',sut:'Sụt cân không giải thích (khoảng 5% trong 6 tháng)',dem:'Đau ban đêm làm mất ngủ, đau nặng dần, đau khi nằm',dai:'Đau ngực dạng đai'}},
 nt:{t:'Nhiễm trùng',ds:{sot:'Sốt',ucmd:'Ức chế miễn dịch (đái tháo đường, HIV, corticoid kéo dài, rượu)',tc:'Tiêm chích',tt:'Mới thủ thuật hoặc mổ cột sống',lao:'Tiếp xúc lao',nth:'Nhiễm trùng huyết hoặc viêm nội tâm mạc gần đây',sepsis:'Đang nghi nhiễm trùng huyết hoặc huyết động không ổn trong bối cảnh nhiễm trùng'}},
 gay:{t:'Gãy không chấn thương',ds:{lx:'Loãng xương hoặc đã gãy do loãng xương',cort:'Corticoid kéo dài',dotngot:'Đau đột ngột sau động tác nhẹ (ho, cúi)',an:'Ấn đau đường giữa, biến dạng'}},
 kdh:{t:'Đau không điển hình',ds:{nam:'Đau không đỡ khi nằm',ho:'Đau tăng khi ho, rặn',khu:'Ấn đau khu trú',khac:'Đau khác hẳn những lần trước'}}};
const coDoCo=(d,g)=>(d.coDo?.[g]||[]).length>0;
/* số nhóm đã hỏi: có dấu, hoặc đã tick “Đã hỏi, không có” */
function coDoHoi(d){const ks=Object.keys(CODO),da=ks.filter(g=>coDoCo(d,g)||d.coDoAm?.[g]===true);return{da:da.length,tong:ks.length,du:da.length===ks.length,co:ks.filter(g=>coDoCo(d,g))}}
const LAO='Tiếp xúc lao · Nghĩ lao cột sống: gửi xét nghiệm lao trên bệnh phẩm (nhuộm, nuôi cấy, sinh học phân tử, mô bệnh học), chụp phổi.';
const coDauKham=d=>yeuDaGhi(d)||['R','L'].some(b=>Object.values(d.sau?.[b]||{}).includes('mat'))||['R','L'].some(b=>Object.values(d.co?.[b]||{}).includes('yeu')||d.da?.[b]?.length||d.dn?.[b]?.length)||(d.tuy||[]).length>0||coCES(d);
const coDauTK=d=>d.dauPhieu||coDauKham(d);
const coDauMSCC=d=>coDauTK(d)||coDauRe(d)||d.mscc?.di==='co'||(coPXtang(d)&&(['moi','tang','dot'].includes(d.dienTien)||coPXlech(d)));
/* gap: cần chụp sớm (vào thanh cảnh báo). luu: một cờ đơn lẻ, cần lưu ý. Từng cờ đơn lẻ ít giá trị, trừ tiền sử ung thư. */
function canhBaoCoDo(d){const gap=[],luu=[];if(!d.coDo)return{gap,luu};
  const c=g=>d.coDo[g]||[],tk=coDauTK(d),mscc=coDauMSCC(d),tang=['moi','tang','dot'].includes(d.dienTien);
  if(c('ut').includes('tsut'))gap.push(mscc?'Nghi ép tủy do di căn · Cấp cứu ung bướu: liên hệ ngay, cộng hưởng từ toàn cột sống càng sớm càng tốt, trong 24 giờ. Nếu không có cộng hưởng từ kịp thời, phối hợp chuyển tuyến.':'Nghi di căn cột sống · Tiền sử ung thư kèm đau cột sống, kể cả tiền sử xa. Hỏi và khám ngay đau rễ, đi khó, cơ thắt, các dấu thần kinh. Nếu không có triệu chứng hoặc dấu ép tủy: hỏi ý kiến bác sĩ ung bướu trong 24 giờ, cộng hưởng từ toàn cột sống trong 1 tuần.');
  else if(c('ut').length&&(mscc||c('ut').length>1||coDoCo(d,'kdh')))gap.push('Nghi bệnh ác tính cột sống · Nhiều dấu gợi ý ung thư'+(mscc?' kèm triệu chứng/dấu thần kinh: cộng hưởng từ trong 24 giờ.':': cộng hưởng từ toàn cột sống trong 1 tuần, tìm nguyên phát.'));
  else if(c('ut').length)luu.push('Một 🚩 ung thư · Hỏi kỹ tiền sử ung thư, sụt cân. Thêm dấu khác thì chụp cộng hưởng từ sớm.');
  // IDSA NVO 24–25. A risk factor alone neither establishes infection nor dictates antibiotic timing.
  if(c('nt').length){
    const nt=c('nt'), workup=' Nếu nghi viêm đốt sống/đĩa đệm: cấy máu 2 bộ, tốc độ lắng, CRP và cộng hưởng từ cột sống sớm. Chuyển tuyến nếu thiếu phương tiện.';
    const urgent=' Nếu nghi nhiễm trùng cột sống, dùng kháng sinh kinh nghiệm ngay theo phác đồ cơ sở và lấy bệnh phẩm vi sinh song song, không để lấy mẫu làm chậm điều trị. Không chờ sinh thiết. Hội chẩn cột sống và nhiễm khẩn.';
    /* IDSA 2015, khuyến cáo 17: tổn thương thần kinh thì mổ ngay kèm kháng sinh kinh nghiệm, dù chưa nhiễm trùng huyết.
       Tê nhẹ khu trú hoặc dấu mạn ổn định thì đánh giá trước (khuyến cáo 24–25). */
    const tonThuong=d.sucCo==='le3'||(d.dienTien!=='on'&&(coYeu(d)||(d.tuy||[]).length>0||coCES(d)||d.mscc?.di==='co'||d.ngoai?.yeuChanDot==='co'))||(coDauKham(d)&&['tang','dot'].includes(d.dienTien));
    if(nt.includes('sepsis'))gap.push('Nghi nhiễm trùng huyết hoặc huyết động không ổn trong bối cảnh nhiễm trùng · Kích hoạt xử trí cấp cứu ngay theo phác đồ cơ sở.'+urgent);
    else if(d.dauPhieu&&!tonThuong&&d.ngoai?.soc!=='co')gap.push('Nguy cơ nhiễm trùng cột sống kèm bất thường trên phiếu · Xác minh ngay dấu thần kinh, diễn tiến và huyết động. Nếu có tổn thương thần kinh nặng, tiến triển hoặc bất ổn, xử trí cấp cứu theo lưu đồ nhiễm trùng, không chờ sinh thiết.'+workup);
    else if(tonThuong)gap.push('Nghi nhiễm trùng cột sống kèm dấu thần kinh · Cấy máu 2 bộ rồi dùng kháng sinh kinh nghiệm ngay, hội chẩn mổ cấp cứu, cộng hưởng từ cả cột sống có tiêm thuốc. Không chờ sinh thiết, không để lấy bệnh phẩm làm chậm điều trị. Chuyển tuyến ngay nếu thiếu phương tiện. Không sốt không làm yên tâm: sốt vắng ở khoảng một nửa số ca.');
    else if(d.ngoai?.soc==='co')gap.push('Ngất hoặc nghi bất ổn huyết động · Đánh giá cấp cứu và hồi sức ngay. Nếu nghi nhiễm trùng kèm huyết động không ổn, kích hoạt phác đồ cấp cứu nhiễm trùng, không trì hoãn điều trị để lấy mẫu.'+workup);
    else if(tk||nt.includes('nth')||nt.includes('sot')||tang||nt.length>1){
      const history=nt.includes('nth')?' Tiền sử nhiễm khuẩn huyết gần đây không xác nhận sepsis hiện tại.':'';
      const timing=d.ngoai?.soc!=='khong'||d.dienTien==='?'||d.khamTK!=='du'
        ?'Xác minh ngay huyết động, tình trạng nhiễm trùng và mức độ thiếu hụt thần kinh. Nếu bất ổn, nghi sepsis hoặc có triệu chứng thần kinh nặng hay tiến triển, xử trí cấp cứu không trì hoãn.'
        :tk?'Đánh giá dấu thần kinh, diễn tiến và khả năng chèn ép. Hội chẩn để xác định thời điểm dùng kháng sinh nếu nghi nhiễm trùng.':'Nếu khám thần kinh bình thường, ổn định và huyết động ổn, cân nhắc chờ xác định căn nguyên vi sinh trước khi dùng kháng sinh kinh nghiệm.';
      gap.push('Nguy cơ nhiễm trùng cột sống · Đánh giá khẩn. '+timing+history+workup);
    }else luu.push('Một 🚩 nhiễm trùng · Xác minh ngay huyết động và thần kinh, hỏi sốt, đau tăng dần, đo CRP. Không loại trừ nhiễm trùng chỉ vì không sốt.');
  }
  if(c('nt').includes('lao')&&(c('nt').length>1||c('ut').includes('sut')||tang||tk))luu.push(LAO);
  if(c('gay').length)(tk?gap:luu).push('🚩 gãy không chấn thương · Chụp phim thẳng, nghiêng (đứng nếu được), cộng hưởng từ có STIR. Dùng phân loại và điểm OF, không dùng TLICS, TL AOSIS.'+(tk?' Có dấu thần kinh: đánh giá khẩn.':''));
  if(chiTeMotRe(d))luu.push('Tê một rễ mới xuất hiện, chưa thấy dấu khác · Chưa cần chụp cấp cứu. Khám lại sớm. Quay lại ngay khi yếu chân, tê lan rộng, tê vùng yên ngựa, rối loạn tiểu.');
  else if(dangTeMotRe(d))luu.push('Tê khu trú mới xuất hiện, dữ kiện chưa đầy đủ · Khám thần kinh và hoàn tất sàng lọc sớm trước khi chọn xử trí. Quay lại ngay khi yếu chân, tê lan rộng, tê vùng yên ngựa, rối loạn tiểu/đại tiện/tình dục.');
  if(c('kdh').length&&!c('ut').length)luu.push('Đau không điển hình · Đi cùng 🚩 khác thì nghĩ bệnh lý nặng. Khám lại và hỏi đủ bốn nhóm 🚩.');
  return{gap,luu}}
/* ---------- GD7: bệnh cảnh gợi ý, tách khỏi định khu mức. Không tính điểm, không xếp hạng ----------
   Trả về thẻ {muc:'gap'|'luu'|'thieu'|'goi'|'lanh',t,v:[],kh:[],lk:[]}. 'lanh' là nhãn lành tính, chỉ có khi đã hỏi đủ cờ đỏ. */
const DIARE={L3:'Nghĩ thoát vị L2–3 cạnh trung tâm hoặc L3–4 ngoài lỗ',L4:'Nghĩ thoát vị L3–4 cạnh trung tâm hoặc L4–5 ngoài lỗ',L5:'Nghĩ thoát vị L4–5 cạnh trung tâm hoặc L5–S1 ngoài lỗ',S1:'Nghĩ thoát vị L5–S1 cạnh trung tâm'};
const TENNP={las:'Lasègue',lasc:'Lasègue chéo',cdui:'Căng thần kinh đùi',spur:'Spurling',dtay:'Đặt tay lên đầu'};
function benhCanh(d,r){const B=['R','L'];if(!d.bc||d.bc==='ct')return[];
  const out=[],H=coDoHoi(d),cb=canhBaoCoDo(d),c=g=>d.coDo?.[g]||[],tk=coDauTK(d),np=d.np||{};
  const tronOK=amCES(d),coCo=H.co.length>0,yeuNang=d.sucCo==='4cn'||d.sucCo==='le3',khamDu=duKhamTK(d),ngoaiOK=amNgoai(d),cam=d.chanThuong==='khong'&&!r.alerts.length&&!r.kq.some(x=>x.gap)&&!coCo&&H.du&&ngoaiOK&&khamDu&&(d.bc!=='lung'||tronOK)&&!yeuNang&&!coPXtang(d);
  const thieuDT=r.alerts.length?'xử trí cảnh báo ở trên trước.':yeuNang?'yếu làm giảm chức năng hoặc nặng, cần hội chẩn ngoại khoa.':!H.du?'chưa hỏi đủ 🚩 toàn thân.':coCo?'có 🚩, đi theo lưu đồ của 🚩 trước.':!ngoaiOK?'chưa hoàn tất sàng lọc cấp cứu ngoài cột sống.':!khamDu?'chưa xác nhận đầy đủ khám thần kinh, mức yếu và diễn tiến.':!tronOK&&d.bc==='lung'?'chưa xác nhận đủ sàng lọc vùng cùng.':'cần xác minh thêm dấu thần kinh/dấu tháp.';
  const npDuong=(k,b)=>np[k]?.[b]==='duong';
  if(d.chanThuong==='co')return [{muc:'thieu',t:'Có chấn thương gần đây',v:['Đánh giá chấn thương trước khi áp dụng lưu đồ bệnh lý không chấn thương.'],kh:[],lk:[['Đánh giá chấn thương','#/luudo/bandau']]}];
  if(d.chanThuong!=='khong')out.push({muc:'thieu',t:'Chưa rõ chấn thương gần đây',v:['Chọn Có hoặc Không sau khi khai thác.'],kh:[],lk:[]});
  /* 1. thẻ do cờ đỏ */
  const utGap=cb.gap.some(x=>/di căn|ác tính/.test(x)),ntGap=cb.gap.some(x=>/nhiễm trùng/.test(x)),lao=c('nt').includes('lao')?[LAO.split(' · ')[1]]:[]; // thẻ dùng cùng ngưỡng với cảnh báo
  if(coDoCo(d,'ut')&&!utGap)out.push({muc:'luu',t:'Một 🚩 ung thư, cần hỏi kỹ',v:['Hỏi tiền sử ung thư, sụt cân, đau đêm. Thêm một dấu khác thì chụp cộng hưởng từ sớm.'],kh:c('ut').map(k=>CODO.ut.ds[k]),lk:[['Lưu đồ nghi di căn','#/luudo/dican']]});
  else if(coDoCo(d,'ut'))out.push({muc:'gap',t:coDauMSCC(d)?'Cần đánh giá khẩn · Nghi ép tủy do di căn':'Nghi di căn cột sống',v:[coDauMSCC(d)?'Chụp cộng hưởng từ toàn cột sống trong 24 giờ, liên hệ ngay bác sĩ ung bướu. Đánh giá chỉ định corticosteroid theo lưu đồ và hội chẩn; soát chống chỉ định.':'Nếu đã đánh giá và không có triệu chứng/dấu ép tủy: cộng hưởng từ toàn cột sống trong 1 tuần. Hỏi ý kiến bác sĩ ung bướu trong 24 giờ: bác sĩ ung bướu trực hoặc khoa ung bướu tại cơ sở, không có thì liên hệ tuyến có ung bướu và xạ trị.'],kh:c('ut').map(k=>CODO.ut.ds[k]),lk:[['Lưu đồ nghi di căn','#/luudo/dican']]});
  if(coDoCo(d,'nt')&&!ntGap)out.push({muc:'luu',t:'Một 🚩 nhiễm trùng, cần hỏi kỹ',v:['Hỏi sốt, đau tăng dần, đo CRP. Không sốt không làm yên tâm: sốt vắng ở khoảng một nửa số ca.',...lao],kh:c('nt').map(k=>CODO.nt.ds[k]),lk:[['Lưu đồ nghi nhiễm trùng','#/luudo/nhiemtrung']]});
  else if(coDoCo(d,'nt'))out.push({muc:'gap',t:'Nghi nhiễm trùng cột sống',v:['Đối chiếu cảnh báo ở đầu trang và chọn nhánh theo tình trạng hiện tại.',...lao],kh:c('nt').map(k=>CODO.nt.ds[k]),lk:[['Lưu đồ nghi nhiễm trùng','#/luudo/nhiemtrung']]});
  if(coDoCo(d,'gay'))out.push({muc:tk?'gap':'luu',t:'🚩 gãy không chấn thương',v:['Nghĩ gãy do loãng xương. Chụp phim thẳng, nghiêng (đứng nếu được), cộng hưởng từ ngực, thắt lưng có STIR. Phân loại OF và điểm OF. Không dùng TLICS, TL AOSIS cho gãy do loãng xương.'],kh:c('gay').map(k=>CODO.gay.ds[k]),lk:[['Công cụ tính điểm OF','#/diemgay/of'],['Lưu đồ đau lưng','#/luudo/daulung']]});
  if(coDoCo(d,'kdh')&&!coDoCo(d,'ut'))out.push({muc:'luu',t:'Đau không điển hình',v:['Đi cùng 🚩 khác thì nghĩ bệnh lý nặng. Khám lại, hỏi đủ bốn nhóm 🚩.'],kh:c('kdh').map(k=>CODO.kdh.ds[k]),lk:[]});
  /* 2. đau rễ hai bên hoặc luân phiên: giữ ưu tiên đuôi ngựa */
  if(d.bc==='lung'&&d.dauHaiBen){if(coCES(d))out.push({muc:'gap',t:'Đau rễ hai bên kèm dấu vùng cùng · Nghi đuôi ngựa',v:['Chụp cộng hưởng từ cấp cứu, trong 4 giờ từ lúc yêu cầu. Đo nước tiểu tồn lưu.'],kh:['Đau rễ hai bên hoặc luân phiên'],lk:[['Lưu đồ nghi đuôi ngựa','#/luudo/duoingua']]});
    else if(!r.alerts.length)out.push({muc:'luu',t:'Đau rễ hai bên hoặc luân phiên · Coi chừng đuôi ngựa',v:[tronOK&&cam?'Nếu đau rễ hai bên mới hoặc một bên chuyển hai bên, không kèm dấu CES hay thiếu hụt nặng/tiến triển: khám chuyên khoa sớm (trong 2 tuần theo GIRFT). Dặn đến cấp cứu ngay khi có dấu mới.':'Hỏi và khám ngay đủ các dấu vùng cùng, mức yếu, diễn tiến, tiền sử ung thư và các dấu nguy hiểm khác. Chưa hoàn tất thì không hẹn thường quy.'],kh:['Đau rễ hai bên hoặc luân phiên',...(tronOK?['Đã xác nhận cơ thắt']:[])],lk:[['Lưu đồ nghi đuôi ngựa','#/luudo/duoingua']]})}
  /* 3. khập khiễng: không kết luận hẹp ống sống khi chưa khám mạch */
  if(d.bc==='lung'&&((d.dauTang||[]).includes('di')||d.khapCo)){const K=d.khap||{},M=d.mach||{R:{},L:{}},m=[M.R?.mu,M.R?.cs,M.L?.mu,M.L?.cs];
    const tkK=K.cui==='co'||K.xe==='co'||K.vitri==='tren'||K.dungyen==='khong',mm=K.dungyen==='co'||K.vitri==='bap',ben=K.vitri==='ben';
    const kh=[K.cui==='co'&&'Đỡ khi cúi hoặc ngồi',K.xe==='co'&&'Đỡ khi đẩy xe, đạp xe',K.dungyen==='co'&&'Đứng yên là đỡ',K.dungyen==='khong'&&'Đứng yên không đỡ',K.vitri==='tren'&&'Đau trên gối',K.vitri==='bap'&&'Đau bắp chân',ben&&'Đau bẹn, háng'].filter(Boolean);
    if(m.includes('yeu'))out.push({muc:'goi',t:tkK?'Có thể phối hợp thần kinh và mạch máu':mm?'Nghiêng về khập khiễng mạch máu':'Chưa phân biệt được thần kinh hay mạch máu',v:[tkK?'Mạch chân yếu hoặc mất mà triệu chứng có kiểu thần kinh: đo ABI và đánh giá cột sống song song.':'Mạch chân yếu hoặc mất: đo ABI. Chưa có nhãn hẹp ống sống.'],kh:['Mạch chân yếu hoặc mất',...kh],lk:[['Lưu đồ khập khiễng','#/luudo/khapkhieng']]});
    else if(!m.every(v=>v==='ro'))out.push({muc:'thieu',t:'Thiếu dữ kiện: chưa khám mạch chân',v:['Khám mạch mu chân và chày sau hai bên trước khi nghĩ hẹp ống sống.'],kh,lk:[]});
    else if(ben&&!tkK)out.push({muc:'goi',t:'Đau bẹn khi đi: khám khớp háng trước',v:['Xoay trong háng đau, không lan xuống chân thì nghĩ bệnh khớp háng hơn hẹp ống sống. Chưa có nhãn hẹp ống sống.'],kh,lk:[['Xem rễ L4','#/muc/re/L4']]});
    else if(tkK){const t={muc:cam?'lanh':'goi',t:'Gợi ý khập khiễng thần kinh, nghĩ hẹp ống sống thắt lưng',v:['Mạch chân bắt rõ hai bên. Kiểu triệu chứng nghiêng về thần kinh (Nadeau 2013, gợi ý, không phải tiêu chuẩn).'],kh:['Mạch chân bắt rõ hai bên',...kh],lk:[['Bài hẹp ống sống','#/benh/hep'],['Lưu đồ khập khiễng','#/luudo/khapkhieng']]};
      t.v.push(cam?'Nhẹ đến vừa: điều trị không mổ trước. Khoảng một phần ba tới một nửa diễn tiến tốt, hiếm khi xấu đột ngột. Chụp cộng hưởng từ khi định can thiệp. Vừa đến nặng hoặc không đỡ: cân nhắc giải ép.':'Chưa chọn hướng điều trị: '+thieuDT);out.push(t)}
    else out.push({muc:'goi',t:mm?'Kiểu khập khiễng mạch máu dù mạch bắt rõ':'Chưa phân biệt chắc thần kinh hay mạch máu',v:[mm?'Đo ABI, cả sau gắng sức khi ABI nghỉ bình thường.':'Hỏi thêm: đỡ khi cúi, ngồi; đỡ khi đẩy xe; đứng yên có đỡ; đau trên gối hay bắp chân.'],kh,lk:[['Lưu đồ khập khiễng','#/luudo/khapkhieng']]})}
  /* 4. ABI (ACC/AHA 2024) */
  if(d.bc==='lung'&&typeof d.abi==='number'&&isFinite(d.abi)){const a=d.abi,s=String(a).replace('.',',');
    out.push(a<=.9?{muc:'goi',t:`ABI ${s}: bệnh động mạch ngoại biên`,v:['Gửi chuyên khoa mạch máu. Khập khiễng có kiểu thần kinh thì có thể có cả hẹp ống sống.'],kh:[],lk:[]}:a<1?{muc:'goi',t:`ABI ${s}: ranh giới`,v:['Có triệu chứng khi gắng sức: đo ABI sau gắng sức. Giảm sau gắng sức thì gửi mạch máu.'],kh:[],lk:[]}:a<=1.4?{muc:'goi',t:`ABI ${s}: bình thường`,v:['Vẫn nghi mạch máu thì đo ABI sau gắng sức.'],kh:[],lk:[]}:{muc:'goi',t:`ABI ${s}: động mạch không ép được`,v:['Không tin ABI. Đo chỉ số ngón chân cánh tay, từ 0,70 trở xuống là bệnh.'],kh:[],lk:[]})}
  /* 5. yếu 4/5 làm giảm chức năng (Kögl 2024) */
  const yeu=B.some(b=>Object.values(d.co?.[b]||{}).includes('yeu'));
  if(d.bc==='lung'&&d.chanThuong==='khong'&&yeu&&d.sucCo==='4cn'&&!coCo&&H.du&&tronOK&&ngoaiOK&&khamDu&&!r.alerts.length)out.push({muc:'goi',t:'Yếu 4/5 làm giảm chức năng · Cân nhắc mổ sớm',v:['Cộng hưởng từ và hội chẩn ngoại khoa, cân nhắc mổ sớm, khoảng trong 8 ngày (Kögl 2024, số liệu sổ bệnh, chứng cứ thấp).'],kh:['Yếu 4/5, ảnh hưởng chức năng'],lk:[['Lưu đồ thần kinh tọa','#/luudo/thankinhtoa']]});
  /* 6. dấu tủy khi đau cổ, tay */
  /* rễ: lấy từ định khu. Định khu chưa ra rễ mà chỉ có tê đúng một khoanh chi ở một bên, không yếu, không giảm phản xạ: dùng khoanh đó để nói về bệnh cảnh, không đổi định khu */
  const nre=r.kq.some(x=>x.loai==='nre'); // nhiều rễ thì không gọi tên bệnh của một rễ
  let re=nre?undefined:r.kq.find(x=>x.loai==='re');
  if(!re&&!nre&&!r.kq.some(x=>x.loai==='tk'||x.loai==='tuy'||x.loai==='duoi')){for(const b of B){const ks=[...new Set([...(d.da?.[b]||[]),...(d.dn?.[b]||[])])],kia=b==='R'?'L':'R';
    const sach=x=>!Object.values(d.co?.[x]||{}).includes('yeu')&&!Object.values(d.px?.[x]||{}).some(v=>v==='giam'||v==='tang');
    if(ks.length===1&&(trongKhoang(ks[0],'C5','D1')||trongKhoang(ks[0],'L2','S1'))&&sach(b)&&sach(kia)&&!(d.da?.[kia]||[]).length&&!(d.dn?.[kia]||[]).length&&!(d.tuy||[]).length){re={loai:'re',b,k:ks[0],kh:['Tê vùng '+ks[0]],gia:true};break}}}
  const reCo=re&&trongKhoang(re.k,'C5','D1'),reLung=re&&trongKhoang(re.k,'L2','S1'),tuyDau=(d.tuy||[]).length>0;
  if(d.bc==='co'&&tuyDau&&d.chanThuong==='khong')out.push({muc:'goi',t:(reCo||B.some(b=>['vai','kg','cd','kd','nd','ng','nx'].some(k=>d.co?.[b]?.[k]==='yeu')))?'Bệnh rễ kèm bệnh lý tủy cổ':'Có dấu tủy: nghĩ bệnh lý tủy cổ',v:['Hỏi diễn tiến và khám thần kinh đầy đủ; cộng hưởng từ xác nhận chèn ép phù hợp định khu trước khi cân nhắc điều trị. Sau xác nhận, dùng JOA gốc 17 điểm để đánh giá mức độ và theo dõi diễn tiến.'],kh:d.tuy.map(k=>({hoffmann:'Hoffmann',babinski:'Babinski',clonus:'Rung giật',dang:'Đi loạng choạng, tay vụng'})[k]),lk:[['Chấm JOA','#/diem/joa'],['Lưu đồ bệnh lý tủy cổ','#/luudo/tuycotk']]});
  /* 7. đau rễ một bên */
  /* chỉ có tê, không nghiệm pháp căng rễ dương cùng bên: chưa đủ để gán rễ */
  const chiTe=re&&!yeuDaGhi(d)&&!tuyDau&&!re.kh.some(t=>!/^Tê |^Mất đau/.test(t))&&!['las','lasc','cdui','spur'].some(k=>npDuong(k,re.b));
  if(re&&chiTe&&((d.bc==='lung'&&reLung)||(d.bc==='co'&&reCo))){const nh=(typeof RE!=='undefined'&&RE[re.k]?.nham)||[];
    out.push({muc:'goi',t:'Chỉ có tê, chưa đủ để gán rễ '+re.k,v:['Kiểm tra sức cơ và phản xạ từng bên. Ô trống không xác nhận bình thường. Nghĩ thêm dây thần kinh ngoại biên trước khi gán rễ.',...nh.slice(0,2)],kh:re.kh,lk:[]})}
  else if(re&&!d.dauHaiBen&&((d.bc==='lung'&&reLung)||(d.bc==='co'&&reCo&&!tuyDau))){
    const ten=`${re.k} ${TENBEN[re.b]}`,lung=d.bc==='lung',v=[],kh=[`Định khu rễ ${ten}`];
    if(lung&&DIARE[re.k])v.push(DIARE[re.k]+'.');
    for(const k of lung?['las','lasc','cdui']:['spur','dtay'])if(npDuong(k,re.b))kh.push(`${TENNP[k]} ${TENBEN[re.b]} dương${k==='las'&&d.lasGoc?.[re.b]?` ${d.lasGoc[re.b]} độ`:''}`);
    if(d.dauTroi==='chan'||d.dauTroi==='tay')kh.push(lung?'Đau trội ở chân':'Đau trội ở tay');
    if(cam){kh.push('Đã hỏi đủ bốn nhóm 🚩, không có');if(lung)kh.push('Đã xác nhận cơ thắt, vùng yên ngựa');
      v.push(lung?'Điều trị không mổ trước: đa số cải thiện, khối thoát vị thường nhỏ lại. Không chụp thường quy, chỉ chụp khi kết quả có thể đổi hướng xử trí. Gabapentin, pregabalin: Bộ Y tế 2014 cho dùng khi đau kiểu rễ. NICE 2020 không khuyên, thử nghiệm PRECISE 2017 không thấy hơn giả dược. Nếu dùng: liều thấp, đánh giá lại sớm, ngừng khi không đỡ.':'Điều trị không mổ trước: nhóm soạn NASS đồng thuận rằng đa số tự giới hạn. Không đỡ, hình ảnh khớp rễ: cân nhắc mổ trước (ACDF) hoặc sau.');
      if(lung&&yeu&&d.sucCo==='4')v.push('Yếu 4/5 không ảnh hưởng chức năng: điều trị không mổ, khám lại sức cơ.');
      v.push(lung?'Dặn quay lại ngay khi yếu tăng, rối loạn tiểu, tê vùng yên ngựa hoặc đau cả hai chân.':'Dặn quay lại ngay khi yếu tăng, đi loạng choạng, tay vụng.')}
    else v.push('Chưa chọn hướng điều trị: '+thieuDT);
    out.push({muc:cam?'lanh':'goi',t:cam?(lung?`Gợi ý đau rễ ${ten}, chưa có dấu cần chụp khẩn`:`Gợi ý bệnh rễ cổ ${ten}, điều trị không mổ trước`):`Định khu rễ ${ten}`,v,kh,lk:lung?[['Lưu đồ thần kinh tọa','#/luudo/thankinhtoa'],['Bài thoát vị đĩa','#/benh/thoatvi']]:[['Lưu đồ bệnh rễ cổ','#/luudo/reco'],['Bài bệnh rễ cổ','#/benh/reco']]})}
  /* 8. đau lưng không đặc hiệu: không dấu thần kinh, không khập khiễng */
  else if(d.bc==='lung'&&!r.n&&!d.dauHaiBen&&!((d.dauTang||[]).includes('di')||d.khapCo)&&cam)
    out.push({muc:'lanh',t:d.dauTroi==='chan'?'Đau chân trội, chưa thấy dấu rễ khi khám':'Đau thắt lưng không đặc hiệu',v:[d.dauTroi==='chan'?'Khám đủ 4 rễ hai bên và Lasègue. Không chụp thường quy, chỉ chụp khi kết quả có thể đổi hướng xử trí.':'Không chụp thường quy, chỉ chụp khi kết quả có thể đổi hướng xử trí. Tập luyện, giữ hoạt động. Cân nhắc NSAID uống. Paracetamol: Bộ Y tế 2014 cho dùng, tối đa 4 g mỗi ngày, giảm khi bệnh gan, dưới 50 kg, uống rượu, suy dinh dưỡng. NICE không khuyên dùng đơn độc.','Dặn quay lại ngay khi yếu chân, rối loạn tiểu, tê vùng yên ngựa, sốt.'],kh:['Đã hỏi đủ bốn nhóm 🚩, không có','Đã xác nhận cơ thắt, vùng yên ngựa','Chưa ghi dấu thần kinh bất thường'],lk:[['Bài đau thắt lưng','#/benh/daulung'],['Lưu đồ đau lưng','#/luudo/daulung']]});
  /* 8b. đau lưng ngực: không có nhãn lành tính, vì đoạn này hay gặp bệnh nặng */
  if(d.bc==='nguc'&&d.chanThuong==='khong'&&!r.alerts.length&&H.du&&!coCo)out.push({muc:'goi',t:'Đau lưng ngực, chưa thấy 🚩',v:['Thử mức cảm giác ở thân, sức cơ hai chân, Babinski. Nghĩ cả nguyên nhân ngoài cột sống: tim, động mạch chủ, phổi, zona.','Đau kéo dài, tăng dần hoặc về đêm: chụp cộng hưởng từ cột sống ngực, nghĩ lao, di căn, gãy lún.'],kh:['Đã hỏi đủ bốn nhóm 🚩, không có'],lk:[['Lưu đồ đau lưng','#/luudo/daulung']]});
  /* 9. chưa hỏi cờ đỏ: đứng ở vị trí nhãn bệnh cảnh */
  if(!H.du)out.push({muc:'thieu',t:'Chưa hỏi 🚩 toàn thân',v:[`Đã hỏi ${H.da}/${H.tong} nhóm. Hỏi đủ bốn nhóm trước khi nghĩ tới bệnh lành tính.`],kh:[],lk:[]});
  if(d.bc==='lung'&&!tronOK&&!coCES(d)&&!coCo)out.push({muc:'thieu',t:'Chưa xác nhận hỏi và khám đủ dấu vùng cùng',v:['Hỏi chức năng tiểu, đại tiện, tình dục, cảm giác sinh dục và quanh hậu môn, vùng yên ngựa. Chưa rõ không có nghĩa là âm tính.'],kh:[],lk:[]});
  if(!ngoaiOK&&!coHoi(d,'ngoai'))out.push({muc:'thieu',t:'Chưa hoàn tất sàng lọc cấp cứu ngoài cột sống',v:['Đánh giá đau cấp đột ngột bất thường, huyết động, thiếu máu chi, đột quỵ, dấu tim mạch và yếu cấp; loại trừ nguyên nhân ngoài cột sống trước khi định hướng bảo tồn.'],kh:[],lk:[]});
  if(['lung','co'].includes(d.bc)&&!khamDu)out.push({muc:'thieu',t:'Chưa đủ dữ kiện thần kinh để chọn hướng điều trị',v:['Xác nhận đã khám cảm giác, dấu tủy/dáng đi; ghi cơ lực nặng nhất, chức năng, thời gian, diễn tiến, cơ và phản xạ phù hợp hai bên. Nếu có yếu mới hoặc tiến triển: đánh giá sớm/khẩn theo mức độ, không mặc định bảo tồn.'],kh:[],lk:[]});
  const thu={gap:0,thieu:1,luu:2,goi:3,lanh:4};
  return out.filter(x=>!r.alerts.length||!['goi','lanh'].includes(x.muc)).sort((a,b)=>thu[a.muc]-thu[b.muc])}
/* ---------- GD7: thang điểm ---------- */
/* Meyerding theo phần trăm trượt. Đúng ngưỡng thì thuộc độ thấp hơn (quy ước của app) */
const meyerding=p=>!(p>=0)?null:p<=25?'I':p<=50?'II':p<=75?'III':p<=100?'IV':'V';
/* Tập rễ ít nhất mà mỗi dấu đều có một rễ chi phối chính (trọng số từ 1,6). Bằng nhau thì lấy tập có tổng trọng số lớn hơn. */
function nhieuRe(ds){const ks=[...new Set(ds.flatMap(x=>Object.keys(x.r).filter(k=>x.r[k]>=1.6)))].sort((a,b)=>vt(a)-vt(b));let tot=null;
  if(ks.length>12)return ks;
  for(let m=1;m<1<<ks.length;m++){const g=ks.filter((k,i)=>m>>i&1);if(tot&&g.length>tot.g.length)continue;
    if(!ds.every(x=>g.some(k=>x.r[k]>=1.6)))continue;const s=ds.reduce((a,x)=>a+Math.max(...g.map(k=>x.r[k]||0)),0);
    if(!tot||g.length<tot.g.length||s>tot.s)tot={g,s}}
  if(!tot)return[];
  // rễ xen giữa mà cũng có dấu chi phối chính thì gộp vào, để đọc liền một dải
  const [a,z]=[vt(tot.g[0]),vt(tot.g.at(-1))];return ks.filter(k=>vt(k)>=a&&vt(k)<=z)}
// Chỉ đọc dữ kiện đã nhập. Không chuyển điểm hay suy ra định khu, AIS hoặc nguyên nhân.
function duLieuAnToan(d,nhanh,day){
  const ds=[],yeu=[],cam=[],cung=[];
  let nang=false;
  for(const [ten,o] of [['Khám nhanh',nhanh],['ISNCSCI',day]]){
    const dau=[];
    for(const b of ['R','L']){
      const ben=b==='R'?'phải':'trái';
      for(const k of COCHINH){
        const v=o===nhanh?o.m[b][k]:o[b].m[k];
        if(!Number.isInteger(v)||v<0||v>=5)continue;
        nang||=v<=3;
        dau.push({v,chu:k+' '+ben+' '+v+'/5'});
      }
      if(o===nhanh){
        const i=o.cg[b];
        if(Number.isInteger(i)&&i>=0&&i<MUC.length)cam.push(ten+' · mức cảm giác '+ben+' chưa toàn vẹn');
      }else for(const l of ['lt','pp']){
        const ks=MUC.filter(k=>[0,1].includes(o[b][l][k]));
        if(ks.includes('S4-5'))cung.push(ten+' · '+l.toUpperCase()+' S4–5 '+ben);
        if(ks.length)cam.push(ten+' · '+l.toUpperCase()+' '+ben+' '+ks.slice(0,2).join(', ')+(ks.length>2?'…':''))
      }
    }
    if(dau.length)yeu.push(ten+' · '+dau.sort((a,b)=>a.v-b.v).map(x=>x.chu).join(', '));
    for(const k of ['s45','dap','vac'])if(o[k]===false)cung.push(ten+' · '+k.toUpperCase()+' không ghi nhận chức năng')
  }
  const ct=d.chanThuong==='co'||d.bc==='ct',moi=['moi','tang','dot'].includes(d.dienTien);
  const dau=[...yeu,...cam,...cung];
  if(!dau.length)return d;
  const ly=ct?'Dấu thần kinh sau chấn thương':moi?'Dấu thần kinh mới hoặc tiến triển':
    cung.length&&d.dienTien!=='on'?'Bất thường vùng cùng':
    nang&&d.dienTien!=='on'?'Sức cơ ≤3/5 chưa rõ diễn tiến':'';
  if(ly){
    const nhiEu=nhanh.nonSCI||day.nonSCI?' Có yếu tố gây nhiễu đã ghi.':'';
    ds.push(ly+' · '+dau.join('; ')+'. Đánh giá khẩn, đối chiếu thời điểm, bên, kỹ thuật và yếu tố gây nhiễu.'+nhiEu+
      (ct?' Đánh giá cấp cứu cột sống.':'')+
      (d.dienTien==='dot'?' Loại trừ đột quỵ và nguyên nhân thần kinh cấp.':'')+
      (cung.length?' Kiểm tra dấu nón tủy và đuôi ngựa ngay.':''))
  }
  return {...d,dauPhieu:true,canhTuPhieu:ds}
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
  const n=dau.length+tang.length+d.tuy.length+d.tron.length+matSau.length+Object.values(d.ces||{}).filter(x=>x==='co').length;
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
  const tron=coCES(d)||yen,bt=d.tron.includes('bi');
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
    const tronAm=amCES(d)&&!tron,manOn=d.dienTien==='on'&&d.chanThuong==='khong'&&tronAm&&amNgoai(d)&&duKhamTK(d)&&!alerts.length;
    const canHoiCung=!tron&&!manOn&&d.dienTien==='on'&&d.chanThuong==='khong'&&!alerts.length;
    // Missing safety data in stable chronic cases means prompt completion, not automatic emergency classification.
    const y={loai:'duoi',som:!tron,kh:[],kg:[],gap:!manOn&&!canHoiCung,manOn,canHoiCung};
    y.don=n===1&&d.tron.length===1&&bt;                                   // chỉ bí tiểu, không dấu nào khác
    y.dui=bi(x=>x.loai==='co'&&['hg','kh','gd'].includes(x.k))||B.some(b=>hop[b].includes(vt('L2'))&&hop[b].length>5);
    /* mọi dấu ở chân hai bên cùng hợp một rễ thì gọi tên rễ và đĩa */
    if(haiChan&&!y.dui){const ds=dau.filter(laChan),hop1=['L4','L5','S1'].filter(k=>ds.every(x=>(x.r[k]||0)>=.8)).map(k=>[k,ds.reduce((a,x)=>a+x.r[k],0)]).sort((a,b)=>b[1]-a[1])[0];
      if(hop1&&!(ds.every(x=>x.loai==='px')))y.re=hop1[0]}
    for(const [k,t] of Object.entries(HOICES))if(d.ces?.[k]==='co')y.kh.push(t);
    if(yen)y.kh.push('Tê vùng yên ngựa');if(bt)y.kh.push('Bí tiểu');if(d.tron.includes('son'))y.kh.push('Són tiểu');if(d.tron.includes('dong'))y.kh.push('Thay đổi cảm giác dòng tiểu');if(d.tron.includes('hm'))y.kh.push('Giảm trương lực hậu môn');
    if(bi(x=>x.loai==='px'&&x.k==='got'))y.kh.push('Giảm phản xạ gót hai bên');
    if(haiChan&&bi(x=>laChan(x)&&x.loai!=='px'))y.kh.push('Có dấu vận động hoặc cảm giác ở cả hai chân');
    if(y.re)y.kh.push(`Hợp với rễ ${y.re} hai bên: nghĩ đĩa ${{L4:'L3–L4',L5:'L4–L5',S1:'L5–S1'}[y.re]} thoát vị giữa hoặc hẹp ống sống`);
    if(y.don)y.kg.push('Không kèm dấu nào khác: nghĩ thêm tuyến tiền liệt, nhiễm trùng tiểu, táo bón, thuốc (opioid, kháng cholinergic, kháng histamin)');
    if(gbs)y.kg.push(GBS);
    if(y.dui)y.kg.push('Bị lên tới đùi: có thể là nón tủy hoặc tủy ngực. Thử kim ở thân để tìm mức cảm giác');
    if(manOn)y.kg.push('Đã chọn mạn ổn định: hỏi lại thay đổi trong vài ngày gần đây. Mới có rối loạn tiểu, tê đáy chậu hoặc yếu tăng thì xử trí như đuôi ngựa cấp');
    if(tronAm)y.kg.push('Đã hỏi và khám: không có dấu cơ thắt, vùng yên ngựa. Khám lại khi triệu chứng thay đổi');
    else if(!tron)y.kg.push(`Chưa ghi nhận thông tin đầy đủ về cơ thắt. Hỏi kỹ: buồn tiểu, dòng tiểu, cảm giác khi lau hậu môn${d.dienTien==='on'?'. Mạn ổn định chỉ hạ mức khẩn khi đã xác nhận hỏi và khám':''}`);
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
    /* Không rễ nào giải thích đủ (sót từ hai dấu trở lên): ghép nhiều rễ của bên đó, đặt trước các rễ đơn */
    for(const b of B){const ds=dau.filter(x=>x.b===b&&!(x.loai==='da'&&trongKhoang(x.k,'D2','D12')));
      if(!lay.length||lay[0].b!==b||kq.some(x=>x.loai==='tk'&&x.b===b))continue;
      if(Math.min(...re.filter(x=>x.b===b).map(x=>x.kg.length))<2)continue;
      const g=nhieuRe(ds);if(g.length>1)kq.push({loai:'nre',b,ks:g,lien:vt(g.at(-1))-vt(g[0])===g.length-1,tay:trongKhoang(g[0],'C4','D1'),kh:ds.map(x=>x.t),kg:[],tong:ds.length})}
    lay.forEach(x=>kq.push({loai:'re',b:x.b,k:x.k,s:x.s,kh:x.kh.map(z=>z.t),kg:[...x.kg.map(z=>z.t),...x.nguoc.map(z=>z.t)],tong:x.kh.length+x.kg.length}));
  }
  if(!kq.length)kq.push({loai:'thieu',t:'Có bất thường, chưa đủ dữ kiện định khu',kh:[],kg:[]})
  return{alerts,n,kq,nghiTuy:manh,tron};
}
/* Cơ không chính theo phiếu ASIA 2026: mức thấp nhất mà mỗi cử động đại diện. Dùng khi phân biệt AIS B với C. */
const KHONGCHINH={C5:'cử động vai, ngửa cẳng tay',C6:'sấp cẳng tay, gấp cổ tay',C7:'gấp và duỗi các ngón ở khớp gần, gấp và duỗi ngón cái',C8:'gấp ngón ở khớp bàn đốt, đối và khép ngón cái',D1:'dạng ngón trỏ',L2:'khép háng',L3:'xoay ngoài háng',L4:'duỗi, dạng, xoay trong háng; gấp gối; lật trong, lật ngoài bàn chân; duỗi các ngón chân',L5:'gấp ngón cái và các ngón chân, dạng ngón cái',S1:'khép ngón chân cái'};
/* các cử động nằm thấp hơn mức vận động quá 3 mức */
const canThu=vdong=>{const i=vdong==='INT'||vdong==='ND'?null:vdong==='C1'?-1:vt(vdong);return i===null?[]:Object.keys(KHONGCHINH).filter(k=>vt(k)>i+3)};
if(typeof module!=='undefined')module.exports={duLieuAnToan,MUC,COCHINH,vt,isncsci,motLan,timMuc,canhBao,mucLienTuc,DONGTAC,PHANXA,DAYTK,KHONGCHINH,canThu,CODO,coDoHoi,canhBaoCoDo,benhCanh,meyerding,DIARE};
/* ---------- GD8 · TH41: rễ bị ép theo vị trí thoát vị. Một quy tắc cho hình H3 và bảng trong bài thoát vị ----------
   Tầng Ln–n+1: cạnh trung tâm ép rễ đi qua n+1, trong lỗ liên hợp và ngoài lỗ ép rễ thoát ra n, trung tâm có thể ép nhiều rễ đuôi ngựa */
const RETANG={'L3-4':['L3','L4'],'L4-5':['L4','L5'],'L5-S1':['L5','S1']};
function reBiEp(tang,nac){const [n,n1]=RETANG[tang];
  return nac===1?{re:null,duoi:true,diQua:false,thoatRa:false}:nac===2?{re:n1,diQua:true,thoatRa:false}:{re:n,diQua:false,thoatRa:true}}
