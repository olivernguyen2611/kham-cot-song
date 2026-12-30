"""P1 bedside workflow and offline regression. Run with Python Playwright Chromium."""
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

def check(browser, width):
    ctx=browser.new_context(viewport={"width":width,"height":844},is_mobile=width<700,
                            has_touch=True,reduced_motion="reduce",service_workers="block")
    p=ctx.new_page()
    p.set_default_timeout(7000)
    errors=[]
    p.on("pageerror",lambda e: errors.append(str(e)))
    p.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.copied=t}})")
    l=p.locator
    def tap(s):
        l(s).first.tap()
        assert not errors,errors
    def text(t):
        p.get_by_text(t,exact=True).first.tap()
        assert not errors,errors
    def step(i):
        tap(f'.p1-pager button:nth-child({i})')
        l(f'.p1-pager button:nth-child({i})[aria-current]').wait_for()
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
    def goto(h,s):
        p.goto(url+'#/'+h,wait_until='commit')
        l(s).first.wait_for()
        assert not errors,errors
    goto('diem/nhanh','.co10')
    tap('.butc [data-k="3"]')
    tap('.phieuo[data-k=L5][data-b=R]')
    tap('.phieuo[data-k=C8][data-b=L]')
    tap('.butc [data-k="3"]')
    tap('.phieuo[data-k=L4][data-b=L]')
    tap('dialog[open] [data-gt=NT]')
    text('Sang ISNCSCI')
    assert l('.p1-dialog button').first.is_disabled()
    assert 'L4 trái' not in l('.p1-dialog').inner_text()
    tap('.p1-dialog label:has-text("L5 phải") input')
    text('Xác nhận chuyển')
    l('.phieu.o').wait_for()
    assert p.evaluate('phieu.R.m.L5===3 && !("L5" in phieu.L.m) && !("C8" in phieu.L.m) && !Object.keys(phieu.R.lt).length')
    assert 'Khám nhanh' in l('.p1-sources p').text_content()
    text('Sang Định khu')
    tap('.p1-dialog input')
    text('Xác nhận chuyển')
    l('.p1-progress').wait_for()
    assert p.evaluate("D.co.R.cai==='yeu' && !D.co.L.cai")
    tap('.p1-undo')
    assert p.evaluate("!D.co.R.cai && phieu.R.m.L5===3")
    text('Khám từng bước')
    l('.p1-pager').wait_for()
    tap('[data-bc=lung]')
    tap('[data-fast=yen]')
    assert l('.gd-alert .gap').is_visible()
    step(2)
    assert l('.gd-alert .gap').is_visible()
    tap('.p1-undo')
    assert not p.evaluate('D.tron.length')
    # The original L5 3/5 remains after undoing the separate saddle finding.
    assert 'L5 phải 3/5' in l('.gd-alert').inner_text()
    p.evaluate('''()=>{const s=document.querySelector('select[name=dienTien]');
        s.value='on';s.dispatchEvent(new Event('change',{bubbles:true}))}''')
    assert p.evaluate("D.dienTien==='on'")
    step(3)
    tap('section[data-t=co] [data-k=cai][data-b=R]')
    tap('dialog[open] [data-gt=yeu]')
    assert '1/14' in l('.p1-progress summary').inner_text()
    text('Bỏ qua')
    tap('.p1-progress > button')
    tap('dialog[open] [data-gt=nt]')
    assert '1 NT' in l('.p1-progress summary').inner_text()
    step(4)
    assert l('section[data-t=px]').is_visible() and l('section[data-t=te]').is_visible()
    step(5)
    assert l('.p1-np').is_visible()
    step(6)
    assert l('.p1-explain').count() and not l('.p1-compare').count()
    for t in ['Báo cáo nhanh','Bệnh án','Bàn giao trực']:
        text(t)
        content=l('dialog[open] p').inner_text()
        assert 'L5 3/5' in content and 'undefined' not in content and 'null' not in content,content
        tap('dialog[open] button')
        assert p.evaluate('window.copied')==content
    p.go_back(wait_until='commit')
    l('.p1-np').wait_for()
    step(1)
    tap('[data-bc=co]')
    assert p.evaluate("D.co.R.cai==='yeu'")
    tap('[data-bc=lung]')
    step(3)
    assert '1/14' in l('.p1-progress summary').inner_text()
    p.once("dialog",lambda d:d.accept())
    tap('.moi')
    assert p.evaluate('!D.co.R.cai && !nhanh.m.R.L5 && !phieu.R.m.L5 && !Phien.xuat("tim").length')
    assert l('.p1-undo').is_disabled()
    # A confirmed group is a single undo unit. Keep its manually entered starting cell.
    goto('diem/nhanh','.co10')
    tap('.tich input')
    tap('.butc [data-k="5"]')
    tap('.phieuo[data-k=C5][data-b=L]')
    p.once('dialog',lambda d:d.accept())
    tap('dialog[open] [data-gt=C7]')
    assert p.evaluate('nhanh.m.L.C6===5 && nhanh.m.L.C7===5')
    tap('.p1-undo')
    assert p.evaluate('nhanh.m.L.C5===5 && !("C6" in nhanh.m.L) && !nhanh.may.size')
    # Neither transfer overwrites a filled target nor qualitative signs create scores.
    goto('diem/day','.phieu.o')
    assert not l('.tich input').first.is_checked()
    l('.phieu.o [data-l=m][data-k=C5][data-b=L]').press('2')
    text('Sang Khám nhanh')
    assert 'giữ 5/5' in l('.p1-dialog').inner_text()
    assert not l('.p1-dialog input').count()
    tap('.p1-dialog button')
    assert p.evaluate('nhanh.m.L.C5===5 && phieu.L.m.C5===2')
    goto('tim','.p1-tools')
    tap('.tabt [data-k=co]')
    tap('section[data-t=co] [data-k=cai][data-b=R]')
    tap('dialog[open] [data-gt=yeu]')
    assert p.evaluate('!("L5" in phieu.R.m) && !("L5" in nhanh.m.R)')
    assert not errors,errors
    print(width,'PASS')
    ctx.close()

def offline(browser):
    ctx=browser.new_context()
    p=ctx.new_page()
    p.goto(url+'#/tim',wait_until='domcontentloaded')
    p.wait_for_function('navigator.serviceWorker.controller!==null',timeout=60000)
    ctx.set_offline(True)
    p.reload(wait_until='domcontentloaded')
    p.locator('.p1-tools').wait_for(timeout=10000)
    assert p.evaluate('!D.tron.length && !D.bc')
    print('Offline PASS')
    ctx.close()

if __name__=='__main__':
    os.chdir(Path(__file__).resolve().parents[1])
    with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server,sync_playwright() as pw:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        url=f'http://127.0.0.1:{server.server_port}/'
        browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=['--disable-webgl'])
        for w in (390,360,430,1363):
            check(browser,w)
        offline(browser)
        browser.close()
        server.shutdown()
