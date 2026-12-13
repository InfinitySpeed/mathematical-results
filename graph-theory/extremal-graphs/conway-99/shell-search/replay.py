"""Small exact controls over verified outputs; no optimization."""
from pathlib import Path
import json
import numpy as np
from shell import grams,verify_B,B_from_rows
Q=Path('inputs')
for name in ('six_prisms','connected'):
    a=np.load(Q/(name+'.npz')); H=a['H']; S=a['supports']
    f=Path(name+'.local.1948.best')
    with f.open() as p:
        val,err,over=map(int,p.readline().split())
        rows=[list(map(int,l.split()))for l in p if l.strip()]
    ans=verify_B(H,rows)
    B=B_from_rows(rows)
    dif=B@B.T-grams(H)
    sse=int(np.sum(np.triu(dif,1).astype(np.int32)**2))
    broken=int(np.count_nonzero(np.triu(dif,1)))
    assert sse==err and ans['n']==60 and ans['simple_intersections'] and ans['local_matching']
    assert val==sse and not over
    print(json.dumps({'name':name,'off_diagonal_errors_squared':sse,'wrong_pairs':broken,**ans}))
a=np.load(Q/'six_prisms.npz');H=a['H'];S=a['supports']
BB=B_from_rows(S)
assert len(S)==5760 and np.array_equal(BB@BB.T,96*grams(H))
assert np.array_equal(C:=BB.sum(axis=1),np.full(36,960))
print('Six-prism fractional control: all 5760 supports with weight 1/96 exactly meet pair and row demands.')
