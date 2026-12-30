"""Tạo lại số phiên bản, mã kiểm tra trong index.html và sw.js.
Chạy: python3 cong-cu/dung.py          ghi tệp
      python3 cong-cu/dung.py --kiem   chỉ kiểm, thoát 1 nếu chưa khớp"""
from pathlib import Path
import base64, hashlib, json, re, sys

VERSION = '18'
GOC = Path(__file__).resolve().parent.parent
DUOI = {'hoc': {'.mp4', '.vtt'}, '3d': {'.bin', '.json', '.js'}, 'anh': {'.webp'}, 'font': {'.woff2'}}
LE = ['manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-mask.png']

def ma(b): return base64.b64encode(hashlib.sha256(b).digest()).decode()
def doc(ten): return (GOC / ten).read_bytes()

trang = doc('index.html').decode('utf-8')
khung = re.sub(' integrity="sha256-[^"]+"', '', trang)
cu = re.search(r'style\.css\?v=([\w-]+)', khung)[1]
khung = khung.replace(cu, '@BAN@')
nhe = re.findall(r'"([\w.\-]+)\?v=@BAN@"', khung)
mau = doc('cong-cu/sw-mau.js').decode('utf-8')
ban3d = re.search(r"BAN3D='\?m=(\w+)'", doc('khung.js').decode('utf-8'))[1]
nang = {}
for thu, duoi in DUOI.items():
    for p in sorted((GOC / thu).iterdir()):
        if p.is_file() and p.suffix in duoi:
            nang[f'{thu}/{p.name}' + (f'?m={ban3d}' if thu == '3d' else '')] = ma(p.read_bytes())
for t in LE: nang[t] = ma(doc(t))

# Số phiên bản đổi theo nội dung, nên trình duyệt không lấy nhầm tệp cũ cùng địa chỉ.
gop = hashlib.sha256((khung + mau + json.dumps(nang)).encode() + b''.join(doc(t) for t in nhe)).hexdigest()[:6]
ban = f'{VERSION}-{gop}'
tep = {f'{t}?v={ban}': ma(doc(t)) for t in nhe}
moi = khung.replace('@BAN@', ban)
for u, h in tep.items(): moi = moi.replace(f'"{u}"', f'"{u}" integrity="sha256-{h}"')
tep['./'] = ma(moi.encode('utf-8'))
# Bài học tải riêng. Lỗi học liệu không được chặn cài đặt luồng khám.
core = [k for k in tep if not k.startswith('p3.js?')]
tep.update(nang)
sw = '// Tệp này do cong-cu/dung.py tạo ra, không sửa tay.\n' + ''.join(
    f'const {k}={json.dumps(v, indent=1, ensure_ascii=False)};\n'
    for k, v in dict(version=ban, files=tep, core=core, optional=[k for k in tep if k not in core]).items()) + mau

khop = trang == moi and doc('sw.js').decode('utf-8') == sw
if '--kiem' in sys.argv:
    print('Khớp' if khop else 'Chưa khớp, chạy python3 cong-cu/dung.py', ban)
    sys.exit(not khop)
(GOC / 'index.html').write_bytes(moi.encode('utf-8'))
(GOC / 'sw.js').write_bytes(sw.encode('utf-8'))
print('Đã khớp sẵn' if khop else 'Đã dựng lại', ban, len(core), 'tệp chính,', len(tep), 'tệp')
