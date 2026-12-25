# da: giảm lưới, pháp tuyến từ trường, tách trước/sau, gán toạ độ khoanh da
import sys;sys.path.insert(0,'/home/claude/work/kb')
from luoi import *;from ghep import *;import trimesh,time
from scipy import ndimage as nd
from skimage import measure
t0=time.time()
d=np.load('/home/claude/work/da_F.npz');F=d['F'].astype(np.float32);O=d['O'];H=float(d['H']);NH=int(d['NH'])
v,f,_,_=measure.marching_cubes(F[:,:NH,:],0,gradient_direction='descent');v=np.stack([O[0]+v[:,1]*H,O[1]+v[:,0]*H,O[2]+v[:,2]*H],1)
m=trimesh.Trimesh(v,f,process=False)
Gn0=nd.gaussian_filter(F,1.3)
def grad0(p):
    e=H;r=np.zeros_like(p)
    for k in range(3):
        a=np.zeros(3);a[k]=e;L=lambda q:nd.map_coordinates(Gn0,np.stack([(q[:,1]-O[1])/H,(q[:,0]-O[0])/H,(q[:,2]-O[2])/H]),order=1,mode='nearest');r[:,k]=L(p+a)-L(p-a)
    return -r/(np.linalg.norm(r,axis=1,keepdims=True)+1e-9)
g=giam2(v,f,grad0(v),1.0,w=.35,dich=11500)
# mép giữa phải nằm trên mặt phẳng XM
v2,f2=gon(v,g);bien=np.abs(v2[:,0]-XM)<.0012;v2[bien,0]=XM
print('da',len(f),'->',len(f2),len(v2),time.time()-t0)
def lay3(G,p,h=H):
    q=np.stack([(p[:,1]-O[1])/h,(p[:,0]-O[0])/h,(p[:,2]-O[2])/h]);return nd.map_coordinates(G,q,order=1,mode='nearest')
def grad(G,p):
    e=H;r=np.zeros_like(p)
    for k in range(3):
        a=np.zeros(3);a[k]=e;r[:,k]=lay3(G,p+a)-lay3(G,p-a)
    return -r/(np.linalg.norm(r,axis=1,keepdims=True)+1e-9)
n=grad0(v2);print('hướng pháp tuyến khớp mặt',(phap(v2,f2)*n).sum(1).mean())
# hàm phân trước/sau từ khối rất mịn
F3=nd.gaussian_filter(F[::3,::3,::3],2.6)
def grad3(p):
    e=.0045;r=np.zeros_like(p)
    for k in range(3):
        a=np.zeros(3);a[k]=e
        L=lambda q:nd.map_coordinates(F3,np.stack([(q[:,1]-O[1])/(3*H),(q[:,0]-O[0])/(3*H),(q[:,2]-O[2])/(3*H)]),order=1,mode='nearest')
        r[:,k]=L(p+a)-L(p-a)
    return -r/(np.linalg.norm(r,axis=1,keepdims=True)+1e-9)
s=grad3(v2)[:,2]
# đỉnh đầu, vai: mặt trên nghiêng về sau một chút để C2 phủ tới đỉnh đầu
s=s+np.where(v2[:,1]>1.66,-.25,0)
# cắt tam giác dọc đường s=0
def cat(v,n,s,f):
    v=[*v];n=[*n];s=[*s];moi={}
    def giua(a,b):
        k=(min(a,b),max(a,b))
        if k not in moi:
            t=s[a]/(s[a]-s[b]);moi[k]=len(v);v.append(v[a]+(v[b]-v[a])*t);q=n[a]+(n[b]-n[a])*t;n.append(q/np.linalg.norm(q));s.append(0.)
        return moi[k]
    tr=[];sa=[]
    for a,b,c in f:
        q=[a,b,c];p=[s[i]>=0 for i in q];k=sum(p)
        if k==3:tr.append(q)
        elif k==0:sa.append(q)
        else:
            i=p.index(True) if k==1 else p.index(False);a,b,c=q[i],q[(i+1)%3],q[(i+2)%3];x,y=giua(a,b),giua(a,c)
            A=[[a,x,y]];B=[[x,b,c],[x,c,y]]
            (tr if k==1 else sa).extend(A);(sa if k==1 else tr).extend(B)
    return np.array(v),np.array(n),np.array(tr),np.array(sa)
