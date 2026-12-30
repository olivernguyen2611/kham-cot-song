"""P2. Run python tests/p2-ui.py with Playwright and Chromium."""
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
    def goto(h,s):
        p.goto(url+'#/'+h,wait_until='commit')
        l(s).first.wait_for()
        assert not errors,errors

    goto('tim','.p2-round')
    if width==390:
        # Check every card, including secondary muscle groups and the trauma gate.
        p.evaluate("""() => {
          function check(art){
            const card=document.querySelector('.p2-card[open]');
            if(!card||!card.querySelector('a')||(art&&!card.querySelector('svg'))||
              /undefined|NaN/.test(card.innerHTML)) throw Error(card?.innerText||'missing card');
            card.close()
          }
          for(const [l,ds] of [['co',DONGTAC],['px',PHANXA],['m',KHAMCO]])
            for(const k of Object.keys(ds)){
              KhamLai.theCo(l,k,'L');check(true)
            }
          for(const k of [...Object.keys(TENNP),...Object.keys(TENTUY),'romberg','tandem','got','slump','keo','ultt']){
            KhamLai.nghiemPhap(k);check(false)
          }
          D.chanThuong='co';KhamLai.nghiemPhap('spur');
          const card=document.querySelector('.p2-card[open]');
          if(!card.querySelector('.gap')||card.querySelector('svg'))throw Error('trauma gate');
          card.close();D.chanThuong='?';
          KhamLai.giaiThich({loai:'re',k:'C6',b:'R',kh:['Duỗi cổ tay'],kg:['Trái chiều']},[]);
          const root=document.querySelector('.p2-card[open]');
          if(!root.textContent.includes('C5–C6')||!root.textContent.includes('Trái chiều'))throw Error('C6');
          root.close()
        }""")
    for route in ['benh','phuluc','phuluc/mo','mo/nhandia','muc/re/L5']:
        goto(route,'.nd')
        assert 'So sánh để học' not in l('main').inner_text()
        assert not l('[data-learn=re],[data-learn=non],[data-learn=mo]').count()
    tap('[data-learn=t1]')
    assert 'Mức ngực thứ nhất' in l('.learnSheet').inner_text()
    tap('.learnSheet header button')
    goto('tim','.p2-round')
    tap('.lookup')
    for query in ['OLIF','đuôi ngựa','dây thần kinh']:
        l('input[type=search]').fill(query)
        assert 'So sánh để học' not in l('.hits').inner_text()

    for term in ['bí tiểu','bi tieu','tê yên ngựa','rớt bàn chân','đi không vững',
                 'đuôi ngựa','đau thần kinh tọa','bàn chân rũ','te vung kin','tê quanh hậu môn',
                 'tiểu không tự chủ','đi như say rượu','hay làm rơi đồ','không cài được nút áo',
                 'khó cầm đũa','đau tăng khi ho','đi một đoạn phải ngồi nghỉ']:
        l('input[type=search]').fill(term)
        assert l('.hits a').count(),term
    p.keyboard.press('Escape')
    assert not p.evaluate('D.tron.length||D.bc')
    tap('.tabt [data-k=khac]')
    tap('section[data-t=khac] .p2-strip button')
    assert 'Hoffmann' in l('.p2-card').inner_text()
    assert l('.p2-card svg').count()
    tap('.p2-card header button')
    assert not p.evaluate('D.tuy.length')
    tap('[data-bc=lung]')
    tap('[data-np=las]')
    assert 'Lasègue' in l('.p2-card').inner_text()
    tap('.p2-card header button')
    tap('section[data-t=co] [data-k=cai][data-b=R]')
    tap('.gd-chon .p2-link')
    assert 'bên phải' in l('.p2-card').inner_text()
    tap('.p2-card header button')
    tap('.gd-chon [data-gt=yeu]')
    tap('.p1-explain')
    assert 'L4–L5' in l('.p2-card').inner_text()
    tap('.p2-card header button')
    assert p.evaluate("D.co.R.cai==='yeu'")
    p.once('dialog',lambda d:d.accept())
    tap('.moi')
    goto('diem/day','.phieu.o')
    def enter(k,v):
        l(f'.phieu.o [data-l=m][data-k={k}][data-b=R]').press(v)
    for k,v in [('C5','5'),('C6','4'),('C7','4'),('C8','4'),('L5','3')]:
        enter(k,v)
    p.once('dialog',lambda d:d.dismiss())
    tap('.p2-round button:last-child')
    assert p.evaluate("phieu.R.m.C6===4 && !KhamLai.coLanTruoc()")
    p.once('dialog',lambda d:d.accept())
    tap('.p2-round button:last-child')
    assert p.evaluate("!Object.keys(phieu.R.m).length && KhamLai.coLanTruoc()")
    assert l('.p1-undo').is_disabled()
    for k,v in [('C5','5'),('C6','3'),('C7','n'),('C8','3')]:
        enter(k,v)
    assert l('.p2-alarm').is_visible()
    tap('.p2-alarm')
    rows=l('.p2-down').all_text_contents()
    assert len(rows)==2 and 'C6' in rows[0] and 'C8' in rows[1],rows
    assert l('.p2-card tbody tr:has-text("Chưa thể so sánh")').count()==2
    assert l('.p2-card .p2-content').evaluate('x=>x.scrollWidth<=x.clientWidth+1')
    tap('.p2-card header button')
    enter('C6','4')
    enter('C8','4')
    # Decline resolved, but prior L5 3/5 has not been reassessed.
    assert "L5 phải 3/5" in p.evaluate("KhamLai.banChep()")
    assert 'Cảnh báo lần trước' in l('.p2-alarm').inner_text()
    tap('.p1-undo')
    assert 'Giảm' in l('.p2-alarm').inner_text()
    goto('tim/buoc/6','.p1-report')
    tap('.p1-report>button')
    preview=l('dialog[open] p').inner_text()
    assert 'C8 phải · 4 → 3' in preview and 'C7 phải · 4 →' not in preview
    tap('dialog[open] button')
    assert p.evaluate('window.copied')==preview
    p.once('dialog',lambda d:d.accept())
    tap('.moi')
    assert not p.evaluate("KhamLai.coLanTruoc()||KhamLai.banChep()")
    assert not errors,errors
    print(width,'PASS')
    ctx.close()
if __name__=='__main__':
    os.chdir(Path(__file__).resolve().parents[1])
    with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server,sync_playwright() as pw:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        url=f'http://127.0.0.1:{server.server_port}/'
        browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=['--disable-webgl'])
        for w in (390,360,430,1363):
            check(browser,w)
        browser.close()
        server.shutdown()
