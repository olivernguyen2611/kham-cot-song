/* Bộ máy 3D dùng chung: một WebGLRenderer ngầm, vẽ ra bao nhiêu khung <canvas> cũng được.
   Lưới giải phẫu: BodyParts3D 4.0 (CC BY 4.0), đã giảm lưới. Đơn vị mét, y lên trên, z ra trước, x > 0 là bên trái người bệnh. */
import {WebGLRenderer,Scene,PerspectiveCamera,BufferGeometry,BufferAttribute,Mesh,Group,MeshPhysicalMaterial,MeshStandardMaterial,MeshBasicMaterial,CanvasTexture,SRGBColorSpace,NoToneMapping,PMREMGenerator,DirectionalLight,Color,Vector3,Vector2,Raycaster,BoxGeometry,SphereGeometry,BackSide,DoubleSide,FrontSide,CatmullRomCurve3,LinearFilter,LinearMipmapLinearFilter} from 'three';

const XM=-.0006,X_=new Vector3(1,0,0);
export const MUC=['C2','C3','C4','C5','C6','C7','C8',...Array.from({length:12},(_,i)=>'D'+(i+1)),'L1','L2','L3','L4','L5','S1','S2','S3','S4-5'];
export const DOT=['C1','C2','C3','C4','C5','C6','C7',...Array.from({length:12},(_,i)=>'D'+(i+1)),'L1','L2','L3','L4','L5'];
/* bảng màu sân khấu */
export const MAU={su:'#efe9dc',xuong:'#eadfc6',tuy:'#cdb88c',dia:'#b9cdc9',tk:'#efb23e',tkmo:'#8f8a6a',mat:'#d85c48',chon1:'#9c1f19',giam:'#eda695',nhe:'#f0d3c6',dn:'#e2aa35',sau:'#4a86bd',net:'#fffaf0'};
const mau=h=>new Color(h);
const kep=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),tron=(a,b,t)=>a+(b-a)*t,em=t=>t*t*(3-2*t);

/* ---------- giải nén lưới ---------- */
let LAY=u=>fetch(u); // cách tải tệp, trang ngoài thay được
async function nhiPhan(url){const r=await LAY(url);if(!r.ok)throw Error(url);
  const b=typeof DecompressionStream==='function'?await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():null;if(!b)throw Error('gzip');
  const n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));return h.map(m=>moLuoi(m,new Uint8Array(b,4+n+m.off)))}
function moLuoi(m,B){let o=0;const zz=v=>v&1?-(v+1)/2:v/2;
  const m2=n=>{const a=new Int32Array(n);for(let i=0;i<n;i++)a[i]=B[o+i]|B[o+n+i]<<8;o+=2*n;return a},m1=n=>{const a=new Uint8Array(n);let p=0;for(let i=0;i<n;i++){p=p+B[o+i]&255;a[i]=p}o+=n;return a};
  const I=m2(m.ni),ix=m.nv>65535?new Uint32Array(m.ni):new Uint16Array(m.ni);let hw=-1;for(let i=0;i<m.ni;i++){const v=hw+1-zz(I[i]);ix[i]=v;if(v>hw)hw=v}
  const pos=new Float32Array(m.nv*3),q=2**m.bit-1;for(let k=0;k<3;k++){const a=m2(m.nv),s=(m.hi[k]-m.lo[k])/q;let p=0;for(let i=0;i<m.nv;i++){p+=zz(a[i]);pos[i*3+k]=m.lo[k]+p*s}}
  const ox=m1(m.nv),oy=m1(m.nv),nor=new Int8Array(m.nv*4);
  for(let i=0;i<m.nv;i++){let x=(ox[i]<<24>>24)/127,y=(oy[i]<<24>>24)/127;const z=1-Math.abs(x)-Math.abs(y);if(z<0){const a=x;x=(1-Math.abs(y))*(a>=0?1:-1);y=(1-Math.abs(a))*(y>=0?1:-1)}const l=127/Math.hypot(x,y,z);nor[i*4]=x*l;nor[i*4+1]=y*l;nor[i*4+2]=z*l}
  const r={ten:m.ten,kh:m.kh,n:m.nv,ix,pos,nor,o1:m1(m.nv),o2:m1(m.nv)};
  if(m.id)r.id=m1(m.nv);if(m.uv){const a=m2(m.nv),b=m2(m.nv),[u0,v0,u1,v1]=m.uv;r.uv=new Float32Array(m.nv*2);let p=0,s=0;for(let i=0;i<m.nv;i++){p+=zz(a[i]);s+=zz(b[i]);r.uv[2*i]=u0+(u1-u0)*p/4095;r.uv[2*i+1]=v0+(v1-v0)*s/4095}}
  return r}