V2,N2,TR,SA=cat(v2,n,s,f2);print('trước',len(TR),'sau',len(SA))
# biến dạng thin-plate: lưới (mét) -> hình 2D (đơn vị SVG, nửa trái)
ta=np.arange(17,797.1,1.5);am,mm=np.array(MOC,float).T
# đường giữa: độ cao hình 2D -> độ cao lưới (núm vú D4, mũi ức D6, rốn D10, bẹn)
FY=lambda q:np.interp(q,[398,445,576,652,742],[1.279,1.243,1.038,.930,.795])
def diemluoi(t):
    """điểm viền lưới ứng với vị trí t trên viền 2D; riêng cạnh thân lấy độ cao theo đường giữa để dải ngực bụng nằm ngang"""
    Q=lay(vm,np.interp(t,am,mm)).copy();P=lay(va,t)
    # cạnh thân của lưới: x theo y
    e=vm[405:470];o=np.argsort(e[:,1]);xe=lambda y:np.interp(y,e[o,1],e[o,0],right=-.151)
    k=(t>=397.5)&(t<=452);w=np.clip((456-t[k])/14,0,1);y=FY(P[k,1]-6)*w+Q[k,1]*(1-w);Q[k]=np.stack([np.where(y>1.176,-.1505,xe(y)),y],1)
    # bờ trong cánh tay phía trên, chỗ cánh tay áp vào thân
    k=(t>388)&(t<397.5);w=(t[k]-388)/9.5;y=np.interp(w,[0,1],[1.128,FY(445-3)]);Q[k,1]=y;Q[k,0]=np.interp(y,[1.10,1.176,1.25],[-.176,-.154,-.152])
    return Q
def loitrong(t1,t2,m):
    """điểm bên trong chi: nội suy đều giữa hai bờ để khoanh da không bị dồn về một phía"""
    P1,P2,Q1,Q2=lay(va,t1),lay(va,t2),diemluoi(t1),diemluoi(t2);A=[];B=[]
    for q in(.2,.4,.6,.8):A.append(Q1+(Q2-Q1)*q);B.append(P1+(P2-P1)*q)
    return np.concatenate(A),np.concatenate(B)
def capchan():
    y=lay(va,np.arange(0,900.));ys=np.arange(790,1245,14.);k1=np.arange(480,613);k2=np.arange(655,797)
    t1=np.interp(ys,y[k1,1],k1);o=np.argsort(y[k2,1]);return t1,np.interp(ys,y[k2,1][o],k2[o])
def captay():
    q=np.linspace(0,1,18);return 112+q*(171-112),392-q*(392-333)
