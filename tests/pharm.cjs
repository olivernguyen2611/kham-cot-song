/* Focused deterministic VM engine / HTML generation checks. No browser or clinical validation. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const src=process.env.SPINE_SOURCE||path.resolve(__dirname,'..');
const ctx=vm.createContext({console});
vm.runInContext('const NG={};const nguonNho=()=>"";'+fs.readFileSync(path.join(src,'thuoc.js'),'utf8'),ctx);
vm.runInContext(`
const results=[];
function t(id,fn){try{if(!fn())throw Error('assertion false');results.push({id,status:'PASS'})}catch(e){results.push({id,status:'FAIL',error:e.message})}}
function nb(groups={},age=55,w=null){let d=NBTRONG();d.tuoi=age;d.tuanThai=w;for(let g of Object.keys(d.am))d.am[g]=true;for(const [g,ks] of Object.entries(groups)){d.g[g]=ks;d.am[g]=false;}return d}
const risk=(n,m,r,pattern)=>soatThuoc(n,m).nhan.some(q=>q.muc===r&&(!pattern||pattern.test(q.ly)));
for(const key of ['imao','linez'])for(const ma of ['tram','cod']){
 t('PHARM-01-'+key+'-'+ma,()=>risk(nb({thuoc:[key]}),ma,'d'));
 t('PHARM-01-'+key+'-'+ma+'-display-copy',()=>{NB=nb({thuoc:[key]});DON=[ma];return /Chống chỉ định/.test(veDon())&&/Chống chỉ định/.test(chepDon(NB))&&/Chống chỉ định/.test(tomSoat(soatThuoc(NB,ma)))&&canhThuoc([ma]).d.length===1})
}
t('PHARM-02-no-data',()=>{NB=NBTRONG();DON=['benzo'];return /Chưa đủ dữ liệu/.test(veDon())&&/Chưa đủ dữ liệu/.test(chepThuoc(NB))&&/không xác nhận đơn an toàn/.test(veDon())});
t('PHARM-02-missing-rule',()=>{NB=nb({thuoc:['b6'],tk:['glau']});DON=['para'];return /Chưa có quy tắc/.test(veDon())&&/Chưa có quy tắc/.test(chepThuoc(NB))});
t('PHARM-02-unasked',()=>{NB=NBTRONG();DON=['tram'];return /Chưa hỏi đủ/.test(veDon())&&/Chưa hỏi đủ/.test(chepThuoc(NB))});
for(const w of [20,27,28,29,30,null])for(const ma of ['ibu','melo'])t('PHARM-03-w'+w+'-'+ma,()=>{const d=nb({thai:['co']},30,w);return w>=20&&w<28?risk(d,ma,'tr')&&!risk(d,ma,'d'):risk(d,ma,'d',/MHRA/)});
t('PHARM-03-w19-ibu',()=>!risk(nb({thai:['co']},30,19),'ibu','d',/MHRA/));
t('PHARM-04-ami',()=>risk(nb({},75),'ami','tr'));
t('PHARM-04-3-CNS',()=>soatDon(['tram','gaba','benzo','ami','epe'],nb({},75)).some(q=>q.k==='CNS3'&&q.muc==='tr'));
t('PHARM-04-pairs',()=>['benzo','gaba','prega'].every(ma=>soatDon([ma,'tram'],nb({},75)).some(q=>q.muc==='tr')));
t('PHARM-04-young-no-Beers-aggregate',()=>!soatDon(['tram','gaba','benzo'],nb({},45)).some(q=>q.k==='CNS3'));
t('PHARM-04-background-poly',()=>soatDon(['tram'],nb({thuoc:['gabaDang','benzoDang']},75)).some(q=>q.k==='CNS3'&&q.muc==='tr'));
t('PHARM-04-background-pair',()=>risk(nb({thuoc:['benzoDang']},75),'tram','tr')&&risk(nb({thuoc:['opioidDang']},75),'gaba','tr'));
t('PHARM-04-uncertain-bg',()=>soatDon(['tram'],nb({thuoc:['ucthan']},75)).some(q=>q.k==='CNS?'));
t('PHARM-04-copy',()=>{NB=nb({},75);DON=['tram','gaba','ami'];return /≥3 thuốc/.test(veDon())&&/≥3 thuốc/.test(chepThuoc(NB))});
for(const key of ['asa','clopi'])t('PHARM-05-'+key,()=>risk(nb({thuoc:[key]}),'diclo','d',/Dược thư VN 2022/));
for(const ma of ['para','cod'])t('PHARM-06-'+ma,()=>{const d=nb({gan:['gc']});return risk(d,ma,'tr',/2 g\/ngày/)&&/2 g\/ngày/.test(lieuHienThi(d,ma,soatThuoc(d,ma),'can'))&&!/4 g/.test(lieuHienThi(d,ma,soatThuoc(d,ma),'can'))});
t('PHARM-06-card-no-general-cap',()=>{NB=nb({gan:['gc']});const item=NHOMTC.A.ds.find(x=>x[0]==='para');const html=khoiThuoc(item);return /2 g/.test(html)&&!/4 g/.test(html)});
t('PHARM-04-background-benzodiazepine',()=>risk(nb({thuoc:['opioidDang']},75),'benzo','tr',/Opioid/));
t('PHARM-06-combination-no-general-cap',()=>risk(nb({thuoc:['para'],gan:['gc']}),'para','tr',/2 g\/ngày/)&&!soatThuoc(nb({thuoc:['para'],gan:['gc']}),'para').nhan.some(q=>/tối đa 4 g/.test(q.ly)));
t('PHARM-07-piro-restricted',()=>Object.values(NHOMTC).flatMap(x=>x.ds).filter(x=>x[0]==='piro').every(x=>x[1]==='kdung')&&risk(nb(),'piro','tr',/EMA/));
t('PHARM-07-piro-specific-GI',()=>risk(nb({th:['tsloet']}),'piro','d',/EMA/));
t('PHARM-08-opioid-badge',()=>NHOMTC.B.ds.filter(x=>['tram','cod'].includes(x[0])).every(x=>x[1]==='khong'&&/NICE/.test(x[2])&&/WHO/.test(x[2])));
t('REG-duplicate-gaba',()=>soatDon(['gaba','prega']).some(q=>q.muc==='tr'));
t('REG-double-nsaid',()=>soatDon(['ibu','diclo']).some(q=>q.muc==='tr'));
t('REG-triple-whammy',()=>risk(nb({thuoc:['ucmc','ltieu']}),'melo','tr'));
t('REG-child-tram',()=>risk(nb({},8),'tram','d'));
t('REG-breastfeed-cod',()=>risk(nb({thai:['bu']},30),'cod','tr'));
t('REG-renal-gaba',()=>risk(nb({than:['t30']}),'gaba','t'));
t('REG-all-medication-rules-known',()=>Object.entries(QT).every(([k,cs])=>nhomCua(k)&&Object.values(cs).every(([m,ly,ng])=>MUCSOAT[m]&&Array.isArray(ng))));
console.log(JSON.stringify(results,null,2));if(results.some(x=>x.status==='FAIL'))throw Error('test failure');`.replace(/2 g\/ngày/g,'2 g\\/ngày'),ctx)
