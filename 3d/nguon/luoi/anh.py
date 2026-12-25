# Dựng ảnh bìa cho trang Bệnh cảnh và biểu tượng app từ chính mô hình 3D
from playwright.sync_api import sync_playwright
import base64,sys
CHUNG='''
window.nen=(x,W,H,cx=.5,cy=.34)=>{const g=x.createRadialGradient(W*cx,H*cy,0,W*cx,H*cy,Math.max(W,H)*.95);g.addColorStop(0,'#2f716c');g.addColorStop(.42,'#1b5350');g.addColorStop(1,'#0b2d2c');x.fillStyle=g;x.fillRect(0,0,W,H)};
window.raAnh=(ve,W,H,q=.88,loai='image/webp')=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');ve(x,W,H);return c.toDataURL(loai,q)};
k.nhanXuong=()=>{};
/* chụp cột sống: dùng khung chỉ có xương, W x H */
window.xuong=async(o)=>{const cv=k.cv;cv.style.width=o.W/2+'px';cv.style.height=o.H/2+'px';k.chiXuong=true;k.w=0;k.kich();k.lop='xuong';k.kieuNhin=o.nhin;o.dat();k.xoayX=o.xoay||0;k.datNhin(true);k.b.u+=o.du||0;k.b.cao*=o.phong||1;k.xong();
  return raAnh((x,W,H)=>{nen(x,W,H,o.cx,o.cy);x.save();if(o.quay){x.translate(W/2,H/2);x.rotate(o.quay);x.scale(1.24,1.24);x.translate(-W/2,-H/2)}x.drawImage(cv,(o.dx||0)*W,(o.dy||0)*H,W,H);x.restore();o.them?.(x,W,H)},o.W,o.H,o.q,o.loai)};
/* chụp người bằng máy ảnh đặt tay */
window.nguoi=async(o)=>{const cv=k.cv;k.chiXuong=false;cv.style.width=o.W/2+'px';cv.style.height=o.H/2+'px';k.w=0;k.kich();o.dat();if(o.co)await k.datLop('co',true);else await k.datLop('da',true);k.xong();
  const R=k.R,c=k.cN,g=R.domElement;k.mDa.forEach(m=>m.visible=!o.co);k.mCo?.forEach(m=>m.visible=!!o.co);k.nguoi.rotation.y=0;const [tx,ty,tz]=o.tam,d=o.cao/2/Math.tan(c.fov*Math.PI/360),a=o.az,el=o.el||.05;c.position.set(tx+d*Math.sin(a)*Math.cos(el),ty+d*Math.sin(el),tz+d*Math.cos(a)*Math.cos(el));c.lookAt(tx,ty,tz);
  const den=k.sN.userData.den;den.rotation.y=a;[...k.mDa,...(k.mCo||[])].forEach(m=>m.material.envMapRotation.y=a);k.xoa();c.aspect=o.W/o.H;c.updateProjectionMatrix();R.setViewport(0,0,o.W,o.H);R.setScissor(0,0,o.W,o.H);R.render(k.sN,c);
  const r=raAnh((x,W,H)=>{nen(x,W,H,o.cx,o.cy);x.drawImage(g,0,g.height-H,W,H,(o.dx||0)*W,0,W,H)},o.W,o.H,o.q);den.rotation.y=0;return r};
const K2=s=>s.replace(/[!?]/,'');
window.co3=(ds)=>({coTen:(g,b)=>ds.includes(g)&&b==='R'?'mat':'',co:()=>''});
'''
W,H=792,600
CANH={
'hoichung':"nguoi({W:%d,H:%d,tam:[-.0006,1.245,.02],cao:.80,az:-.42,cx:.5,cy:.4,dat:()=>k.dat({che:'tuy',muc:3,kieu:'bs',da:(q,b)=>{const j=vt(q),i=vt('C5');return j<i?'':b==='R'?(j===i?'mat':'sau'):j>=i+2?'dn':''},co:()=>'',dot:[],diem:[]},true)})"%(W,H),
'soc':"xuong({W:%d,H:%d,nhin:'sau',phong:1.05,xoay:-.5,cx:.5,cy:.4,quay:-.2,dat:()=>k.dat({che:'tuy',muc:vt('D4'),kieu:'ht',da:()=>'',co:()=>'',dot:[],diem:[]},true)})"%(W,H),
'tuyco':"xuong({W:%d,H:%d,nhin:'doc',phong:.86,xoay:.04,cx:.45,cy:.4,dat:()=>k.dat({che:'tuy',muc:vt('C6'),kieu:'ht',nhe:1,da:()=>'',co:()=>'',dot:[],diem:[],khoi:{dia:'C5',o:'gi',co:1.3}},true)})"%(W,H),
're':"xuong({W:%d,H:%d,nhin:'sau',phong:.8,xoay:-.16,dx:.02,cx:.5,cy:.45,dat:()=>k.dat({che:'re',muc:vt('L5'),ben:'R',da:()=>'',co:()=>'',dot:[],diem:[],khoi:{dia:'L4',o:'be',co:1.15}},true)})"%(W,H),
'duoi':"xuong({W:%d,H:%d,nhin:'doc',phong:.92,xoay:.05,cx:.45,cy:.45,dat:()=>k.dat({che:'duoi',tang:3,muc:vt('L5'),da:()=>'',co:()=>'',dot:[],diem:[],khoi:{dia:'L4',o:'gi',co:1.55}},true)})"%(W,H),
'dongtac':"nguoi({W:%d,H:%d,co:1,tam:[-.045,.50,.01],cao:.47,az:-.3,cx:.5,cy:.45,dat:()=>k.dat({che:'khong',da:()=>'',...co3(['tudau']),dot:[],diem:[]},true)})"%(W,H),
}
N=1024
CANH['icon1']="xuong({W:%d,H:%d,nhin:'doc',phong:.52,xoay:-.05,cx:.42,cy:.36,loai:'image/png',dat:()=>k.dat({che:'tuy',muc:vt('C6'),kieu:'ht',da:()=>'',co:()=>'',dot:['C5'],diem:[]},true)})"%(N,N)
CANH['icon2']="xuong({W:%d,H:%d,nhin:'sau',phong:.5,xoay:-.12,cx:.5,cy:.4,loai:'image/png',dat:()=>k.dat({che:'tuy',muc:vt('C6'),kieu:'ht',da:()=>'',co:()=>'',dot:['C5'],diem:[]},true)})"%(N,N)
CANH['icon3']="xuong({W:%d,H:%d,nhin:'nguyen',phong:.55,xoay:.2,cx:.5,cy:.4,loai:'image/png',dat:()=>k.dat({che:'tuy',muc:vt('C6'),kieu:'ht',da:()=>'',co:()=>'',dot:['C5'],diem:[]},true)})"%(N,N)
ds=sys.argv[2:] or [k for k in CANH if not k.startswith('icon')]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1100,'height':1100},device_scale_factor=2)
    pg.on('pageerror',lambda e:print('LỖI',str(e)[:500]))
    pg.goto('http://localhost:8132/thu.html');pg.wait_for_function('window.san===true',timeout=60000)
    pg.evaluate("window.vt=s=>k.MUC_?.indexOf(s)??['C2','C3','C4','C5','C6','C7','C8','D1','D2','D3','D4','D5','D6','D7','D8','D9','D10','D11','D12','L1','L2','L3','L4','L5','S1','S2','S3','S4-5'].indexOf(s)")
    pg.evaluate(CHUNG)
    for n in ds:
        u=pg.evaluate('async()=>await '+CANH[n]);d=base64.b64decode(u.split(',')[1]);open(f'{sys.argv[1]}/{n}.webp','wb').write(d);print(n,len(d)//1024,'KB')
    b.close()
