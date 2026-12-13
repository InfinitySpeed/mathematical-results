"""Finite exact exclusion for the color-cycle/five-prism-cycle subclass."""
import itertools as it,json
import numpy as np
from shell import grams,B_from_rows
from symmetry import G
a=np.load('inputs/six_prisms.npz')
H=a['H'];Q=grams(H)
want=np.triu(Q,k=1)>0
target=Q[want]
S=[tuple(map(int,s))for s in a['supports']]
seen=set();O=[];sizes=[]
for t in S:
    if t in seen:continue
    orbit=[t];cache={t}
    for v in orbit:
        for g in G['c3_phase5']:
            w=tuple(sorted(g[x]for x in v))
            if w not in cache:cache.add(w);orbit.append(w)
    seen|=cache
    sizes.append(len(orbit))
    B=B_from_rows(orbit)
    I=B.T@B;np.fill_diagonal(I,0)
    A=B@B.T
    if np.max(I)>2 or np.any(A>Q):continue
    O.append(A[want])
assert max(sizes)==min(sizes)==15 and len(seen)==5760
# Any invariant selection of 60 is exactly four orbits. Enumerate pair sums;
# cross-orbit overlap restrictions are relaxed, so a failed match is stronger.
pairs={}; matched=0; tested=0; fit=0
for i,j in it.combinations(range(len(O)),2):
    tested+=1
    s=O[i]+O[j]
    if np.any(s>target):continue
    fit+=1
    k=s.astype(np.uint8).tobytes()
    compl=(target-s).astype(np.uint8).tobytes()
    for x,y in pairs.get(compl,[]):
        if len({x,y,i,j})==4:matched+=1
    pairs.setdefault(k,[]).append((i,j))
print(json.dumps({'orbits':len(sizes),'valid_orbits':len(O),'pairs_tested':tested,
                  'pairs_under_target':fit,'compatible_four_orbit_multisets':matched}))
assert matched==0
