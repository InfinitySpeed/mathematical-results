import sys, os, json
from itertools import product
from collections import Counter
import time, PyNormaliz as nm
nm.NmzSetNumberOfNormalizThreads(2)
d=int(sys.argv[1]); z=int(sys.argv[2]) if len(sys.argv)>2 else 0
V=[v for v in product((-1,0,1) if z else (-1,1), repeat=d) if any(v)]
n=len(V); A=[list(a) for a in zip(*V)]
I=[[int(i==j) for j in range(n)] for i in range(n)]
t=time.monotonic()
C=nm.Cone(equations=A,inequalities=I)
C.Compute("HilbertBasis")
B=C.HilbertBasis()
assert B and len(set(map(tuple,B)))==len(B)
assert all(any(s) and all(x>=0 for x in s) and all(sum(x*v[k] for x,v in zip(s,V))==0 for k in range(d)) for s in B)
print(d,z,n,len(B),Counter(map(sum,B)),time.monotonic()-t,flush=True)
with open(f'hilbert-{d}-{z}.json','w') as f:json.dump(B,f)

