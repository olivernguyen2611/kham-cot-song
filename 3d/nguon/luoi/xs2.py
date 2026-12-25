import sys;sys.path.insert(0,'/home/claude/work/kb')
from xuong import *;from luoi import *;import pickle,time,trimesh
t0=time.time();M=[]  # (id, v, f)
for i,k in enumerate(TEN):M.append((i,*lieu(FJ[k])))
M.append((24,*lieu(CUNG)))
for k in DIA:  # đĩa đệm: bao lồi, lưới gốc hở nên không cắt được
    v,f=lieu(DIA[k]);h=trimesh.Trimesh(v,f,process=False).convex_hull;h=h.subdivide().subdivide() if len(h.faces)<60 else h;c=h.vertices.mean(0);M.append((32+TEN.index(k),np.asarray((h.vertices-c)*[.985,.94,.985]+c),np.asarray(h.faces)))
C=Canh([(v,f) for i,v,f in M]);ra=[]
for i,v,f in M:
    n=phap(v,f);v=v.copy()
    # làm mịn nhẹ pháp tuyến cho bớt gãy bóng
    if i<=24:g=giam2(v,f,n,1.0,w=.55,dich=1500 if i<24 else 2600)
    else:g=giam2(v,f,n,1.0,w=.5,dich=230)
    a,b,c=gon(v,g,n);ra.append((i,a,b,c))
off=0;VV=[];FF=[];NN=[];II=[]
for i,v,f,n in ra:VV.append(v);FF.append(f+off);NN.append(n);II.append(np.full(len(v),i));off+=len(v)
VV,FF,NN,II=map(np.concatenate,(VV,FF,NN,II))
o1=ao(C,VV,NN,m=200,far=.012,ho=3e-4,mu=.7);o2=ao(C,VV,NN,m=200,far=.06,ho=3e-4,mu=.6)
print('cột sống',len(FF),len(VV),'bóng',o1.mean().round(2),o2.mean().round(2),round(time.time()-t0))
np.savez('/home/claude/work/xs_nhe.npz',v=VV,f=FF,n=NN,i=II,o1=o1,o2=o2)
