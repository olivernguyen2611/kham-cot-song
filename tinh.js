/* Phần tính toán, không đụng tới giao diện để dễ kiểm tra riêng. */
const MUC=['C2','C3','C4','C5','C6','C7','C8',...Array.from({length:12},(_,i)=>'D'+(i+1)),'L1','L2','L3','L4','L5','S1','S2','S3','S4-5'];
const COCHINH=['C5','C6','C7','C8','D1','L2','L3','L4','L5','S1'];
const vt=k=>MUC.indexOf(k);

/* ---------- ISNCSCI 2019 ----------
   x = {R:{lt:{C2:0|1|2|'NT'},pp:{…},m:{C5:0..5|'NT'},phu:bool}, L:{…}, vac:bool|'NT', dap:bool|'NT'}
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
  if(r.nli==='INT')r.ais='E';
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
    if(x.vac)r[b].zv='NA';else{let z=r[b].vd;for(const k of COCHINH)if(x[b].m[k]>0&&vt(k)>i(z))z=k;r[b].zv=z}
  }
  return r;
}
function isncsci(x){
  const nt=[];
  for(const b of ['R','L']){for(const k of MUC)for(const t of ['lt','pp'])if(x[b][t][k]==='NT')nt.push([x=>x[b][t],k,[0,2]]);
    for(const k of COCHINH)if(x[b].m[k]==='NT')nt.push([x=>x[b].m,k,[0,3,5]])}
  for(const t of ['vac','dap'])if(x[t]==='NT')nt.push([x=>x,t,[false,true]]);
  const chep=()=>{const y={vac:x.vac,dap:x.dap};for(const b of ['R','L'])y[b]={lt:{...x[b].lt},pp:{...x[b].pp},m:{...x[b].m},phu:x[b].phu};return y};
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
 kd:{t:'Duỗi khuỷu',r:{C7:2,C8:.8,C6:.4}}, nd:{t:'Duỗi các ngón tay',r:{C7:2,C8:1.2}}, ng:{t:'Gấp các ngón tay',r:{C8:2,C7:.5,D1:.6}}, nx:{t:'Dạng ngón út, ngón trỏ',r:{D1:2,C8:1.2}},
 hg:{t:'Gấp háng',r:{L2:2,L1:.8,L3:1.4}}, gd:{t:'Duỗi gối',r:{L3:2,L4:1.7,L2:.8}}, cg:{t:'Gập mu bàn chân',r:{L4:1.8,L5:1.8}},
 cai:{t:'Duỗi ngón chân cái',r:{L5:2,S1:.4}}, hd:{t:'Dạng háng',r:{L5:2,L4:.6,S1:.8}}, gg:{t:'Gấp gối',r:{S1:1.6,L5:1.6,S2:.8}}, cn:{t:'Gập lòng bàn chân',r:{S1:2,S2:1}}};
const PHANXA={nd:{t:'Nhị đầu',r:{C5:2,C6:1.4}},tq:{t:'Trâm quay',r:{C6:2,C5:1}},td:{t:'Tam đầu',r:{C7:2,C8:.6}},goi:{t:'Gối',r:{L4:2,L3:1.6,L2:.6}},got:{t:'Gót',r:{S1:2,S2:.6}}};
const TENBEN={R:'phải',L:'trái'};
/* d={da:{R:[],L:[]}, co:{R:[],L:[]}, px:{R:{nd:'giam'|'tang'},L:{}}, tuy:[hoffmann,babinski,clonus,dang,khvung], tron:[bi,yen,hm]} */
function timMuc(d){
  const kq=[],bens=['R','L'];
  const dau=[];
  for(const b of bens){
    for(const k of d.da[b])dau.push({b,t:`Tê vùng ${k}`,loai:'da',k,r:{[k]:2}});
    for(const k of d.co[b])dau.push({b,t:`Yếu ${DONGTAC[k].t.toLowerCase()}`,loai:'co',k,r:DONGTAC[k].r});
    for(const [k,v] of Object.entries(d.px[b]))if(v==='giam')dau.push({b,t:`Giảm phản xạ ${PHANXA[k].t.toLowerCase()}`,loai:'px',k,r:PHANXA[k].r});
  }
  const tang=[];for(const b of bens)for(const [k,v] of Object.entries(d.px[b]))if(v==='tang')tang.push({b,k});
  const n=dau.length+tang.length+d.tuy.length+d.tron.length;
  if(!n)return{n:0,kq};
  const yen=d.tron.includes('yen')||bens.some(b=>['S3','S4-5'].some(k=>d.da[b].includes(k)));
  const tron=d.tron.length>0||yen;
  // rễ: từng bên
  const re=[];
  for(const b of bens){
    const ds=dau.filter(x=>x.b===b);if(!ds.length)continue;
    for(const k of MUC){
      let s=0;const kh=[],kg=[];
      for(const x of ds){const w=x.r[k]||0;if(w>=.4){s+=w;kh.push(x)}else{s-=1.3;kg.push(x)}}
      if(kh.length)re.push({b,k,s,kh,kg,manh:kh.reduce((a,x)=>a+(x.r[k]>=1.6?1:0),0)});
    }
  }
  re.sort((a,b)=>b.s-a.s||b.manh-a.manh);
  // số đoạn da bị ảnh hưởng ở thân và chân
  const da2=bens.map(b=>d.da[b].map(vt)).map(v=>v.sort((a,b)=>a-b));
  const nhieu=da2.some(v=>v.length>=4),ngucDuoi=da2.some(v=>v.filter(i=>i>=vt('D2')&&i<=vt('L1')).length>=2);
  const tayChan=dau.some(x=>x.loai!=='da'&&Object.keys(x.r).some(k=>vt(k)<=vt('D1')))&&dau.some(x=>x.loai!=='da'&&Object.keys(x.r).some(k=>vt(k)>=vt('L1')));
  const umn=d.tuy.filter(x=>x!=='dang').length>0||tang.length>0;
  const nghiTuy=umn||ngucDuoi||tayChan||(nhieu&&da2.some(v=>v.length&&v[0]<vt('L1')));
  if(nghiTuy){
    // mức cao nhất có dấu tổn thương tại đoạn
    let cao=null,vi=[];
    const xet=(i,t)=>{if(cao===null||i<cao){cao=i;vi=[t]}else if(i===cao&&!vi.includes(t))vi.push(t)};
    dau.forEach(x=>{const m=Math.max(...Object.values(x.r));const k=Object.keys(x.r).filter(k=>x.r[k]>=m-.05).map(vt);xet(Math.min(...k),x.t)});
    // phản xạ tăng: tổn thương nằm trên cung phản xạ
    const tren={nd:'C5',tq:'C6',td:'C7',goi:'L2',got:'S1'};let tr=null;
    tang.forEach(x=>{const i=vt(tren[x.k]);if(tr===null||i<tr.i)tr={i,t:`Phản xạ ${PHANXA[x.k].t.toLowerCase()} tăng`}});
    if(d.tuy.includes('hoffmann')){const i=vt('C8');if(tr===null||i<tr.i)tr={i,t:'Hoffmann dương tính'}}
    const y={loai:'tuy',kh:[],kg:[],vi,cao:cao===null?null:MUC[cao],tren:tr&&{k:MUC[tr.i],t:tr.t},umn};
    if(umn)y.kh.push('Có dấu tháp');if(ngucDuoi)y.kh.push('Mất cảm giác theo mức ở thân');if(tayChan)y.kh.push('Cả tay và chân cùng bị');if(d.tron.length)y.kh.push('Có rối loạn cơ tròn');
    if(!umn)y.kg.push('Chưa thấy dấu tháp. Vừa mới chấn thương thì có thể đang sốc tủy');
    kq.push(y);
  }
  if(tron){
    const chanHaiBen=bens.every(b=>dau.some(x=>x.b===b&&Object.keys(x.r).some(k=>vt(k)>=vt('L2'))));
    const y={loai:'duoi',kh:[],kg:[],gap:true,umn};
    if(yen)y.kh.push('Tê vùng yên ngựa');if(d.tron.includes('bi'))y.kh.push('Bí tiểu hoặc tiểu không kiểm soát');if(d.tron.includes('hm'))y.kh.push('Giảm trương lực hậu môn');
    if(chanHaiBen)y.kh.push('Triệu chứng cả hai chân');if(umn)y.kg.push('Có dấu tháp: nghĩ nón tủy hoặc tủy phía trên hơn là đuôi ngựa đơn thuần');
    umn?kq.push(y):kq.unshift(y);
  }
  const chon=re.filter((x,i)=>x.s>0&&i<8);
  const lay=[];for(const x of chon){if(lay.length>=3)break;if(lay.length&&x.s<lay[0].s*.45)continue;lay.push(x)}
  lay.forEach(x=>kq.push({loai:'re',b:x.b,k:x.k,s:x.s,kh:x.kh.map(z=>z.t),kg:x.kg.map(z=>z.t),tong:x.kh.length+x.kg.length}));
  return{n,kq,nghiTuy,tron};
}
if(typeof module!=='undefined')module.exports={MUC,COCHINH,vt,isncsci,motLan,timMuc,DONGTAC,PHANXA};
