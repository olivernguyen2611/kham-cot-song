from co1 import *
from luoi import *
import time
t0=time.time()
ds=phan();P_=[]
SC=(1351.4-108)/1.7194
def ngc(yo): # độ cao hình cũ -> mét
    yv=np.interp(yo,[430,445,576,716],[430,449,600,740]);return (1351.4-yv)/SC
MB=[ngc(q) for q in(498,534,556,590,650)]
for t,i,v,f in ds:
    if t=='external oblique':
        tr=[None]+MB;du=MB+[None]
        for k,(a,b) in enumerate(zip(du,tr)):
            q=catY(v,f,a,b)
            if len(q[1]):P_.append((TT['b%d'%(7+k)],*q))
    else:P_.append((i,v,f))
P_.append((0,*DAU))
# tách cân ngực thắt lưng khỏi cơ lưng rộng bằng một đường chéo
m=trimesh.Trimesh(*LUNG,process=False);A0=np.array([-.004,1.20,0]);B0=np.array([-.084,1.008,0]);dd=B0-A0;nn=np.array([-dd[1],dd[0],0]);nn/=np.linalg.norm(nn)
if nn[0]>0:nn=-nn
for s,i in((nn,TT['lungrong']),(-nn,0)):
    q=trimesh.intersections.slice_mesh_plane(m,s,A0);P_.append((i,np.asarray(q.vertices),np.asarray(q.faces)))
# cảnh đầy đủ hai bên để bắn tia
allv=[];allf=[];off=0;moc=[]
for i,v,f in P_:allv.append(v);allf.append(f+off);moc.append((off,len(allf[-1])));off+=len(v)
V=np.concatenate(allv);Fz=np.concatenate(allf);W=V.copy();W[:,0]=2*XM-W[:,0]
C=Canh([(V,Fz),(W,Fz[:,::-1])]);print('tam giác',len(Fz),time.time()-t0)
e=lo(C,V,Fz,m=40);print('còn thấy',(e>.02).mean(),time.time()-t0)
# gộp theo nhóm, giữ tam giác thấy được
ds=[];q=0
LOI={0:.00075};ket=[]
for (i,v,f),(o,n) in zip(P_,moc):
    k=e[q:q+n]>.02;q+=n;f=f[k]
    if len(f)<6:continue
    v,f=han(v,f,2e-6);nv=phap(v,f)
    r=(v.max(0)-v.min(0)).max();loi=(.0016 if r>.12 else .0011 if r>.05 else .0008) if i==0 else (.0007 if r>.12 else .0006 if r>.05 else .00045)
    if i==0 and v[:,1].min()>1.4:loi=.0006
    g=giam(v,f,loi);
    if len(g)<4:continue
    a,b,c=gon(v,g,nv);ds.append((i,a,b,c))
print('tam giác sau giảm',sum(len(d[2]) for d in ds),'đỉnh',sum(len(d[1]) for d in ds))
import collections
dem=collections.Counter()
for d in ds:dem[NHOM[d[0]][0]]+=len(d[2])
print(dem.most_common())
off=0;VV=[];FF=[];NN=[];II=[]
for i,v,f,n in ds:VV.append(v);FF.append(f+off);NN.append(n);II.append(np.full(len(v),i));off+=len(v)
VV,FF,NN,II=map(np.concatenate,(VV,FF,NN,II))
O1=ao(C,VV,NN,m=160,far=.06,ho=8e-4);O2=ao(C,VV,NN,m=96,far=.4,ho=8e-4);print('bóng',O1.mean(),O2.mean(),time.time()-t0)
np.savez('/home/claude/work/co_nhe.npz',v=VV,f=FF,n=NN,i=II,o1=O1,o2=O2)
