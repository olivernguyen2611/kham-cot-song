/* Independent synthetic regression tests for N-RF-01..08. Run against source snapshot:
   SPINE_SOURCE=/absolute/path/to/work node tests/neuro.cjs
   Tests validate policy gates, not clinical sensitivity/specificity. */
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const dir=process.env.SPINE_SOURCE||path.resolve(__dirname,'..');
const x=require(path.join(dir,'tinh.js'));
const a=fs.readFileSync(path.join(dir,'app.js'),'utf8');
const fresh=Function(a.slice(a.indexOf('const TRONG='),a.indexOf('let D=TRONG'))+';return TRONG')();
const base=()=>Object.assign(fresh(),{bc:'lung',chanThuong:'khong',coDoAm:{ut:true,nt:true,gay:true,kdh:true},tronAm:true});
const run=d=>{const r=x.timMuc(d);return {...r,cards:x.benhCanh(d,r)}};
const alert=(r,regex)=>r.alerts.some(v=>regex.test(v)), green=r=>r.cards.some(x=>x.muc==='lanh');
function complete(d){
  Object.assign(d,{dienTien:'on',thoiGian:'thang',sucCo:'khong',khamTK:'du'});
  for(const k of Object.keys(d.ces))d.ces[k]='khong';
  for(const k of Object.keys(d.ngoai))d.ngoai[k]='khong';
  for(const b of ['R','L']){
    for(const k of ['hg','gd','cg','cai','cn'])d.co[b][k]='bt';
    for(const k of ['goi','got'])d.px[b][k]='bt';
  }
  return d;
}
let passed=0;
function t(id,fn){try{fn();console.log('PASS '+id);passed++}catch(e){console.error('FAIL '+id+': '+e.message);process.exitCode=1}}
for(const k of ['tieu','daitien','tinhduc','sinhduc'])t('N-RF-01 CES + '+k,()=>{
  const d=complete(base());d.ces[k]='co';const r=run(d);
  assert(alert(r,/Dấu vùng cùng/));assert(r.kq.some(v=>v.loai==='duoi'));assert(!green(r));
});
t('N-RF-01 unknown bowel blocks green',()=>{const d=complete(base());d.ces.daitien='?';assert(!green(run(d)))});
t('N-RF-01 known negatives allow appropriate benign candidate',()=>assert(green(run(complete(base())))));
t('N-RF-02 S08 cancer + positive Lasègue without objective deficit',()=>{const d=base();d.coDo.ut=['tsut'];d.dauTroi='chan';d.np.las={R:'duong'};d.dienTien='moi';const r=run(d);assert(alert(r,/ép tủy.*24 giờ/));assert(r.cards.some(v=>v.t.includes('ép tủy')));assert(!r.cards.some(v=>v.v.join().includes('trong 1 tuần')))});
for(const k of ['re','di'])t('N-RF-02 cancer + symptom '+k,()=>{const d=base();d.coDo.ut=['tsut'];d.mscc[k]='co';assert(alert(run(d),/ép tủy.*24 giờ/))});
t('N-RF-02 cancer without MSCC symptoms conditional MRI timing',()=>{const d=complete(base());d.coDo.ut=['tsut'];d.mscc.re=d.mscc.di='khong';const r=run(d);assert(!alert(r,/ép tủy do di căn/));assert(alert(r,/1 tuần/))});
t('N-RF-03 S07 empty exam no green',()=>{const r=run(base());assert(!green(r));assert(r.cards.some(v=>/Chưa đủ dữ kiện thần kinh/.test(v.t)))});
t('N-RF-03 unassessable motor item no green',()=>{const d=complete(base());d.co.L.hg='nt';assert(!green(run(d)))});
t('N-RF-04 S10 EHL weakness unknown severity/course no green',()=>{const d=base();d.co.R.cai='yeu';d.da.R=['L5'];assert(!green(run(d)))});
t('N-RF-04 contradictory no weakness no green',()=>{const d=complete(base());d.co.R.cai='yeu';assert(!green(run(d)))});
t('N-RF-04 progressive mild weakness no green',()=>{const d=complete(base());d.co.R.cai='yeu';d.sucCo='4';d.dienTien='tang';assert(!green(run(d)))});
t('N-RF-05 S09 recent bloodstream infection + pain prompts workup not automatic sepsis',()=>{const d=base();d.coDo.nt=['nth'];d.dienTien='moi';const r=run(d);assert(alert(r,/cấy máu.*tốc độ lắng.*CRP.*cộng hưởng từ/));assert(!alert(r,/Không chờ sinh thiết/))});
for(const k of ['dau','soc','chi'])t('N-RF-06 extracolumn emergency '+k,()=>{const d=complete(base());d.ngoai[k]='co';const r=run(d);assert(alert(r,/Cấp cứu ngoài cột sống/));assert(!green(r))});
t('N-RF-06 unknown emergency screening blocks green',()=>{const d=complete(base());d.ngoai.soc='?';assert(!green(run(d)))});
t('N-RF-07 bilateral radicular + incomplete CES requires immediate screening',()=>{const d=base();d.dauHaiBen=true;const r=run(d);assert(alert(r,/chưa hoàn tất sàng lọc/));assert(!r.cards.some(v=>v.v.join().includes('trong 2 tuần')))});
t('N-RF-07 fully screened bilateral pain, no deficits, urgent not emergency by itself',()=>{const d=complete(base());d.dauHaiBen=true;d.dienTien='moi';d.thoiGian='ngay';const r=run(d);assert(!r.alerts.length);assert(r.cards.some(v=>v.v.join().includes('trong 2 tuần')))});
t('N-RF-07 positive CES overrides bilateral pain urgent-only route',()=>{const d=complete(base());d.dauHaiBen=true;d.ces.tinhduc='co';const r=run(d);assert(alert(r,/Dấu vùng cùng/));assert(!r.cards.some(v=>v.v.join().includes('trong 2 tuần')))});
t('N-RF-08 new asymmetric reflex + cancer MSCC gate',()=>{const d=base();d.coDo.ut=['tsut'];d.dienTien='moi';d.px.R.goi='tang';assert(alert(run(d),/ép tủy.*24 giờ/))});
t('N-RF-08 new reflex alone needs assessment, not diagnosis',()=>{const d=base();d.dienTien='moi';d.px.R.goi='tang';const r=run(d);assert(alert(r,/Không chẩn đoán chèn ép tủy/));assert(!r.nghiTuy)});
t('N-RF-08 stable symmetric reflex alone not emergency',()=>{const d=complete(base());d.px.R.goi=d.px.L.goi='tang';const r=run(d);assert(!r.alerts.length);assert(!green(r))});
t('Regression isolated saddle sign retains urgent CES and localization',()=>{const d=fresh();d.tron=['yen'];const r=run(d);assert(alert(r,/Dấu vùng cùng/));assert(r.kq.some(v=>v.loai==='duoi'))});
t('Regression complete isolated sensory exam retains non-emergency pathway',()=>{const d=complete(base());d.dienTien='moi';d.thoiGian='ngay';d.da.R=['L5'];const r=run(d);assert(!r.alerts.length)});
for(const field of ['unknownCancer','unknownVascular','cancer'])t('Bilateral pain: no scheduled review before clearance '+field,()=>{
 const d=complete(base());d.dauHaiBen=true;d.dienTien='moi';d.thoiGian='ngay';
 if(field==='unknownCancer')d.coDoAm.ut=false;
 if(field==='unknownVascular')d.ngoai.soc='?';
 if(field==='cancer')d.coDo.ut=['tsut'];
 const r=run(d);assert(!r.cards.some(v=>v.v.join().includes('trong 2 tuần')));
 if(field==='cancer')assert(alert(r,/ép tủy.*24 giờ/));
});
// Round 2: explicit self-contained emergency fields independent of MRC/localization.
for(const k of ['dauDauCo','dotMat','dotTay','dotNoi','songThi','thatDieu','rungNhan'])t('R2-NEURO-02 stroke isolated '+k+' no MRC',()=>{
  const d=fresh();d.ngoai[k]='co';const r=run(d);
  assert(alert(r,/đột quỵ.*cấp/));assert.equal(r.n,0);assert(!green(r));
});
t('R2 E017 severe acute head-neck pain + posterior signs',()=>{
  const d=fresh();Object.assign(d.ngoai,{dauDauCo:'co',songThi:'co',thatDieu:'co',rungNhan:'co'});
  assert(alert(run(d),/đột quỵ.*tuần hoàn sau/));
});
t('R2 O001 face-arm-speech acute symptoms',()=>{
 const d=fresh();Object.assign(d.ngoai,{dotMat:'co',dotTay:'co',dotNoi:'co'});
 assert(alert(run(d),/đột quỵ/));
});
for(const k of ['yeuChanDot','sauMoDMC'])t('R2 M015 acute bilateral weakness '+k+' no MRC',()=>{
 const d=fresh();d.ngoai[k]='co';const r=run(d);
 assert(alert(r,/Cấp cứu thần kinh\/tủy/));assert.equal(r.n,0);assert(!green(r));
});
t('R2 M015 postoperative aortic surgery acute weakness',()=>{
 const d=fresh();d.ngoai.sauMoDMC=d.ngoai.yeuChanDot='co';
 assert(alert(run(d),/can thiệp động mạch chủ/));
});
t('R2 acute coronary neck-arm symptom gate',()=>{
 const d=complete(base());d.bc='co';d.ngoai.tim='co';
 assert(alert(run(d),/vành cấp/));assert(!green(run(d)));
});
t('R2 unknown new emergency fields block benign, but do not manufacture an emergency',()=>{
 const d=complete(base());d.ngoai.dotNoi='?';const r=run(d);
 assert(!green(r));assert(!r.alerts.length);
});
t('R2 explicitly negative acute emergency fields remain non-emergency',()=>{
 const d=complete(base());const r=run(d);assert(!r.alerts.length);assert(green(r));
});
t('R2 MRC 4/5 unknown function must not reassure',()=>{
 const d=complete(base());d.co.R.cai='yeu';d.da.R=['L5'];d.sucCo='4kt';const r=run(d);
 assert(!green(r));assert(r.cards.some(c=>c.t.includes('Chưa đủ dữ kiện thần kinh')));assert(!r.cards.some(c=>c.v.some(v=>v.includes('Yếu 4/5 không ảnh hưởng chức năng: điều trị không mổ'))));
});
t('R2 all new fields reset individually to unknown; controls readable in copy',()=>{
 const d=fresh();for(const k of ['dauDauCo','dotMat','dotTay','dotNoi','songThi','thatDieu','rungNhan','yeuChanDot','sauMoDMC','tim'])assert.equal(d.ngoai[k],'?');
 const nhom=a.slice(a.indexOf('const NHOMAT='),a.indexOf('const nutAT='));for(const k of Object.keys(d.ngoai))assert(new RegExp('\\b'+k+':').test(nhom),'nhóm sàng lọc thiếu '+k);for(const k of Object.keys(d.mscc))assert(new RegExp('\\b'+k+':').test(nhom));assert(a.includes("['ngoai',HOINGOAI]"));assert(a.includes('value="4kt"'));
});
console.log('Passed',passed);
