from than import *;from bp3d import *;from ve import *;import cv2
# viền lưới: chiếu trước, lấy nửa trái ảnh (bên phải người bệnh)
def vienluoi(res=2400):
    v,f=get('FJ2810');s=res/1.76
    im=np.zeros((res,int(.70*s)),np.uint8);p=np.stack([(v[:,0]+.35)*s,(1.74-v[:,1])*s],1);p=np.round(p*16).astype(np.int32)
    for t in f:cv2.fillConvexPoly(im,p[t],255,shift=4)
    cs,_=cv2.findContours(im,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(cs,key=len)[:,0].astype(float)
    c=np.stack([c[:,0]/s-.35,1.74-c[:,1]/s],1)
    return c
def deu(c,b):
    d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(np.r_[c,c[:1]],axis=0),axis=1))];n=int(d[-1]/b);t=np.linspace(0,d[-1],n,endpoint=False);q=np.r_[c,c[:1]]
    return np.stack([np.interp(t,d,q[:,0]),np.interp(t,d,q[:,1])],1)
if __name__=='__main__':
    a=mau(THAN['vien'][0],buoc=1)[0];a=deu(a,4.0)
    c=deu(vienluoi(),.0052)
    # xoay điểm đầu về giữa bẹn/đỉnh, chiều giống nhau
    def chieu(p,up):  # diện tích có dấu
        x,y=p[:,0],p[:,1]*(1 if up else -1);return np.sum(x*np.roll(y,-1)-y*np.roll(x,-1))
    if chieu(a,False)<0:a=a[::-1]
    if chieu(c,True)<0:c=c[::-1]
    ia=np.argmin(a[:,1]+abs(a[:,0]-364)*.2);a=np.roll(a,-ia,0);ic=np.argmax(c[:,1]);c=np.roll(c,-ic,0)
    np.save('/home/claude/work/va.npy',a);np.save('/home/claude/work/vc.npy',c);print(len(a),len(c))
    S=2.6
    def ve_(p,x0,x1,y0,y1,lat,ten):
        im=np.full((int((y1-y0)*S),int((x1-x0)*S),3),25,np.uint8);q=np.stack([(p[:,0]-x0)*S,(p[:,1]-y0)*S],1)
        cv2.polylines(im,[np.round(q*16).astype(np.int32)],True,(120,200,255),1,cv2.LINE_AA,4)
        for i in range(0,len(p),5):
            if x0<p[i,0]<x1 and y0<p[i,1]<y1:
                cv2.circle(im,tuple(np.round(q[i]).astype(int)),2,(90,90,255),-1);cv2.putText(im,str(i),tuple(np.round(q[i]+[4,-3]).astype(int)),0,.36,(255,255,255),1,cv2.LINE_AA)
        cv2.imwrite(f'/home/claude/work/{ten}.png',im)
    ve_(a,40,380,160,860,0,'va1');ve_(a,200,380,820,1360,0,'va2')
    sc=(1351.4-108)/1.7194;m=np.stack([364+c[:,0]*sc,1351.4-c[:,1]*sc],1);np.save('/home/claude/work/vm.npy',m)
    ve_(m,100,380,100,860,0,'vm1');ve_(m,200,380,820,1360,0,'vm2')
