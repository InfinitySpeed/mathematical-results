#!/usr/bin/env python3
"""Integer/rational certificate. Python 3 standard library only."""
from collections import Counter
from fractions import Fraction as F
from functools import lru_cache
from itertools import product, permutations, combinations_with_replacement
from math import comb
from pathlib import Path
import json

DEN=10**9
lo=(1246979603,-445041868,-1801937736)
R=[(F(x,DEN),F(x+1,DEN)) for x in lo]
def cubic(x): return x**3+x*x-2*x-1
assert all(cubic(a)*cubic(b)<0 for a,b in R)
assert R[2][1]<R[1][0]<R[1][1]<R[0][0]
s0,s1=-R[2][1],-R[2][0]
t0,t1=7*s0/(s0+2),7*s1/(s1+2)
assert (t0,t1)>(3,3) and t1<F(83,25)
Q=7**5
budget=(t0**13/7**8-1,t1**13/7**8-1)
assert F(2339,100000)<budget[0]<budget[1]<F(2340,100000)
q0=[(s0+R[i][0])/(s1+2) for i in range(2)]+[F(0)]
q1=[(s1+R[i][1])/(s0+2) for i in range(2)]+[F(0)]

def rot(a):
 i,j,k=a
 return (a,(j,k,i),(k,i,j))
def orb_cost(abc,q):
 return 2*sum(q[0]**i*q[1]**j*q[2]**k for i,j,k in rot(abc))
def profiles(k):
 return [(a,b,k-a-b) for a in range(k+1) for b in range(k-a+1)
         if (a,b,k-a-b)==min(rot((a,b,k-a-b)))]

allp=[(k,*a) for k in range(5,14) for a in profiles(k)]
bad=set();ok={}
hist={}
for k in range(5,14):
 can=profiles(k)
 for a in can:
  L,U=orb_cost(a,q0),orb_cost(a,q1)
  if L>budget[1]:bad.add((k,*a))
  else:
   assert U<budget[0],(k,a,L,U,budget)
   ok[k,*a]=(L,U)
 hist[k]=(len(can),sum((k,*a) in bad for a in can))
assert all(all(x>0 for x in p[1:]) for p in ok if p[0]==5)
high=[p for p,(L,U) in ok.items() if 2*L>budget[1]]
conflict=[(p,q) for p,q in combinations_with_replacement(sorted(ok),2)
          if ok[p][0]+ok[q][0]>budget[1]]
conflict_set=set(conflict)
assert all(ok[p][1]+ok[q][1]<budget[0]
           for p,q in combinations_with_replacement(sorted(ok),2)
           if (p,q) not in conflict_set)
print('profile counts (total, excluded):',hist, 'totals',len(allp),len(bad))
print('high-cost classes:',sorted(high),'incompatible class pairs:',len(conflict))

@lru_cache(None)
def power(k,d):
 P=[[1,0,0,0,0,0,0]]
 for _ in range(k):
  Z=[[0]*7 for _ in range(len(P)+1)]
  for i,A in enumerate(P):
   for j,a in enumerate(A):
    Z[i][j]+=a; Z[i+1][(j+d)%7]+=a; Z[i+1][(j-d)%7]+=a
  P=Z
 return P
def mult(P,R):
 S=[[0]*7 for _ in range(len(P)+len(R)-1)]
 for i,A in enumerate(P):
  for j,B in enumerate(R):
   for a,x in enumerate(A):
    for b,y in enumerate(B):
     S[i+j][(a+b)%7]+=x*y
 return S
def orbit_trace(n,p):
 k,a,b,c=p
 P=power(n-k,0)
 for d,j in enumerate((a,b,c),1): P=mult(P,power(j,d))
 return [6*t[0]-sum(t[1:]) for t in P]

def literal_check(H,r):
 n=len(H)
 data=Counter()
 truth=[0]*(n+1)
 for e in product((-1,0,1),repeat=n):
  if all(sum(x*v[j] for x,v in zip(e,H))%7==0 for j in range(r)):
   truth[sum(x!=0 for x in e)]+=1
 for y in product(range(7),repeat=r):
  if not any(y):continue
  C=Counter(min(x,7-x) for x in (sum(a*b for a,b in zip(y,v))%7 for v in H))
  a=min(rot(tuple(C[i] for i in (1,2,3))))
  data[(n-C[0],*a)]+=1
 assert all(v%6==0 for v in data.values())
 pol=[comb(n,j)*2**j for j in range(n+1)]
 for p,v in data.items():
  pol=[a+(v//6)*b for a,b in zip(pol,orbit_trace(n,p))]
 assert pol==[(7**r)*a for a in truth]
 return sum(truth)
H=[(1,0),(0,1),(1,2),(1,4),(3,1)]
assert literal_check(H,2)==1
assert literal_check(H[:-1]+[H[0]],2)>1
assert literal_check(H+[(0,0)],2)>1
assert literal_check([(1,0,0),(0,1,0),(0,0,1),(1,0,2),(0,1,3)],3)>=1

D=json.loads(Path(__file__).with_name('moment.json').read_text())
N={tuple(p):a for p,a in D}
assert sum(N.values())==2801 and all(p in ok and a>0 for p,a in N.items())
assert all(min(N.get(p,0),N.get(q,0))==0 if p!=q else N.get(p,0)<=1
           for p,q in conflict)
pol=[comb(13,j)*2**j for j in range(14)]
for p,v in N.items(): pol=[a+v*b for a,b in zip(pol,orbit_trace(13,p))]
assert pol==[Q]+[0]*13
inc=[sum(a*comb(13-p[0],j) for p,a in N.items()) for j in range(9)]
assert inc[:5]==[2801,5200,4446,2337,743],inc
assert (inc[3]-286*8)%49==0 and (inc[4]-715)%7==0
lines=(inc[3]-286*8)//49
planes4=(inc[4]-715)//7
planes5=0  # auxiliary choice in the aggregate relaxation, not the geometry of a code
T=[0]*6
T[5]=planes5;T[4]=planes4-5*planes5;T[3]=286+56*lines-4*T[4]-10*planes5
T[2]=4446-3*T[3]-6*T[4]-10*T[5]
T[1]=13*2850-2*T[2]-3*T[3]-4*T[4]-5*T[5]
T[0]=140050-sum(T)
assert min(T)>=0 and inc[5]>=8*planes5
print('moment model still feasible:',inc,'plane counts:',T,'(not a code)')
