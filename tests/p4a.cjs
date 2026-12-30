// Synthetic P4A regressions. Test warnings independently of scoring and of UI rendering.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {duLieuAnToan,canhBao,timMuc,COCHINH}=require('../tinh.js');
const {LD,DG,NDC}=require('../luudo.js');
const src=fs.readFileSync(require.resolve('../app.js'),'utf8');
const fresh=Function(src.slice(src.indexOf('const TRONG='),src.indexOf('let D=TRONG'))+
  src.slice(src.indexOf('const benT='),src.indexOf('/* đoán kiểu tổn thương'))+
  'return [TRONG(),NHANHM(),PHIEUM()]');
let total=0;
function verify(input,pattern){
  const args=fresh();
  input(...args);
  const old=structuredClone(args);
  const d=duLieuAnToan(...args),notes=canhBao(d);
  if(pattern)assert.match(notes.join(' '),pattern);
  else assert.deepEqual(notes,[]);
  const result=timMuc(d);
  assert.deepEqual(result.alerts,notes);
  assert.equal(result.n,0,'no score imported into localization');
  assert.deepEqual(args,old);
  total++;
}
for(const fast of [true,false])for(const b of ['R','L'])for(const k of COCHINH){
  for(const v of [0,1,2,3,4,5,'NT',undefined]){
    verify((d,n,p)=>{
      d.chanThuong='co';
      (fast?n.m[b]:p[b].m)[k]=v;
    },v<5?new RegExp((fast?'Khám nhanh':'ISNCSCI')+' · '+k+' '+(b==='R'?'phải':'trái')+' '+v+'/5'):null)
  }
}
verify((d,n,p)=>{d.chanThuong='co';p.R.m.L5=5;n.m.R.L5=0;n.nonSCI=true},/L5 phải 0\/5.*gây nhiễu/);
verify((d,n,p)=>{d.dienTien='dot';p.L.lt.C6=1},/đột quỵ/);
verify((d,n,p)=>{d.chanThuong='co';p.R.lt.C5=2;p.L.pp.C6='NT';p.dap='NT';p.vac=true});
verify((d,n,p)=>{p.L.pp['S4-5']=0},/vùng cùng/);
verify((d,n)=>{n.s45=false},/nón tủy/);
verify((d,n)=>{d.chanThuong='co';n.cg.L=28});
verify((d,n)=>{d.chanThuong='co';n.cg.L=12},/cảm giác trái/);
verify((d,n)=>{n.m.L.C5=3;d.dienTien='on'});
verify((d,n)=>{d.chanThuong='co';d.dienTien='on';n.m.L.C5=3},/chấn thương/);
verify((d,n)=>{d.coDo.ut=['tsut'];n.m.L.L5=4},/ép tủy do di căn.*24 giờ/);
verify((d,n)=>{d.coDo.nt=['sot'];n.m.L.L5=3},/Xác minh ngay/);
verify((d,n)=>{d.coDo.nt=['sepsis'];n.m.L.L5=3},/nhiễm trùng huyết.*kháng sinh kinh nghiệm ngay/);
const flow=id=>LD.find(f=>f.id===id).n;
const neck=flow('bandau'),fx=flow('gay');
assert.equal(neck.f.tiep,'mach');
assert.match(neck.mach.nd,/C1–C3.*lỗ ngang/);
assert.equal(neck.g.ra[2][1],'khamKho');
assert.equal(neck.h.ra[1][1],'h2');
assert.deepEqual(neck.h2.ra.map(x=>x[1]),['thao','honme','giu']);
assert.match(neck.honme.nd,/có điều kiện/);
assert.match(flow('phutuy').b1.nd,/không xác lập chỉ định mổ/);
assert.equal(flow('tuycap').d.ra[2][1],'d0');
assert.deepEqual(fx.c.ra.map(x=>x[1]),['bt','hoiChan','chiDinh','hoiChan']);
assert.equal(fx.chiDinh.ra[1][1],'hoiChan');
assert.equal(fx.chiDinh.ra[0][1],'c1');
assert.deepEqual([3,4,5].map(s=>DG.slic.kq(s)[1]),['c','x','m']);
assert.match(NDC.dican.nd,/đường huyết.*bơm proton.*Giảm liều/);
console.log(total,'simulated score scenarios and P4A flow checks PASS');
