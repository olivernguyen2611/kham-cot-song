"""Chụp lại hình có đánh số cho trang Cách dùng (anh/cd-*.webp) và ghi chiều cao vào cachdung.js.
Cần: pip install playwright pillow, có Chrome. Chạy từ gốc repo: python3 cong-cu/chup-cach-dung.py"""
import functools, http.server, io, re, subprocess, sys, threading
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

GOC = Path(__file__).resolve().parent.parent
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(GOC)))
threading.Thread(target=sv.serve_forever, daemon=True).start()
U = f'http://127.0.0.1:{sv.server_port}/'

CO = lambda yeu, ds, bc="null": f"""(()=>{{D=TRONG();D.bc={bc};const y={yeu},q={ds};for(const k in DONGTAC){{D.co.R[k]=y.includes(k)?'yeu':'bt';D.co.L[k]='bt'}}tabTim='co';di();
 document.querySelectorAll('section[data-t=co] .dong2').forEach(r=>{{const b=r.querySelector('button[data-l]');if(b&&!q.includes(b.dataset.k))r.hidden=true,r.style.display='none'}})}})()"""
TAY = "['vai','kg','cd','kd','nd','ng','nx']"
NHANH = "D=TRONG();di();document.querySelector('[data-fast=yen]').click();document.querySelector('[data-fast=bi]').click()"
TE = lambda r, l: f"D=TRONG();D.da.R={r};D.da.L={l};tabTim='te';khoanhKeo=vt({r}[0]);di()"
BANG, THE = ['section[data-t=co] .dong2'], ['.kqs .kqm:first-child']
XUONG = "MUC.slice(vt('D10'))"
# mã: (đường dẫn, chuẩn bị, vùng cắt theo bộ chọn hoặc None là cả màn hình cao 760, [(bộ chọn, x, y theo tỉ lệ)] để đánh số)
CANH = {
 'tim': ('#/tim', "", None, [('.tabt', .98, .02), ('.san', .17, .55), ('.fast', 1.02, .1), ('.gd-bc', 1.02, .1), ('.examBar', .74, .5)]),
 'kq': ('#/tim', NHANH, ['.urgent', '.missing', '.kqs', '.chepkq'], [('.urgent .gap', .97, .1), ('.missing', .97, .3), ('.kqs .kqm', .97, .08), ('.chepkq', .93, .5)]),
 'day': ('#/diem/day', "document.querySelectorAll('.butc').forEach(g=>g.querySelector('button').click());document.querySelectorAll('.phieu.o button').forEach((b,i)=>i<14&&b.click())", None, [('.nonsci', .97, .1), ('.but .butc', .98, .5), ('.phieu.o', .01, .06), ('label.tich', .98, .5), ('.gim', .6, .5)]),
 'thuoc': ('#/thuoc/nb', "(()=>{const t=document.querySelector('.gd-tuoi');t.value=72;t.dispatchEvent(new Event('input',{bubbles:true}));document.querySelectorAll('.gd-nbg').forEach(g=>{if(g.dataset.g==='than')g.querySelectorAll('button')[1].click()});document.querySelector('[data-am=thai]').click();document.querySelector('.gd-tuoi').closest('.gd-context').scrollIntoView();scrollBy(0,-20)})()",
        None, [('.gd-tuoi', .9, .5), ('.gd-nbg[data-g=than]', .97, .5), ('.nh-d .tich', -.13, .5), ('.gim', .78, .5)]),
 'at': ('#/tim', "D=TRONG();D.bc='lung';di();document.querySelectorAll('.atam')[0].click()", ['.gd-safety>summary', '.gd-safety .nhomh:nth-of-type(-n+2)'], []),
 'b1': ('#/tim', NHANH, ['.fast'], []),
 'b2': ('#/tim', "document.querySelector('[data-bc=lung]').click()", ['.gd-bc'], []),
 'b3': ('#/tim', CO("['cg','cai']", "['cg','cai','hd']"), BANG, []),
 'b4': ('#/tim', CO("['cg','cai']", "['cg','cai','hd']"), THE, []),
 'b5': ('#/tim', NHANH, ['.chepkq'], []),
 'mac': ('#/tim', CO("['cg','cai']", "['cg','cai','hd']"), BANG, []),
 'l5': ('#/tim', CO("['cg','cai','hd']", "['cg','cai','hd']"), BANG, []),
 'l5kq': ('#/tim', CO("['cg','cai','hd']", "['cg','cai','hd']"), THE, []),
 'duoi': ('#/tim', NHANH, THE, []),
 'tay': ('#/tim', CO(TAY, TAY), ['.san'], []),
 'taykq': ('#/tim', CO(TAY, TAY), THE, []),
}
CANH.pop('mac')  # trùng hình b3
KHOANH = [("['L3']", '[]'), (XUONG, '[]'), (XUONG, XUONG)]  # ghép ba hình người thành cd-te
SO = """([ds,cat])=>{for(const [i,[s,x,y]] of ds.entries()){const e=[...document.querySelectorAll(s)].find(e=>{const r=e.getBoundingClientRect();return r.width>20&&r.height>8&&(cat||r.bottom>0&&r.top<innerHeight)});
 if(!e)throw Error('Không thấy '+s);const r=e.getBoundingClientRect(),b=document.createElement('i');b.textContent=i+1;
 b.style.cssText=`position:absolute;z-index:99999;left:${Math.min(innerWidth-32,Math.max(4,r.left+r.width*x-14))}px;top:${scrollY+(cat?r.top+r.height*y-14:Math.min(innerHeight-32,Math.max(4,r.top+r.height*y-14)))}px;width:28px;height:28px;border-radius:50%;background:#b8402f;color:#fff;font:700 16px/28px sans-serif;text-align:center;box-shadow:0 0 0 3px #fff`;document.body.append(b)}}"""
