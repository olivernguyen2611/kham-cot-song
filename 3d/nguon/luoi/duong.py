import pickle,json,numpy as np,sys
sys.path.insert(0,'/home/claude/work/kb')
from xuong import TEN
d=pickle.load(open('/home/claude/work/duong.pkl','rb'));T=pickle.load(open('/home/claude/work/ong.pkl','rb'));C,u=d['C'],d['u']
MUC=['C2','C3','C4','C5','C6','C7','C8']+['D%d'%i for i in range(1,13)]+['L%d'%i for i in range(1,6)]+['S1','S2','S3','S4-5']
n=121;U=np.linspace(0,u[-1],n);S=np.stack([np.interp(U,u,C[:,k]) for k in range(3)],1)
r=lambda x,k=5:round(float(x),k)
o=dict(L=r(u[-1]),c=[[r(p[1]),r(p[2])] for p in S],seg=[r(x) for x in d['us']],lo={k:[r(v[0]),r(v[1])] for k,v in d['lo'].items()},
 lc=[[r(-abs(p[0]+.0006)-.0006),r(p[1]),r(p[2])] for p in d['lc'][1:]],
 than={k:[r(d['than'][k][1][1]),r(d['than'][k][1][2]),r(d['utim'][k]),r(d['cao'][k])] for k in TEN},
 ong={k:[r(T[k]['rong']/2000),r(T[k]['sau']/2000),r(np.interp(-T[k]['tam'][1],-C[:,1],u))] for k in TEN})
json.dump(o,open('/home/claude/work/ra/duong.json','w'),separators=(',',':'));print(len(json.dumps(o)),o['L'],o['seg'][:6],o['lc'])
