const assert=require('node:assert/strict');
const {LD,DGX,NG}=require('../luudo.js');
const fs=require('node:fs'),vm=require('node:vm');
const test=(id,fn)=>{try{fn();console.log(id,'PASS');passed++}catch(e){console.error(id,'FAIL',e.message);failed++}};
let passed=0,failed=0;
const F=id=>LD.find(f=>f.id===id);
// Simulates renderer's selectable edges by destination, rejecting choices not in the graph.
function trace(id,choices){const f=F(id);if(f.dau==='capcuu'&&!Object.hasOwn(choices,'capcuu'))choices={capcuu:f.n.capcuu.ra[2][1],...choices};let i=f.dau,used=new Set(),path=[];while(i){assert(!used.has(i),'cycle');used.add(i);const n=f.n[i];assert(n,'missing '+i);path.push(i);if(n.k==='hoi'){if(!Object.hasOwn(choices,i))break;const dest=choices[i];assert(n.ra.some(r=>r[1]===dest),i+' invalid destination '+dest);i=dest}else i=n.tiep;}return {path,node:f.n[path.at(-1)],id:path.at(-1)};}
const end=(id,c,at,check)=>{let out=trace(id,c);assert.equal(out.id,at);if(check)check(out.node,out.path);};
const lumbar={ngoai:'a',a:'ar',ar:'b'},sten={...lumbar,b:'d',d:'e',f:'h'};
for(const flow of LD)test('GRAPH_'+flow.id,()=>{
 const seen=new Set();
 function walk(id,st=[]){assert(!st.includes(id),'cycle');const n=flow.n[id];assert(n,'missing '+id);seen.add(id);for(const ref of n.ng||[])assert(NG[ref],id+' missing source: '+ref);const edges=n.ra?.map(x=>x[1])||(n.tiep?[n.tiep]:[]);for(const to of edges)walk(to,[...st,id]);}
 walk(flow.dau);assert.equal(seen.size,Object.keys(flow.n).length,'orphan');
});
test('ORTHO-01 missing imaging',()=>end('khapkhieng',{...sten,hm:'hm0'},'hm0',n=>assert.match(n.t,/Chưa đủ/)));
test('ORTHO-01 confirmed compatible imaging',()=>end('khapkhieng',{...sten,hm:'i',i:'j'},'j',(n,p)=>assert(p.includes('hm')&&/cân nhắc/.test(n.t))));
test('ORTHO-01 other red flags',()=>end('khapkhieng',{...lumbar,ar:'ar1'},'ar1'));
test('ORTHO-01 unknown stability',()=>end('khapkhieng',{...sten,hm:'i',i:'hm0'},'hm0'));
test('ORTHO-02 palpable pulses possible PAD',()=>end('khapkhieng',{...lumbar,b:'d',d:'c',c1:'ex',ex:'vp'},'vp'));
test('ORTHO-02 weak pulse normal resting ABI with no exercise ABI',()=>end('khapkhieng',{...lumbar,b:'c',c1:'ex',ex:'vp'},'vp'));
test('ORTHO-02 exercise ABI supports PAD',()=>end('khapkhieng',{...lumbar,b:'d',d:'c',c1:'ex',ex:'c2'},'c2'));
test('ORTHO-02 exercise ABI no suggestion',()=>end('khapkhieng',{...lumbar,b:'d',d:'c',c1:'ex',ex:'e',f:'g'},'g'));
test('ORTHO-03 AND condition + specialist contraindication',()=>end('gay',{a0:'a1'},'a1',n=>{assert.match(n.nd,/gãy vững VÀ không thiếu hụt thần kinh/);assert.match(n.nd,/Không liệt không chứng minh gãy vững/);assert.match(n.nd,/hội chẩn đa chuyên khoa/);}));
test('ORTHO-04 explicit OF morphology',()=>{const g=DGX.of.g[0][1];assert.match(g[1][0],/<1\/5/);assert.match(g[2][0],/>1\/5/);assert.match(g[4][0],/trước hoặc sau/);assert.equal(g[4][1],10);});
test('ORTHO-04 borderline uncertain suppress score',()=>assert.equal(DGX.of.khac([5,0,0,0,1,0,0])[2],true));
test('ORTHO-04 severe neuro deficit overrides uncertain',()=>{const x=DGX.of.khac([5,0,0,0,0,0,0]);assert.equal(x[2],true);assert.match(x[0],/đánh giá khẩn/);});
test('ORTHO-05 no MRI compatibility',()=>end('tuycotk',{a:'b',b:'bc',bc:'dc'},'dc'));
test('ORTHO-05 acute weakness unconfirmed -> assessment not operation',()=>end('tuycotk',{a:'a1'},'a1',n=>assert.match(n.nd,/Khi đã xác nhận/)));
test('ORTHO-05 unknown myelopathy',()=>end('tuycotk',{a:'b',b:'dc'},'dc'));
test('ORTHO-06 confirmed DCM, JOA 0–13 or progression',()=>end('tuycotk',{a:'b',b:'bc',bc:'c',d:'d1'},'d1',(n,p)=>assert(p.includes('bc'))));
test('ORTHO-06 JOA maximum or incomplete',()=>{const n=F('tuycotk').n;assert.equal(n.c.lk[0][1],'#/diem/joa');assert.doesNotMatch(JSON.stringify(n),/mJOA/i);assert.match(n.d.nd,/0–8 nặng, 9–13 vừa, 14–17 nhẹ/);end('tuycotk',{a:'b',b:'bc',bc:'c',d:'dc'},'dc');});
test('ORTHO-06 mild stable JOA',()=>end('tuycotk',{a:'b',b:'bc',bc:'c',d:'d2'},'d2',n=>assert.match(n.t,/bảo tồn/)));
test('JOA original scale and boundaries',()=>{const src=fs.readFileSync(require.resolve('../data.js'),'utf8');const {JOA,mucJOA}=Function(src.slice(src.indexOf('const CGJOA='),src.indexOf(';',src.indexOf('const mucJOA='))+1)+';return {JOA,mucJOA}')();assert.deepEqual(JOA.map(a=>a[1].length-1),[4,4,2,2,2,3]);assert.deepEqual([0,8,9,13,14,16,17].map(mucJOA),['Nặng','Nặng','Vừa','Vừa','Nhẹ','Nhẹ','Tối đa']);});
const slide={ngoai:'a',a:'b',b:'c',d:'e',e:'g',g:'hm'};
test('ORTHO-07 instability unknown prevents choice',()=>end('truot',{...slide,hm:'h',h:'j',j:'lc'},'lc',n=>assert.match(n.t,/Chưa rõ mất vững/)));
test('ORTHO-07 no imaging prevents',()=>end('truot',{...slide,hm:'hm0'},'hm0'));
test('ORTHO-07 five-year trial scope',()=>end('truot',{...slide,hm:'h',h:'j',j:'l'},'l',n=>{assert.match(n.nd,/2024/);assert.match(n.nd,/16% .*18%/);assert.match(n.nd,/Không ngoại suy/);}));
test('ORTHO-08 not universal injection',()=>end('khapkhieng',{...lumbar,b:'d',d:'e',f:'g'},'g',n=>assert.match(n.nd,/không khuyến cáo tiêm ngoài màng cứng/)));
test('ORTHO-09 thoracic not cervical',()=>end('phutuy',{b:'c',c:'d',d:'d4',d4:'d6',d6:'d6t'},'d6t',n=>{assert.match(n.nd,/tủy ngực/);assert(!n.lk);}));
test('ORTHO-09 unknown level',()=>end('phutuy',{b:'c',c:'d',d:'d4',d4:'d6',d6:'d6u'},'d6u'));
test('REHAB-03 sciatica function',()=>{let n=F('thankinhtoa').n.f;for(const k of ['MRC','NRS','ODI','hẹn đánh giá lại'])assert(n.nd.toLowerCase().includes(k.toLowerCase()));});
test('REHAB-03 cervical root function',()=>{let n=F('reco').n.g;for(const k of ['MRC','NRS','NDI','Hẹn đánh giá lại'])assert(n.nd.includes(k));});
for(const id of ['daulung','thankinhtoa','khapkhieng','truot']){
 test('N-RF-06 '+id+' emergency extra-spinal',()=>end(id,{ngoai:'ngoai1'},'ngoai1',n=>assert.equal(n.k,'gap')));
 test('N-RF-06 '+id+' unknown extra-spinal',()=>end(id,{ngoai:'ngoai2'},'ngoai2',n=>assert.equal(n.k,'gap')));
}
test('N-RF-07 isolated bilateral confirmed CES negative -> urgent',()=>end('duoingua',{a:'cu',cu:'haiben',haiben:'checkmscc',checkmscc:'checkrf',checkrf:'hen2'},'hen2',n=>assert.match(n.t,/2 tuần/)));
test('N-RF-07 bilateral plus cancer -> emergency',()=>end('duoingua',{a:'cu',cu:'haiben',haiben:'checkmscc',checkmscc:'mscc'},'mscc',n=>{assert.equal(n.k,'gap');assert.match(n.t,/24 giờ/);}));
test('N-RF-07 bilateral unknown cancer status -> immediate',()=>end('duoingua',{a:'cu',cu:'haiben',haiben:'checkmscc',checkmscc:'rfu'},'rfu',n=>assert.equal(n.k,'gap')));
test('N-RF-07 bilateral other unknown flag -> immediate',()=>end('duoingua',{a:'cu',cu:'haiben',haiben:'checkmscc',checkmscc:'checkrf',checkrf:'rfu'},'rfu',n=>assert.equal(n.k,'gap')));
test('N-RF-04 sciatica unknown MRC/function/evolution -> assess',()=>end('thankinhtoa',{ngoai:'a',a:'a2',a2:'b',b:'bu'},'bu',n=>{assert.equal(n.k,'gap');assert.match(n.nd,/MRC/);}));
test('N-RF-04 cervical root unknown MRC/function/evolution -> assess',()=>end('reco',{a:'b',b:'c',c:'d',d:'du'},'du',n=>{assert.equal(n.k,'gap');assert.match(n.nd,/MRC/);}));
test('N-RF-04 sciatica function-limiting weakness -> assessment',()=>end('thankinhtoa',{ngoai:'a',a:'a2',a2:'b',b:'b1'},'b1',n=>assert.match(n.nd,/xác nhận thoát vị/)));
test('N-RF-04 cervical root function-limiting weakness -> assessment',()=>end('reco',{a:'b',b:'c',c:'d',d:'d1'},'d1',n=>assert.match(n.nd,/ảnh hưởng chức năng/)));
test('N-RF-07 unknown CES evaluation -> MRI cascade',()=>end('duoingua',{a:'b'},'d',(n,p)=>assert(p.includes('c')&& F('duoingua').n.c.k==='gap')));
test('N-RF-07 bilateral pain in lumbar flow not automatically MRI',()=>end('daulung',{ngoai:'a',a:'a2',a2:'a3'},'a3',n=>assert.match(n.nd,/đơn độc/)));
test('N-RF-02 MSCC radicular symptoms',()=>end('dican',{a:'b'},'b',n=>assert.match(n.nd,/24 giờ/)));
test('N-RF-02 MSCC symptoms unknown -> urgent not blanket steroids',()=>end('dican',{a:'msccu'},'msccu',n=>assert.match(n.nd,/không tự đồng nghĩa chỉ định corticoid/)));
test('N-RF-05 NVO diagnostics stable',()=>end('nhiemtrung',{a:'c'},'d',(n,p)=>{assert(p.includes('c'));let m=F('nhiemtrung').n.c.t;for(const k of ['cấy máu 2 bộ','tốc độ lắng','CRP','cộng hưởng từ'])assert(m.includes(k));}));
for(const id of ['reco','tuycotk','phutuy','duoingua','daulung','thankinhtoa','khapkhieng','truot','dican','nhiemtrung']){
 test('R2-NEURO-01 '+id+' positive emergency gate',()=>end(id,{capcuu:'capcuu1'},'capcuu1',n=>assert.equal(n.k,'gap')));
 test('R2-NEURO-02 '+id+' unknown emergency gate',()=>end(id,{capcuu:'capcuu2'},'capcuu2',n=>assert.equal(n.k,'gap')));
}
test('R2 neuro/cardiovascular sentinel fields appear',()=>{const s=F('reco').n.capcuu.nd;for(const k of ['méo/tê mặt','rơi tay','khó nói','nhìn đôi','thất điều','rung giật nhãn cầu','Đau đầu/cổ','cánh tay','động mạch chủ','MRC'])assert(s.includes(k));});
test('R2 NVO unstable/sepsis/severe or progressive deficit immediate antibiotics',()=>end('nhiemtrung',{a:'b'},'b',n=>{assert.equal(n.k,'gap');assert.match(n.t,/kháng sinh kinh nghiệm ngay/);assert.match(n.nd,/Không chờ sinh thiết/);}));
test('R2 NVO stable culture before empiric antibiotics',()=>{const n=F('nhiemtrung').n.c;assert.match(n.nd,/vi sinh trước kháng sinh kinh nghiệm/);assert.match(n.nd,/không đợi sinh thiết/);});
test('R2 NVO unknown assess first',()=>end('nhiemtrung',{a:'kiemtra'},'kiemtra',n=>assert.equal(n.k,'gap')));
console.log(JSON.stringify({passed,failed}));if(failed)process.exitCode=1;