/* bóng khe nướng sẵn thành màu đỉnh: khe hẹp ngả lục sẫm chứ không đen */
function hinhHoc(L,manh=1){const g=new BufferGeometry();g.setIndex(new BufferAttribute(L.ix,1));g.setAttribute('position',new BufferAttribute(L.pos,3));g.setAttribute('normal',new BufferAttribute(L.nor,4,true));
  const c=new Uint8Array(L.n*4);for(let i=0;i<L.n;i++){const a=Math.pow(L.o1[i]/255,.85*manh)*tron(1,Math.pow(L.o2[i]/255,.7),.62*manh);c[i*4]=255*tron(.10,1,a);c[i*4+1]=255*tron(.15,1,a);c[i*4+2]=255*tron(.15,1,a);c[i*4+3]=255}
  g.setAttribute('color',new BufferAttribute(c,4,true));if(L.id)g.setAttribute('aId',new BufferAttribute(Float32Array.from(L.id),1));return g}

let KHO=null,DANG=null; // kho dùng chung
export function khoiDong(goc='',lay){if(lay)LAY=lay;return DANG??=(async()=>{
  const [da,xs,D,KH,DM]=await Promise.all([nhiPhan(goc+'da.bin'),nhiPhan(goc+'xuong.bin'),...['duong.json','khoanh.json','diem.json'].map(u=>LAY(goc+u).then(r=>r.json()))]);
  const R=new WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});R.setPixelRatio(1);R.outputColorSpace=SRGBColorSpace;R.toneMapping=NoToneMapping;R.autoClear=false;R.setClearColor(0,0);R.setScissorTest(true);
  KHO={R,goc,D,DM,env:phongDen(R)};dungDa(da[0],KH);dungXuong(xs[0]);dungNap(xs[1],xs[2]);dungTuy();return KHO})()}

/* phòng chụp: vài tấm tản sáng để men sứ có vệt sáng mềm */
function phongDen(R){const s=new Scene();const phong=new Mesh(new SphereGeometry(6,24,16),new MeshBasicMaterial({color:mau('#4d6663'),side:BackSide}));s.add(phong);
  const den=(x,y,z,w,h,m,k)=>{const t=new Mesh(new BoxGeometry(w,h,.05),new MeshBasicMaterial({color:mau(m).multiplyScalar(k)}));t.position.set(x,y,z);t.lookAt(0,0,0);s.add(t)};
  den(-3,3.2,3.2,2.6,3.4,'#fff6e8',7.5);den(0,5,.4,4.5,3,'#eaf6f2',3.4);den(4.2,.8,1.6,.9,4,'#d6efe8',3.2);den(3.2,2,-3.6,1.6,3.6,'#bfe3da',6);den(-4,-.5,-2.8,1.4,3,'#a9d3c9',2.6);den(0,-5,1.5,5,4,'#6a5a48',1.1);
  const p=new PMREMGenerator(R),t=p.fromScene(s,.035).texture;p.dispose();return t}
const vatLieu=(o={})=>new MeshPhysicalMaterial({roughness:.5,metalness:0,clearcoat:.38,clearcoatRoughness:.34,envMap:KHO.env,envMapIntensity:.72,vertexColors:true,...o});
function anhSang(s){const g=new Group();s.add(g);s.userData.den=g;const a=new DirectionalLight('#fff4e4',1.35);a.position.set(-2.2,2.6,3.2);const b=new DirectionalLight('#cdeee4',.55);b.position.set(3,1.2,-2.4);g.add(a,b);return s}

