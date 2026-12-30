"""Synthetic safety regressions. Run python tests/p0-ui.py with Playwright Chromium."""
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

def check(browser, width):
    page = browser.new_page(viewport={"width": width, "height": 844}, has_touch=True,
                            is_mobile=width < 700, service_workers="block", reduced_motion="reduce")
    page.set_default_timeout(15000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.copied=t}})")
    page.goto(url + "#/tim", wait_until="domcontentloaded")
    loc = page.locator
    def tap(selector):
        loc(selector).first.tap()
    def goto(path, selector):
        page.goto(url + "#/" + path, wait_until="commit")
        loc(selector).first.wait_for()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    tap(".lookup")
    for term in ["bí tiểu", "bi tieu", "TÊ YÊN NGỰA", "tê vùng kín", "tê quanh hậu môn",
                 "tiểu không tự chủ", "te tang sinh mon", "rối loạn cơ thắt", "đuôi ngựa",
                 "tê vùng yên ngựa", "tiểu khó", "không tiểu được", "đại tiện không tự chủ",
                 "Đau lưng, bí tiểu!"]:
        loc('input[type=search]').fill(term)
        assert loc('.hits a').first.get_attribute("href") == "#/luudo/duoingua", term
    for term in ["chấn thương", "tai nạn", "ngã cao", "té ngã", "khó thở"]:
        loc('input[type=search]').fill(term)
        expected = "#/tim" if term == "khó thở" else "#/luudo/bandau"
        assert loc('.hits a').first.get_attribute("href") == expected
    page.keyboard.press("Escape")
    assert not page.evaluate("D.tron.length || D.khoTho || D.bc")
    tap('[data-bc=lung]')
    tap('[data-fast=yen]')
    assert loc('.urgent').is_visible() and loc('.tronAm2').is_disabled()
    goto("diem/nhanh", ".co10")
    assert "Cần đánh giá khẩn" in loc("body").inner_text()
    goto("tim", ".fast")
    tap('[data-fast=yen]')
    assert not loc('.urgent .gap').count()
    tap('[data-bc=ct]')
    assert loc('.p1-context a').get_attribute("href") == "#/luudo/bandau"
    tap('.tabt [data-k=co]')
    tap('section[data-t=co] [data-k=cd][data-b=R]')
    tap('dialog[open] [data-gt=yeu]')
    assert "khẩn" in loc('.urgent').inner_text()
    assert 'Chỉ một dấu' in loc('.du-kien').inner_text()
    assert 'Hợp với cả 1' not in loc('.kqs').inner_text()
    assert 'Nên thử thêm' in loc('.kqs').inner_text()
    tap('section[data-t=co] [data-k=cai][data-b=L]')
    tap('dialog[open] [data-gt=nt]')
    tap('.chepkq')
    preview = loc('dialog[open] p').inner_text()
    assert 'Không đánh giá được: trái duỗi ngón chân cái' in preview
    assert 'Yếu: phải duỗi cổ tay' in preview and 'Đã thử, bình thường' not in preview
    page.keyboard.press("Escape")
    goto("diem/nhanh", ".co10")
    cell='.phieuo[data-k=L5][data-b=R]'
    tap(cell)
    tap('dialog[open] [data-gt=huy]')
    assert not loc(cell).inner_text()
    tap(cell)
    tap('dialog[open] [data-gt="3"]')
    assert loc(cell).inner_text() == '3'
    tap(cell)
    tap('dialog[open] [data-gt=""]')
    assert not loc(cell).inner_text()
    tap('.butc [data-k="3"]')
    tap(cell)
    assert loc(cell).inner_text() == '3'
    goto('diem/day', '.phieu.o')
    assert not loc('.butc [aria-pressed=true]').count()
    full='.phieu.o [data-l=m][data-k=L5][data-b=R]'
    tap(full)
    tap('dialog[open] [data-gt="0"]')
    assert 'L5 phải · Khám nhanh 3/5, ISNCSCI 0/5' in loc('.khac-phieu').inner_text()
    loc(full).press('3')
    assert loc('.khac-phieu').is_hidden()
    loc(full).press('4')
    goto('tim', '.fast')
    tap('.chepkq')
    copy=loc('dialog[open] button').first
    assert copy.is_disabled()
    preview=loc('dialog[open] p').inner_text()
    assert 'ISNCSCI 4/5' in preview
    tap('dialog[open] input')
    copy.tap()
    assert page.evaluate('window.copied') == preview
    page.once('dialog', lambda d: d.accept())
    tap('.moi')
    assert not page.evaluate('khacPhieu().length || D.tron.length || nhanh.m.R.L5 || phieu.R.m.L5')
    # A complete ISNCSCI fixture exercises the other preview and a missing sensory cell.
    page.evaluate("""() => {
      for(const b of ['R','L']){
        for(const k of MUC){phieu[b].lt[k]=2;phieu[b].pp[k]=2}
        for(const k of COCHINH)phieu[b].m[k]=5
      }
      phieu.vac=phieu.dap=phieu.tienSu=true;
      phieu.nonSCI=false;
      nhanh.m.L.C5=0;
    }""")
    goto("diem/day", ".phieu.o")
    tap(".chepkq")
    assert loc("dialog[open] button").first.is_disabled()
    assert "C5 trái · Khám nhanh 0/5, ISNCSCI 5/5" in loc("dialog[open] p").inner_text()
    page.keyboard.press("Escape")
    loc('.phieu.o [data-l=lt][data-k=C2][data-b=R]').press("Delete")
    assert not loc(".chepkq").count()
    assert not errors, errors
    print(width, "PASS")
    page.close()

if __name__ == '__main__':
    os.chdir(Path(__file__).resolve().parents[1])
    with ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/'
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"), args=['--disable-webgl'])
        for width in (390, 360, 430, 1363):
            check(browser, width)
        browser.close()
        server.shutdown()
