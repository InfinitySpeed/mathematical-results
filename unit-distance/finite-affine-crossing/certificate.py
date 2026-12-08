"""Standard-library-only verification of the strengthened finite bounds."""
from fractions import Fraction as F
from math import comb
from crossing_update import fb
from pathlib import Path
import json

def wedges(n,m):
 d,r=divmod(2*m,n)
 return n*d*(d-1)//2+r*d

def quick(a,p,k):
 q=p*p
 b=int(a)
 T=(b+1)*(a-F(b,2))
 ans=T*(1-(1-q)**(k+1))/((k+1)*q)
 for i in range(min(b,k)+1):
  ans+=comb(k,i)*q**i*(1-q)**(k-i)*(a-F(i,2)-T/(i+1))
 return ans

def check(n,arm,u,proofs):
 m=u+1
 assert m>2*n and m<=comb(n,2)
 w=wedges(n,m)
 if proofs:
  verified=False
  pp=F(93,100)
  avail=[(F(5),F(203,9)),(5/pp**2+pp**10,F(203,9)/pp**3+7*pp**10)]
  if arm==2:
   avail.append((5/pp**2+pp**10,F(45,2)/pp**3+F(160,23)*pp**10))
  for proof in proofs:
   i,p,k,aa,bb=proof.split(':')
   i,p,k,aa,bb=int(i),F(p),int(k),int(aa),int(bb)
   a,b=avail[i]
   y,z=quick(a,p,k),quick(a,p,k+1)
   assert y==fb(a,p,k) and z==fb(a,p,k+1)
   gap=y-z
   assert 0<p<1 and gap>0
   A=F(k,2)+y/(2*gap)
   B=b/(2*p*gap)
   assert F(aa,10**14)<=A and F(bb,10**14)>=B
   verified|=4*(aa*m-bb*n)+10**14*w>10**14*n*(n-1)
  assert verified
 else:
  if arm==1:d,t=F("26.692"),71
  elif n==1000000 or n==100000:d,t=F("26.432"),78
  else:raise ValueError((n,arm))
  assert m>=t*n
  assert 4*m**3>d*n*n*(n*(n-1)-w)

def load_certificate():
 rows=[]
 sizes={1000,2000,5000,10000,30000,100000}
 for line in Path('ordering-results.txt').read_text().splitlines():
  n,a,u,*proofs=line.split()
  n,a,u=int(n),int(a),int(u)
  if n in sizes:rows.append((n,a,u,proofs))
 rows += [(1000000,1,183933053,[]),(1000000,2,183361365,[])]
 return rows
if __name__=="__main__":
 rows=load_certificate()
 assert len(rows)==14
 for n,arm,u,ps in rows:
  check(n,arm,u,ps)
  print(n,arm,u,flush=True)
