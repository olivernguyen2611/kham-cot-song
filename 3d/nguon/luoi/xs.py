# cột sống: đốt, đĩa, xương cùng, bóng khe; đường tâm ống sống, tủy, lỗ liên hợp
import sys;sys.path.insert(0,'/home/claude/work/kb')
from xuong import *;from luoi import *;import pickle,json,trimesh
from scipy.interpolate import PchipInterpolator,CubicSpline
T=pickle.load(open('/home/claude/work/ong.pkl','rb'))
MUC=['C2','C3','C4','C5','C6','C7','C8']+['D%d'%i for i in range(1,13)]+['L%d'%i for i in range(1,6)]+['S1','S2','S3','S4-5']
DOT={'C2':'C1–C2','C3':'C2','C4':'C3','C5':'C4','C6':'C5','C7':'C6','C8':'C7','D1':'C7–D1','D2':'D1','D3':'D1','D4':'D2','D5':'D3','D6':'D4','D7':'D5','D8':'D6','D9':'D6–D7','D10':'D7','D11':'D8','D12':'D9','L1':'D10','L2':'D10','L3':'D11','L4':'D11','L5':'D12','S1':'D12','S2':'L1','S3':'L1','S4-5':'L1'}
V={k:lieu(FJ[k]) for k in TEN};D={k:lieu(DIA[k]) for k in DIA};CG=lieu(CUNG)
# tâm thân đốt trên lát cắt giữa
than={}
for k in TEN:
    m=trimesh.Trimesh(*V[k],process=False);s=m.section(plane_origin=[XM,0,0],plane_normal=[1,0,0]);best=None
    for q in s.discrete:
        z,y=q[:,2],q[:,1];A=.5*np.sum(z*np.roll(y,-1)-y*np.roll(z,-1));cx=np.sum((z+np.roll(z,-1))*(z*np.roll(y,-1)-y*np.roll(z,-1)))/(6*A);cy=np.sum((y+np.roll(y,-1))*(z*np.roll(y,-1)-y*np.roll(z,-1)))/(6*A)
        if cz_:= (cx>T[k]['tam'][2]):
            if best is None or abs(A)>best[0]:best=(abs(A),np.array([XM,cy,cx]),y.min(),y.max())
    than[k]=best
print({k:np.round(than[k][1][1:],3).tolist() for k in('C1','C2','C5','D6','L1','L5')})
# đường tâm ống sống từ lỗ chẩm tới S2
P=[np.array([XM,1.580,-.034])]+[T[k]['tam']*[0,1,1]+[XM,0,0] for k in TEN]
# trong xương cùng: đi sát mặt sau thân S1, S2 (lưới gốc đặc nên lấy theo đường giữa của lát cắt)
s=trimesh.Trimesh(*CG,process=False).section(plane_origin=[XM,0,0],plane_normal=[1,0,0]);q=max(s.discrete,key=len)
def sau(y):
    # hai biên theo z của lát cắt xương cùng ở độ cao y
    z=[];n=len(q)
    for i in range(n-1):
        a,b=q[i],q[i+1]
        if (a[1]-y)*(b[1]-y)<0:z.append(a[2]+(b[2]-a[2])*(y-a[1])/(b[1]-a[1]))
    return min(z),max(z)
for y,f in((.985,.42),(.965,.42),(.945,.45),(.925,.5),(.905,.5),(.885,.5)):
    a,b=sau(y);P.append(np.array([XM,y,a+(b-a)*f]))
P=np.array(P);L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];sp=CubicSpline(L,P,bc_type='natural')
u=np.linspace(0,L[-1],4000);C=sp(u)
def tai(y):return np.interp(-y,-C[:,1],u)
utim={k:tai(than[k][1][1]) for k in TEN};cao={k:abs(tai(than[k][3])-tai(than[k][2])) for k in TEN}
# vị trí đoạn tủy theo bảng DOT của app
nh={}
for k in MUC:nh.setdefault(DOT[k],[]).append(k)
seg={}
for d,ks in nh.items():
    ds=d.split('–');c=np.mean([utim[x] for x in ds]);h=np.mean([cao[x] for x in ds]) if len(ds)==1 else .010
    for i,k in enumerate(ks):seg[k]=c+((i+.5)/len(ks)-.5)*h*.95
us=np.array([seg[k] for k in MUC]);print('đơn điệu',np.all(np.diff(us)>0),np.round(np.diff(us)*1000,1))
assert np.all(np.diff(us)>0)
# lỗ liên hợp: đốt i và i+1
def cuong(k):return tai(T[k]['tam'][1])
lo_={}
for j,k in enumerate(MUC[:-1]):
    if k[0]=='S':continue
    if k[0]=='C':
        if k=='C8':a,b='C7','D1'
        else:a,b='C%d'%(int(k[1])-1),k
        f=.62
    else:
        i=TEN.index(k);a=k;b=TEN[i+1] if i+1<len(TEN) else None;f=.44
    ua=cuong(a);ub=cuong(b) if b else ua+.028;lo_[k]=(ua+(ub-ua)*f,T[a]['rong']/2000)
print({k:round(v[0]*1000) for k,v in lo_.items()})
# lỗ cùng: tìm lỗ trên hình chiếu trước sau
import cv2
v,f=CG;px=.0003;ang=np.radians(-28);R=np.array([[1,0,0],[0,np.cos(ang),-np.sin(ang)],[0,np.sin(ang),np.cos(ang)]]);w=v@R.T
mn=w[:,:2].min(0)-.003;S_=np.ceil((w[:,:2].max(0)-mn+.003)/px).astype(int);im=np.zeros((S_[1],S_[0]),np.uint8)
for t in np.round((w[:,:2]-mn)/px*16).astype(np.int32)[f]:cv2.fillConvexPoly(im,t,255,shift=4)
n,l,st,ce=cv2.connectedComponentsWithStats((im==0).astype(np.uint8),connectivity=4);lc=[]
for i in range(1,n):
    if i!=l[0,0] and st[i,4]*px*px*1e6>4:
        c=ce[i]*px+mn;d=np.hypot(*(w[:,:2]-c).T);zc=np.median(w[d<.009][:,2]);p=np.array([c[0],c[1],zc])@R;lc.append((round(st[i,4]*px*px*1e6),p))
lc=sorted([x for x in lc if x[1][0]>0],key=lambda x:-x[1][1]);print('lỗ cùng (bên trái)',[(a,np.round(p,3).tolist()) for a,p in lc])
pickle.dump(dict(C=C,u=u,us=us,lo=lo_,lc=[p for a,p in lc],than=than,utim=utim,cao=cao),open('/home/claude/work/duong.pkl','wb'))
