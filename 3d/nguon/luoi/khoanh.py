# bản đồ khoanh da đã gỡ chồng lấn -> đa giác và nét ranh giới, đơn vị SVG, nửa trái hình
import sys;sys.path.insert(0,'/home/claude/work/kb')
from than import *;import cv2,json
from scipy import ndimage as nd
MUC=['C2','C3','C4','C5','C6','C7','C8']+['D%d'%i for i in range(1,13)]+['L%d'%i for i in range(1,6)]+['S1','S2','S3','S4-5']
CX={'F':364.23,'B':359.8};S=4;Y0=90;Y1=1372;LE=26  # lề ngoài viền
def lam(m):
    W,H=int(400*S),int((Y1-Y0)*S);im=np.full((H,W),255,np.uint8)
    for k,a,b in THAN['da'][m]:
        for d in(a,b):
            for q in mau(d,buoc=1.5):cv2.fillPoly(im,[np.round((q-[0,Y0])*S*16).astype(np.int32)],MUC.index(k.rstrip('~')),shift=4)
    o=mau(THAN['vien'][0 if m=='F' else 1],buoc=1.5)[0]-[0 if m=='F' else 724,Y0]
    tr=np.zeros((H,W),np.uint8);cv2.fillPoly(tr,[np.round(o*S*16).astype(np.int32)],1,shift=4)
    cx=int(round(CX[m]*S))
    # đầu: mặt trước bỏ trống (V), da đầu sau là C2
    yy,xx=np.mgrid[0:H,0:W];top=(167-Y0)*S
    if m=='B':
        im[:top+6]=MUC.index('C2');tr[:top+6]=1
    else:
        f=np.zeros((H,W),np.uint8)
        for d in THAN['dau']['F']:
            for q in mau(d,buoc=1.5):cv2.fillPoly(f,[np.round((q-[0,Y0])*S*16).astype(np.int32)],1,shift=4)
        f[:top+6]=1;f=cv2.dilate(f,np.ones((9,9),np.uint8));im[f>0]=254;tr[:top+6]=1
    # ngoài viền: lấy khoanh gần nhất trong viền
    im2=np.where(tr>0,im,255);bad=im2==255
    ix=nd.distance_transform_edt(bad,return_distances=False,return_indices=True);im2=im2[ix[0],ix[1]]
    im2=im2[:, :cx+1]
    # lọc mảnh vụn: bỏ khối nhỏ hơn 260 đv2 không phải S4-5
    for _ in range(2):
        for i in np.unique(im2):
            n,l,st,_c=cv2.connectedComponentsWithStats((im2==i).astype(np.uint8),connectivity=4)
            for j in range(1,n):
                if st[j,4]<(150 if i<250 else 60)*S*S and MUC[i%28]!='S4-5':im2[l==j]=253
        ix=nd.distance_transform_edt(im2==253,return_distances=False,return_indices=True);im2=im2[ix[0],ix[1]]
    # mặt trước: D1 chỉ giữ mảng lớn nhất (mảng nhỏ sát hố nách là vụn)
    if m=='F':
        n,l,st,_c=cv2.connectedComponentsWithStats((im2==MUC.index('D1')).astype(np.uint8),connectivity=4)
        if n>2:
            g=1+np.argmax(st[1:,4]);im2[(l>0)&(l!=g)]=253;ix=nd.distance_transform_edt(im2==253,return_distances=False,return_indices=True);im2=im2[ix[0],ix[1]]
    # mịn ranh giới bằng bỏ phiếu gauss
    ids=np.unique(im2);best=np.zeros(im2.shape,np.float32);kq=im2.copy();P=cv2.copyMakeBorder(im2,40,40,40,40,cv2.BORDER_REPLICATE);P[40:-40,-40:]=im2[:,::-1][:,1:41]
    for i in ids:
        g=cv2.GaussianBlur((P==i).astype(np.float32),(0,0),5 if i not in(26,27) else 2.5)[40:-40,40:-40];k=g>best;best[k]=g[k];kq[k]=i
    dt=cv2.distanceTransform(1-tr[:, :cx+1],cv2.DIST_L2,5);return kq,dt/S,cx
ra={}
for m in 'FB':
    im,ng,cx=lam(m);cv2.imwrite(f'/home/claude/work/id_{m}.png',im);H,W=im.shape;poly=[];net=[]
    for i in np.unique(im):
        if i>=254:continue
        a=cv2.copyMakeBorder((im==i).astype(np.uint8),1,1,1,1,cv2.BORDER_CONSTANT,value=0)
        cs,h=cv2.findContours(a,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
        for c,hh in zip(cs,h[0]):
            c=c[:,0].astype(float)-1
            if len(c)<20 or hh[3]>=0:continue
            # làm trơn nhẹ rồi rút gọn
            q=cv2.approxPolyDP(c.astype(np.float32)[:,None],1.6,True)[:,0]
            poly.append([MUC[i],[round(float(x),1) for p in q for x in((p[0]+.5)/S-CX[m],(p[1]+.5)/S+Y0)]])
            # nét: đoạn ranh giới với khoanh khác, không nằm trên đường giữa hoặc ngoài viền
            n=len(c);t=np.roll(c,-3,0)-np.roll(c,3,0);nn=np.stack([t[:,1],-t[:,0]],1);nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9
            z=np.round(c+nn*3).astype(int);w=np.round(c-nn*3).astype(int)
            def lay_(p):
                ok=(p[:,0]>=0)&(p[:,0]<W)&(p[:,1]>=0)&(p[:,1]<H);r=np.full(len(p),-1);r[ok]=im[p[ok,1],p[ok,0]];return r
            A,B=lay_(z),lay_(w);kh=np.where(A==i,B,A);ci=c.astype(int);ok=(kh!=i)&(kh>=0)&(c[:,0]<cx-2)&(ng[ci[:,1].clip(0,H-1),ci[:,0].clip(0,W-1)]<LE)&((kh>i)|(kh>=254))
            # cắt thành đoạn liền
            if ok.all():runs=[np.arange(n)]
            else:
                st=np.where(~ok)[0][0];ordr=np.roll(np.arange(n),-st);o=ok[ordr];runs=[];cur=[]
                for idx,g in zip(ordr,o):
                    if g:cur.append(idx)
                    elif cur:runs.append(np.array(cur));cur=[]
                if cur:runs.append(np.array(cur))
            for r in runs:
                if len(r)<14:continue
                q=c[r];ker=9;pad=np.r_[np.repeat(q[:1],ker,0),q,np.repeat(q[-1:],ker,0)];sm=np.stack([np.convolve(pad[:,j],np.ones(2*ker+1)/(2*ker+1),'valid') for j in(0,1)],1);sm[0]=q[0];sm[-1]=q[-1]
                q=cv2.approxPolyDP(sm.astype(np.float32)[:,None],.9,False)[:,0]
                net.append([round(float(x),1) for p in q for x in((p[0]+.5)/S-CX[m],(p[1]+.5)/S+Y0)])
    ra[m]={'poly':poly,'net':net}
json.dump(ra,open('/home/claude/work/khoanh.json','w'),separators=(',',':'));import os,gzip
print(os.path.getsize('/home/claude/work/khoanh.json'),len(gzip.compress(open('/home/claude/work/khoanh.json','rb').read())),{m:(len(ra[m]['poly']),len(ra[m]['net'])) for m in ra})
print({m:[p[0] for p in ra[m]['poly']] for m in ra})
