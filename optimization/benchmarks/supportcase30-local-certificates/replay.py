from original import *
import json
from itertools import product
centers,cs,Q=read()
V={name:x for x,name in centers.items()}
rows={i:{V[x] for x in c}for i,c in cs.items()}
cols=defaultdict(set)
for i,xs in rows.items():
 for x in xs:cols[x].add(i)
S=set(map(int,Path('seed1002.txt').read_text().split()))
assert Counter(x>>8 for x in S)==Q
assert sum(bool(r&S) for r in rows.values())==1002
certs=sorted(Path('.').glob('cert[0-9]*.json'))
for p in certs:
 z=json.loads(p.read_text());J=z['J']; U=z['U'];A=set(J);V=set(U)
 assert len(A)==len(J) and len(V)==len(U) and all(0<=x<1024 for x in A)
 fixed=S-A
 F={i for i in rows if rows[i]&fixed};assert V==set(rows)-F
 d=z['denom'];y=dict(zip(U,z['y'],strict=True));t=z['z']
 assert d>0 and all(c>=0 for c in y.values());assert len(t)==4
 rhs=[Q[i]-sum(x>>8==i for x in fixed)for i in range(4)]
 n=d*len(F)+sum(a*b for a,b in zip(rhs,t))
 for x in J:
  n+=max(0,sum(y[i]for i in cols[x] if i in V)-t[x>>8])
 n+=sum(max(0,d-p) for p in y.values())
 assert n==z['numer'] and n//d==1002
 print(z['k'], len(J), n, d,n//d)
assert len(certs)==16
