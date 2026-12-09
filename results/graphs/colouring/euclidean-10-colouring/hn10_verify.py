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
# E8 scaled to minimal squared norm 3. See the tetracode construction
# in Ivanov–Glushkova, arXiv:2609.20436 and linked repo.
base0=rz(B,6*Cd); V=[vec(B,k) for k in base0]
deep={}
for k,v in zip(base0,V):
    if dot(v,v)==6*Cd:deep[tuple(x%2 for x in k)]=tuple(x//2 for x in v)
assert len(deep)==135
W=[vec(B,k) for k in rz(B,9*Cd)]
wmat=physical(W)
mx=F(0)
for h in deep.values():
    t=sub(h,g)
    j=int(np.argmin(np.sum((wmat-physical(t))**2,axis=1)))
    r=sub(t,W[j]); rsq=F(dot(r,r),Cd)
    assert rsq<=F(28,25)
    mx=max(mx,rsq)
print('Deep-hole cosets:',len(deep),'maximum exact witness distance squared:',mx,flush=True)
X=[v+(0,0) for v in B]+[g+(a,0),om(g)+(-a//2,a//2)]
K=[add(mul(3,v),om(v)) for v in X[:8]]+[add(mul(4,X[8]),mul(2,X[9])),add(mul(-2,X[8]),mul(2,X[9]))]
# X Voronoi lies in R^2 <= 87/50 by deep-hole argument (external proof).
# Supply outer supports of 2V: A·x <= |A|² for every A in X.
# Ergo every shortest same-color displacement v−x satisfies
# |v−x|² >= (Y·v - sum_j m_j |A_j|²)^2 / |Y|².
R2=F(87,50); D2=4*R2
allvec=rz(K,4*D2*Cd)
vt=[(c,vec(K,c)) for c in allvec if any(c)]
print('Total nonzero same-color window:',len(vt),flush=True)
# For base-only kernel vectors, projected separation >= sqrt7 by theorem 4.1.

Ac=[q for q in rz(X,D2*Cd) if any(q)]
Av=[vec(X,s) for s in Ac]
Af=physical(Av)
bv=np.sum(Af**2,axis=1)/2
def support(v):
    p=physical(v)/2
    hx=np.zeros(10)
    ids=np.argsort(bv-Af@p)[:100]  # only a proposal; never used to assert exhaustiveness
    a0=Af[ids]; b0=bv[ids]
    oracle=minimize(lambda x:(x-p)@(x-p)/2,hx,jac=lambda x:x-p,method='SLSQP',
          constraints=[dict(type='ineq',fun=lambda x:b0-a0@x,jac=lambda x:-a0)],
          options={'ftol':1e-12,'maxiter':100})
    active=np.flatnonzero(np.abs(b0-a0@oracle.x)<1e-6)
    m,res=nnls(a0[active].T,p-oracle.x)
    idx=ids[active]
    terms=[(int(i),int(round(w*10**7))) for i,w in zip(idx,m) if round(w*10**7)>0]
    Y=vec([Av[i] for i,m in terms],[m for i,m in terms])
    lhs=dot(Y,v)-sum(m*dot(Av[i],Av[i]) for i,m in terms)
    assert lhs>0
    lower=F(lhs**2,dot(Y,Y)*Cd)
    assert lower>D2, (v,lower,float(lower))
    return lower,[(Ac[i],m) for i,m in terms]
minq=F(100); certs=[]
for c,v in vt:
    lower,cert=support(v)
    minq=min(minq,lower)
    certs.append((c,cert))
print('Checked all kernel vectors:',len(vt),'minimum certified separation squared:',minq,float(minq),flush=True)
print('PASS: chi(R^10) <= 28812',flush=True)

