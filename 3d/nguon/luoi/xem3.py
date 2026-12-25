import sys;sys.path.insert(0,'/home/claude/work/kb')
from luoi import *;from ghep import *;import cv2,time
import json
KH=json.load(open('/home/claude/work/khoanh.json'))
def toada(m,chon,S=3.0,net=1.1):
    W,H=int(420*S),int(1448*S);im=np.full((H,W,3),(214,228,234),np.uint8);T=lambda q:[np.round((np.array(q).reshape(-1,2)+[CX[m],0])*S*16).astype(np.int32)]
    for k,q in KH[m]['poly']:
        cv2.fillPoly(im,T(q),chon(k),cv2.LINE_AA,4);cv2.polylines(im,T(q),True,chon(k),3,cv2.LINE_AA,4)
    ov=im.copy()
    for q in KH[m]['net']:cv2.polylines(ov,T(q),False,(238,246,250),max(1,int(round(net*S))),cv2.LINE_AA,4)
    im=cv2.addWeighted(ov,.72,im,.28,0)
    if m=='F':
        cv2.circle(im,(int((CX[m]-64)*S),int(398*S)),int(3.6*S),tuple(int(c*.72) for c in chon('D4')),-1,cv2.LINE_AA)
        cv2.ellipse(im,(int(CX[m]*S),int(576*S)),(int(2.4*S),int(4.5*S)),0,0,360,tuple(int(c*.6) for c in chon('D10')),-1,cv2.LINE_AA)
    return im
def ve3(d,chon,W=700,box=(-.36,.36,-.02,1.74),goc=(0,180),S=3.0,nen=(52,56,18),mau_don=None):
    v,n=d['v'],d['n'];f=np.r_[d['tr'],d['sa']];mat=np.r_[np.zeros(len(d['tr']),int),np.ones(len(d['sa']),int)];o=(d['o1']**.8)*(.45+.55*d['o2']**.7)
    g=v.copy();g[:,0]=2*XM-g[:,0];gn=n*[-1,1,1];C=Canh([(v,f),(g,f[:,::-1])]);N=np.r_[n,gn];AO=np.r_[o,o];M=np.r_[mat,mat];uF=np.r_[d['uF'],d['uF']];uB=np.r_[d['uB'],d['uB']]
    T=[toada('F',chon,S),toada('B',chon,S)];c0=[CX['F'],CX['B']]
    x0,x1,y0,y1=box;h=int(W*(y1-y0)/(x1-x0));X,Y=np.meshgrid(x0+(np.arange(W)+.5)/W*(x1-x0),y1-(np.arange(h)+.5)/h*(y1-y0));out=[]
    for a in goc:
        t=np.radians(a);R=np.array([[np.cos(t),0,np.sin(t)],[0,1,0],[-np.sin(t),0,np.cos(t)]]) # xoay cảnh
        o3=np.stack([X,Y,np.full_like(X,5)],-1).reshape(-1,3)@R.T*1.0;dd=np.broadcast_to(np.array([0,0,-1.])@R.T,o3.shape)
        r=C.ban(o3,dd);p=r['primID'];ok=np.where(p>=0)[0];tri=C.f[p[ok]];u=r['u'][ok][:,None];w=r['v'][ok][:,None];b=[1-u-w,u,w]
        nn=sum(b[k]*N[tri[:,k]] for k in range(3));nn/=np.linalg.norm(nn,axis=1,keepdims=True);oo=sum(b[k][:,0]*AO[tri[:,k]] for k in range(3));nv=nn@R
        kk=np.zeros((len(ok),3))
        for q,(U,Tx) in enumerate(((uF,T[0]),(uB,T[1]))):
            s=M[p[ok]]==q;uv=sum(b[k][s]*U[tri[s][:,k]] for k in range(3));mx=((uv[:,0]+c0[q])*S).astype(np.float32)[None];my=(uv[:,1]*S).astype(np.float32)[None]
            smp=np.concatenate([cv2.remap(Tx,mx[:,i:i+30000],my[:,i:i+30000],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE) for i in range(0,mx.shape[1],30000)],1)[0];kk[s]=smp
        L=lambda q:np.clip(nv@(np.array(q)/np.linalg.norm(q)),0,1)
        key=L((-.55,.65,.6));fill=L((.8,.1,.5));tr=(nv[:,1]*.5+.5);rim=np.clip(1-nv[:,2],0,1)**2.5
        li=key[:,None]*np.array([.92,.97,1.0])*.78+fill[:,None]*np.array([.75,.72,.55])*.22+tr[:,None]*np.array([.62,.60,.50])*.42
        im=np.full((h*W,3),nen,float);im[ok]=kk*li*oo[:,None]+rim[:,None]*np.array([190,185,120])*.35*oo[:,None];out.append(im.reshape(h,W,3))
    return np.hstack(out).clip(0,255).astype('uint8')
if __name__=='__main__':
    d=dict(np.load('/home/claude/work/da_nhe.npz'));v,n=d['v'],d['n'];f=np.r_[d['tr'],d['sa']];g=v.copy();g[:,0]=2*XM-g[:,0];C=Canh([(v,f),(g,f[:,::-1])])
    d['o1']=ao(C,v,n,m=160,far=.08,ho=1e-3);d['o2']=ao(C,v,n,m=128,far=.5,ho=1e-3);np.savez('/home/claude/work/da_nhe.npz',**d)
    i0=MUC.index('C6')
    def chon(k):
        i=MUC.index(k);return (214,228,234) if i<i0 else (58,58,178) if i==i0 else (74,86,222)
    cv2.imwrite('/home/claude/work/da3.png',ve3(d,chon,goc=(0,180,-60)))
    def chon2(k):
        i=MUC.index(k);import colorsys;c=colorsys.hsv_to_rgb((i*.381966)%1,.5,.95);return tuple(int(255*q) for q in c[::-1])
    cv2.imwrite('/home/claude/work/da4.png',ve3(d,chon2,goc=(0,180,-70,-110)))
