import numpy as np,meshoptimizer as mo
from ve import Canh
XM=-.0006
import ctypes as _c
from meshoptimizer._loader import lib as _l
_f=_l.meshopt_simplifyWithAttributes;_p=_c.POINTER
_f.argtypes=[_p(_c.c_uint),_p(_c.c_uint),_c.c_size_t,_p(_c.c_float),_c.c_size_t,_c.c_size_t,_p(_c.c_float),_c.c_size_t,_p(_c.c_float),_c.c_size_t,_p(_c.c_ubyte),_c.c_size_t,_c.c_float,_c.c_uint,_p(_c.c_float)];_f.restype=_c.c_size_t
def han(v,f,eps=1e-6):
    k=np.round(v/eps).astype(np.int64);u,i,inv=np.unique(k,axis=0,return_index=True,return_inverse=True);inv=inv.ravel();f=inv[f];ok=(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2]);return v[i],f[ok]
def phap(v,f):
    fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]);n=np.zeros_like(v)
    for k in range(3):np.add.at(n,f[:,k],fn)
    return n/(np.linalg.norm(n,axis=1,keepdims=True)+1e-20)
def giam(v,f,loi,dich=0,khoa=False):
    """loi: sai số tuyệt đối (m). trả về chỉ số tam giác mới trên đỉnh cũ"""
    p=np.ascontiguousarray(v,np.float32);ix=np.ascontiguousarray(f.ravel(),np.uint32);out=np.zeros(len(ix),np.uint32)
    op=mo.SIMPLIFY_ERROR_ABSOLUTE|(mo.SIMPLIFY_LOCK_BORDER if khoa else 0)
    n=mo.simplify(out,ix,p,len(ix),len(p),12,max(3,dich*3),loi,op);return out[:n].reshape(-1,3).astype(np.int64)
def gon(v,f,*at):
    u,inv=np.unique(f,return_inverse=True);return (v[u],inv.reshape(-1,3),*[a[u] for a in at])
def banhcau(n,m,rng):  # m tia phân bố cos quanh n
    k=len(n);a=np.where(np.abs(n[:,:1])>.8,[[0,1.,0]],[[1.,0,0]]);b1=np.cross(n,a);b1/=np.linalg.norm(b1,axis=1,keepdims=True)+1e-20;b2=np.cross(n,b1)
    for j in range(m):
        r1=(j+rng.random(k))/m;r2=rng.random(k)*2*np.pi;s=np.sqrt(r1)[:,None];z=np.sqrt(1-r1)[:,None]
        yield b1*np.cos(r2)[:,None]*s+b2*np.sin(r2)[:,None]*s+n*z
def lo(c,v,f,m=48,ho=3e-4):  # tỉ lệ tia thoát, thử cả hai mặt
    t=v[f].mean(1);n=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-20;rng=np.random.default_rng(3);r=np.zeros(len(f))
    for s in(1,-1):
        q=np.zeros(len(f))
        for w in banhcau(n*s,m,rng):q+=c.ban(t+n*s*ho,w,5.)['primID']<0
        r=np.maximum(r,q/m)
    return r
def ao(c,p,n,m=192,far=.25,ho=6e-4,mu=.6):
    rng=np.random.default_rng(5);o=np.zeros(len(p))
    for w in banhcau(n,m,rng):
        q=c.ban(p+n*ho,w,far);h=q['primID']>=0;o+=np.where(h,1-np.clip(q['tfar']/far,0,1)**mu,0)
    return 1-o/m
def catY(v,f,y0,y1):
    import trimesh
    m=trimesh.Trimesh(v,f,process=False)
    if y0 is not None:m=trimesh.intersections.slice_mesh_plane(m,[0,1,0],[0,y0,0])
    if y1 is not None:m=trimesh.intersections.slice_mesh_plane(m,[0,-1,0],[0,y1,0])
    return np.asarray(m.vertices),np.asarray(m.faces)

def giam2(v,f,n,loi,w=.6,dich=0):
    """giảm lưới có tính tới pháp tuyến để bóng đổ không gãy"""
    p=np.ascontiguousarray(v,np.float32);a=np.ascontiguousarray(n,np.float32);ix=np.ascontiguousarray(f.ravel(),np.uint32);out=np.zeros(len(ix),np.uint32)
    k=mo.simplify_with_attributes(out,ix,p,a,np.array([w]*3,np.float32),target_index_count=max(3,dich*3),target_error=loi,options=0)
    return out[:k].reshape(-1,3).astype(np.int64)
