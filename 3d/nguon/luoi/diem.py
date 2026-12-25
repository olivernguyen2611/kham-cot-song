# điểm thử cảm giác trên lưới da 3D
import sys;sys.path.insert(0,'/home/claude/work/kb')
import json
from ghep import *;from nhom import NHOM;from luoi import *
d=np.load('/home/claude/work/da_nhe.npz');v,n=d['v'],d['n'];o={};F=np.r_[d['tr'],d['sa']];C=Canh([(v,F)])
for k,(m,x,y) in THAN['diem'].items():
    uv=d['uF'];f=d['tr'] if m=='F' else d['sa'];ct=v[f].mean(1)
    if k in('C6','C7','C8','D1','C5'):f=f[(ct[:,0]<-.15)&(ct[:,1]<1.2)]
    elif k[0]=='D' and k!='D2':f=f[ct[:,0]>-.15]
    p=np.array([x-CX[m],y]);p[0]=-abs(p[0]);a,b,c=uv[f[:,0]],uv[f[:,1]],uv[f[:,2]]
    D=(b[:,0]-a[:,0])*(c[:,1]-a[:,1])-(c[:,0]-a[:,0])*(b[:,1]-a[:,1]);D=np.where(abs(D)<1e-9,1e-9,D)
    w1=((p[0]-a[:,0])*(c[:,1]-a[:,1])-(c[:,0]-a[:,0])*(p[1]-a[:,1]))/D;w2=((b[:,0]-a[:,0])*(p[1]-a[:,1])-(p[0]-a[:,0])*(b[:,1]-a[:,1]))/D;w0=1-w1-w2
    e=np.maximum(0,-np.minimum(np.minimum(w0,w1),w2));i=np.argmin(e+(abs(D)<.5)*.5);w=np.clip([w0[i],w1[i],w2[i]],0,1);w/=w.sum();P=(v[f[i]]*w[:,None]).sum(0);N=(n[f[i]]*w[:,None]).sum(0)
    if k=='C8':
        q=np.array([[-.2265,.777,-.5]]);r=C.ban(q,np.array([[0,0,1.]]));t=C.f[r['primID'][0]];P=q[0]+[0,0,r['tfar'][0]];N=n[t].mean(0)
    if k in('S3','S4-5'):  # hình 2D vẽ phóng to đáy chậu nên lấy theo giải phẫu: ụ ngồi, cạnh hậu môn
        q=np.array([[-.054,.806,-.5]]) if k=='S3' else np.array([[-.014,.826,-.5]]);r=C.ban(q,np.array([[0,0,1.]]));t=C.f[r['primID'][0]];P=q[0]+[0,0,r['tfar'][0]];N=n[t].mean(0)
    N/=np.linalg.norm(N);o[k]=[m,*[round(float(q),4) for q in P],*[round(float(q),2) for q in N]]
    if e[i]>.02:print('lệch',k,e[i].round(2))
print({k:o[k][:4] for k in o})
json.dump(o,open('/home/claude/work/ra/diem.json','w'),separators=(',',':'));json.dump([[a,b] for a,b,_ in NHOM],open('/home/claude/work/ra/nhom.json','w'),separators=(',',':'))
