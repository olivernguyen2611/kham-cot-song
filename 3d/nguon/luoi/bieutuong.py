# Biểu tượng app: cột đốt sống sứ trên nền ngọc, đốt tổn thương đỏ, bên dưới mờ đi
import math
from playwright.sync_api import sync_playwright
def dot(cx,cy,w,h,g,fill,op=1):
    a,b=w/2,h/2;r=h*.30;e=w*.012;P=[] # thân đốt: hai mép bên thắt nhẹ, các góc bo tròn
    goc=lambda x,y,t0:[(x+r*math.cos(t0+i*math.pi/20),y+r*math.sin(t0+i*math.pi/20)) for i in range(11)]
    canh=lambda q:[(q*(a-e*(1+math.cos(math.pi*(i/12-1)))/2),q*(b-r)*(i/12-1)) for i in range(1,24)]
    P=goc(a-r,-b+r,-math.pi/2)+canh(1)+goc(a-r,b-r,0)+goc(-a+r,b-r,math.pi/2)+canh(-1)+goc(-a+r,-b+r,math.pi)
    d="M"+"L".join(f"{x:.2f} {y:.2f}" for x,y in P)+"Z"
    return f'<g transform="translate({cx:.1f} {cy:.1f}) rotate({g:.1f})" opacity="{op}"><path d="{d}" fill="{fill}"/><path d="{d}" fill="url(#bong)"/></g>'
def svg(vien=0):
    N=5;s='';y=70;cot=[];C=lambda yy:256+13*math.sin((yy-250)/108)
    for i in range(N):
        w=166+13*i;h=60+3*i;yc=y+h/2;g=-math.degrees(math.atan((C(yc+8)-C(yc-8))/16))*.9
        cot.append((C(yc),yc,w,h,g));y+=h+12
    for i,(cx,cy,w,h,g) in enumerate(cot):
        f='#e5583f' if i==2 else '#f6f0e1';op=1 if i<=2 else [.5,.32][i-3]
        if i==2:s+=f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{w*.95}" ry="{h*1.4}" fill="url(#hao)"/>'
        s+=dot(cx,cy,w,h,g,f,op)
    k=.78 if vien else 1
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><defs><radialGradient id="nen" cx=".5" cy=".3" r=".85"><stop offset="0" stop-color="#2f716c"/><stop offset=".5" stop-color="#184d4a"/><stop offset="1" stop-color="#0a2c2b"/></radialGradient>
<linearGradient id="bong" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3a1f10" stop-opacity=".26"/></linearGradient>
<radialGradient id="hao"><stop offset="0" stop-color="#ff6a50" stop-opacity=".55"/><stop offset="1" stop-color="#ff6a50" stop-opacity="0"/></radialGradient></defs><rect width="512" height="512" fill="url(#nen)"/><g transform="translate(256 256) scale({k}) translate(-256 -256)">{s}</g></svg>'''
if __name__=='__main__':
    from PIL import Image,ImageDraw
    D='/home/claude/app-linh-tinh/kham-cot-song/'
    open('/home/claude/work/bieutuong.svg','w').write(svg())
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':512,'height':512},device_scale_factor=2)
        for n,v in [('a',0),('m',1)]:pg.set_content('<body style="margin:0">'+svg(v));pg.screenshot(path=f'/home/claude/work/ic_{n}.png')
        b.close()
    a=Image.open('/home/claude/work/ic_a.png').convert('RGB');m=Image.open('/home/claude/work/ic_m.png').convert('RGB')
    a.resize((512,512),Image.LANCZOS).save(D+'icon-512.png');a.resize((192,192),Image.LANCZOS).save(D+'icon-192.png');a.resize((180,180),Image.LANCZOS).save(D+'icon-180.png');m.resize((512,512),Image.LANCZOS).save(D+'icon-mask.png')
    s=Image.new('RGB',(900,460),'#e8ecea')
    for i,(im,n) in enumerate([(a,420),(a,120),(a,60),(m,120)]):
        x=[20,470,620,720][i];q=im.resize((n,n),Image.LANCZOS);k=Image.new('L',(n,n),0);ImageDraw.Draw(k).rounded_rectangle((0,0,n-1,n-1),int(n*.225),fill=255);s.paste(q,(x,20),k)
    s.save('/home/claude/work/t.png')