/* ---------- da: khoanh cảm giác vẽ bằng canvas rồi phủ lên thân ---------- */
const PW=340,PY=88,PH=1284; // mỗi mảng: nửa người, đơn vị hình khoanh da
function dungDa(L,KH){
  const uv=new Float32Array(L.n*2),sau=new Uint8Array(L.n),[a,b]=L.kh;for(let i=b[1];i<b[1]+b[2];i++)sau[L.ix[i]]=1;
  for(let i=0;i<L.n;i++){uv[2*i]=((sau[i]?1:0)+(L.uv[2*i]+324)/PW)/4;uv[2*i+1]=1-(L.uv[2*i+1]-PY)/PH}
  const g=hinhHoc(L);g.setAttribute('uv',new BufferAttribute(uv,2));
  const duong=(q,kin)=>{const p=new Path2D();for(let i=0;i<q.length;i+=2)i?p.lineTo(q[i],q[i+1]):p.moveTo(q[i],q[i+1]);if(kin)p.closePath();return p};
  KHO.da={g,L,poly:['F','B'].map(m=>KH[m].poly.map(([k,q])=>({k,p:duong(q,1)}))),net:['F','B'].map(m=>{const p=new Path2D();KH[m].net.forEach(q=>p.addPath(duong(q)));return p})}}
/* một bức tranh khoanh da: màu đích theo (khoanh, bên), tự chuyển mượt */
class Tranh{
  constructor(tl=1.15){this.cv=document.createElement('canvas');this.tl=tl;this.cv.width=Math.round(PW*4*tl);this.cv.height=Math.round(PH*tl);this.x=this.cv.getContext('2d');
    this.t=['R','L'].map((_,i)=>{const t=i?this.t0.clone():(this.t0=new CanvasTexture(this.cv));t.colorSpace=SRGBColorSpace;t.anisotropy=4;t.generateMipmaps=true;t.minFilter=LinearMipmapLinearFilter;t.offset.set(i*.5,0);return t});
    this.hien={};this.dich={};this.xong=false;for(const b of 'RL')for(const k of MUC){this.hien[b+k]=mau(MAU.su);this.dich[b+k]={c:mau(MAU.su),t:0}}}
  dat(f,tam,nhanh){const n=performance.now();for(const b of 'RL')MUC.forEach((k,i)=>{const c=f(k,b),d=this.dich[b+k],m=mau(c?MAU[c]||c:MAU.su);if(!d.c.equals(m)){d.c=m;d.t=nhanh||tam==null?0:n+Math.abs(i-tam)*9}});this.xong=false;if(nhanh)for(const q in this.hien)this.hien[q].copy(this.dich[q].c)}
  buoc(dt,n){if(this.xong)return false;let con=false;const k=1-Math.exp(-dt*13);for(const q in this.hien){const h=this.hien[q],d=this.dich[q];if(n<d.t){con=true;continue}const e=Math.abs(h.r-d.c.r)+Math.abs(h.g-d.c.g)+Math.abs(h.b-d.c.b);if(e<.004)h.copy(d.c);else{h.lerp(d.c,k);con=true}}
    this.ve();this.xong=!con;return con}
  ve(){const {x,tl}=this,P=KHO.da;x.setTransform(1,0,0,1,0,0);x.fillStyle=MAU.su;x.fillRect(0,0,this.cv.width,this.cv.height);
    ['R','L'].forEach((b,i)=>P.poly.forEach((ds,j)=>{x.save();x.beginPath();x.rect((i*2+j)*PW*tl,0,PW*tl,PH*tl);x.clip();x.setTransform(tl,0,0,tl,((i*2+j)*PW+324)*tl,-PY*tl);
      for(const {k,p} of ds){x.fillStyle=x.strokeStyle='#'+this.hien[b+k].getHexString();x.lineWidth=1.4;x.fill(p);x.stroke(p)}
      x.strokeStyle='rgba(255,251,241,.62)';x.lineWidth=1.9;x.lineJoin='round';x.stroke(P.net[j]);
      if(!j){x.fillStyle='rgba(120,60,40,.38)';x.beginPath();x.arc(-64,398,3.4,0,7);x.fill();x.fillStyle='rgba(90,50,35,.42)';x.beginPath();x.ellipse(0,577,2.2,4.6,0,0,7);x.fill()}
      x.restore()}));
    this.t0.needsUpdate=true}
  o(uv){ // toạ độ trên tranh -> khoanh
    const c=Math.floor(uv.x*4),j=c&1,b='RL'[c>>1],u=(uv.x*4-c)*PW-324,v=(1-uv.y)*PH+PY,x=this.x;x.save();x.setTransform(1,0,0,1,0,0);let r=null;for(const {k,p} of KHO.da.poly[j])if(x.isPointInPath(p,u,v))r=k;x.restore();return r&&{k:r,b}}}

