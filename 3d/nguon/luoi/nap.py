# nắp mặt cắt: cắt dọc giữa (x = XM) và cắt theo mặt cong ngay sau ống sống (bỏ cung sau)
import sys;sys.path.insert(0,'/home/claude/work/kb')
import numpy as np,json,trimesh
from shapely.geometry import Polygon,MultiPolygon
from shapely.ops import unary_union
from luoi import XM
D=json.load(open('/home/claude/work/ra/duong.json'));c=np.array(D['c']);LL=D['L'];n=len(c)
def tam(u):
    t=np.clip(np.asarray(u)/LL,0,1)*(n-1);i=np.minimum(n-2,np.floor(t).astype(int));f=(t-i)[...,None];q=c[i]*(1-f)+c[i+1]*f;return np.concatenate([np.full(q.shape[:-1]+(1,),XM),q],-1)
def sau(u):
    u=np.clip(np.asarray(u),.005,LL-.005);t=tam(u+.004)-tam(u-.004);t/=np.linalg.norm(t,axis=-1,keepdims=True);r=np.cross(np.array([1.,0,0]),t);return r/np.linalg.norm(r,axis=-1,keepdims=True)
def utheoy(y):
    a=np.searchsorted(-c[:,0],-np.asarray(y),side='left').clip(1,n-1)-1;return np.clip(LL*(a+(c[a,0]-y)/(c[a,0]-c[a+1,0]))/(n-1),0,LL)
CAT=-.0012
d=np.load('/home/claude/work/xs_nhe.npz');v,f,I=d['v'],d['f'],d['i'];u=utheoy(v[:,1]);aS=((v-tam(u))*sau(u)).sum(1)
def vong(ft,s):  # các vòng kín tại s=0
    seg={};P=[];key={}
    def giua(a,b):
        k=(min(a,b),max(a,b))
        if k not in key:t=s[a]/(s[a]-s[b]);key[k]=len(P);P.append(v[a]+(v[b]-v[a])*t)
        return key[k]
    nx={}
    for a,b,q in ft:
        p=[s[a]>0,s[b]>0,s[q]>0]
        if all(p) or not any(p):continue
        t=[a,b,q];k=p.index(True) if sum(p)==1 else p.index(False);a,b,q=t[k],t[(k+1)%3],t[(k+2)%3];x,y=giua(a,b),giua(a,q)
        nx.setdefault(x,[]).append(y);nx.setdefault(y,[]).append(x)
    P=np.array(P);xong=set();ra=[]
    for st in nx:
        if st in xong:continue
        L=[st];xong.add(st);cur=st
        while True:
            m=[w for w in nx[cur] if w not in xong]
            if not m:break
            cur=m[0];L.append(cur);xong.add(cur)
        if len(L)>4:ra.append(P[L])
    return ra
def damin(ds):
    ps=[Polygon(q).buffer(0) for q in ds if len(q)>3];ps=[p for p in ps if p.area>2e-7]
    # vòng lồng nhau là lỗ
    ps.sort(key=lambda p:-p.area);r=None
    for p in ps:r=p if r is None else r.symmetric_difference(p)
    return r
def tg(poly,kc):
    # chèn thêm điểm để mặt cong mượt, rồi chia tam giác
    q=[]
    for p in (poly.geoms if isinstance(poly,MultiPolygon) else [poly]):
        if p.is_empty or p.area<1e-7:continue
        p=p.segmentize(kc).simplify(1.2e-4);a,b=trimesh.creation.triangulate_polygon(p,engine='earcut');q.append((a,b))
    return q
ra={'doc':[],'sau':[]}
for kieu in ra:
    for i in np.unique(I):
        ft=f[I[f[:,0]]==i];s=(v[:,0]-XM) if kieu=='doc' else (aS-CAT);W=vong(ft,s)
        if not W:continue
        P2=[np.stack([w[:,2],w[:,1]],1) if kieu=='doc' else np.stack([w[:,0],utheoy(w[:,1]+0)],1) for w in W]
        if kieu=='sau':
            # tham số u chính xác: chiếu lên pháp tuyến nên lặp vài bước
            P2=[]
            for w in W:
                uu=utheoy(w[:,1])
                P2.append(np.stack([w[:,0],uu],1))
        g=damin(P2)
        if g is None or g.is_empty:continue
        dia=i>=32;day=.0011 if i<8 else .0013 if i<24 else .0016
        if dia:trong=g.buffer(-(.0016 if i<39 else .0034 if i>49 else .0022)*(1 if kieu=='doc' else 1.6));lop=[(g.difference(trong),2),(trong,3)]
        else:trong=g.buffer(-day);lop=[(g.difference(trong),0),(trong,1)]
        for h,t in lop:
            if h.is_empty:continue
            for a,b in tg(h,.004):
                if kieu=='doc':p=np.stack([np.full(len(a),XM),a[:,1],a[:,0]],1)
                else:
                    q=tam(a[:,1])+sau(a[:,1])*CAT;p=q.copy();p[:,0]=a[:,0]
                    # đưa về đúng y đã dùng làm tham số
                    dy=np.interp(a[:,1],np.linspace(0,LL,n),c[:,0])-p[:,1]
                ra[kieu].append((i,t,p,b))
    print(kieu,sum(len(x[3]) for x in ra[kieu]),'tam giác',sum(len(x[2]) for x in ra[kieu]),'đỉnh')
import pickle;pickle.dump(ra,open('/home/claude/work/nap.pkl','wb'))
