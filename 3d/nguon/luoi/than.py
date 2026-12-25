import json,re,numpy as np
from svgelements import Path
s=open('/home/claude/app-linh-tinh/kham-cot-song/than.js').read()
i=s.index('const THAN=')+len('const THAN=');THAN=json.JSONDecoder().raw_decode(s[i:])[0]
def mau(d,n=None,buoc=1.5):
    p=Path(d);subs=[]
    for sp in p.as_subpaths():
        q=Path(sp);L=q.length(error=1e-3);m=max(8,int(L/buoc)) if n is None else n
        pts=[]
        # đi từng đoạn để giữ góc nhọn
        for sg in q:
            if type(sg).__name__=='Move':continue
            l=sg.length(error=1e-3);k=max(1,int(np.ceil(l/buoc)))
            for t in np.arange(k)/k:
                z=sg.point(t);pts.append((z.x,z.y))
        subs.append(np.array(pts))
    return subs
if __name__=='__main__':
    print(THAN.keys());print({k:(type(v).__name__,len(v)) for k,v in THAN.items()})
    print({m:[x[0] for x in THAN['da'][m]] for m in THAN['da']})
    for m in THAN['co']:print(m,[(x[0],x[1]) for x in THAN['co'][m]])
    print(THAN['diem']);print({k:{a:len(b) for a,b in THAN[k].items()} for k in('dau','toc')})
    for v in THAN['vien']:
        a=mau(v);print([len(q) for q in a],a[0].min(0),a[0].max(0))