VUNG = """ds=>{const r=ds.flatMap(s=>[...document.querySelectorAll(s)]).map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height),t=Math.min(...r.map(x=>x.top)),b=Math.max(...r.map(x=>x.bottom));return[t,b]}"""

if __name__ == '__main__':
    dung = lambda: subprocess.run([sys.executable, GOC / 'cong-cu' / 'dung.py'], check=True)
    dung(); kt = {}  # mã kiểm tra phải khớp thì trang mới chạy
    def luu(ma, a):
        f = GOC / 'anh' / f'cd-{ma}.webp'; a.save(f, quality=74, method=6); kt[ma] = a.size
        print(ma, a.size, f.stat().st_size // 1024, 'KB')
    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        def mo(h, cao, cho):
            g = b.new_context(viewport={'width': 390, 'height': cao}, device_scale_factor=2, color_scheme='light', reduced_motion='reduce').new_page()
            g.goto(U + h); g.wait_for_timeout(cho); return g
        for ma, (h, js, cat, so) in CANH.items():
            hinh = ma in ('tim', 'tay')
            g = mo(h, 1000 if ma == 'day' else 760, 6000 if hinh else 900)
            if js: g.evaluate(js); g.wait_for_timeout(3500 if hinh else 700)
            kw = {}
            if cat:
                g.add_style_tag(content='nav,.gim,.gd-ca,.be .fold,.zoomBody{visibility:hidden!important}'); g.evaluate('scrollTo(0,0)'); g.wait_for_timeout(200)
                t, d = g.evaluate(VUNG, cat); le = 0 if hinh else 1 if cat is BANG else 12
                t = max(0, t - le); kw = {'full_page': not hinh, 'clip': {'x': 0, 'y': t, 'width': 390, 'height': d + le - t}}
            g.evaluate(SO, [so, bool(cat)]); luu(ma, Image.open(io.BytesIO(g.screenshot(**kw))).convert('RGB'))
        g, ds = mo('#/tim', 760, 6000), []
        for r, l in KHOANH:
            g.evaluate(TE(r, l)); g.wait_for_timeout(2500)
            ds.append(Image.open(io.BytesIO(g.screenshot(clip={'x': 0, 'y': 100, 'width': 126, 'height': 272}))).convert('RGB'))
        c = Image.new('RGB', (sum(x.width for x in ds) + 24, ds[0].height), 'white')
        for i, x in enumerate(ds): c.paste(x, (i * (x.width + 12), 0))
        luu('te', c); b.close()
    f = GOC / 'cachdung.js'; t = f.read_text(encoding='utf-8')
    f.write_text(re.sub(r'const HINH=\{[^}]*\}', 'const HINH={' + ','.join(f'{k}:[{v[0]},{v[1]}]' for k, v in kt.items()) + '}', t), encoding='utf-8')
    dung()
