from fractions import Fraction as F
from itertools import product
from math import gcd,isqrt
from pathlib import Path
import random,re
import mpmath as mp
mp.mp.dps=100
def gap(n):
 return min(F(1,100*n**3),F(225*2**(n-1),n**4*(15+4*n)**2)*F(n-2,n*n)**((n-2)//2))
for n in (4,8,16,32,64,128,256):
 f=gap(n); print('uniform',n,mp.nstr(mp.mpf(f.numerator)/f.denominator,20))
 if n==128: assert f>F(335,10**109)
# Exact signed-closure norm via negacyclic characteristic product.
def mat(c):
 n=len(c);return [[c[i-j] if i>=j else -c[i-j+n] for j in range(n)] for i in range(n)]
def det(M):
 a=[list(r) for r in M];n=len(a); prev=1; sign=1
 for j in range(n-1):
  if not a[j][j]:
   i=next((i for i in range(j+1,n) if a[i][j]),None)
   if i is None:return 0
   a[i],a[j]=a[j],a[i];sign=-sign
  p=a[j][j]
  for i in range(j+1,n):
   for k in range(j+1,n):
     val=p*a[i][k]-a[i][j]*a[j][k];q,r=divmod(val,prev);assert not r;a[i][k]=q
   a[i][j]=0
  prev=p
 return sign*a[-1][-1]
counts=0
for n in (4,8,16,32):
 rng=random.Random(n)
 samples=product((-1,1),repeat=n-1) if n<=8 else (tuple(rng.choice((-1,1)) for _ in range(n-1)) for _ in range(120))
 roots=[mp.expjpi(mp.mpf(2*j+1)/n) for j in range(n)]
 for cc in samples:
  c=(1,)+cc
  a=(-c[-1]-c[0],)+tuple(c[i-1]-c[i] for i in range(1,n))
  k=sum(i!=0 for i in a)
  assert k%2
  N=det(mat(c))
  assert N>0 and N%2**(n-1)==0 and N%2**n!=0
  scores=[abs(mp.polyval(c[::-1],z))**2 for z in roots]
  r=[abs(mp.polyval(a[::-1],z))**2 for z in roots]
  assert mp.almosteq(sum(scores),n*n) and mp.almosteq(sum(r),4*n*k)
  assert abs(mp.sqrt(mp.fprod(scores))/N-1)<mp.mpf("1e-80")
  controls=(mp.mpf(2)**(n-1)*((n-2)/mp.mpf(n*n))**((n-2)//2),
            mp.mpf(2)**n*((n-2)/mp.mpf(4*n*k))**((n-2)//2))
  assert scores[0]>=controls[0] and r[0]>=controls[1]
  assert abs(r[0]-abs(roots[0]-1)**2*scores[0])<mp.mpf("1e-80")
  counts+=1
print('matrices / independent spectral identities',counts)
# Check local geometric inequalities at multiple exact angular and radial regimes.
jens=stab=0
for n in (4,8,16,32,64,128,256):
 a=mp.pi/n
 for j in range(1001):
  x=mp.pi*j/1000
  R=mp.sin(a/2)+mp.cos(a/2)*(x-a)/2-mp.sin(x/2)
  assert R+mp.eps>= (x-a)**2/(12*n)
  jens+=1
 for mode in ('regular','low','high','random','normal-angle'):
  rng=random.Random(n)
  for rep in range(12):
   t=mp.mpf(10)**(-rep-6)
   # Shape with no requirement of signed closure: this directly tests the stability lemma.
   p=[mp.mpf('0')]+[t*rng.randrange(-3,4) for _ in range(n-1)]
   if mode=='regular': p=[mp.mpf('0')]*n
   rho=[1-t*(rng.randrange(4) if mode in ('low','high','random') else 0) for _ in range(n)]
   if mode=='high':rho=[1]*(n-1)+[1-3*t]
   z=[rho[j]*mp.expj(mp.mpf(j)*a+p[j]) for j in range(n)]
   z=z+[-x for x in z];m=2*n
   edges=[z[(j+1)%m]-z[j] for j in range(m)]
   normals=[mp.arg(edges[j])-mp.pi/2 for j in range(m)]
   for j in range(1,m):
    while normals[j]<normals[j-1]:normals[j]+=2*mp.pi
   widths=[normals[0]-(normals[-1]-2*mp.pi)]+[normals[j]-normals[j-1] for j in range(1,m)]
   mid=[normals[j]-widths[j]/2 for j in range(n)]
   rot=sum(mid[j]-j*a for j in range(n))/n
   delta=n*2*mp.sin(a/2)-sum(map(abs,edges))/2
   if delta<0: assert abs(delta)<100*mp.eps;delta=mp.mpf('0')
   if delta>F(1,100*n**3).numerator/mp.mpf(F(1,100*n**3).denominator): continue
   h=mp.sqrt(sum(abs(z[j]-mp.expj(rot+j*a))**2 for j in range(n)))
   bound=(mp.sqrt(2*n)+n/(2*mp.pi)*mp.sqrt(6*n))*mp.sqrt(delta)
   assert h<=bound+100*mp.eps
   stab+=1
print('tangent evaluations / near-regular diagnostics',jens,stab)
