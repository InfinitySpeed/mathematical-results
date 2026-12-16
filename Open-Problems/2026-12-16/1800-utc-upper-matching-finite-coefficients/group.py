from math import comb
from itertools import product,combinations_with_replacement
from collections import defaultdict
def mul(a,b):
 z=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b): z[i+j]+=x*y
 return z
def powp(a,n):
 p=[1]
 for _ in range(n):p=mul(p,a)
 return p
def read(*paths):
 d={}
 for file in paths:
  for row in open(file):
   w=row.split()
   if w[0]=='n': n=int(w[1]);d[n]=[]
   else:d[n].append(int(w[1]))
 return d
def fits(a,b):
 return all(x<=y for x,y in zip(a,b))
def run(paths,kbase=None):
 d=read(*paths)
 if kbase is None:kbase=d[6]
 a=[x for x in d if x%6==2];b=[x for x in d if x%6==4]
 patterns=[(x,) for x in d if x%6==0]+list(product(a,b))+list(combinations_with_replacement(a,3))+list(combinations_with_replacement(b,3))
 strict=set()
 for v in patterns:
  p=[1]
  for x in v:p=mul(p,d[x])
  q=powp(kbase,sum(v)//6)
  fail=[(k,x,y) for k,(x,y) in enumerate(zip(p,q)) if x>y]
  if fail:print('FAIL',v,fail)
  if fits(p,q):strict.update(k for k,(x,y) in enumerate(zip(p,q)) if x<y)
  if any(p[k]>=q[k] for k in range(4,len(p))) and v!=(6,):print('NONSTRICT',v,[k for k in range(4,len(p)) if p[k]>=q[k]])
 print('groups',len(patterns),'max union',max(map(sum,patterns)),'strict k',sorted(strict))
 for n in range(4,21,2):
  def parts(n,lo):
   if n==0:yield ()
   for i in d:
    if lo<=i<=n:
     for v in parts(n-i,i):yield (i,)+v
  vals={}
  for v in parts(n,4):
   p=[1]
   for x in v:p=mul(p,d[x])
   vals[v]=p
  if vals:
   M=[max(p[k] for p in vals.values()) for k in range(n//2+1)]
   print(n,M,['+'.join(map(str,v)) for v,p in vals.items() if p==M])
if __name__=='__main__':
 import sys
 run(sys.argv[1:])
