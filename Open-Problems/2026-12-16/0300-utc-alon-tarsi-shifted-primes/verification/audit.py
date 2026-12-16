"""Third, literal arithmetic control and coverage report; Python stdlib only."""
from pathlib import Path
from math import comb, factorial, isqrt
from collections import Counter
import csv
def prime(n):
 return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
def rows(*files):
 return [tuple(map(int,r)) for f in files for r in csv.reader(Path(f).read_text().splitlines())]
def p5_literal(p, polys):
 a,b=polys
 def nb(m,k):
  return pow(-6,k,p)*comb(m+k-1,k)%p if k>=0 else 0
 def h(i):
  k=i+10
  x=sum(a[j]*factorial(s+4)*nb(3*s+15,k-j-s) for j in range(6,min(k+1,len(a))) for s in range(min(k-j,p-5)+1))
  y=sum(b[j]*nb(15,k-j) for j in range(6,min(k+1,len(b))))
  return (x+y)*pow(48,-1,p)%p
 return (-pow(120,6,p)*pow(5,-1,p)+sum(pow(-1,i-6)*factorial(i-6)*pow(120,7-i,p)*h(i) for i in range(6,p+6)))%p
def wilson(p):
 # Reverse factorial index, using (p-1-k)! = (-1)^(k+1)/k! in F_p.
 power=1;fac=1;ex=1
 inv=[0,1]+[0]*(p-2)
 for k in range(2,p):inv[k]=-(p//k)*inv[p%k]%p
 for k in range(1,p):
  fac=fac*inv[k]%p
  power=(-6*power)%p
  ex=(ex+power*fac)%p
 return -ex%p
def k6(p,m):
 x=y=1;c=pow(6,-1,m)
 for j in range(1,p):x=x*j*c%m;y=(y+x)%m
 return y
def legacy(n):
 return prime(n-1) or prime(n+1) or (prime(n//2) and n//2 not in [16843,2124679])
polys=[list(map(int,l.split())) for l in Path('closed_form_polynomials.txt').read_text().splitlines() if l and not l.startswith('#')]
small=rows('p5-controls.csv')
assert all(p5_literal(p,polys)==s for p,s in small)
print('literal p+5 coefficient extraction controls',len(small))
checks=rows('controls-a.csv','exceptional.csv')
assert all(wilson(p)==r for p,r,_,_ in checks)
p=59729;val=k6(p,p*p);assert val%p==44798==wilson(p)
print('p+3 Wilson reverse controls',len(checks),'exception (p,K mod p,K mod p^2):',p,val%p,val)
assert (lambda k:12*(-6*(4*k-5))%23)(k6(23,23))==1
for paths,lo,hi,shift in [
 (('extension-a.csv','extension2-a.csv'),1000001,1200000,3),
 (('p5-extension.csv','p5-extension2.csv'),300001,330000,5),
]:
 ev=rows(*paths)
 assert [p for p,*_ in ev]==[p for p in range(lo,hi+1,2) if prime(p)]
 left=[];fail=[]
 for p,r,*flags in ev:
  n=p+shift
  if shift==3:
   assert flags==[int(4*r%p==5%p),int(legacy(n))]
   if flags[0]:fail.append(p)
   d=12*(-6*(4*r-5))%p
  else:
   if not r:fail.append(p)
   d=24*r*pow(5,-1,p)%p
  if d and not (legacy(n) or (shift==5 and prime(n-3) and n-3!=59729)):
   left.append((n,p,d,r))
 print('scan',shift,len(ev), 'exception list',fail,'not covered by compared legacy lanes',len(left), 'examples',left[:10])
 print('last',ev[-1])
