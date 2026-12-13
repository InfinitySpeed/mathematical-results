"""Small exact symmetry restricted search, not an unrestricted exclusion."""
import json,itertools as it,numpy as np
from shell import verify_B,B_from_rows,grams
from pathlib import Path
src=np.load('inputs/six_prisms.npz');H=src['H'];S=src['supports']
Q=grams(H)
def own(s):
    out=[]
    for rot,cflip,bflip in it.product(range(5),range(3),range(2)):
        v=[]
        for a in map(int,s):
            c=a//12; p=(a%12)//2;b=a%2
            wh=0 if p==0 else 1+(p-1+rot)%5
            v.append(((c+cflip)%3)*12+wh*2+(b^bflip))
        out.append(tuple(sorted(v)))
    return sorted(set(out))
seen=set();orbs=[];valid=[];checks=0
for s in S:
    t=tuple(s.tolist())
    if t in seen:continue
    orbit=own(s);seen.update(orbit);orbs.append(orbit)
    B=B_from_rows(orbit)
    I=B.T@B;np.fill_diagonal(I,0)
    if np.max(I)>2:continue
    D=B@B.T
    if np.max(D-Q)>0:continue
    valid.append((orbit,B,D))
best=10000;winner=None
for i,(oi,B,D) in enumerate(valid):
    for oj,B2,D2 in valid[:i]:
        checks+=1
        if not np.array_equal(D+D2,Q):continue
        miss=int(np.sum(B.T@B2>2))
        if miss<best:best=miss;winner=(oi,oj)
        if miss==0:
            rows=oi+oj;result=verify_B(H,rows)
            assert result['gram'] and result['simple_intersections'] and result['local_matching']
            Path('six_prisms-B.json').write_text(json.dumps(rows,indent=2)+'\n')
            break
    if best==0:break
print(json.dumps({'orbits':len(orbs),'internally_valid':len(valid),'orbits_pair_checks':checks,'best_conflicting_pairs_at_gram_equality':None if winner is None else best,'found_exact_B':best==0}),flush=True)