/* ---------- cơ ---------- */
let CO=null;export const taiCo=()=>CO??=(async()=>{const [L]=await nhiPhan(KHO.goc+'co.bin'),N=await LAY(KHO.goc+'nhom.json').then(r=>r.json());KHO.co={g:hinhHoc(L,.92),L,N};return KHO.co})();
function vlTheoId(n,o={}){const m=vatLieu(o),u={uMau:{value:Array.from({length:n},()=>mau(MAU.su))}};m.userData.u=u;m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nattribute float aId;uniform vec3 uMau[${n}];`).replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb*=uMau[int(aId+.5)];')};m.customProgramCacheKey=()=>'id'+n;return m}

/* ---------- đường tâm ống sống ---------- */
const _v=new Vector3();
function tam(u,o=new Vector3()){const {c,L}=KHO.D,t=kep(u/L,0,1)*(c.length-1),i=Math.min(c.length-2,Math.floor(t)),f=t-i;const a=c[i],b=c[i+1];return o.set(XM,tron(a[0],b[0],f),tron(a[1],b[1],f))}
function tiep(u){u=kep(u,.005,KHO.D.L-.005);const a=tam(u-.004),b=tam(u+.004);return b.sub(a).normalize()}
const sauTai=u=>new Vector3().crossVectors(X_,tiep(u)).normalize(); // hướng ra sau, vuông góc ống sống
function uTheoY(y){const {c,L}=KHO.D;let a=0,b=c.length-1;while(b-a>1){const m=a+b>>1;c[m][0]>y?a=m:b=m}return kep(L*(a+(c[a][0]-y)/((c[a][0]-c[b][0])||1))/(c.length-1),0,L)}
export const uDoan=i=>{const s=KHO.D.seg,j=Math.max(0,Math.min(s.length-2,Math.floor(i)));return s[j]+(s[j+1]-s[j])*(i-j)};
const uDot=v=>KHO.D.than[v][2];

/* ---------- xương: một lưới, cắt bằng ngưỡng ---------- */
function dungXuong(L){const g=hinhHoc(L,1.05),s=new Float32Array(L.n);
  const p=new Vector3();for(let i=0;i<L.n;i++){p.fromArray(L.pos,i*3);const u=uTheoY(p.y);const c=tam(u),n=sauTai(u);s[i]=(p.y-c.y)*n.y+(p.z-c.z)*n.z}
  g.setAttribute('aSau',new BufferAttribute(s,1));const be=Array.from({length:25},()=>[9,-9]);for(let i=0;i<L.n;i++){const j=L.id[i];if(j<25&&Math.abs(L.pos[i*3]-XM)<.006){const z=L.pos[i*3+2],b=be[j];if(z<b[0])b[0]=z;if(z>b[1])b[1]=z}}KHO.xs={g,L,be}}
/* trượt đốt: đốt uTrI và mọi đốt ở trên dời theo uTrD, đĩa ở giữa xiên theo. uTrE=1 là trượt do eo: cung sau đốt trượt ở lại, hở một khe */
const TRUOT=()=>({uTrI:{value:-1},uTrE:{value:0},uTrD:{value:new Vector3()},uTrP:{value:new Vector3()},uTrN:{value:new Vector3(0,1,0)},uTrS:{value:new Vector3(0,0,-1)},uTrH:{value:.01}}),GTR='uniform float uTrI,uTrE,uTrH;uniform vec3 uTrD,uTrP,uTrN,uTrS;varying float vBo;';
const VTR=`vBo=0.;if(uTrI>=0.){float j=aId<31.5?aId:aId-32.,h=0.;if(j<uTrI-.5)h=1.;else if(j<uTrI+.5){if(aId>31.5)h=clamp(.5+dot(position-uTrP,uTrN)/uTrH,0.,1.);else{float q=dot(position-uTrP,uTrS);h=1.;if(uTrE>.5&&q>.0165)h=0.;if(uTrE>.5&&length(uTrD)>.0008)vBo=h;}}transformed+=uTrD*h;}`;
function vlXuong(){const m=vatLieu({roughness:.62,clearcoat:.16,envMapIntensity:.7});
  const u={uMau:{value:Array.from({length:64},(_,i)=>mau(i<32?MAU.xuong:MAU.dia))},uCatX:{value:1},uCatS:{value:1},uDay:{value:-9},...TRUOT()};m.userData.u=u;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aId,aSau;uniform vec3 uMau[64];varying float vSau,vX,vY;'+GTR).replace('#include <begin_vertex>','#include <begin_vertex>\n'+VTR).replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb*=uMau[int(aId+.5)];vSau=aSau;vX=position.x;vY=position.y;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uCatX,uCatS,uDay;varying float vSau,vX,vY,vBo;').replace('#include <clipping_planes_fragment>','if((vBo>.0005&&vBo<.9995)||vX>uCatX||vSau>uCatS||vY<uDay)discard;\n#include <clipping_planes_fragment>')};
  return m}
/* nắp mặt cắt tính sẵn: 0 xương đặc, 1 xương xốp, 2 vòng sợi, 3 nhân đĩa */
/* trục của từng đĩa trên mặt cắt giữa: điểm giữa bờ sau và hướng ra sau, để đặt nhân đĩa thoát ra cho khớp */
function trucDia(L){KHO.truc={};for(let d=0;d<24;d++){const P=[];for(let q=0;q<L.n;q++)if(d===23?L.id[q]<0:L.id[q]%48===25+d)P.push([L.pos[q*3+1],L.pos[q*3+2]]);if(P.length<6)continue;
    const m=[0,1].map(k=>P.reduce((a,p)=>a+p[k],0)/P.length);let yy=0,yz=0,zz=0;for(const p of P){const a=p[0]-m[0],b=p[1]-m[1];yy+=a*a;yz+=a*b;zz+=b*b}
    const g=.5*Math.atan2(2*yz,yy-zz);let v=[Math.cos(g),Math.sin(g)];if(v[1]>0)v=[-v[0],-v[1]];const h=P.map(p=>(p[0]-m[0])*v[0]+(p[1]-m[1])*v[1]),mx=Math.max(...h),S=P.filter((_,i)=>h[i]>mx*.72),c=[0,1].map(k=>(Math.min(...S.map(p=>p[k]))+Math.max(...S.map(p=>p[k])))/2),d0=(c[0]-m[0])*v[0]+(c[1]-m[1])*v[1],dai=mx-Math.min(...h);
    KHO.truc[DOT[d]]={p:[c[0]+v[0]*(mx-d0),c[1]+v[1]*(mx-d0)],v,dai}}}
function dungNap(...ds){KHO.dayNap=1e9;for(let q=0;q<ds[1].n;q++)KHO.dayNap=Math.min(KHO.dayNap,ds[1].pos[q*3+1]);ds[0].id=Int16Array.from(ds[0].id,(v,q)=>v%48===0&&v>0&&ds[0].pos[q*3+1]<1.2?v-1000:v);trucDia(ds[0]); // đĩa L5–S1 trùng mã với C1
  KHO.nap=ds.map((L,doc)=>{for(let q=0;q<L.n;q++)if(L.id[q]%48>=25||L.id[q]<0)L.pos[q*3+(doc?2:0)]+=doc?.0003:-.0003;const g=new BufferGeometry();g.setIndex(new BufferAttribute(L.ix,1));g.setAttribute('position',new BufferAttribute(L.pos,3));const i=new Float32Array(L.n),t=new Float32Array(L.n);for(let q=0;q<L.n;q++){const c=L.id[q]<0,k=L.id[q]%48;i[q]=c?55:k<25?k:k+7;t[q]=c?(L.id[q]+1000)/48-1:L.id[q]/48|0}g.setAttribute('aId',new BufferAttribute(i,1));g.setAttribute('aLoai',new BufferAttribute(t,1));return g})}
function vlNap(){const u={uSang:{value:new Float32Array(64)},uMo:{value:1},uThP:{value:new Vector3()},uThS:{value:new Vector3()},...TRUOT()},v=h=>{const c=mau(h);return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`};
  const m=new MeshBasicMaterial({side:DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});m.userData.u=u;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aId,aLoai;uniform float uSang[64];varying float vL,vSg;varying vec3 vG;'+GTR).replace('#include <begin_vertex>','#include <begin_vertex>\n'+VTR+'\nvL=aLoai;vSg=uSang[int(aId+.5)];vG=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying float vL,vSg;varying vec3 vG;uniform vec3 uThP,uThS;
