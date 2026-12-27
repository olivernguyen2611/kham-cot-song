const assert=require('node:assert/strict'),fs=require('node:fs');
const src=fs.readFileSync(require.resolve('../app.js'),'utf8');
const fresh=Function(src.slice(src.indexOf('const TRONG='),src.indexOf('let D=TRONG'))+';return TRONG')();
const {canhBaoCoDo}=require('../tinh.js');
const base=()=>{const d=fresh();Object.assign(d,{bc:'lung',chanThuong:'khong',dienTien:'on',thoiGian:'thang',khamTK:'du',sucCo:'khong',tronAm:true});
 d.da.R=['L5'];d.coDo.nt=['ucmd'];
 for(const group of [d.ces,d.ngoai])for(const k in group)group[k]='khong';
 for(const b of ['R','L']){for(const k of ['hg','gd','cg','cai','cn'])d.co[b][k]='bt';for(const k of ['goi','got'])d.px[b][k]='bt'}return d};
function probe(name,mutate,expected,blocked){const d=base();mutate(d);const {gap,luu}=canhBaoCoDo(d);const result=[...gap,...luu].join(' ');assert.match(result,expected);if(blocked)assert.doesNotMatch(result,blocked);console.log(name,'PASS')}
const noOrder=/kháng sinh (kinh nghiệm )?ngay|mổ cấp cứu|hoãn kháng sinh/i;
probe('chronic paresthesia with diabetes',()=>{},/đánh giá|Đánh giá/,noOrder);
probe('missing hemodynamics',d=>d.ngoai.soc='?',/Xác minh.*huyết động/,noOrder);
probe('shock screen is not sepsis',d=>d.ngoai.soc='co',/cấp cứu/,noOrder);
probe('new mild sensory signs',d=>d.dienTien='moi',/khẩn/,noOrder);
probe('severe deficit',d=>{d.sucCo='le3';d.dienTien='moi'},/kháng sinh kinh nghiệm ngay/);
probe('progressive deficit',d=>d.dienTien='tang',/kháng sinh kinh nghiệm ngay/);
probe('sepsis',d=>d.coDo.nt=['sepsis'],/Không chờ sinh thiết/);
probe('recent bacteremia only',d=>d.coDo.nt=['nth'],/cấy máu 2 bộ.*CRP.*cộng hưởng từ/,noOrder);
probe('stable normal examination',d=>{d.da.R=[];d.coDo.nt=['sot']},/vi sinh/,/kháng sinh ngay/);
