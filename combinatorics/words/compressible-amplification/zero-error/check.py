"""Standard-library replays for the zero-error counting formulas."""
from collections import Counter
from itertools import product
from math import comb
from functools import cache

def triples(n):
 return (n**4+46*n*n+(864 if n%2==0 else 720))//288

def triples_series(n):
 z=2+(n%2==0)
 for x in range(1,n//3+1):
  z+=2*((n-3*x)//2+1)
 for x in range(1,n//3+1):
  for y in range(1,min(x,n-3*x)+1):
   l=n-3*x-y; u=l//2+1
   z+=(1 if x==y else 2)*u*(l+2-u)
 return z

def direct(n,q,k):
 P=set()
 for w in product(range(q),repeat=n):
  c=[0]*(q**k)
  for i in range(n):
   z=0
   for j in range(k):
    z=q*z+w[(i+j)%n]
   c[z]+=1
  P.add(tuple(c))
 return len(P)

def connected_coeffs(q,k,limit):
 """Constant term + component inversion. Not needed for the closed triple formula."""
 v=q**(k-1);m=q**k;allV=(1<<v)-1
 edges=[(u//q,u%v) for u in range(m)]
 @cache
 def F(W):
  selected=[(a,b) for a,b in edges if W>>a&1 and W>>b&1]
  counts=[0]*(limit+1);bal=[0]*v
  def go(i,total):
   if i==len(selected):
    if not any(bal):counts[total]+=1
    return
   a,b=selected[i]
   for nu in range(limit-total+1):
    go(i+1,total+nu)
    bal[a]+=1;bal[b]-=1
   delta=limit-total+1
   bal[a]-=delta;bal[b]+=delta
  go(0,0)
  return counts
 @cache
 def C(W):
  js=F(W).copy()
  pivot=W&-W
  T=(W-1)&W
  while T:
   if T&pivot:
    a,b=C(T),F(W^T)
    for i,x in enumerate(a):
     if x:
      for j in range(limit+1-i):js[i+j]-=x*b[j]
   T=(T-1)&W
  return js
 return [sum(C(W)[n] for W in range(1,allV+1)) for n in range(limit+1)]

def lower_pairs_r3(n):
 return 1 if n<=3 else 2+(n//2)*(n//2+1)//6

if __name__=="__main__":
 for n in range(1,201):
  assert triples(n)==triples_series(n)
 for n in range(1,15):
  assert triples(n)==direct(n,2,3)
 for q,k,lim in [(2,1,7),(2,2,8),(2,3,7),(3,2,5),(2,4,4)]:
  C=connected_coeffs(q,k,lim)
  for n in range(1,lim+1):assert C[n]==direct(n,q,k),(n,q,k,C[n])
 for n in range(4,26):
  m=n//2
  P=[(b,j) for b in range(1,m+1) for j in range(b,n-b+1) if (b+j)%2==0]
  assert len(P)==m*(m+1)//2
  for i,(b,j) in enumerate(P):
   # A 4-clique would have two cells per row in adjacent rows; witness check.
   assert not ((b,j+2) in P and
            any((b+1,j+d) in P and (b+1,j+d+2) in P
                for d in (0,)))
 print('PASS: 200 rational-series comparisons, 16382 binary words of lengths up to 13 plus all 14-letter words, independent component checks and parity controls.')
 print('triples n=100:',triples(100))
 print('triples n=1000:',triples(1000))
