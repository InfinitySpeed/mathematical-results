from collections import Counter
import json,itertools
from functools import lru_cache
from discover import base, layers
INF=10000
def dep(a,b):return next((i for i,(x,y) in enumerate(zip(a,b)) if x!=y),INF)
def ranks(n,E,lim,root=0,W=None):
 A=[[] for _ in range(n)]
 for a,b in E:A[a].append(b);A[b].append(a)
 W=W or [1]*n
 def shape(v,p):return (W[v],tuple(sorted(shape(u,v) for u in A[v] if u!=p)))
 return fold(shape(root,-1),lim)
@lru_cache(None)
def fold(tree,lim):
 root,kids=tree
 O=[Counter({(root,()):1})]+[Counter() for _ in range(lim)]
 for kid in kids:
  C=fold(kid,lim);N=[Counter() for _ in range(lim+1)]
  for i,A in enumerate(O):
   for j,B in enumerate(C[:lim-i+1]):
    for (a,L),m in A.items():
     for (b,R),w in B.items():
      Q=(*L,*R)
      N[i+j][(a+b,tuple(sorted(Q)))]+=m*w
      if i+j<lim:N[i+j+1][(a,tuple(sorted((*Q,b))))]+=m*w
  O=N
 return O
def un(R):
 O=[Counter() for _ in R]
 for k,L in enumerate(R):
  for (a,P),v in L.items():O[k][tuple(sorted((a,*P)))]+=v
 return O
def decoration(n,E,R,S,u):
 q=R[0];assert q==S[0];F=list(E)
 for i in range(n):
  _,G,r=R if u==i else S
  idx={r:i};c=0
  for v in range(q):
   if v!=r:idx[v]=n+(q-1)*i+c;c+=1
  F.extend((idx[a],idx[b]) for a,b in G)
 return n*q,tuple(F)
