#!/usr/bin/env python3
import sys, random, itertools as it
from collections import defaultdict
files=sys.argv[1:];sys.argv=sys.argv[:1]
from exact import exact,parts
def unpack(g):
    n=ord(g[0])-63
    b=''.join(f'{ord(c)-63:06b}' for c in g[1:])
    return n,{p for p,x in zip(((i,j) for j in range(n) for i in range(j)),b) if x=='1'}
def pack(E,V):
    s=''.join('1' if (i,j) in E else '0' for q,j in enumerate(V) for i in V[:q])
    s+='0'*((-len(s))%6)
    return chr(len(V)+63)+''.join(chr(int(s[i:i+6],2)+63) for i in range(0,len(s),6))
def ec(g):
    n=ord(g[0])-63
    if not n:return {():1}
    return {tuple(sum(j>=i for j in mu) for i in range(1,mu[0]+1)):x for mu,x in zip(parts(n,n),exact(g))}
def check(g):
    n,E=unpack(g)
    for a in range(n,0,-1):
        I=[s for s in it.combinations(range(n),a) if not any(e in E for e in it.combinations(s,2))]
        if I:break
    actual=ec(g)
    assert not any(x for lam,x in actual.items() if len(lam)>a)
    want=defaultdict(int)
    for s in I:
        for mu,x in ec(pack(E,[v for v in range(n) if v not in s])).items():
            if x:
                assert len(mu)<=a
                want[tuple(j+1 for j in mu)+(1,)*(a-len(mu))]+=x
    assert all(x==want[lam] for lam,x in actual.items() if len(lam)==a)
for path in files:
    lines=open(path).read().splitlines()
    r=sorted(random.Random(len(lines)+41).sample(lines,min(120,len(lines))))
    for g in r:check(g)
    print(path,len(r),"exact top-slice controls",flush=True)