def tps(m,phan):
    P=lay(va,ta).copy();Q=diemluoi(ta)
    if m=='B':
        DF=doi('F',0);DB=doi('B',CX['B']-CX['F']);cap=[];dung=0
        for t,a,b in DB:
            g=[q for q in DF if q[1]==a and q[2]==b and abs(q[0]-t)<9 and q[0]>dung]
            if g and not(396<t<404) and not(640<t<760):cap.append((t,g[0][0]));dung=g[0][0]
        x=[17]+[c[0] for c in cap]+[797];y=[17]+[c[1] for c in cap]+[797];Q=diemluoi(np.interp(ta,x,y))
    k=((ta<=108)|(ta>=397.5)) if phan=='than' else ((ta>=52)&(ta<=397.6))
    P,Q=P[k].copy(),Q[k].copy();P[:,0]-=CX['F'];Q[:,0]-=XM
    L1,L2=loitrong(*(captay() if phan=='tay' else capchan()),m);L1=L1-[XM,0];L2=L2-[CX['F'],0]
    if phan=='tay':Q=np.r_[Q,L1];P=np.r_[P,L2];_,i=np.unique(np.round(Q,5),axis=0,return_index=True);return RBFInterpolator(Q[i],P[i],kernel='thin_plate_spline',smoothing=6e-7)
    TG={'F':[((-64,398),(-.106,1.279)),((0,398),(0,1.285)),((0,576),(0,1.038)),((0,445),(0,1.243)),((0,510),(0,FY(510))),((-52,1254),(-.052,.083))],'B':[((0,510),(0,FY(510)+.012)),((0,576),(0,1.05)),((0,398),(0,1.30))]}[m]
    Pi=np.array([a for a,_ in TG],float);Qi=np.array([b for _,b in TG],float)
    A=np.concatenate([Q,Qi,L1]);B=np.concatenate([P,Pi,L2]);w=np.abs(A[:,0])>1e-6
    A=np.concatenate([A,A[w]*[-1,1]]);B=np.concatenate([B,B[w]*[-1,1]])
    _,k=np.unique(np.round(A,5),axis=0,return_index=True);return RBFInterpolator(A[k],B[k],kernel='thin_plate_spline',smoothing=6e-7)
# ranh giới cánh tay và thân
em=vm[343:406];eo=np.argsort(em[:,1]);et=vm[405:470];ot=np.argsort(et[:,1])
def giua_(y):  # đường chia tay và thân theo độ cao
    xa=np.interp(y,em[eo,1],em[eo,0]);xb=np.interp(y,et[ot,1],et[ot,0]);g=(xa+xb)/2;g=np.where(y>1.176,-.1520,g);return np.where(y>1.25,np.interp(y,[1.25,1.31],[-.1520,-.1340]),g)
ss=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))
ra=[];VX=[];NX_=[];UVx=[];off=0
for m,T in(('F',TR),('B',SA)):
    rT,rA=tps(m,'than'),tps(m,'tay');c=V2[T].mean(1);tay=(c[:,0]<giua_(c[:,1]))&(c[:,1]<1.46)&(c[:,1]>.70)&(c[:,0]<-.12)
    for la_tay in(False,True):
        t=T[tay==la_tay];u,inv=np.unique(t,return_inverse=True);p=V2[u];q=p[:,:2]-[XM,0]
        a=rT(q);b=rA(q);y=p[:,1];w=ss((giua_(y)+.0225-p[:,0])/.045)[:,None];tron=a*(1-w)+b*w
        k=ss((1.30-y)/.05)[:,None];r=tron*(1-k)+(b if la_tay else a)*k
        r=np.where((y<.9)[:,None]&(not la_tay),a,r)
        # không để khoanh của tay lấn sang thân và ngược lại quanh hố nách
        w1=lay(va,np.arange(398,446.));w2=lay(va,np.arange(384,398.));w2=w2[np.argsort(w2[:,1])]
        if la_tay:
            q=(r[:,1]>449)&(r[:,1]<494)&(y<1.262);r[q,0]=np.minimum(r[q,0],np.interp(r[q,1],w2[:,1],w2[:,0])-CX['F']-2.5)
        else:
            q=(r[:,1]>449)&(r[:,1]<628)&(y<1.262);r[q,0]=np.maximum(r[q,0],np.interp(r[q,1],w1[:,1],w1[:,0])-CX['F']+3)
        VX.append(p);NX_.append(N2[u]);UVx.append(r);ra.append((m,inv.reshape(-1,3)+off));off+=len(u)
V2=np.concatenate(VX);N2=np.concatenate(NX_);uv=np.concatenate(UVx)
TR=np.concatenate([t for m,t in ra if m=='F']);SA=np.concatenate([t for m,t in ra if m=='B'])
UV={'F':uv,'B':uv}
uv[:,1]=np.clip(uv[:,1],96,1362);uv[:,0]=np.clip(uv[:,0],-322,14)
np.savez('/home/claude/work/da_nhe.npz',v=V2,n=N2,tr=TR,sa=SA,uF=UV['F'],uB=UV['B']);print(time.time()-t0)
