/* R2 drug-safety and guideline text tests: VM only, no E2E. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const code=fs.readFileSync(path.join(__dirname,'..','thuoc.js'),'utf8');const c=vm.createContext({console});
vm.runInContext('const NG={};const nguonNho=()=>"";'+code,c);
vm.runInContext(`
let ok=0,fail=0;
const test=(id,f)=>{try{if(!f())throw Error('assertion false');ok++;console.log(id,'PASS')}catch(e){fail++;console.log(id,'FAIL',e.message)}};
const nb=(age=55,drugs=[],resp=[])=>{const n=NBTRONG();n.tuoi=age;n.g.thuoc=drugs;n.g.dh=resp;return n};
const warn=s=>s.some(q=>q.muc==='tr'&&/Gabapentinoid.*benzodiazepine/.test(q.ly)&&/suy hô hấp/.test(q.ly));
for(const ma of ['gaba','prega']){
 test('R2-PHARM-09 existing benzo + '+ma,()=>warn(soatThuoc(nb(55,['benzoDang']),ma).nhan));
 test('R2-PHARM-09 old age/resp + '+ma,()=>warn(soatThuoc(nb(75,['benzoDang'],['hh']),ma).nhan));
 test('R2-PHARM-09 planned pair '+ma+'-benzo',()=>warn(soatDon([ma,'benzo'],nb())));
 test('R2-PHARM-09 planned pair benzo-'+ma,()=>warn(soatDon(['benzo',ma],nb())));
}
test('R2-PHARM-09 existing gabapentinoid + planned benzo',()=>warn(soatThuoc(nb(70,['gabaDang']),'benzo').nhan));
test('R2-PHARM-09 warning in UI and copied plan',()=>{NB=nb(75,['gabaDang'],['hh']);DON=['benzo'];return /Gabapentinoid.*benzodiazepine/.test(veDon())&&/Gabapentinoid.*benzodiazepine/.test(chepThuoc(NB))});
test('R2-PHARM-09 old age 3 CNS',()=>soatDon(['benzo','gaba','tram'],nb(75)).some(q=>q.k==='CNS3'));
test('R2-PHARM-09 direct FDA source',()=>NG.fdagaba[1].startsWith('https://www.fda.gov/'));
test('R2-ORTHO-08 no ESI central stenosis',()=>/không dùng tiêm ngoài màng cứng.*hẹp ống sống trung tâm/.test(NHOMTC.E.khong)&&NHOMTC.E.ng.includes('ng59'));
test('R2-ORTHO-08 acute severe sciatica',()=>/đau thần kinh tọa cấp và nặng/.test(NHOMTC.C.khong)&&/Không dùng cho khập khiễng thần kinh do hẹp ống sống trung tâm/.test(NHOMTC.C.khong));
for(const group of ['A','B','C'])test('REHAB-01 '+group,()=>/đai lưng/.test(NHOMTC[group].khong)&&/kéo giãn/.test(NHOMTC[group].khong)&&NHOMTC[group].khong.includes("PENS/TENS")&&/điện giao thoa/.test(NHOMTC[group].khong));
// Chủ app chọn theo Bộ Y tế khi nguồn khác nhau: có trần chung thì phải kèm điều kiện giảm liều
test('PHARM-06 MOH ceiling always comes with dose-reduction caution',()=>/tối đa 4 g mỗi/.test(THUOC.para.lieu)&&['para','cod'].every(ma=>/Giảm liều khi bệnh gan.*dưới 50 kg/.test(THUOC[ma].lieu))&&Object.values(NHOMTC).flatMap(g=>g.ds).filter(x=>/tối đa 4 g mỗi/.test(x[2])).every(x=>/giảm khi/.test(x[2])));
test('PHARM-06 card maintains cirrhosis cap',()=>{NB=nb();NB.g.gan=['gc'];const s=khoiThuoc(NHOMTC.A.ds.find(x=>x[0]==='para'));return /2 g/.test(s)&&!/4 g/.test(s)});
console.log('R2 tests:',ok,'/',ok+fail);if(fail)throw Error('failed tests');
`,c);
