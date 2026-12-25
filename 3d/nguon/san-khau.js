/* Sân khấu: người nhìn trước, cột sống ở giữa, người nhìn sau. Vẽ ra một <canvas> 2D. */
import {khoiDong,taiCo,KHO,XM,MUC,DOT,MAU,mau,kep,tron,em,tam,sauTai,uTheoY,uDot,uDoan,vatLieu,vlTheoId,vlXuong,vlNap,vlTuy,anhSang,Tranh,Scene,PerspectiveCamera,Mesh,Group,Vector3,Vector2,Raycaster,SphereGeometry,MeshPhysicalMaterial,MeshBasicMaterial,BufferGeometry,BufferAttribute,DoubleSide} from './ba-chieu.js';
export {khoiDong,MUC};
const GON=matchMedia('(prefers-reduced-motion:reduce)');
const CHU='Commissioner,BeVN,sans-serif';
const VUNG=i=>i<7?0:i<19?1:i<24?2:3;
const RONGDOC=[.086,.092,.104,.106],RONGSAU=[.07,.078,.104,.118],CAO=[.1,.142,.176,.17];
const i5=k=>k[0]==='L';
/* mặt cắt dọc của nhân đĩa thoát ra: cổ hẹp trong đĩa, đầu phình trong ống sống, hơi trễ xuống. z ra sau, y lên trên, đơn vị theo bán kính */
function matThoat(phinh,mauv){const B=[[-1.15,.27],[-.6,.27],[-.18,.3],[0,.44],[.17,.8],[.93,.72],[1,.04],[1.05,-.64],[.36,-1],[.02,-.62],[-.16,-.4],[-.6,-.27],[-1.15,-.27]],P=[];
  for(let i=0;i<4;i++){const [a,b,c,d]=B.slice(i*3,i*3+4);for(let j=0;j<12;j++){const t=j/12,u=1-t;P.push([0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]))}}
  const n=P.length,c=[.12,-.03],pos=[0,c[1],c[0]],ix=[];P.forEach(([z,y],i)=>{const l=Math.hypot(z-c[0],y-c[1])||1;pos.push(0,y+(y-c[1])/l*phinh,z+(z-c[0])/l*phinh);ix.push(0,i+1,(i+1)%n+1)});
  const g=new BufferGeometry();g.setIndex(ix);g.setAttribute('position',new BufferAttribute(new Float32Array(pos),3));return new Mesh(g,new MeshBasicMaterial({color:mau(mauv),side:DoubleSide}))}
const v3=new Vector3(),v3b=new Vector3();

