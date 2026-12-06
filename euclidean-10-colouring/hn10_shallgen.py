from fractions import Fraction as F
from math import isqrt, floor, ceil
from collections import Counter
import numpy as np
from scipy.optimize import minimize, nnls
C=8_000_000
Cd=C*C
B0=[
[2,0,2,0,2,0,0,0],[-1,1,-1,1,-1,1,0,0],
[0,0,2,0,-2,0,2,0],[0,0,-1,1,1,-1,-1,1],
[0,2,0,0,0,0,0,0],[-3,-1,0,0,0,0,0,0],
[0,0,0,2,0,0,0,0],[0,0,-3,-1,0,0,0,0]]
B=[tuple(z*(C//2) for z in v) for v in B0]
g=tuple(z*(C//1_000_000) for z in [-158408,-102234,-22637,-20600,-359019,-230046,-262198,46602])
a=19*C//20
def add(u,v):return tuple(x+y for x,y in zip(u,v))
def sub(u,v):return tuple(x-y for x,y in zip(u,v))
def mul(s,v):return tuple(s*x for x in v)
def om(v):
    assert all(x%2==0 for x in v)
    return tuple(x for a,b in zip(v[::2],v[1::2]) for x in (-(a+3*b)//2,(a-b)//2))
def dot(u,v):return sum(x*y*(3 if i&1 else 1) for i,(x,y) in enumerate(zip(u,v)))
def vec(B,c):return tuple(sum(ci*ai for ci,ai in zip(c,A)) for A in zip(*B))
def rz(B,lim):
    # Enumerate ALL z in Z^n with z^T Gram(B) z <= lim. Exact LDL^T.
    n=len(B); q=[[F(dot(u,v)) for v in B] for u in B]
    L=[[F(i==j) for j in range(n)] for i in range(n)]; D=[]
    for i in range(n):
        D.append(q[i][i]-sum(L[i][k]**2*D[k] for k in range(i)))
        assert D[i]>0
        for j in range(i+1,n):
            L[j][i]=(q[j][i]-sum(L[j][k]*L[i][k]*D[k] for k in range(i)))/D[i]
    z=[0]*n
    def dfs(i,r2):
        if i<0:yield tuple(z);return
        c=-sum(L[j][i]*z[j] for j in range(i+1,n))
        r2D=r2/D[i]
        m=isqrt(r2D.numerator//r2D.denominator)+1
        for k in range(floor(c)-m,ceil(c)+m+1):
            s=(k-c)**2
            if s<=r2D:
                z[i]=k
                yield from dfs(i-1,r2-s*D[i])
    return list(dfs(n-1,F(lim)))
def physical(rows):
    a0=np.asarray(rows,dtype=float)/C
    a0[...,1::2]*=np.sqrt(3)
    return a0

import argparse
pp=argparse.ArgumentParser()
pp.add_argument('--case',choices=['28812','21609'],default='21609')
args=pp.parse_args()
a=F(19,20)
if args.case=='21609':
    a=F(23,20)
    g=tuple(z*(C//1_000_000) for z in [-96601,-6005,19631,44812,459724,-149218,-377496,-146454])
S=10**6
verts=rz(B,12*Cd)
H={}
for c in verts:
    if all(z%2==0 for z in c):continue
    v=vec(B,c)
    if dot(v,v)!=12*Cd:continue
    H[tuple(z%3 for z in c)]=v
print('Shallow:',len(H))
assert len(H)==1920
W=[vec(B,k) for k in rz(B,9*Cd)]
wmat=physical(W)
with open('hn10_hole_cover_'+args.case+'.txt') as f:
 n,_,R=map(int,f.readline().split())
 T0=[tuple(map(int,f.readline().split())) for _ in range(n)]
T=[t for t in T0 if F(t[0],S)+F(4,3)>F(R,S)]
with open('hn10_shallow_cover_'+args.case+'.txt','w') as f:
    print(len(T),len(H),R,file=f)
    for t in T:print(*t,file=f)
    for v in H.values():
        ph=physical(v)/3
        xs=np.sum((wmat-ph)**2,axis=1)
        ids=np.flatnonzero(abs(xs-4/3)<1e-8)
        dirs=[sub(mul(3,W[i]),v) for i in ids]
        assert len(dirs)==9 and len(set(dirs))==9
        assert all(dot(x,x)==12*Cd for x in dirs)
        assert all(dot(x,y)*2==-3*Cd for i,x in enumerate(dirs) for y in dirs[:i])
        def uv(x):
            return [z for r in x for j in [F(S*r,3*C)] for z in (floor(j),ceil(j))]
        # Each relative vertex is v/3 in the chosen scaled axes
        print(len(dirs),file=f)
        for x in dirs:print(*uv(x),file=f)
        for shift in [g,add(g,om(g))]:
            off=sub(mul(3,shift),v)
            ids=np.argsort(np.sum((wmat+physical(off)/3)**2,axis=1))[:24]
            group=[add(mul(3,W[i]),off) for i in ids]
            print(len(group),file=f)
            for x in group:print(*uv(x),file=f)
print('Shallow input',len(H),len(T))

