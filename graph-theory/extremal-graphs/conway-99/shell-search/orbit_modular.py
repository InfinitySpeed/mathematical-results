"""Independent linear, capacity, and parity checks on orbit restrictions."""
import json,itertools as it
import numpy as np
from shell import grams,B_from_rows
from symmetry import G
a=np.load('inputs/six_prisms.npz')
H=a['H'];Q=grams(H); ids=np.triu(Q,k=1)>0; target=Q[ids]
S=[tuple(map(int,s))for s in a['supports']]
def binary_mask(a):
    s=0
    for i,x in enumerate(a):
        if x&1:s|=1<<i
    return s
for name,gs in G.items():
    seen=set();rows=[];num=0
    for s in S:
        if s in seen:continue
        fam=[s];cache={s};num+=1
        for t in fam:
            for g in gs:
                v=tuple(sorted(g[i]for i in t))
                if v not in cache:cache.add(v);fam.append(v)
        seen|=cache;B=B_from_rows(fam);P=B@B.T;I=B.T@B;np.fill_diagonal(I,0)
        if np.max(I)>2 or np.any(P>Q):continue
        rows.append(np.r_[P[ids],len(fam)])
    R=np.array(rows)
    t=np.r_[target,60];N=len(t)
    h=binary_mask(t);basis={}
    for v in R:
        s=binary_mask(v)
        while s:
            k=s.bit_length()
            if k not in basis:basis[k]=s;break
            s^=basis[k]
    while h and h.bit_length()in basis:h^=basis[h.bit_length()]
    print(json.dumps({'group':name,'orbits':num,'valid':len(rows),'uncovered_capacities':int(np.sum(R.sum(axis=0)<t)),
                      'parity_rank':len(basis),'parity_contradiction':bool(h)}))