const trucTruot=k=>KHO.truc[k];
function matVang(){const n=40,pos=[0,0,0],ix=[];for(let i=0;i<=n;i++){const t=i/n*2*Math.PI,s=Math.sin(t);pos.push(0,Math.cos(t),s>0?s**1.15:s*.3)}for(let i=1;i<=n;i++)ix.push(0,i,i+1);const g=new BufferGeometry();g.setIndex(ix);g.setAttribute('position',new BufferAttribute(new Float32Array(pos),3));return new Mesh(g,new MeshBasicMaterial({color:mau('#e0ad4c'),side:DoubleSide}))}
export class SanKhau{
  constructor(cv,o={}){Object.assign(this,{cv,x:cv.getContext('2d'),khiDoi:null,lop:'da',lopT:0,kieuNhin:null,w:0,h:0,dangChay:false,hien:true,nhan:true,dia:true,giua:true},o);
    this.R=KHO.R;this.tranh=new Tranh(o.tl||(Math.min(devicePixelRatio||1,3)>2?1.2:1.05));
    // người
    const s=this.sN=anhSang(new Scene()),g=this.nguoi=new Group();s.add(g);this.mDa=[];
    ['R','L'].forEach((b,i)=>{const m=new Mesh(KHO.da.g,vatLieu({map:this.tranh.t[i]}));if(i){m.scale.x=-1;m.position.x=2*XM}m.userData.b=b;g.add(m);this.mDa.push(m)});
    // cột sống
    const t=this.sX=anhSang(new Scene());this.vX=vlXuong();this.vN=vlNap();this.nap=KHO.nap.map(g=>new Mesh(g,this.vN));t.add(...this.nap);this.vT=vlTuy();this.vR=vlTuy();t.add(new Mesh(KHO.xs.g,this.vX),new Mesh(KHO.tuy,this.vT),new Mesh(KHO.re,this.vR));this.mX=t.children.find(m=>m.geometry===KHO.xs.g);
    this.khoi=new Mesh(new SphereGeometry(1,28,20),new MeshPhysicalMaterial({color:mau('#a8d3e4'),roughness:.5,clearcoat:.25,envMap:KHO.env,envMapIntensity:.8}));this.khoi.visible=false;this.khoiCat=new Group();const v1=matThoat(.085,'#5b8796'),v2=matThoat(0,'#a6cbd8');v2.position.x=.0001;this.khoiCat.add(v1,v2);this.khoiCat.visible=false;this.vangCat=matVang();this.vangCat.visible=false;t.add(this.khoi,this.khoiCat,this.vangCat);
    this.cN=new PerspectiveCamera(9,1,.5,40);this.cX=new PerspectiveCamera(12,1,.05,9);this.tia=new Raycaster();
    this.a={u:uDoan(4),az:1.28,cao:.17,rong:0,catX:.2,catS:.2,e:0,xoay:0,tron:0,nhip:0,do:1,khoi:0,truot:0,hep:0,...(o.a||{})};this.b={...this.a};this.muc=4;this.thoi=0;this.nhipHet=0;
    if('IntersectionObserver'in window)new IntersectionObserver(e=>{this.hien=e.at(-1).isIntersecting;if(this.hien)this.goi()},{rootMargin:'80px'}).observe(cv);
    new ResizeObserver(()=>this.kich()).observe(cv);this.kich()}
  kich(){const w=this.cv.clientWidth,h=this.cv.clientHeight;if(!w||!h)return;const d=Math.min(devicePixelRatio||1,w>700?2:2.5);if(w===this.w&&h===this.h&&d===this.d)return;Object.assign(this,{w,h,d});this.cv.width=Math.round(w*d);this.cv.height=Math.round(h*d);
    const p=this.R.domElement,W=Math.max(p.width,this.cv.width),H=Math.max(p.height,this.cv.height);if(W!==p.width||H!==p.height)this.R.setSize(W,H,false);this.datNhin();this.goi()}
  /* ---- nhận trạng thái ----
     t={che:'tuy'|'re'|'duoi'|'tim', muc, tang, kieu, da:(k,b)=>tên màu, co:(rễ[],b)=>tên màu, diem:[k,b,nhãn], khoi:{dia:'L4',o:'be'|'lo'|'gi',co:0..1}} */
  dat(t,nhanh){const cu=this.t;this.t=t;nhanh=nhanh||GON.matches;this.muc=t.muc??this.muc;
    this.tranh.dat(t.da,cu?t.muc??null:null,nhanh);this.datCo(nhanh);
    const u=this.vT.userData.u,r=this.vR.userData.u,kieu={tuy:1,re:2,duoi:3}[t.che]??0;
    u.uKieu.value=kieu===1?1:0;r.uKieu.value=kieu;r.uBen.value=t.che==='re'?(t.ben==='L'?1:-1):0;this.b.do=t.do??(t.kieu==='sa'||t.nhe?.55:1);this.b.truot=t.truot?.p||0;this.b.hep=t.hep||0;
    if(!cu||cu.muc!==t.muc||cu.che!==t.che||cu.kieu!==t.kieu)this.nhipHet=performance.now()+(GON.matches?0:4200);
    const s=this.vN.userData.u.uSang.value;s.fill(0);(t.dot||[]).forEach(k=>s[DOT.indexOf(k)]=1);(t.dia||[]).forEach(k=>s[32+DOT.indexOf(k)]=.6);
    {const U=this.vN.userData.u;if(t.chiThan){const w=uDot(t.toi),S=sauTai(w);U.uThP.value.copy(tam(w));U.uThS.value.copy(S)}else U.uThS.value.set(0,0,0)}
    const c=this.vX.userData.u.uMau.value;for(let i=0;i<64;i++)c[i].set(i<32?MAU.xuong:MAU.dia).lerp(mau('#d98a6a'),s[i]*(t.chiThan?.3:.55));
    this.datNhin(nhanh);this.goi()}
  datCo(nhanh){if(!KHO.co||!this.mCo||!this.t)return;['R','L'].forEach((b,i)=>{const u=this.mCo[i].material.userData.u.uMau.value;this.coDich??=[[],[]];KHO.co.N.forEach(([k,r],j)=>{const c=this.t.coTen?this.t.coTen(k,b):r&&this.t.co?this.t.co(r.split(' '),b):'';this.coDich[i][j]=mau(c?MAU[c]||c:j?'#ead9cd':MAU.su);if(nhanh)u[j].copy(this.coDich[i][j])})})}
  async datLop(l,nhanh){this.lop=l;this.tren=l==='xuong'?this.nutTren??46:0; // hàng nút hướng nhìn nằm trên cùng khi xem xương
    if(l==='co'){await taiCo();if(!this.mCo){this.mCo=['R','L'].map((b,i)=>{const m=new Mesh(KHO.co.g,vlTheoId(64,{roughness:.55,clearcoat:.28}));if(i){m.scale.x=-1;m.position.x=2*XM}m.userData.b=b;m.visible=false;this.nguoi.add(m);return m});this.datCo(true)}}
    if(l!=='xuong')this.b.tron=l==='co'?1:0;this.b.e=l==='xuong'?1:0;if(nhanh||GON.matches){this.a.tron=this.b.tron;this.a.e=this.b.e}this.datNhin();this.goi()}
  xoayCot(g){this.xoayX=kep(g,-1.25,1.25);this.datNhin();this.goi()}
  nhin(k){this.kieuNhin=k;this.xoayX=0;this.datNhin();this.goi()}
  datNhin(nhanh){const t=this.t;if(!t||!this.w)return;const b=this.b,i=this.muc,k=MUC[i];let kn=this.kieuNhin||(t.che==='re'||t.che==='duoi'?'sau':'doc');this.knHien=kn;
    let u=uDoan(i),vg=VUNG(i);
    if(t.toi){u=uDot(t.toi);vg=t.toi[0]==='C'?0:t.toi[0]==='D'?1:2;if(t.toi==='L5')u=uTheoY(.985)}
    else if(t.che==='khong'){u=this._u0??uDoan(9);vg=1}
    else if(t.che==='re'){u=k[0]==='S'?uTheoY(k==='S1'?.968:.95):KHO.D.lo[k][0]-(i>18?.004:.001)}
    else if(t.che==='duoi'){u=(uDot('L'+(t.tang+1))+(t.tang===4?uTheoY(.975):uDot('L'+(t.tang+2))))/2;vg=2}
    else{const d=KHO.D.than,y=tam(u).y;vg=y>d.C7[0]-.01?0:y>d.D12[0]?1:2}
    const e=this.chiXuong?1:b.e,[W,H]=this.oGiua(e),ty=H/W,can=(kn==='sau'?RONGSAU:RONGDOC)[vg]*(kn==='nguyen'?1.12:1);b.cao=e>.5?Math.max(can*ty*1.04,CAO[vg]):Math.max(can*ty,.075);b.cao*=t.phong||1;b.u=u;
    b.az=(kn==='doc'?1.24:kn==='sau'?Math.PI+(t.che==='re'?(t.ben==='L'?-.3:.3):.14):2.35)+(this.xoayX||0);b.catX=kn==='doc'?XM:.2;b.catS=kn==='sau'?-.0012:.2;
    if(t.khoi){const {dia,o,co=1}=t.khoi;this.khoi.visible=true;b.khoi=co;this.khoiO=[dia,o,t.ben==='L'?-1:1]}else{b.khoi=0}
    if(nhanh)Object.assign(this.a,b)}
  /* ---- bố cục: [x,y,w,h] theo px ---- */
  boCuc(e=this.a.e){const {w,h}=this,g=em(kep(e));if(this.chiXuong)return{X:[0,0,w,h],P:null,C:null};if(!this.giua){const c=w/2;return{T:[tron(0,-c,g),0,c,h],S:[tron(c,w,g),0,c,h],X:null,P:null}}
    const bw=Math.round(Math.min(w*.362,(h-8-(this.t?.ne||0))*.402+(this.t?.ne?0:w*.02))),nb=Math.min(bw,Math.round(h*.43)),cw=Math.min(w-2*nb,Math.max(w-2*bw,h*.42)),x0=(w-cw)/2,r=this.dia?Math.min(cw*.27,h*.088,20+h*.03):0,cl=this.cl=Math.min(1.35,Math.max(1,h/520)),cap=this.nhan?36*cl:0,xh=h-(r?r*2+24:6)-cap;
    return{T:[tron(x0-nb,-nb*1.2,g),0,nb,h],S:[tron(x0+cw,w+nb*.2,g),0,nb,h],X:[tron(x0,0,g),tron(2,this.tren||0,g),tron(cw,w,g),tron(xh,h-(this.tren||0),g)],P:r?[w/2,h-r-18+g*(r*2+40),r]:null,C:cap?[w/2,xh+20*cl,1-g]:null}}
  oGiua(e){const b=this.boCuc(e>.5?1:0);return b.X?[b.X[2],b.X[3]]:[100,200]}
  /* ---- vòng vẽ ---- */
  goi(){if(this.dangChay)return;this.dangChay=true;this.truoc=performance.now();requestAnimationFrame(n=>this.khung(n))}
  khung(n){const dt=Math.min(.05,Math.max(.001,(n-this.truoc)/1000));this.truoc=n;let con=this.tranh.buoc(dt,n);const a=this.a,b=this.b;
    for(const q in b){const e=b[q]-a[q];if(Math.abs(e)<(q==='u'?2e-5:q==='cao'?1e-4:q==='catX'||q==='catS'?5e-5:6e-4))a[q]=b[q];else{a[q]+=e*(1-Math.exp(-dt*(q==='e'||q==='tron'?9:q==='catX'||q==='catS'?7:12)));con=true}}
    if(!this.keo&&Math.abs(a.xoay)>.002&&!this.giuXoay){a.xoay*=Math.exp(-dt*5);b.xoay=a.xoay;con=true}
    if(this.mCo)for(const i of [0,1]){const u=this.mCo[i].material.userData.u.uMau.value,d=this.coDich?.[i]||[];d.forEach((c,j)=>{const h=u[j],e=Math.abs(h.r-c.r)+Math.abs(h.g-c.g)+Math.abs(h.b-c.b);if(e<.004)h.copy(c);else{h.lerp(c,1-Math.exp(-dt*12));con=true}})}
    const nh=n<this.nhipHet;b.nhip=nh?1:0;if(nh||a.nhip>.01){this.thoi+=dt;con=true}
    this.ve();if(con&&this.hien)requestAnimationFrame(m=>this.khung(m));else this.dangChay=false}
  /* vẽ ngay một khung hình, dùng khi chụp ảnh */
  xong(){Object.assign(this.a,this.b);this._m=this.muc;this.nhipHet=0;this.a.nhip=this.b.nhip=0;this.tranh.dat((k,b)=>this.tranh.dich[b+k].c,null,true);this.tranh.buoc(0,1e12);this.datCo(true);this.ve()}
  o(r,cam,sc){const R=this.R,d=this.d,[x,y,w,h]=r;const X=Math.round(x*d),Y=Math.round((this.h-y-h)*d),W=Math.round(w*d),H=Math.round(h*d);if(X+W<=0||X>=this.cv.width||W<2||H<2)return;R.setViewport(X,Y,W,H);const sx=Math.max(0,X),ex=Math.min(this.cv.width,X+W);R.setScissor(sx,Y,ex-sx,H);cam.aspect=W/H;cam.updateProjectionMatrix();R.render(sc,cam)}
  xoa(){const R=this.R;R.setViewport(0,0,this.cv.width,this.cv.height);R.setScissor(0,0,this.cv.width,this.cv.height);R.clear()}
  chep(al=1){const x=this.x,g=this.R.domElement;x.globalAlpha=al;x.drawImage(g,0,g.height-this.cv.height,this.cv.width,this.cv.height,0,0,this.cv.width,this.cv.height);x.globalAlpha=1}
  dungNguoi(sau){const a=this.a,c=this.cN,r=this.boCuc(0).T||[0,0,1,2],cao=Math.max(1.75,.685*r[3]/r[2]),ng=.075,d=cao/2/Math.tan(c.fov*Math.PI/360),y=cao/2-.006;this.nguoi.rotation.y=(sau?Math.PI:0)+a.xoay;c.position.set(0,y+d*Math.sin(ng),d*Math.cos(ng));c.lookAt(0,y,0);c.updateMatrixWorld()}
  veNguoi(B){for(const sau of [0,1]){this.dungNguoi(sau);this.o(sau?B.S:B.T,this.cN,this.sN)}}
  dungXuong(){const a=this.a,c=this.cX,t=tam(a.u);const kd=this.knHien==='doc';a.z0=kd?this.giuaDoc(t.y):t.z;const m=v3.set(t.x,t.y,a.z0);const d=a.cao/2/Math.tan(c.fov*Math.PI/360),el=.05;
      c.position.set(m.x+d*Math.sin(a.az)*Math.cos(el),m.y+d*Math.sin(el),m.z+d*Math.cos(a.az)*Math.cos(el));c.near=Math.max(.02,d-.35);c.far=d+.4;c.lookAt(m);c.updateMatrixWorld();this.sX.userData.den.rotation.y=a.az;for(const v of [this.vX,this.vT,this.vR,this.khoi.material])v.envMapRotation.y=a.az;
      const x=this.vX.userData.u;x.uCatX.value=a.catX;this.nap[0].visible=a.catX<XM+4e-4;this.nap[1].visible=a.catS<-.0008;x.uCatS.value=a.catS;x.uDay.value=a.catS<-.0008?KHO.dayNap+.0006:-9;for(const v of [this.vT,this.vR]){const u=v.userData.u;u.uMuc.value=this.t.che==='duoi'?MUC.indexOf(this.t.tang===4?'S1':'L'+(this.t.tang+2)):this.mucMuot();u.uThoi.value=this.thoi;u.uNhip.value=a.nhip;u.uDo.value=a.do}
      this.vR.userData.u.uCatN.value=this.knHien==='doc'?XM+.0125:9;
      let ep=0;if(this.khoiO){const [dia,o,bn]=this.khoiO,i=DOT.indexOf(dia),u=(uDot(dia)+(i<23?uDot(DOT[i+1]):uTheoY(.972)))/2,p=tam(u),s=sauTai(u),q=KHO.D.ong[dia],L=dia[0]==='L',x=o==='gi'?0:o==='be'?q[0]*.62:q[0]+(o==='ngoai'?(L?.021:.013):L?.009:.006),k=a.khoi,gi=o==='gi',doc=kd&&gi;
        // nhân đĩa thoát ra: bầu dẹt nằm theo mặt đĩa, nửa trước lẫn vào đĩa; khi cắt dọc thì chỉ thấy mặt cắt của nó
        const rz=(L?.0062:.0046)*(gi?1.12:1)*k,ry=(L?.0046:.0033)*(gi?1.1:1)*k,lui=q[1]*(o==='lo'?1.15:o==='ngoai'?1.75:1)+rz*.28;this.khoi.visible=k>.02&&!doc;this.khoiCat.visible=k>.02&&doc;const goc=Math.atan2(-s.y,s.z);this.khoi.position.set(p.x-x*bn,p.y-s.y*lui,p.z-s.z*lui);this.khoi.rotation.x=goc;this.khoi.scale.set((L?.0074:.0056)*(gi?1.4:1)*k,ry,rz);if(doc){const R=(L?.0078:.0052)*Math.min(1.35,k),c=KHO.truc[dia];this.khoiCat.position.set(XM+.0003,...(c?c.p:[p.y-s.y*q[1],p.z-s.z*q[1]]));this.khoiCat.rotation.x=c?Math.atan2(-c.v[0],c.v[1]):goc;this.khoiCat.scale.set(1,R*.86,R)}
        if(gi){ep=Math.max(0,(L?.0078:.0052)*Math.min(1.35,k)*.98-(q[1]-(L?.0044:.0047)))*.92;const e=this.vT.userData.u;const c=KHO.truc[dia],y0=c?c.p[0]+c.v[0]*(L?.0078:.0052)*Math.min(1.35,k)*.6:p.y;e.uEp.value[0]=p.x;e.uEp.value[1]=y0;e.uEp.value[2]=L?.0125:.0095;e.uEpN.value.copy(s);this.vR.userData.u.uEpN.value.copy(s);for(let j=0;j<3;j++)this.vR.userData.u.uEp.value[j]=e.uEp.value[j]}}
      this.vT.userData.u.uEp.value[3]=this.vR.userData.u.uEp.value[3]=ep;
      { // dây chằng vàng dày đẩy từ phía sau
        const h=a.hep,k=this.khoiO?.[0]||'L4',i=DOT.indexOf(k),q=KHO.D.ong[k],u=(uDot(k)+(i<23?uDot(DOT[i+1]):uTheoY(.972)))/2,p=tam(u),s=sauTai(u),R=.0016+.0072*h;this.vangCat.visible=h>.01&&kd;this.vangCat.position.set(XM+.0002,p.y+s.y*(q[1]+.0016),p.z+s.z*(q[1]+.0016));this.vangCat.rotation.x=Math.atan2(s.y,-s.z);this.vangCat.scale.set(1,.0098,R);const ef=Math.max(0,R-.0024)*.62*(h>.01?1:0);for(const v of [this.vT,this.vR])v.userData.u.uEf.value=ef}
      { // trượt đốt
        const T=this.t.truot,p=a.truot,U=[this.vX,this.vN,this.vT,this.vR].map(v=>v.userData.u);if(!T||p<.0005)for(const u of U){if(u.uTrI)u.uTrI.value=-1;u.uTrD.value.set(0,0,0);if(u.uTrY)u.uTrY.value=9}
        else{const c=trucTruot(T.tren),D=v3.set(0,-c.v[0],-c.v[1]).multiplyScalar(p*c.dai);if(p>1)D.y-=(p-1)*.035;for(const u of U){u.uTrD.value.copy(D);if(u.uTrI){u.uTrI.value=DOT.indexOf(T.tren);u.uTrE.value=T.eo?1:0;u.uTrP.value.set(XM,c.p[0],c.p[1]);u.uTrS.value.set(0,c.v[0],c.v[1]);u.uTrN.value.set(0,-c.v[1],c.v[0]);u.uTrH.value=.011}else u.uTrY.value=c.p[0]}}}}
  giuaDoc(y){ // giữa mặt trước thân đốt và đầu mỏm gai, trung bình có trọng số các đốt quanh đó
    const D=KHO.D.than;let s=0,w=0;DOT.forEach((k,i)=>{const e=Math.exp(-(((D[k][0]-y)/.034)**2)),b=KHO.xs.be[i];s+=e*(b[0]+b[1])/2;w+=e});return s/w}
  mucMuot(){ // mức số thực suy từ vị trí đang trôi, để màu trên tủy đi cùng khung nhìn
    const t=this.t;if(t.che==='re')return this.muc;this._m??=this.muc;if(t.che==='khong'||t.che==='duoi')return this.muc;const e=this.muc-this._m;this._m=Math.abs(e)<.01?this.muc:this._m+e*.22;if(this._m!==this.muc)this.nhipHet=Math.max(this.nhipHet,performance.now()+60);return this._m}
  ve(){const t=this.t;if(!t||!this.w)return;const {x,d,a}=this,B=this.boCuc();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,this.cv.width,this.cv.height);
    // người
    if(a.e<.985&&!this.chiXuong){const m=this.mCo?a.tron:0;const lan=l=>{this.mDa.forEach(q=>q.visible=!l);this.mCo?.forEach(q=>q.visible=!!l);this.xoa();this.veNguoi(B)};
      x.setTransform(d,0,0,d,0,0);this.bongChan(B);x.setTransform(1,0,0,1,0,0);
      if(m<.999){lan(0);this.chep(1)}if(m>.001){lan(1);if(m<.999){this.chep(m)}else this.chep(1)}}
    // cột sống
    if(B.X){this.xoa();this.dungXuong();this.o(B.X,this.cX,this.sX);const g=this.R.domElement,[X,Y,W,H]=B.X.map(q=>Math.round(q*d));
      const p=this.phu??=document.createElement('canvas');if(p.width!==W||p.height!==H){p.width=W;p.height=H}const q=p.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,W,H);q.drawImage(g,X,g.height-this.cv.height+Y,W,H,0,0,W,H);
      const mo=this.chiXuong?.05:tron(.17,.07,em(kep(a.e)));q.globalCompositeOperation='destination-out';const l=q.createLinearGradient(0,0,0,H);l.addColorStop(0,'#000');l.addColorStop(mo,'#0000');l.addColorStop(1-mo,'#0000');l.addColorStop(1,'#000');q.fillStyle=l;q.fillRect(0,0,W,H);const g2=this.chiXuong?1:em(kep(a.e));if(g2<.9){const l2=q.createLinearGradient(0,0,W,0);l2.addColorStop(0,'rgba(0,0,0,'+(1-g2)+')');l2.addColorStop(.07,'#0000');l2.addColorStop(.86,'#0000');l2.addColorStop(1,'rgba(0,0,0,'+(1-g2)+')');q.fillStyle=l2;q.fillRect(0,0,W,H)}x.drawImage(p,X,Y)}
    x.setTransform(d,0,0,d,0,0);this.veNhan(B);this.khiVe?.(B)}
  bongChan(B){const x=this.x;for(const [X,Y,W,H] of [B.T,B.S]){const cx=X+W/2,cy=H-H*.012,r=H*.17;const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba(2,20,20,.55)');g.addColorStop(.55,'rgba(2,20,20,.22)');g.addColorStop(1,'rgba(2,20,20,0)');x.save();x.translate(0,cy);x.scale(1,.13);x.translate(0,-cy);x.fillStyle=g;x.fillRect(cx-r,cy-r,2*r,2*r);x.restore()}}
  chieu(p,cam,r,o={}){const q=v3b.copy(p).project(cam);o.x=r[0]+(q.x+1)/2*r[2];o.y=r[1]+(1-q.y)/2*r[3];return o}
  veNhan(B){const {x,a,t}=this,g=this.chiXuong?1:em(kep(a.e));
    if(B.X)this.nhanXuong(B,g);
    if(B.C&&g<.9&&t.phuDe){x.globalAlpha=1-g;x.textAlign='center';x.fillStyle='#f6f1e4';x.font=`600 ${15.5*this.cl}px ${CHU}`;x.fillText(t.phuDe[0],B.C[0],B.C[1]-2);x.fillStyle='rgba(226,238,232,.78)';x.font=`400 ${11.5*this.cl}px BeVN,"Be Vietnam Pro",sans-serif`;x.fillText(t.phuDe[1],B.C[0],B.C[1]+14*this.cl);x.globalAlpha=1}
    if(B.P&&g<.98)this.veDay(B.P,1-g);
    // bên phải, bên trái người bệnh, đặt hai bên đầu; mờ đi khi đang xoay
    if(B.T&&g<.6&&!this.chiXuong){const mo=(1-g/.6)*kep(1-Math.abs(a.xoay)*2.2);if(mo>.02){x.font=`500 ${kep(B.T[2]*.083,9.5,13)}px BeVN,sans-serif`;x.textAlign='center';x.fillStyle='rgba(226,238,232,.86)';x.globalAlpha=mo;for(const sau of [0,1]){this.dungNguoi(sau);const r=sau?B.S:B.T;for(const q of [-1,1]){const o=this.chieu(v3.set(q*.185,1.565,0),this.cN,r);x.fillText((q<0)!==!!sau?'Phải':'Trái',o.x,o.y)}}x.globalAlpha=1}}
    // điểm thử
    if(g<.6&&!this.chiXuong&&t.diem&&this.lop==='da')for(const [k,b,nh] of t.diem){const m=KHO.DM[k];if(!m)continue;const s=b==='L'?-1:1,p=new Vector3(XM+(m[1]-XM)*s,m[2],m[3]),n=new Vector3(m[4]*s,m[5],m[6]);
      for(const sau of [0,1]){this.dungNguoi(sau);const e=this.nguoi;e.updateMatrixWorld();const q=n.clone().applyEuler(e.rotation);if((m[0]==='B')!==!!sau&&q.z<.35)continue;if(q.z<.05)continue;const w=p.clone().applyMatrix4(e.matrixWorld),r=sau?B.S:B.T,o=this.chieu(w,this.cN,r),phai=o.x>r[0]+r[2]/2;
        x.lineWidth=2;x.strokeStyle='#0c2b2b';x.fillStyle='#fffdf6';x.beginPath();x.arc(o.x,o.y,4.2,0,7);x.fill();x.stroke();
        if(nh){const hx=phai?1:-1;let lx=o.x+hx*9,ly=o.y+5;x.font=`700 15px ${CHU}`;const wd=x.measureText(nh).width;if(lx+hx*wd>this.w-3||lx+hx*wd<3){lx=o.x-hx*2;ly=o.y-10;x.textAlign=hx>0?'right':'left'}else x.textAlign=phai?'left':'right';x.lineJoin='round';x.lineWidth=4;x.strokeStyle='rgba(10,44,43,.92)';x.strokeText(nh,lx,ly);x.fillStyle='#fffdf6';x.fillText(nh,lx,ly)}break}}}
  /* tên đốt in lên mặt cắt, thang đoạn tủy bên phải khi phóng to */
  nhanXuong(B,g){const {x,a,t}=this,r=B.X,D=KHO.D,tl=r[3]/a.cao,doc=this.knHien==='doc',sau=this.knHien==='sau';x.save();x.beginPath();x.rect(...r);x.clip();x.textAlign='center';x.textBaseline='middle';const mep=v=>kep(Math.min(v-r[1],r[1]+r[3]-v)/(r[3]*tron(.16,.08,g)));
    if(doc||sau)for(const k of DOT){const [y,z]=D.than[k];const p=doc?new Vector3(XM,y,z):tam(uDot(k)).add(new Vector3(0,0,.006));if(t.truot&&DOT.indexOf(k)<=DOT.indexOf(t.truot.tren))p.add(this.vX.userData.u.uTrD.value);else if(t.truot?.vach&&DOT.indexOf(k)===DOT.indexOf(t.truot.tren)+1)p.y-=.0125;const o=this.chieu(p,this.cX,r),c=sau&&g<.5&&r[2]<170?9.5:kep(tl*D.than[k][3]*.5,8.5,15);if(o.y<r[1]-10||o.y>r[1]+r[3]+10||tl*D.than[k][3]<13||k==='C1'&&doc)continue;if(sau){const w=D.ong[k],q=tam(w[2]);this.chieu(new Vector3(q.x+w[0]+(i5(k)?.0066:k[0]==='C'?.0058:.0045),q.y,q.z),this.cX,r,o)}
      const sg=(t.dot||[]).includes(k);x.globalAlpha=mep(o.y)*(sg?1:.72);x.font=`${sg?700:500} ${c}px ${CHU}`;x.fillStyle=sg?'#7c1a12':'#4b3a1c';if(sau&&!sg&&(g<.5&&r[2]<170||/^(D([2-9]|1\d)|L[123])$/.test(k))){x.lineWidth=g<.5?2.5:3.5;x.lineJoin='round';x.strokeStyle='rgba(12,48,47,.85)';x.fillStyle='#f6f1e4';x.strokeText(k,o.x,o.y+.5)}x.fillText(k,o.x,o.y+.5)}
    if(doc&&t.truot?.vach){const c=trucTruot(t.truot.tren),w=.0075,o1={},o2={};x.lineWidth=1.8;x.font=`600 11.5px ${CHU}`;for(const f of [0,.25,.5,.75,1]){const Y=c.p[0]-c.v[0]*c.dai*f-c.v[1]*-.0052*0,Z=c.p[1]-c.v[1]*c.dai*f,ny=c.v[1],nz=-c.v[0];this.chieu(v3.set(XM,Y+ny*.0075,Z+nz*.0075),this.cX,r,o1);this.chieu(v3.set(XM,Y+ny*(.0075+w),Z+nz*(.0075+w)),this.cX,r,o2);x.globalAlpha=1;x.lineWidth=1.8;x.strokeStyle=f&&a.truot>=f-.002?'#c22a18':'rgba(75,45,20,.8)';x.beginPath();x.moveTo(o1.x,o1.y);x.lineTo(o2.x,o2.y);x.stroke();if(f){x.fillStyle='#4b2a12';x.lineWidth=3;x.lineJoin='round';x.strokeStyle='rgba(243,232,206,.82)';x.strokeText(f*100,o2.x+(o2.x-o1.x)*.55,o2.y+(o2.y-o1.y)*.55+1);x.fillText(f*100,o2.x+(o2.x-o1.x)*.55,o2.y+(o2.y-o1.y)*.55+1)}}}
    if(sau&&g>.4&&KHO.reCuoi)this.nhanRe(r,(g-.4)/.6,mep);
    if(doc&&g>.3&&t.che!=='duoi'){ // thang đoạn tủy
      const X=r[0]+r[2]-34;x.textAlign='left';MUC.forEach((k,i)=>{const p=tam(uDoan(i)),o=this.chieu(p,this.cX,r),on=i===this.muc;if(o.y<r[1]+8||o.y>r[1]+r[3]-8)return;x.globalAlpha=g*mep(o.y)*(on?1:.6);x.strokeStyle=on?'#ff9c84':'rgba(230,240,234,.5)';x.lineWidth=on?1.6:1;x.beginPath();x.moveTo(o.x+(on?9:tl*.0075),o.y);x.lineTo(X-6,o.y);x.stroke();x.font=`${on?700:500} ${on?17:12}px ${CHU}`;x.fillStyle=on?'#ffb4a0':'#e8efe9';x.fillText(k.replace('S4-5','S4–5'),X,o.y+.5)})}
    x.restore();x.globalAlpha=1;x.textBaseline='alphabetic'}
  /* tên rễ khi phóng to nhìn từ sau. Rễ thắt lưng khuất sau xương nên kẻ một nét ra ngoài */
  nhanRe(r,al,mep){const {x,t}=this,D=KHO.D,o={},ve=(k,X,Y,on,xuong)=>{x.globalAlpha=al*mep(Y);x.font=`${on?700:500} ${on?16:12.5}px ${CHU}`;if(xuong){x.lineWidth=4;x.lineJoin='round';x.strokeStyle='rgba(240,228,200,.9)';x.strokeText(k,X,Y);x.fillStyle='#8c1d12'}else{x.lineWidth=4;x.lineJoin='round';x.strokeStyle='rgba(12,48,47,.92)';x.strokeText(k,X,Y);x.fillStyle=on?'#ffb4a0':'#ece4cd'}x.fillText(k,X,Y)};
    for(const {i,b,q} of KHO.reCuoi){const k=MUC[i],on=t.che==='re'?i===this.muc&&(t.ben==='L'?b===1:b===-1):t.che==='duoi'&&i>=this.muc;
      if(k[0]==='S'){if(on&&t.che==='re'&&i<27){const l=D.lc[i-24];this.chieu(v3.set(XM+b*Math.abs(l[0]-XM),l[1],l[2]),this.cX,r,o);x.textAlign='center';ve(k,o.x,o.y+18,1,1)}continue}
      if(k[0]==='L'||k==='D12'){const [u,hw]=D.lo[k],c=tam(u);this.chieu(v3.set(c.x+b*(hw+.007),c.y-.003,c.z),this.cX,r,o);const x0=o.x,y0=o.y;this.chieu(v3.set(c.x+b*.058,c.y-.004,c.z),this.cX,r,o);if(o.y<r[1]+14||o.y>r[1]+r[3]-12)continue;x.globalAlpha=al*mep(o.y)*.7;x.strokeStyle=on?'#ff9c84':'rgba(236,228,205,.5)';x.lineWidth=on?1.6:1;x.beginPath();x.moveTo(x0,y0);x.lineTo(o.x-(o.x>x0?4:-4),o.y);x.stroke();x.textAlign=o.x>x0?'left':'right';ve(k,o.x,o.y+.5,on);continue}
      for(const p of q){this.chieu(p,this.cX,r,o);if(o.x>r[0]+26&&o.x<r[0]+r[2]-26&&o.y>r[1]+12&&o.y<r[1]+r[3]-20){x.textAlign='center';ve(k,o.x,o.y+(on?18:15),on);break}}}
    x.textAlign='center'}
  /* đáy chậu nhìn từ dưới lên, trái phải theo hình người nhìn sau */
  veDay([cx,cy,r],al){const {x,tranh:T}=this;x.save();x.globalAlpha=al;x.beginPath();x.arc(cx,cy,r+2.5,0,7);x.fillStyle='rgba(4,26,26,.35)';x.fill();[['S2',1],['S3',.72],['S4-5',.4]].forEach(([k,f])=>{['L','R'].forEach((b,i)=>{x.beginPath();x.moveTo(cx,cy-r*f);x.arc(cx,cy,r*f,-Math.PI/2,Math.PI/2,i===0);x.closePath();x.fillStyle='#'+T.hien[b+k].getHexString();x.fill()});x.beginPath();x.arc(cx,cy,r*f,0,7);x.strokeStyle='rgba(255,251,241,.75)';x.lineWidth=1;x.stroke()});
    x.beginPath();x.moveTo(cx,cy-r);x.lineTo(cx,cy+r);x.strokeStyle='rgba(255,251,241,.5)';x.stroke();const g=x.createRadialGradient(cx-r*.35,cy-r*.45,r*.1,cx,cy,r*1.05);g.addColorStop(0,'rgba(255,255,255,.28)');g.addColorStop(.6,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(6,34,34,.34)');x.beginPath();x.arc(cx,cy,r,0,7);x.fillStyle=g;x.fill();x.beginPath();x.arc(cx,cy,2,0,7);x.fillStyle='rgba(60,20,16,.65)';x.fill();
    x.fillStyle='rgba(226,238,232,.78)';x.font='400 10.5px BeVN,"Be Vietnam Pro",sans-serif';x.textAlign='center';x.fillText('Đáy chậu',cx,cy+r+13);x.font='500 10px BeVN,"Be Vietnam Pro",sans-serif';x.textAlign='right';x.fillText('Trái',cx-r*.8,cy-r*.78);x.textAlign='left';x.fillText('Phải',cx+r*.8,cy-r*.78);x.restore()}
  /* ---- chạm ---- */
  cham(px,py){const B=this.boCuc();if(B.P){const [cx,cy,r]=B.P,q=Math.hypot(px-cx,py-cy)/r;if(q<1.12)return{loai:'da',k:q<.42?'S4-5':q<.74?'S3':'S2',b:px<cx?'L':'R'}}
    const trong=r=>r&&px>=r[0]&&px<r[0]+r[2]&&py>=r[1]&&py<r[1]+r[3],nd=r=>new Vector2((px-r[0])/r[2]*2-1,1-(py-r[1])/r[3]*2);
    if(this.a.e<.5&&!this.chiXuong)for(const sau of [0,1]){const r=sau?B.S:B.T;if(!trong(r))continue;this.dungNguoi(sau);this.nguoi.updateMatrixWorld();this.cN.aspect=r[2]/r[3];this.cN.updateProjectionMatrix();this.tia.setFromCamera(nd(r),this.cN);const co=this.lop==='co'&&this.mCo;const h=this.tia.intersectObjects(this.mDa.map(m=>(m.visible=true,m)),false)[0];if(!h)return null;if(co){const c=this.tia.intersectObjects(this.mCo,false)[0];if(c){const j=KHO.co.L.id[c.face.a];return{loai:'co',ten:KHO.co.N[j][0],re:KHO.co.N[j][1],b:c.object.userData.b,sau}}}
      const uv=h.uv.clone();uv.x+=h.object.userData.b==='L'?.5:0;const k=this.tranh.o(uv);return k&&{loai:'da',...k,sau}}
    if(trong(B.X)){const r=B.X;this.dungXuong();this.cX.aspect=r[2]/r[3];this.cX.updateProjectionMatrix();this.tia.setFromCamera(nd(r),this.cX);const hs=this.tia.intersectObject(this.mX,false);const s=KHO.xs.g.attributes.aSau;const h=hs.find(q=>q.point.x<=this.a.catX+1e-4&&s.getX(q.face.a)<=this.a.catS+.002);const j=h?KHO.xs.L.id[h.face.a]:-1;return{loai:'xuong',dot:j>=0&&j<24?DOT[j]:null}}
    return null}
}

/* ---------- cận cảnh một cơ trên thân, dùng trong thẻ khám ---------- */
const GOC={nhidau:.25,canhtay:.25,duoicotay:Math.PI-.75,tamdau:Math.PI-.35,gapsau:.5,ngonut:.15,chau:.2,tudau:.15,chaytruoc:-.25,duoicai:-.35,bungchan:Math.PI,delta:-.9,mongnho:Math.PI+.75,duisautrong:Math.PI};
export class CanCo{
  constructor(cv){this.cv=cv;this.x=cv.getContext('2d');this.R=KHO.R}
  async dat(ds){await taiCo();const L=KHO.co.L,N=KHO.co.N,ix=ds.map(k=>N.findIndex(n=>n[0]===k));
    if(!this.s){this.s=anhSang(new Scene());this.g=new Group();this.m=['R','L'].map((b,i)=>{const m=new Mesh(KHO.co.g,vlTheoId(64,{roughness:.55,clearcoat:.28}));if(i){m.scale.x=-1;m.position.x=2*XM}this.g.add(m);return m});this.s.add(this.g);this.c=new PerspectiveCamera(16,1,.05,12)}
    this.m.forEach((m,i)=>m.material.userData.u.uMau.value.forEach((c,j)=>c.set(!i&&ix.includes(j)?MAU.mat:j?'#ead9cd':MAU.su)));
    const lo=[9,9,9],hi=[-9,-9,-9];for(let i=0;i<L.n;i++)if(ix.includes(L.id[i]))for(let k=0;k<3;k++){const v=L.pos[i*3+k];if(v<lo[k])lo[k]=v;if(v>hi[k])hi[k]=v}
    this.t=new Vector3((lo[0]+hi[0])/2,(lo[1]+hi[1])/2,(lo[2]+hi[2])/2);this.co=Math.max(hi[1]-lo[1],(hi[0]-lo[0])*1.1,.16);this.az=GOC[ds[0]]??0;this.ve()}
  ve(xoay=0){const cv=this.cv,w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio||1,2.5);if(!w||!this.t)return;cv.width=Math.round(w*d);cv.height=Math.round(h*d);const R=this.R,p=R.domElement,W=Math.max(p.width,cv.width),H=Math.max(p.height,cv.height);if(W!==p.width||H!==p.height)R.setSize(W,H,false);
    const a=this.az+xoay,k=this.co*1.42*Math.max(1,h/w*.8)/2/Math.tan(8*Math.PI/180),c=this.c;c.position.set(this.t.x+k*Math.sin(a),this.t.y+k*.1,this.t.z+k*Math.cos(a));c.lookAt(this.t);c.aspect=w/h;c.updateProjectionMatrix();this.s.userData.den.rotation.y=a;this.m.forEach(m=>m.material.envMapRotation.y=a);
    R.setViewport(0,0,cv.width,cv.height);R.setScissor(0,0,cv.width,cv.height);R.clear();R.render(this.s,c);this.x.drawImage(p,0,p.height-cv.height,cv.width,cv.height,0,0,cv.width,cv.height)}
}
