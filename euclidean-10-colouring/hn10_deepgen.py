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

import json
from pathlib import Path
from math import ceil
import argparse
pp=argparse.ArgumentParser()
pp.add_argument('--case',choices=['28812','21609'],default='28812')
pp.add_argument('--n',type=int,default=12)
pp.add_argument('--target',type=str,default='1.632')
args=pp.parse_args()
a=F(19,20)
if args.case=='21609':
    a=F(23,20)
    g=tuple(z*(C//1_000_000) for z in [-96601,-6005,19631,44812,459724,-149218,-377496,-146454])
S=10**6
target=F(args.target)
assert (target*S).denominator==1
N=args.n
def dists(i,j):
    s=a*F(i+j,2*N);q=a*F(j,6*N)
    return [s*s+3*q*q,(a-s)**2+3*q*q,(a/2-s)**2+3*(a/2-q)**2]
ts=[]
for i in range(N):
    for j in range(N-i):
        Ps=[[dists(i,j),dists(i+1,j),dists(i,j+1)]]
        if i+j<N-1:Ps += [[dists(i+1,j+1),dists(i+1,j),dists(i,j+1)]]
        for p in Ps:
            v=tuple(ceil(S*max(x)) for x in zip(*p))
            if F(v[0],S)+F(3,2)>target:
                ts.extend((v,(v[0],v[2],v[1])))
U=sorted(set(ts)); T=[x for x in U if not any(x!=y and all(u<=v for u,v in zip(x,y)) for y in U)]
ws=[vec(B,k) for k in rz(B,9*Cd)]
wmat=physical(ws)
D=json.loads(Path('hn10_certificate.json').read_text())
deep=[tuple(h) for h,p in D['hole_witnesses']]
assert len(deep)==135
found=[]
for h in deep:
    ids=np.flatnonzero(abs(np.sum((wmat-physical(h))**2,axis=1)-1.5)<1e-8)
    dirs=[sub(ws[i],h) for i in ids]
    assert len(dirs)==16 and len(set(dirs))==16
    assert all(dot(v,v)*2==3*Cd for v in dirs)
    axes=[v for v in dirs if v>mul(-1,v)]
    assert len(axes)==8
    assert set(dirs)==set(axes+[mul(-1,v) for v in axes])
    for i,v in enumerate(axes):
        assert all(dot(u,v)==0 for u in axes[:i])
        assert all(x%2==0 for x in v)
    qgroups=[]
    for shift in [g,add(g,om(g))]:
        of=sub(shift,h)
        qz=np.argsort(np.sum((wmat+physical(of))**2,axis=1))[:24]
        vv=[add(ws[i],of) for i in qz]
        def uv(q,v):
            frac=F(2*S*dot(q,v),3*Cd)
            return [floor(frac),ceil(frac)]
        qgroups.append([[x for v in axes for x in uv(q,v)] for q in vv])
    found.append(qgroups)
# Save witnesses and conservative vertical upper squared distances for C++.
with open('hn10_hole_cover_'+args.case+'.txt','w') as f:
    print(len(T),len(found),int(target*S),file=f)
    for x in T:print(*x,file=f)
    for item in found:
        for ps in item:
            print(len(ps),file=f)
            for x in ps:print(*x,file=f)
print('Deep inputs',len(T),len(found), 'vertical q0 max',max(x[0] for x in T))