def near_path(n):return (n,tuple((i-1,i) for i in range(1,n)),0)
def pure_projection(O,q,k):return [Counter({tuple(x//q for x in a):v for a,v in L.items() if all(x%q==0 for x in a)}) for L in O[:k+1]]
def short_transfer(L,g,rest,w):
 O=Counter()
 for (s,B),v in L.items():
  for (a,P),k in g.items():O[tuple(sorted((w*(s-1)+a,*(w*x for x in B),*P)))]+=v*k
 return {k:v for k,v in O.items() if v}
D=json.load(open('examples.json'))
B={int(i):p for i,p in D['base'].items()};G={int(i):p for i,p in D['gadget'].items()}
checks=[]
def rec(name,n,meta):checks.append({'hypothesis':name,'instances':n,'description':meta})

# 1: independent DSU verification and coarse projection.
ncheck=0
for n,E,adj in itertools.islice(base(7),6):
 for q in (2,3,4,5):
  L=ranks(n,E,3); assert un(L)==layers(n,E,3)
  P=near_path(q); m,H=decoration(n,E,P,P,None)
  R=un(ranks(m,H,3))
  assert pure_projection(R,q,3)==un(L)
  if m<=21:assert R==layers(m,H,3)
  ncheck+=1
rec('uniform integral projection',ncheck,'arbitrary path gadgets, all-q coefficient projection through 3 cuts')
# 2: complete same-base depth grid and leading coefficients, independent tree-cut DP.
ncheck=0
for t,bases in sorted(B.items()):
 for j,gadgets in sorted(G.items()):
  for n,E,u,v in bases[:2]:
   for R,S in gadgets[:2]:
    k=t+j; q=R[0]; Y=decoration(n,E,R,S,u); Z=decoration(n,E,R,S,v)
    A,C=(un(ranks(*Z0,k)) for Z0 in (Y,Z))
    assert dep(A,C)==k,(t,j,n,q,u,v)
    T0,T1=ranks(n,E,t,u)[t],ranks(n,E,t,v)[t]
    R0,R1=ranks(R[0],R[1],j,R[2])[j],ranks(S[0],S[1],j,S[2])[j]
    G0=R0.copy();G0.subtract(R1);T0=T0.copy();T0.subtract(T1)
    Q=A[k].copy();Q.subtract(C[k]);Q={i:v for i,v in Q.items() if v}
    assert Q==short_transfer(T0,G0,None,q)
    ncheck+=1
rec('same-base leading depth and coefficient identity',ncheck,'all t,j=1,2,3; exact tree-cut DP and independent leading transfer')
# 3: distinct base pair minimum formula; force some tied d=t+j and some differing.
core=list(base(6));h=(G[1][0]);ncheck=0;ties=Counter()
for (n,E,adj),(_,F,b) in itertools.combinations(core,2):
 for u,v in ((0,0),(1,3),(2,4)):
  n0=4; LA=ranks(n,E,n0,u); LB=ranks(n,F,n0,v)
  t,d=dep(LA,LB),dep(un(LA),un(LB))
  assert t<INF and d<INF
  R,S=h;q=R[0]
  k=min(d,t+1)
  A,C=(un(ranks(*D0,k)) for D0 in (decoration(n,E,R,S,u),decoration(n,F,R,S,v)))
  assert dep(A,C)==k
  ties[('uniform first' if d<t+1 else 'marker first' if d>t+1 else 'tie')]+=1
  ncheck+=1
# Known equal-cut prefix pair from Aliste-Prieto et al., Theorem 12, k=l=0.
def glue(P,Q,identify):
 n,E,r=P;m,F,s=Q
 idx={s:r} if identify else {};o=n
 for z in range(m):
  if z not in idx:idx[z]=o;o+=1
 H=[*E,*[(idx[a],idx[b]) for a,b in F]]
 if not identify:H.append((r,idx[s]))
 return o,tuple(H),r
P=(3,((0,1),(1,2)),1); Q=(3,((0,1),(1,2)),0)
YY=glue(glue(P,P,True),glue(Q,Q,True),False)
ZZ=glue(glue(P,Q,True),glue(Q,P,True),False)
n,E,_=YY;_,F,_=ZZ
for u in range(n):
 for v in range(n):
  LA=ranks(n,E,3,u); LB=ranks(n,F,3,v)
  t,d=dep(LA,LB),dep(un(LA),un(LB));assert d==3 and t<INF
  for j in (1,2):
   R,S=G[j][0];k=min(d,t+j)
   A,C=(un(ranks(*D0,k)) for D0 in (decoration(n,E,R,S,u),decoration(n,F,R,S,v)))
   assert dep(A,C)==k
   ties[('uniform first' if d<t+j else 'marker first' if d>t+j else 'tie')]+=1
   ncheck+=1
rec('different-base minimum formula',ncheck,str(dict(ties)))
# 4: a compact decoder from unrooted decorated layers.
def join(X,Y,D):
 O=[Counter() for _ in range(D+1)]
 for i,A in enumerate(X[:D+1]):
  for j,B in enumerate(Y[:D+1-i]):
   for (a,L),v in A.items():
    for (b,P),u in B.items():O[i+j][(a+b,tuple(sorted((*L,*P))))]+=v*u
 return O
def transfer(s,others,M,Q,D):
 out=M
 for _ in range(s-1):out=join(out,Q,D)
 for b in others:
  R=[Counter({(0,()):1})]+[Counter() for _ in range(D)]
  for _ in range(b):R=join(R,Q,D)
  S=[Counter() for _ in R]
  for i,L in enumerate(R):
   for (a,P),v in L.items():S[i][(0,tuple(sorted((a,*P))))]+=v
  out=join(out,S,D)
 return un(out)
def decode(O,n,R,S,j,K):
 q=R[0];U=pure_projection(O,q,K+j)
 Q=ranks(S[0],S[1],K+j,S[2]);M=ranks(R[0],R[1],K+j,R[2]);Delta=[]
 for a,b in zip(M,Q):
  a=a.copy();a.subtract(b);Delta.append({x:m for x,m in a.items() if m})
 (a,P),coef=next(iter(Delta[j].items()));out=[]
 for k in range(K+1):
  d=k+j;D=O[d].copy()
  for i,L in enumerate(U):
   if i>d:break
   for H,m in L.items():
    S0=transfer(H[0],H[1:],Q,Q,d-i)[d-i]
    D.subtract({x:m*v for x,v in S0.items()})
  for i,Ri in enumerate(out):
   for (s,H),m in Ri.items():
    Y=transfer(s,H,Delta,Q,d-i)[d-i]
    D.subtract({x:m*v for x,v in Y.items()})
  L=Counter()
  for H,m in U[k].items():
   left=m
   for s in set(H)-{1}:
    Q0=list(H);Q0.remove(s)
    key=tuple(sorted((q*(s-1)+a,*(q*x for x in Q0),*P)))
    c=D[key]
    assert c%coef==0;z=c//coef;assert z>=0
    if z:L[s,tuple(Q0)]=z
    left-=z
   assert left>=0
   if left:
    assert 1 in H;Q0=list(H);Q0.remove(1);L[1,tuple(Q0)]=left
  out.append(L)
 return out
# Uniform subtraction at layers up to K+j requires unrooted core projection also at those depths.
# Use that full projection, but recover only the requested rooted prefix.
ncheck=0
for t,bs in sorted(B.items()):
 for n,E,u,v in bs[:2]:
  for j in (1,2):
   R,S=G[j][0]
   for w in (u,v):
    K=3; O=un(ranks(*decoration(n,E,R,S,w),K+j))
    L=decode(O,n,R,S,j,K)
    assert L==ranks(n,E,K,w)
    ncheck+=1
rec('constructive rooted-prefix decoder',ncheck,'up to depth 3; rooted output obtained from unrooted decorated cuts only')

with open('verification.json','w') as f:json.dump(checks,f,indent=2)
print(json.dumps(checks))
