from pathlib import Path
from itertools import combinations
from math import isqrt
from fractions import Fraction as F
import sys
n=128; D=10**76
first=[tuple(map(int,x.split())) for x in Path(sys.argv[1]).read_text().splitlines()]
assert len(first)==65 and first[0][1]==first[-1][1]==0
P=first+[(x,-y) for x,y in reversed(first[1:-1])]
def diff(a,b):return (a[0]-b[0],a[1]-b[1])
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def sq(a):return sum(u*u for u in a)
def hull(X):
 X=sorted(set(X))
 def half(L):
  H=[]
  for p in L:
   while len(H)>1 and det(diff(H[-1],H[-2]),diff(p,H[-1]))<=0:H.pop()
   H.append(p)
  return H
 return half(X)[:-1]+half(reversed(X))[:-1]
assert len(set(P))==128
for j,p in enumerate(P):
 for k,q in enumerate(P):
  if k not in (j,(j+1)%n):assert det(diff(P[(j+1)%n],p),diff(q,p))>0
assert all(sq(diff(a,b))<D*D for a,b in combinations(P,2))
Y=hull(diff(a,b) for a in P for b in P)
assert len(Y)==2*n
B={diff(P[(i+1)%n],P[i]) for i in range(n)}
sg=[]
for j in range(n):
 x=diff(Y[j+1],Y[j])
 assert (x in B)^ (tuple(-t for t in x) in B)
 sg.append(1 if x in B else -1)
k=(sg[-1]==sg[0])+sum(x!=y for x,y in zip(sg[1:],sg))
assert k%2
K=10**95
# Interval for cos(pi/128) via six half-angle steps.
a=b=0
for j in range(6):
 a=isqrt(K*(K+a)//2)
 b=isqrt(K*(K+b)//2)+1
u=256*(isqrt(K*(K-a)//2)+1)
ell=256*isqrt(K*(K-b)//2)
# All edge-length floors use exact integer roots.
L=sum(isqrt(sq(diff(a,b))) for a,b in zip(P,P[1:]+P[:1]))
upper=F(u,K)-F(L,D); lower=F(ell,K)-F(L+n,D)
assert F(3942,10**47)<lower<=upper<F(3942892261996575,10**59)
print('public witness: layout',len(P),'diameter pairs',len(P)*(len(P)-1)//2,'orientation tests',len(P)*(len(P)-2),'difference-body vertices',len(Y),'twisted sign transitions',k)
print('public witness deficit interval approx',float(lower),float(upper))
