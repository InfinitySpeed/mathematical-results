from functools import lru_cache
from fractions import Fraction
from itertools import product
from pathlib import Path
import json
from scan import coeff,check,shapes
def tableaux(lam,mu):
 loc=[(i,j) for i in range(len(lam)) for j in range(mu[i],lam[i])]
 n=len(loc);i={p:x for x,p in enumerate(loc)}
 pre=[]
 for a,b in loc:
  pre.append(sum(1<<i[t] for t in ((a-1,b),(a,b-1)) if t in i))
 FULL=(1<<n)-1
 @lru_cache(None)
 def rec(S,row):
  if S==FULL:return (1,)
  A=[0]*(n-S.bit_count()+1)
  avail=FULL^S
  while avail:
   x=avail&-avail;avail^=x;j=x.bit_length()-1
   if pre[j]&~S:continue
   r=loc[j][0];z=int(row>=0 and r>row)
   for k,v in enumerate(rec(S^x,r)):A[k+z]+=v
  return tuple(A)
 return list(rec(0,-1))[:n]
def clear(p):
 p=[Fraction(x) for x in p]
 while p and not p[-1]:p.pop()
 return p
def remainder(a,b):
 a=a[:]
 while a and len(a)>=len(b):
  j=len(a)-len(b);f=a[-1]/b[-1]
  for i,v in enumerate(b):a[i+j]-=f*v
  while a and not a[-1]:a.pop()
 return a
def oracle(a):
 while a and not a[0]:a=a[1:]
 a=clear(a);b=clear([i*a[i] for i in range(1,len(a))])
 if not b:return len(a)-1,len(a)-1,0
 W=[a,b]
 while 1:
  u=remainder(a,b)
  if not u:break
  a,b=b,[-v for v in u];W.append(b)
 def vv(negative):
  signs=[(1 if q[-1]>0 else -1)*(-1 if negative and len(q)%2==0 else 1) for q in W]
  return sum(a!=b for a,b in zip(signs,signs[1:]))
 return vv(True)-vv(False),len(W[0])-1,len(W[-1])-1
if __name__=='__main__':
 tests=0
 for n in range(2,9):
  for r in range(2,n+1):
   for a,b,_ in shapes(n,r):
    assert coeff(a,b)==tableaux(a,b);tests+=1
 for a,b in [((15,9),(7,0)),((17,17,11),(16,8,0)),((17,17,10),(16,7,0))]:
  p=coeff(a,b);assert p==tableaux(a,b);print('control',a,b,oracle(p),flush=True);assert not check(p)
 print('brute',tests,flush=True)
 for filename in ['r4.log','r5.log','r6.log']:
  if not Path(filename).exists():continue
  for s in Path(filename).read_text().splitlines():
   if s.startswith('FAIL '):
    a,b,p=json.loads(s[5:]);assert p==tableaux(a,b)
    re,deg,g=oracle(p);assert re<deg-g
    print('failure',a,b,oracle(p),p,flush=True)