float bam(vec3 p){return fract(sin(dot(floor(p),vec3(12.99,78.23,37.72)))*43758.5453);}
float xop(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(bam(i),bam(i+vec3(1,0,0)),f.x),mix(bam(i+vec3(0,1,0)),bam(i+vec3(1,1,0)),f.x),f.y),mix(mix(bam(i+vec3(0,0,1)),bam(i+vec3(1,0,1)),f.x),mix(bam(i+vec3(0,1,1)),bam(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
     .replace('#include <opaque_fragment>',`float n=xop(vG*1700.)*.55+xop(vG*760.)*.45;vec3 c=vL<.5?${v('#f0e3c4')}:vL<1.5?${v('#d9ba85')}*(.8+.36*n):vL<2.5?${v('#c9d8d3')}*(.96+.05*n):${v('#e4eeea')};
       c=mix(c,vL<1.5?mix(${v('#e59a78')},${v('#d4714f')},step(.5,vL)*(.35+.5*n)):${v('#efb7a0')},vSg*.86*step(dot(vG-uThP,uThS),0.));outgoingLight=c;\n#include <opaque_fragment>`.replace('\\n','\n'))};
  return m}

/* ---------- tủy và rễ ---------- */
const RONG=[5.6,5.9,6.4,6.8,6.7,6.2,5.6,5,4.5,4.3,4.2,4.2,4.2,4.2,4.2,4.3,4.4,4.6,4.8,5,5.1,5,4.8,4.4,3.8,3.1,2.4,1.5];
const rongTuy=i=>{const j=kep(Math.floor(i),0,26),t=kep(i-j,0,1);return (i<0?tron(5.6,6.6,kep(-i,0,1)):tron(RONG[j],RONG[j+1],t))/1000};
const mucTai=u=>{const s=KHO.D.seg;if(u<=s[0])return (u-s[0])/.02;for(let i=0;i<s.length-1;i++)if(u<s[i+1])return i+(u-s[i])/(s[i+1]-s[i]);return s.length-1+(u-s.at(-1))/.01};
function ong(P,ban,nv,canh){ // P: điểm, ban(i)->[a,b], nv(i)->khung [ngang, sau]
  const n=P.length,pos=new Float32Array(n*canh*3),nor=new Float32Array(n*canh*3),ix=[];
  for(let i=0;i<n;i++){const [a,b]=ban(i),[e1,e2]=nv(i);for(let j=0;j<canh;j++){const t=j/canh*2*Math.PI,c=Math.cos(t),s=Math.sin(t),o=(i*canh+j)*3;
    for(let k=0;k<3;k++){pos[o+k]=P[i].getComponent(k)+e1.getComponent(k)*c*a+e2.getComponent(k)*s*b;nor[o+k]=e1.getComponent(k)*c/a*Math.min(a,b)+e2.getComponent(k)*s/b*Math.min(a,b)}
    if(i<n-1){const p=i*canh+j,q=i*canh+(j+1)%canh;ix.push(p,q,p+canh,q,q+canh,p+canh)}}}
  return{pos,nor,ix}}
function duongRe(i,b){ // các điểm điều khiển của rễ i, bên b (+1 trái, -1 phải)
  const D=KHO.D,k=MUC[i],u0=D.seg[i],cung=k[0]==='S';const P=[];const them=(u,x,s,y=0,z=0)=>{const c=tam(u),n=sauTai(u);P.push(new Vector3(c.x+b*x,c.y+n.y*s+y,c.z+n.z*s+z))};
  const a0=rongTuy(i);them(u0,a0*.8,.0005);
  if(!cung){const [uf,hw]=D.lo[k];if(uf-u0<.02){them(tron(u0,uf,.6),tron(a0,hw,.55)+.001,-.0005);them(uf,hw+.0045,-.0045)}
    else{const N=Math.max(1,Math.round((uf-u0)/.03));for(let q=1;q<=N;q++){const u=tron(u0,uf-.008,q/N),t=q/N;them(u,tron(a0*.95,hw*.76,Math.pow(t,i>18?2.2:1.2)),(i>18?tron(.0012,.0016,t)+.0014*Math.sin(i*2.1):tron(.0006,-.002,t)))}them(uf,hw+.0055,-.0048)}
    const e=P.at(-1),c=k[0]==='C',d=k[0]==='D';
    if(c){P.push(new Vector3(e.x+b*.011,e.y-.006,e.z+.005),new Vector3(e.x+b*.024,e.y-.017,e.z+.008))}
    else if(d&&i<18)P.push(new Vector3(e.x+b*.012,e.y-.003,e.z-.006),new Vector3(e.x+b*.029,e.y-.009,e.z-.014));
    else P.push(new Vector3(e.x+b*.009,e.y-.014,e.z+.006),new Vector3(e.x+b*.019,e.y-.038,e.z+.013))}
  else{const j=i-24,uS=[uTheoY(.972),uTheoY(.953),uTheoY(.935),uTheoY(.918)][j],l=D.lc[Math.min(j,2)];const N=Math.max(2,Math.round((uS-u0)/.03));
    for(let q=1;q<=N;q++){const u=tron(u0,uS,q/N),t=q/N;them(u,tron(a0*.9,[.0072,.0052,.0034,.0018][j],t),.0012+.0009*j)}
    if(j<3){const p=new Vector3(XM+b*Math.abs(l[0]-XM),l[1],l[2]+.004);P.push(p,new Vector3(p.x+b*.008,p.y-.015,p.z+.012),new Vector3(p.x+b*.017,p.y-.034,p.z+.017))}
    else them(uTheoY(.893),.0014,.002)}
  return P}
function dungTuy(){const D=KHO.D;
  { // thân tủy
    const n=230,uc=D.seg.at(-1)+.013,U=Array.from({length:n},(_,i)=>i/(n-1)*uc),P=U.map(u=>tam(u)),M=U.map(mucTai);
    const g=ong(P,i=>{const t=kep((uc-U[i])/.03,0,1),a=rongTuy(M[i])*Math.sqrt(t);return[Math.max(a,2e-4),Math.max(a*.76,2e-4)]},i=>[X_,sauTai(U[i])],22);
    KHO.tuy=doNgoai(g,Float32Array.from({length:n*22},(_,i)=>M[i/22|0]),0)}
  { // rễ
    const all={pos:[],nor:[],ix:[],m:[],b:[],t:[]};let off=0;KHO.reCuoi=[];
    for(let i=0;i<MUC.length;i++)for(const b of [-1,1]){const dk=duongRe(i,b);const cv=new CatmullRomCurve3(dk,false,'centripetal'),_q=KHO.reCuoi.push({i,b,q:Array.from({length:12},(_,h)=>cv.getPoint(1-h*.045))}),n=i>18?46:26,P=cv.getPoints(n-1),F=cv.computeFrenetFrames(n-1,false);
      const uf=MUC[i][0]==='S'?.72:null,hach=P.map((p,j)=>j/(n-1));let jf=0,mx=1e9;const [ul,hw]=D.lo[MUC[i]]||[0,0];const cf=uf?null:tam(ul);if(cf)P.forEach((p,j)=>{const d=Math.abs(Math.abs(p.x-XM)-(hw+.0055))+Math.abs(p.y-cf.y);if(d<mx){mx=d;jf=j}});
      const to=i<7?1.25:i<19?.95:i<25?1.35:1.05;
      const g=ong(P,j=>{const t=hach[j],h=cf?Math.exp(-((j-jf)**2)/3.2):0,ngoai=cf&&j>jf?1.35:1;const r=to*(.95+.95*h)*(j>jf?ngoai:1)*(t>.9?1-.0*(t-.9):1)/1000;return[r,r]},j=>[F.normals[j],F.binormals[j]],7);
      all.pos.push(...g.pos);all.nor.push(...g.nor);g.ix.forEach(q=>all.ix.push(q+off));for(let j=0;j<P.length*7;j++){all.m.push(i);all.b.push(b);all.t.push((j/7|0)/(n-1))}off+=P.length*7}
    KHO.re=doNgoai({pos:Float32Array.from(all.pos),nor:Float32Array.from(all.nor),ix:all.ix},Float32Array.from(all.m),Float32Array.from(all.b),Float32Array.from(all.t))}
}
function doNgoai(g,m,b,t){const G=new BufferGeometry();G.setIndex(g.ix);G.setAttribute('position',new BufferAttribute(g.pos,3));G.setAttribute('normal',new BufferAttribute(g.nor,3));G.setAttribute('aMuc',new BufferAttribute(m,1));G.setAttribute('aBen',new BufferAttribute(b||new Float32Array(m.length),1));G.setAttribute('aT',new BufferAttribute(t||new Float32Array(m.length),1));
  const p=G.attributes.position,s=new Float32Array(p.count),q=new Vector3();for(let i=0;i<p.count;i++){q.fromBufferAttribute(p,i);const u=uTheoY(q.y),c=tam(u),n=sauTai(u);s[i]=(q.y-c.y)*n.y+(q.z-c.z)*n.z}G.setAttribute('aSau',new BufferAttribute(s,1));return G}
/* kiểu: 0 không gì, 1 cắt ngang từ mức trở xuống, 2 chỉ một rễ, 3 đuôi ngựa từ mức trở xuống */
function vlTuy(){const m=new MeshStandardMaterial({roughness:.45,envMap:KHO.env,envMapIntensity:.34,side:DoubleSide});
  const u={uEf:{value:0},uTrD:{value:new Vector3()},uTrY:{value:9},uMuc:{value:4},uKieu:{value:1},uDo:{value:1},uBen:{value:0},uThoi:{value:0},uNhip:{value:0},uCatN:{value:9},uEp:{value:[0,0,.01,0]},uEpN:{value:new Vector3(0,0,-1)},cTk:{value:mau(MAU.tk)},cTuy:{value:mau('#ffd9a4')},cMo:{value:mau('#9c9576')},cTon:{value:mau('#e0412d')}};m.userData.u=u;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aMuc,aBen,aT,aSau;uniform float uEp[4],uEf,uTrY;uniform vec3 uEpN,uTrD;varying float vMuc,vBen,vT,vXX;').replace('#include <begin_vertex>','#include <begin_vertex>\nvMuc=aMuc;vBen=aBen;vT=aT;vXX=position.x;float gx=exp(-pow((position.y-uEp[1])/uEp[2],2.))*smoothstep(.016,.007,abs(position.x-uEp[0])),ks=clamp(aSau/.0055,-1.,1.);transformed+=uEpN*gx*(uEp[3]*(1.-ks*.45)-uEf*(1.+ks*.45));transformed+=uTrD*smoothstep(uTrY-.013,uTrY+.013,position.y);');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uMuc,uKieu,uDo,uBen,uThoi,uNhip,uCatN;uniform vec3 cTk,cTuy,cMo,cTon;varying float vMuc,vBen,vT,vXX;float gSang;')
     .replace('#include <color_fragment>',`if(vXX>uCatN)discard;
       float re=step(.0001,abs(vBen));vec3 goc=mix(cTuy,cTk,re),c=goc;gSang=0.;float d=vMuc-uMuc;
       if(uKieu<.5){}
       else if(uKieu<1.5){float duoi=re>.5?step(-.5,d):smoothstep(-.5,-.05,d);c=mix(goc,cMo,duoi*uDo);float t=re>.5?(1.-smoothstep(.0,.5,abs(d)))*(1.-smoothstep(.0,.5,vT)):exp(-d*d/.42);c=mix(c,cTon,t*uDo);gSang=t*uDo;
         float n=fract(vMuc*.16-uThoi*.55);float nh=exp(-pow((n-.5)*7.,2.))*(1.-duoi)*uNhip;c+=vec3(.55,.45,.25)*nh*(re>.5?.35:1.);}
       else if(uKieu<2.5){float t=re*(1.-smoothstep(.4,.5,abs(d)))*(uBen==0.?1.:step(.5,vBen*uBen));c=mix(mix(goc,cMo,re*.3),cTon,t);gSang=t;}
       else{float t=re*smoothstep(-.5,-.4,d)*uDo;c=mix(goc,cTon,t*.92);gSang=t*.7;}
       diffuseColor.rgb=gl_FrontFacing?c:c*1.15+.08;`)
     .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*(.2+gSang*.5);')};
  return m}

export {KHO,XM,mau,kep,tron,em,tam,tiep,sauTai,uTheoY,uDot,vatLieu,vlTheoId,vlXuong,vlNap,vlTuy,anhSang,Tranh,Scene,PerspectiveCamera,Mesh,Group,Vector3,Vector2,Raycaster,Color,CO,SphereGeometry,MeshPhysicalMaterial,MeshStandardMaterial,BufferGeometry,BufferAttribute,DoubleSide,MeshBasicMaterial};
