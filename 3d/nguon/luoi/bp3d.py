import json,gzip,numpy as np,functools
D='/home/claude/dl/_dagno_anatomy-model_0.1.2/package/model/'
A=json.load(open(D+'atlas.json'))
P={p['id']:p for p in A['parts']}
@functools.lru_cache(None)
def ch(i): return gzip.open(D+A['chunks'][i]['gzip']).read()
def get(id):
    p=P[id];b=ch(p['chunk']);n=p['vertexCount']
    v=np.frombuffer(b,'<f4',n*3,p['positions']).reshape(-1,3).astype(float)
    f=np.frombuffer(b,'<u4',p['indexCount'],p['indices']).reshape(-1,3).astype(int)
    return v,f
def byname(rx):
    import re
    return [p for p in A['parts'] if re.search(rx,p['name'],re.I)]
