#!/usr/bin/env python3
"""Check symbolic min-plus SUBsolutions for the two-mark lower bound at every h>=12."""
import json
from fractions import Fraction as Q
from itertools import product
from pathlib import Path
forms={(tuple(k[0]),*k[1:]):tuple(map(Q,a)) for k,a in json.loads(Path(__file__).with_name('fits.json').read_text())}
assert len(forms)==1472
def classify(h,d):
 if d<=4: return ('lo',d)
 if h-d<=4:return ('hi',h-d)
 return ('mid',d%2)
def typ(h,x):
 d=min(x,2*h+1-x)
 return (0 if x==0 else (1 if x<=h else -1),h%2,*classify(h,d))
def atoms():
 return [(i,False) for i in range(6)]+[(6,True),(7,True)]
def join(x,y,sign=1):return tuple(a+sign*b for a,b in zip(x,y))
def cat(i,j):
 if not i:return j
 if not j:return i
 return 1+(i+j-2)%3
def row(h,x,z,m,i,d):
 a,b,c=forms[typ(h,x),z,m,i]; dv=min(x,2*h+1-x)
 return a,b*Q(2)**(dv-d),c
pairs=[(a,b) for a in range(4) for b in range(4) if not a&b]
count=0
for (D,dvar),(E,evar),side in product(atoms(),atoms(),[1,-1]):
 if D==0 and side==-1:continue
 if not dvar and not evar and D+E<12:continue
 if D+E<12:
  assert dvar!=evar
  while D+E<12:
   if dvar:D+=2
   else:E+=2
 h=D+E;n=2*h+1;x=D if side==1 else n-D
 def check(q):
  global count
  a,b,c=q
  if evar:assert a>=0,(D,E,side,q)
  dcoef=a*Q(2)**(E-1)+b
  if dvar:assert dcoef>=0,(D,E,side,q)
  assert dcoef*(2**D)+c>=0,(D,E,side,q,dcoef)
  count+=1
 def at(z,m,i,v=x):
  return row(h,v,z,m,i,D)
 # The same expression keys and neighbor exponents apply through each region.
 for d,e in [(D+2*dvar,E),(D,E+2*evar),(D+2*dvar,E+2*evar)]:
  hh=d+e;nn=2*hh+1;xx=d if side==1 else nn-d
  for delta in [-1,0,1]:
   v=(x+delta)%n;vv=(xx+delta)%nn
   assert typ(h,v)==typ(hh,vv)
   assert min(v,n-v)-D==min(vv,nn-vv)-d
 for z,m,i in product(range(2),range(4),range(4)):
  check(at(z,m,i))
  check(join((5,0,-3),at(z,m,i),-1))
 for m,i in product(range(4),range(4)):
  check(join(at(0,m,i),at(1,m,i),-1))
 if x==0:
  # Source's ordinary singleton has normalized residue (1/A) mod 3.
  check(join((0,0,1),at(0,0,1+(1 if h%2 else 2)),-1))
 if x==h-1:check(join((0,0,0),at(0,1,0),-1))
 if x==h+1:check(join((0,0,0),at(0,2,0),-1))
 for (a,b),i,j in product(pairs,range(4),range(4)):
  c=cat(i,j)
  for delta in (-1,1):
   check(join(join(at(0,a,i),at(0,b,j)),at(0,a|b,c,(x+delta)%n),-1))
  check(join(join(at(1,a,i),at(1,b,j)),at(1,a|b,c),-1))
 check(join(at(1,3,1),(3,0,0),-1))
 check(join(at(1,3,2),(4,0,-3),-1))
 check(join(at(1,3,3),(5,0,-3),-1))
print('Symbolic inequalities:',count,'; verified for all h >= 12')
