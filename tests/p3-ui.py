"""P3. Trạm giả lập, ôn tập và học liệu, gồm T18 và T19."""
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass

def check(browser,width,offline=False):
    ctx=browser.new_context(viewport={'width':width,'height':800},has_touch=True,
                            is_mobile=width<700,service_workers='allow' if offline else 'block')
    p=ctx.new_page()
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.set_default_timeout(8000)
    p.goto(url+'#/tim',wait_until='domcontentloaded')
    if offline:
        p.wait_for_function('navigator.serviceWorker.controller!==null',timeout=60000)
        ctx.set_offline(True)
        p.reload(wait_until='domcontentloaded')
    p.locator(".p1-tools").wait_for()
    assert not p.evaluate('!!window.LuyenTap')
    p.evaluate("phieu.R.m.C6=4")
    snap='JSON.stringify([D,NB,phieu,nhanh,DON])'
    before=p.evaluate(snap)
    l=p.locator
    def click(key):
        l('[data-id="'+key+'"]').first.click()
        assert not errors,errors
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    p.goto(url+'#/phuluc')
    l('a[href="#/hoc"]').first.click()
    l('[data-id=osce]').wait_for()
    assert l('.p3 a[target=_blank]').count()==2
    assert p.evaluate("""[...document.querySelectorAll('.p3 a[target]')].every(a=>
       a.rel.includes('noreferrer')&&!a.search&&!a.hash&&a.hostname==='olivernguyen2611.github.io')""")
    if offline:
        l('.p3 a[target=_blank]').first.click()
        l('.p3-note').wait_for()
    click('osce')
    assert l('[role=timer]').inner_text() in ('05:00','04:59')
    assert not l('.gd-ca,.moi,.p1-tools,.p2-alarm').count()
    click('s8')
    assert 'bốn câu' in l('.p3').inner_text()
    assert 'Hướng đến rễ' not in l('.p3').inner_text()
    p.evaluate('''()=>{const now=Date.now; Date.now=()=>now()+301000}''')
    l('.p3 .alert').wait_for()
    assert 'Hết giờ · 0/11' in l('.p3').inner_text()
    click('home')
    click('practice')
    for i in range(9):
        click('s'+str(i))
    l('#root').select_option('2')
    l('#why').select_option('0')
    click('submit')
    assert '11/11' in l('.p3').inner_text()
    click('home')
    click('quiz')
    for ans in [1,1,2,0,1,2,0,1,2,0]:
        click('q'+str(ans))
        assert l('.p3 section a').count()
        click('next')
    assert '9/10' in l('.p3').inner_text()
    click('review')
    click('q0')
    click('next')
    assert '1/1' in l('.p3').inner_text()
    click('home')
    click('film')
    assert l('.p3 svg.canh').count() and 'Giữ ổn định' in l('.p3').inner_text()
    assert p.evaluate("""async()=>{const v=document.querySelector('video');
        try{await v.play();v.pause();return v.duration}catch(e){return e.name}}""")==12
    l('track').evaluate('(t)=>t.track.mode="showing"')
    p.wait_for_function('document.querySelector("track").readyState===2')
    click('home')
    if not offline:
        p.route('**/hoc/l5.mp4',lambda route:route.abort())
        click('film')
        l('.p3 [role=status]').get_by_text('Không phát được',exact=False).wait_for()
        assert l('.p3 svg.canh').count()
        click('home')
    click('atlas')
    l('.san-khung.phang').wait_for()
    for level in ('C5','C6','C7','C8','L4','L5','S1'):
        l('#level').select_option(level)
        for side in ('L','R'):
            l('#side').select_option(side)
            assert l('.p3-stage .da .mat').count()
            assert p.evaluate("""([k,b])=>[...document.querySelectorAll('.p3-stage .da .mat')]
                .every(x=>x.dataset.k===k&&x.dataset.b===b)""",[level,side])
    click('home')
    l('.p3 a[href="#/tim"]').click()
    l('.p1-tools').wait_for()
    assert p.evaluate(snap)==before and not errors,errors
    if offline:
        p.goto(url+'#/hoc')
        p.reload()
        l('[data-id=osce]').wait_for()
    print(width,'offline' if offline else 'online','PASS',flush=True)
    ctx.close()
if __name__=='__main__':
    os.chdir(Path(__file__).resolve().parents[1])
    with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server,sync_playwright() as pw:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        url=f'http://127.0.0.1:{server.server_port}/'
        browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=['--disable-webgl'])
        for w in (390,360,430,1363):
            check(browser,w,w==390)
        browser.close()
        server.shutdown()
