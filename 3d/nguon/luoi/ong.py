# tìm tâm ống sống từng đốt bằng cách chiếu dọc trục ống rồi tìm lỗ
from xuong import *
import numpy as np,cv2
def tamthan(k):
    v,f=lieu(FJ[k]);return v
V={k:lieu(FJ[k]) for k in TEN}
# trục sơ bộ: tâm khối của từng đốt
C0=np.array([ (V[k][0].min(0)+V[k][0].max(0))/2 for k in TEN])
def chieu(k,truc,px=.00025):
    v,f=V[k];z=truc/np.linalg.norm(truc);x=np.array([1.,0,0]);x-=z*(x@z);x/=np.linalg.norm(x);y=np.cross(z,x)
    a=np.stack([v@x,v@y],1);mn=a.min(0)-.003;s=np.ceil((a.max(0)-mn+.003)/px).astype(int)
    im=np.zeros((s[1],s[0]),np.uint8);p=np.round((a-mn)/px*16).astype(np.int32)
    for t in f:cv2.fillConvexPoly(im,p[t],255,shift=4)
    n,l,st,ce=cv2.connectedComponentsWithStats((im==0).astype(np.uint8),connectivity=4)
    nen=l[0,0];ds=[(st[i,4],i) for i in range(n) if i!=nen and i!=0 or (i==0 and l[0,0]!=0 and im[l==0].max()==0)]
    ds=[(st[i,4],i) for i in range(1,n) if i!=nen]
    ds.sort(reverse=True);r=[]
    for A,i in ds[:3]:
        c=ce[i]*px+mn;r.append((A*px*px*1e6,c,st[i,2]*px*1000,st[i,3]*px*1000,i))
    return r,x,y,z,l,mn
def tim():
    T={}
    truc=np.gradient(C0,axis=0);truc=-truc;truc[:,0]=0  # hướng lên, nằm trong mặt phẳng dọc giữa
    for lap in range(4):
        P=[]
        for i,k in enumerate(TEN):
            best=None
            for g in np.radians(np.arange(-24,25,4)) if lap==0 else np.radians(np.arange(-9,10,3)):
                z=truc[i]/np.linalg.norm(truc[i]);c,s=np.cos(g),np.sin(g);z2=np.array([z[0],z[1]*c-z[2]*s,z[1]*s+z[2]*c])
                r,x,y,zz,l,mn=chieu(k,z2,.0004)
                r=[q for q in r if abs(q[1][0])<.006]
                if r and (best is None or r[0][0]>best[0][0]):best=(r[0],x,y,zz)
            q,x,y,z=best
            # điểm trên trục: lấy độ cao ở giữa cuống: các đỉnh gần mép lỗ
            v=V[k][0];a=np.stack([v@x,v@y],1)-q[1];d=np.hypot(a[:,0]/(q[2]/2000),a[:,1]/(q[3]/2000));gan=d<1.35
            h=np.median((v@z)[gan])
            P.append((x*q[1][0]+y*q[1][1]+z*h));T[k]=dict(tam=P[-1],truc=z,rong=q[2],sau=q[3],dt=q[0])
        P=np.array(P);t=np.gradient(P,axis=0);truc=-t;truc[:,0]=0
    return T
if __name__=='__main__':
    T=tim()
    for k in TEN:
        t=T[k];print(k,np.round(t['tam']*1000,1),'rộng %.1f sâu %.1f dt %.0f'%(t['rong'],t['sau'],t['dt']),np.round(t['truc'],2))
    import pickle;pickle.dump(T,open('/home/claude/work/ong.pkl','wb'))
