"""Controls for the row search, using a ternary Golay quotient graph."""
import numpy as np
from triangle_completion import recover_shell, row_choices, assemble
from itertools import product, combinations
V=list(product(range(3),repeat=5))
for p in V:
    x=(1,0,0,0,0)
    cols=[]
    for i in range(11):
        cols.append(x)
        x=tuple((a+x[-1]*b)%3 for a,b in zip((0,)+x[:-1],p))
    if x==cols[0] and len(set(cols))==11:
        break
D=set(cols)|{tuple(-a%3 for a in c) for c in cols}
A=np.array([[tuple((x-y)%3 for x,y in zip(a,b)) in D for a in V] for b in V],int)
assert np.all(A@A+A==20*np.eye(243)+2)
T=[0,V.index(cols[0]),V.index(tuple(-x%3 for x in cols[0]))]
d=A[T].sum(0)
N=np.flatnonzero(d==1)
R=np.flatnonzero(d==0)
F=[N[A[t,N]==1] for t in T]
N=np.concatenate([F[0]]+[f[A[np.ix_(F[0],f)].argmax(1)] for f in F[1:]])
U=A[np.ix_(N,N)]
B=A[np.ix_(R,N)]
assert np.array_equal(recover_shell(B),U)
X=A[np.ix_(R,R)]
assert np.all(X@B==2-B-B@U)
print(len(N),len(R),X[0].sum())
rng=np.random.default_rng(99)
domains=[]
for i,row in enumerate(X):
    s=set(np.flatnonzero(row))
    pool=s|set(rng.choice(len(X),30,replace=False))
    opts=list(row_choices(B,2-B[i]-B[i]@U,pool,16))
    assert frozenset(s) in opts
    domains.append(opts)
assert np.array_equal(next(assemble(domains,B@B.T)),X)
print('243 OK',sum(map(len,domains)))
for _ in range(150):
    B=rng.integers(0,2,(12,6))
    t=B[rng.choice(12,4,replace=False)].sum(0)
    brute={frozenset(c) for c in combinations(range(12),4) if np.array_equal(B[list(c)].sum(0),t)}
    rows=list(row_choices(B,t,range(12),4))
    assert len(rows)==len(brute) and set(rows)==brute
print('150 OK')
