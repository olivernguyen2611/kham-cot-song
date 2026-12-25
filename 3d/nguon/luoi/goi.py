# đóng gói nhị phân gọn: lượng tử hoá, sai phân, tách mặt phẳng byte, gzip
import sys;sys.path.insert(0,'/home/claude/work/kb')
import numpy as np,json,gzip,struct,meshoptimizer as mo
def zz(a):a=a.astype(np.int64);return np.where(a>=0,2*a,-2*a-1).astype(np.uint64)
def delta(a):return np.diff(np.r_[a.dtype.type(0),a])
def tach(u,nb):return b''.join(((u>>(8*k))&255).astype(np.uint8).tobytes() for k in range(nb))
def oct_(n):
    n=n/np.abs(n).sum(1,keepdims=True);x,y,z=n.T;s=lambda q:np.where(q>=0,1,-1);k=z<0;a=np.where(k,(1-np.abs(y))*s(x),x);b=np.where(k,(1-np.abs(x))*s(y),y);return np.stack([a,b],1)
def xep(v,f):
    ix=np.ascontiguousarray(f.ravel(),np.uint32);o=np.zeros_like(ix);mo.optimize_vertex_cache(o,ix,len(ix),len(v));
    r=np.full(len(v),-1,np.int64);u,first=np.unique(o,return_index=True);order=o[np.sort(first)];r[order]=np.arange(len(order));return r[o].reshape(-1,3),order
def luoi_(ten,v,f,n,o1,o2,ids=None,uv=None,bit=14,nhom=None):
    # nhom: chia thành các khoảng vẽ liên tục theo id (giữ thứ tự)
    if nhom is not None:
        P=[];khoang=[]
        for g in np.unique(nhom):
            q=f[nhom==g];ix=np.ascontiguousarray(q.ravel(),np.uint32);o=np.zeros_like(ix);mo.optimize_vertex_cache(o,ix,len(ix),len(v));khoang.append([int(g),sum(len(x) for x in P),len(o)]);P.append(o)
        o=np.concatenate(P)
    else:
        ix=np.ascontiguousarray(f.ravel(),np.uint32);o=np.zeros_like(ix);mo.optimize_vertex_cache(o,ix,len(ix),len(v));khoang=None
    u,first=np.unique(o,return_index=True);order=o[np.sort(first)];r=np.full(len(v),-1,np.int64);r[order]=np.arange(len(order));I=r[o]
    v,n,o1,o2=v[order],n[order],o1[order],o2[order];lo,hi=v.min(0),v.max(0);Q=np.round((v-lo)/(hi-lo)*(2**bit-1)).astype(np.int64)
    out=[];nb=4 if len(v)>65535 else 2
    hw=np.maximum.accumulate(np.r_[-1,I[:-1]]);out.append(tach(zz(hw+1-I),2))
    for k in range(3):out.append(tach(zz(delta(Q[:,k])),2))
    oc=np.round(oct_(n)*127).astype(np.int64)
    for k in range(2):out.append(tach(zz(delta(oc[:,k]))&511,1) if 0 else ((delta(oc[:,k])+256)&255).astype(np.uint8).tobytes())
    for q in(o1,o2):out.append(((delta(np.round(np.clip(q,0,1)*255).astype(np.int64))+256)&255).astype(np.uint8).tobytes())
    h=dict(ten=ten,nv=len(v),ni=len(I),lo=[round(float(x),6) for x in lo],hi=[round(float(x),6) for x in hi],bit=bit)
    if khoang:h['kh']=khoang
    if ids is not None:out.append(((delta(ids[order].astype(np.int64))+256)&255).astype(np.uint8).tobytes());h['id']=1
    if uv is not None:
        w=uv[order];a,b=w.min(0),w.max(0);h['uv']=[round(float(x),3) for x in(*a,*b)];q=np.round((w-a)/(b-a)*4095).astype(np.int64)
        for k in range(2):out.append(tach(zz(delta(q[:,k])),2))
    return h,b''.join(out)
def ghi(path,ms):
    hs=[];bs=[];o=0
    for h,b in ms:h['off']=o;hs.append(h);bs.append(b);o+=len(b)
    j=json.dumps(hs,separators=(',',':')).encode();raw=struct.pack('<I',len(j))+j+b''.join(bs);g=gzip.compress(raw,9,mtime=0);open(path,'wb').write(g);print(path.split('/')[-1],len(raw)//1024,'KB ->',len(g)//1024,'KB')
if __name__=='__main__':
    import os;R='/home/claude/work/ra';os.makedirs(R,exist_ok=True)
    d=np.load('/home/claude/work/da_nhe.npz');f=np.r_[d['tr'],d['sa']];g=np.r_[np.zeros(len(d['tr']),int),np.ones(len(d['sa']),int)]
    ghi(R+'/da.bin',[luoi_('da',d['v'],f,d['n'],d['o1'],d['o2'],uv=d['uF'],nhom=g)])
    d=np.load('/home/claude/work/co_nhe.npz');ghi(R+'/co.bin',[luoi_('co',d['v'],d['f'],d['n'],d['o1'],d['o2'],ids=d['i'])])
    d=np.load('/home/claude/work/xs_nhe.npz');import pickle;N=pickle.load(open('/home/claude/work/nap.pkl','rb'));ms=[luoi_('xs',d['v'],d['f'],d['n'],d['o1'],d['o2'],ids=d['i'],nhom=d['i'][d['f'][:,0]])]
    for k in('doc','sau'):
        V=[];F=[];Q=[];o=0
        for i,t,p,b in N[k]:V.append(p);F.append(b+o);Q.append(np.full(len(p),(i if i<32 else i-7)+48*t));o+=len(p)
        V=np.concatenate(V);F=np.concatenate(F);Q=np.concatenate(Q);nn=np.tile([1.,0,0] if k=='doc' else [0,0,-1.],(len(V),1));ms.append(luoi_('nap'+k,V,F,nn,np.ones(len(V)),np.ones(len(V)),ids=Q))
    ghi(R+'/xuong.bin',ms)
