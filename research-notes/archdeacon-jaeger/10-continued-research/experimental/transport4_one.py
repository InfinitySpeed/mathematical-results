from transport5_full import Q4
from disk_search import can
from itertools import product, permutations
B=[((0,1),(2,3)),((0,2),(1,3)),((0,3),(1,2))]
for k,Q in Q4.items():
 print(k,[(i,b) for i,(p,q) in enumerate(B) for b in (0,1) if all(can(t) in Q for a,c in product(range(5),repeat=2) for e,f in product(range(5),repeat=2) if a!=c and e!=f and (t:=tuple(dict(zip(p+q,[(a,c),(c,a),(e,f),(f,e)]))[x] for x in range(4))) is not None) and b==0])
 from transport5_full import any_spec
 from verify_planar_caps import caps
 L=any_spec(next(t for nm,t,n in caps() if nm=='k4'),4)
 print('tree closures',[p for p in permutations(range(4)) if {can(tuple(s[j] for j in p)) for s in L}<=Q][:12])
