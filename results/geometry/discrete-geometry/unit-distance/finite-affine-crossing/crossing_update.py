"""Finite deductions from published crossing lines and Uyar's preprint.
All asserted endpoints use exact integer and rational arithmetic.
"""
from fractions import Fraction as F
from math import comb
from functools import lru_cache

LINE=[(1,3,1),(7,25,3),(37,155,9),(45,203,9),(54,266,9)]
CUBIC=[(F(695,100),F(29)),(F(203,30),F(41209,1500)),(F(739,100),F(17689,648))]
EXT=[('7.34','26.99'),('7.369','26.98'),('7.57','26.96'),('20','26.584'),('78','26.432'),('309','26.4212'),('463','26.4199'),('772','26.41971')]
PUB=[('18','26.908'),('71','26.692'),('194','26.575')]
def fb(a,p,k):
 q=p*p
 b=int(a)
 T=(b+1)*(a-F(b,2))
 # Binomial expectation of piecewise-linear f_a.
 return sum(F(comb(k,i))*q**i*(1-q)**(k-i)*(a-F(i,2) if i<=b else T/(i+1)) for i in range(k+1))
def secant(a,b,p,k):
 s=fb(a,p,k)-fb(a,p,k+1)
 assert s>0
 return F(k,2)+fb(a,p,k)/(2*s), b/(2*p*s)
def marked(a,b,c,p):
 return a/p**2+(6-a)*p**10, b/p**3+c*(6-a)*p**10
@lru_cache(maxsize=None)
def lines_at(n,arm):
 lines=[(F(a,d),F(b,d)) for a,b,d in LINE]
 if arm==2:
  lines.extend([(F(25,6),F(35,2)),(F(5),F(45,2)),(F(6),F(1355,46))])
 # Exact sampling over n requires O(n) per call; each affine numerator
 # is evaluated only at its maximizers near a derivative sign change.
 return lines
def wedges(n,m):
 d,r=divmod(2*m,n)
 return n*d*(d-1)//2+r*d
def affmax(n,m,a,b):
 # ratio (a*m*k*(k-1)-b*(k-2)*n*(n-1))*(n-2)*(n-3) /
 # k(k-1)(k-2)(k-3). For simplicity use exhaustive k for n<=2000.
 numA=a*m;numB=b*n*(n-1)
 if n<=2000:
  ix=range(4,n+1)
 else:
  # For large n, selecting any k is safe. Candidates around the
  # first-order optimum plus the trivial k=n; not an optimizer claim.
  k=int(3*numB/(2*numA)) if m else n
  ix=sorted({4,n,*[max(4,min(n,k+j)) for j in range(-16,17)]})
 return max((numA*k*(k-1)-numB*(k-2))/(k*(k-1)*(k-2)*(k-3)) for k in ix)*(n-2)*(n-3)
def capped(n,m,arm):
 cap=(n*(n-1)-wedges(n,m))//4
 if cap<0:return True
 cs=CUBIC+([(F(a),F(b)) for a,b in PUB] if arm else [])+([(F(a),F(b)) for a,b in EXT] if arm==2 else [])
 if any(m>=k*n and m**3>d*n*n*cap for k,d in cs):return True
 # m>=24: only at these endpoints, isolate topological premises.
 return any(affmax(n,m,a,b)>cap for a,b in lines_at(n,arm))
def bound(n,arm):
 lo,hi=0,comb(n,2)+1
 while hi-lo>1:
  mid=(lo+hi)//2
  if capped(n,mid,arm):hi=mid
  else:lo=mid
 assert capped(n,lo+1,arm)
 return lo
if __name__=="__main__":
 for n in (100,200,300,500,750,1000,1500,2000,3000,5000,10000,30000,100000,1000000):
  a,b,c=(bound(n,i) for i in range(3))
  print(n,a,b,c, a-c,flush=True)
