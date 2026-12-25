from da import *
from skimage import measure
import time
H=.0015;XM=-.0006;NH=231;PAD=26;O=np.array([XM-(NH-1)*H,-.012,-.165]);NX=NH+PAD;NY=int(1.745/H);NZ=int(.335/H)
def ramp(x,a,b):return np.clip((x-a)/(b-a),0,1).astype(np.float32)
def guong(a):  # gương phần x > XM
    for k in range(PAD):a[:,NH+k,:]=a[:,NH-2-k,:]
    return a
if __name__=='__main__':
    t=time.time()
    mat=[lieu(p['id']) for p in byname('vitreous body|sclera|cornea')]
    S=khoi([lieu('FJ2810',1e-5)]+mat,True,H,O,(NX,NY,NZ))
    M=khoi([lieu(p['id']) for p in A['parts'] if p['system'] in('muscular','skeletal','connective') and p['bounds'][0][0]<.05],True,H,O,(NX,NY,NZ))
    y=O[1]+np.arange(NY)*H;x=O[0]+np.arange(NX)*H;z=O[2]+np.arange(NZ)*H
    A_=np.interp(y,[.77,.785,.795,.805,.82,.84,.86,.88,.92],[-.05,-.02,0,.018,.035,.050,.062,.073,.09])
    B_=np.interp(np.abs(x-XM),[0,.01,.02,.035,.045,.05],[-.02,.005,.026,.049,.07,.2])
    for j in range(int((.70-O[1])/H),int((.92-O[1])/H)):
        zc=np.maximum(A_[j],B_);S[j][z[None,:]>zc[:,None]]=0
    guong(S);guong(M)
    f=lambda v,a,b:np.clip(nd.distance_transform_edt(v)-nd.distance_transform_edt(1-v),a,b).astype(np.float32)
    sS=f(S,-16,40);sM=f(M,-7,7);print('edt',time.time()-t)
    G=lambda a,s:nd.gaussian_filter(a,s,mode='nearest',truncate=3)
    Y=y[:,None,None].astype(np.float32);Xx=x[None,:,None].astype(np.float32);Zz=z[None,None,:].astype(np.float32)
    tay=ramp(Y,.955,.90)*ramp(Xx,-.195,-.215);chan=ramp(Y,.115,.075);mat_=ramp(Y,1.50,1.525)*ramp(Zz,-.01,.02)
    ct=np.maximum(np.maximum(tay,chan),mat_)
    re=np.clip(G(sM,2.1)-G(sM,8.5),-2.6,2.2)
    # lưng dưới thiếu cơ lưng rộng trong bộ dữ liệu nên giảm nổi khối ở đó
    lung=ramp(Y,1.0,1.03)*ramp(Y,1.36,1.28)*ramp(Zz,.0,-.03)
    wr=(1-np.maximum(np.maximum(tay,chan),ramp(Y,1.49,1.52)))*(1-.72*lung)*(1-.8*ramp(Y,.95,.87)*ramp(Y,.74,.80)*ramp(np.abs(Xx-XM),.075,.04)*ramp(Zz,-.03,0))
    dau_=ramp(Y,1.50,1.53)*ramp(Zz,-.01,.02);ctk=ct*(1-dau_)
    lom=np.ones(F0.shape if 0 else (NY,NX,NZ),np.float32)
    for (px,py,pz) in ((-.1176,.683,1),(-.104,.777,1),(-.0596,.898,-1),(-.0623,.847,-1),(-.094,.784,-1),(-.119,.683,-1),(-.0623,.567,-1),(-.094,.70,-1),(-.11,.74,-1),(-.09,.80,-1)):
        lom*=1-np.exp(-((Xx-px)**2+(Y-py)**2)/(2*.013**2))*(ramp(Zz*pz,-.03,.0))
    F=G(sS,4.2)*(1-ct)+G(sS,1.7)*ctk+G(sS,3.1)*(ct-ctk);F+=.95*re*wr*lom;print('trường',time.time()-t)
    np.savez('/home/claude/work/da_F.npz',F=F.astype(np.float16),O=O,H=H,NH=NH)
    v,f,_,_=measure.marching_cubes(F[:,:NH,:],0,step_size=1,gradient_direction='descent')
    v=np.stack([O[0]+v[:,1]*H,O[1]+v[:,0]*H,O[2]+v[:,2]*H],1);print(len(v),len(f),time.time()-t)
    np.savez('/home/claude/work/da_min.npz',v=v,f=f[:,::-1])
