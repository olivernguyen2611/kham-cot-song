/* Synthetic checks for AS11/AS12, TE-05 and ST01-04. Run: node tests/asia-state.cjs */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const base=path.resolve(__dirname,'..'),{isncsci,MUC,COCHINH}=require(path.join(base,'tinh.js'));
const side=()=>({lt:Object.fromEntries(MUC.map(k=>[k,2])),pp:Object.fromEntries(MUC.map(k=>[k,2])),m:Object.fromEntries(COCHINH.map(k=>[k,5])),phu:false});
const sample=()=>({R:side(),L:side(),vac:true,dap:true,tienSu:true,nonSCI:false});
let n=0;
function test(id,f){f();n++;console.log(id,'PASS')}
test('Normal exam',()=>assert.equal(isncsci(sample()).ais,'E'));
test('AS11 non-SCI positive -> ND',()=>{let x=sample();x.nonSCI=true;x.R.m.C5=3;assert.equal(isncsci(x).ais,'ND');assert.equal(isncsci(x).reason,'nonSCI')});
test('AS11 non-SCI unknown -> ND',()=>{let x=sample();x.nonSCI=null;assert.equal(isncsci(x).nli,'ND')});
test('AS12 missing score -> ND',()=>{let x=sample();delete x.R.lt.C2;assert.equal(isncsci(x).ais,'ND')});
test('AS12 illegal score -> ND',()=>{let x=sample();x.L.m.L2=6;assert.equal(isncsci(x).ais,'ND')});
test('AS12 invalid sacral input -> ND',()=>{let x=sample();delete x.dap;assert.equal(isncsci(x).ais,'ND')});
test('AS12 null -> ND',()=>assert.equal(isncsci(null).ais,'ND'));
const app=fs.readFileSync(path.join(base,'app.js'),'utf8');
const daNhap=app.match(/const daNhapCa=\(\)=>[^;]+;/)[0];
const states=app.slice(app.indexOf('const benT='),app.indexOf('/* đoán kiểu tổn thương từ điểm số'));
for(const [id,expr,expected] of [
 ['ST00','',false],['ST01','mj[0]=0',true],['ST02','chonLD.a={a:0}',true],['ST03','nhanh.vac=false',true],['ST04','DON.push("para")',true],
 ['ST05','chonDG.tlics[0]=0',true],['ST06','phieu.dap=false',true],['ST07','phanTramTruot=0',true],['ST08','phieu.nonSCI=false',true],['ST09','chonLD.a={}',false]
]) test(id,()=>{const c=vm.createContext({});vm.runInContext('const TRONG=()=>({}),NBTRONG=()=>({});'+states+'let D=TRONG(),NB=NBTRONG(),nhanh=NHANHM(),phieu=PHIEUM(),mj=[null],chonLD={},chonDG={tlics:[]},DON=[],phanTramTruot=null;'+expr+';'+daNhap,c);assert.equal(vm.runInContext('daNhapCa()',c),expected)});
test('TE-05 sacral contradiction UI gate (static)',()=>{assert(app.includes("o.s45===false&&(o.cg.R===28||o.cg.L===28)"));assert(app.includes('Kiểm tra lại, không xếp AIS'))});
const sensoryIncomplete=()=>{const x=sample();x.vac=false;x.dap=true;for(const b of ['R','L']){for(const k of MUC)if(MUC.indexOf(k)>MUC.indexOf('D6'))x[b].lt[k]=x[b].pp[k]=k==='S4-5'?1:0;for(const k of COCHINH.slice(5))x[b].m[k]=0}return x};
test('AS12 non-key muscle not examined -> ND',()=>{const x=sensoryIncomplete();x.R.phu=null;assert.equal(isncsci(x).ais,'ND')});
test('AS12 motor level incompatible non-key muscle -> ND',()=>{const x=sensoryIncomplete();x.R.phu='C5';assert.equal(isncsci(x).ais,'ND')});
console.log('ASIA/state checks:',n);
