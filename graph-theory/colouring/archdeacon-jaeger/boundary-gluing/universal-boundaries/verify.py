from itertools import product, permutations
from collections import Counter
import json
from pathlib import Path
x = json.loads(Path(__file__).with_name('certificates.json').read_text())
n, E, P, R = (x[k] for k in ('n','edges','ports','roots'))
assert n==15 and len(set(P))==5 and len(E)==20
assert {tuple(r) for r in R} == {(i,j) for i in range(5) for j in range(5) if i!=j}
assert all(0<=v<n for edge in E for v in edge) and all(0<=v<n for v in P)
assert all(u!=v for u,v in E) and len({tuple(sorted(e)) for e in E})==len(E)
assert set(Counter([v for e in E for v in e]+P).values()) == {3}
assert len(set(v for e in E for v in e)) == n
# Fix representatives under all actual permutations of the alphabet and global reversal.
perms=list(permutations(range(5)))
ri={tuple(r):i for i,r in enumerate(R)}
maps=[[ri[(f[a],f[b]) if not flip else (f[b],f[a])] for a,b in R]
      for f in perms for flip in (0,1)]
U=set()
for p in product(range(20),repeat=5):
    out=[R[i][0] for i in p]; inc=[R[i][1] for i in p]
    if sorted(out)==sorted(inc):
        U.add(p)
assert len(U)==23280
W=set()
for c in x['witnesses']:
    p,l=c['p'],c['a']
    assert len(l)==len(E)+len(P) and l[len(E):]==p
    assert all(0<=i<20 for i in l)
    b=[[0]*5 for _ in range(n)]
    def add(u,i,sgn):
        a,c=R[i];b[u][a]+=sgn;b[u][c]-=sgn
    for (u,v),i in zip(E,l): add(u,i,1);add(v,i,-1)
    for v,i in zip(P,p): add(v,i,1)
    assert not any(sum(map(abs,row)) for row in b)
    orbit={tuple(m[i] for i in p) for m in maps}
    assert orbit<=U and not (W & orbit)
    W.update(orbit)
assert len(x['witnesses'])==112 and W==U
# Check connectedness, girth, internal bridges and nontrivial small shores.
ds=[]
for i,(u,v) in enumerate(E):
    seen={u:0}
    q=[u]
    for a in q:
        for j,(b,c) in enumerate(E):
            if j==i: continue
            if a==b and c not in seen: seen[c]=seen[a]+1; q.append(c)
            if a==c and b not in seen: seen[b]=seen[a]+1; q.append(b)
    assert len(seen)==n and v in seen
    ds.append(seen[v]+1)
assert min(ds)==5
def cyc(A, inside):
    # Union-find cycle detection, also on disconnected induced subgraphs.
    p=list(range(n))
    def root(a):
        while p[a]!=a:a=p[a]
        return a
    for u,v in inside:
        a,b=root(u),root(v)
        if a==b:return True
        p[a]=b
    return False
small=[]
for m in range(1,1<<n):
    A={v for v in range(n) if (m>>v)&1}
    cut=sum((u in A)!=(v in A) for u,v in E)+sum(v in A for v in P)
    if cut<=5 and cyc(A,[(u,v) for u,v in E if u in A and v in A]):
        small.append((len(A),cut))
assert sorted(small)==[(5,5),(15,5)]
print('Verified:',len(U),'ordered balanced boundary assignments;',len(x['witnesses']),
      'disjoint symmetry classes; girth 5; no smaller cyclic shore.')

