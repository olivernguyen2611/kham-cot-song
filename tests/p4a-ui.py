"""Run python tests/p4a-ui.py with Chromium. Simulated data only."""
import os
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass

def check(browser,w):
    page=browser.new_page(viewport={'width':w,'height':844},has_touch=True,
        is_mobile=w<700,service_workers='block',reduced_motion='reduce')
    page.set_default_timeout(12000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('dialog',lambda d:d.accept())
    l=page.locator
    def goto(path,selector):
        page.goto(url+path,wait_until='commit')
        l(selector).first.wait_for()
        assert not errors,errors
    def tap(selector):
        l(selector).first.tap()
        assert not errors,errors
    for tab,label,cell in [('nhanh','Khám nhanh','.phieuo'),('day','ISNCSCI','.phieu.o [data-l=m]')]:
        goto('tim','.fast')
        tap('[data-bc=ct]')
        goto('diem/'+tab,cell)
        sel=cell+'[data-k=L5][data-b=R]'
        tap(sel)
        tap('dialog[open] [data-gt="3"]')
        assert 'chấn thương' in l('.gd-warn').inner_text()
        assert page.evaluate("!D.co.R.cai && !D.da.R.length")
        tap('.p1-undo')
        assert not l('.gd-warn').count()
        tap(sel)
        tap('dialog[open] [data-gt="3"]')
        goto('thuoc/A','.gd-gapcb')
        assert not l('.gd-gapcb').evaluate('d=>d.open')
        assert label+' · L5 phải 3/5' in l('.gd-thuocs').inner_text()
        goto('tim/buoc/6','.p1-report')
        assert 'L5 phải 3/5' in l('.gd-alert').inner_text()
        page.get_by_text('Bàn giao trực',exact=True).first.tap()
        note=l('dialog[open] p').inner_text()
        assert label+' · L5 phải 3/5' in note and 'Chưa có cảnh báo' not in note
        page.keyboard.press('Escape')
        tap('.p2-round button:last-child')
        page.get_by_text('Bàn giao trực',exact=True).first.tap()
        note=l('dialog[open] p').inner_text()
        assert note.index('Cảnh báo lần trước')<note.index('Bàn giao trực') and 'Chưa có cảnh báo' not in note
        page.keyboard.press('Escape')
        goto('thuoc/A','.gd-gapcb')
        tap('.moi')
        l('.fast').wait_for()
        assert page.evaluate("!canhBaoPhien().length && !KhamLai.coLanTruoc()")
    goto('luudo/gay','.ld')
    for key,index in [('a0',1),('a',1),('c',1)]:
        tap(f'button[data-i="{key}"][data-q="{index}"]')
    assert l('li[data-i=hoiChan]').count() and not l('li[data-i=c1]').count()
    tap('button[data-i=c][data-q="2"]')
    assert l('li[data-i=chiDinh]').count() and not l('li[data-i=c1]').count()
    tap('button[data-i=chiDinh][data-q="0"]')
    assert l('li[data-i=c1]').count()
    for path,term in [('benh/soc','co phản xạ'),('benh/hoichung','áo choàng'),('benh/u','đường huyết')]:
        goto(path,'main h1')
        l('main').get_by_text(term,exact=False).first.wait_for(state='attached')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    page.close()
    print(w,'PASS',flush=True)

if __name__=='__main__':
    os.chdir(Path(__file__).resolve().parents[1])
    with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server,sync_playwright() as pw:
        Thread(target=server.serve_forever,daemon=True).start()
        url=f'http://127.0.0.1:{server.server_port}/#/'
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--disable-webgl'])
        for w in (390,360,430,1363):
            check(browser,w)
        browser.close()
        server.shutdown()
