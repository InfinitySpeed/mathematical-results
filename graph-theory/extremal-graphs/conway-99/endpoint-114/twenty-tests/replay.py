"""Rebuild six contradictions with integers only, without SciPy or an LP solver."""
import json
from study import generate,W,remaining

pack=json.loads((W/'exact-lp-certificates.json').read_text())
assert len(pack)==6
eligible=set(remaining())
seen=set()
for k,ids,F in pack:
    assert tuple(k) in eligible
    assert (tuple(k),tuple(ids)) not in seen
    seen.add((tuple(k),tuple(ids)))
    n,A,B,M,T=generate(tuple(k),tuple(ids))
    A=A+M+[{j:-q for j,q in d.items()} for d in M]
    B=B+T+[-q for q in T]
    out=[0]*n
    rhs=0
    assert len({i for i,t in F})==len(F)
    for i,t in F:
        assert type(i) is int and 0<=i<len(A) and type(t) is int and t>0
        rhs+=t*B[i]
        for j,q in A[i].items():
            out[j]+=t*q
    assert min(out)>=0 and rhs<0
    print(ids,k,'exact RHS',rhs)
print(len(pack),'exact contradictions over',len({j for j,k in seen}),'distinct slices.')
