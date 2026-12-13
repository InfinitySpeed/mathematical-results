#!/usr/bin/env python3
"""Independent evaluation replay: polynomial by values, not coefficients."""
from fractions import Fraction as F
from itertools import product, combinations_with_replacement
from pathlib import Path
import json

def f(x): return x**3+x*x-2*x-1
def narrow(a,b):
 a,b=F(a),F(b)
 for _ in range(50):
  m=(a+b)/2
  if f(a)*f(m)<0:b=m
  else:a=m
 return a,b
(A,B),(C,D),(E,G)=[narrow(*x) for x in [('1.2','1.3'),('-.5','-.4'),('-1.9','-1.8')]]
p=(-(E+G)/2)
u=(A+B)/2
v=(C+D)/2
theta=7*p/(p+2)
K=theta**13/7**8-1
weights={}
for a,b,c in product(range(14),repeat=3):
 k=a+b+c
 if not 5<=k<=13 or (a,b,c)>min((b,c,a),(c,a,b)):continue
 # A scalar orbit with all three nonzero types contributes exactly zero.
 cost=0
 for i,j,h in ((a,b,c),(b,c,a),(c,a,b)):
  if h==0:cost+=2*((p+u)/(p+2))**i*((p+v)/(p+2))**j
 weights[k,a,b,c]=cost
assert len(weights)==177
live=[w for w in weights.values() if w<K]
assert len(live)==145
assert sum(2*w>K for w in live)==7
assert sum(x+y>K for x,y in combinations_with_replacement(live,2))==86

def mul(l,r):
 return [sum(l[j]*r[(i-j)%7] for j in range(7)) for i in range(7)]
def pw(x,n):
 p=[1]+[0]*6
 for _ in range(n):p=mul(p,x)
 return p
terms=json.loads(Path(__file__).with_name('moment.json').read_text())
for z in range(-7,7):  # degree <=13, so 14 distinct evaluations certify equality
 T=(1+2*z)**13
 for (k,a,b,c),m in terms:
  p=[(1+2*z)**(13-k)]+[0]*6
  for i,n in enumerate((a,b,c),1):
   q=[1]+[0]*6;q[i]=q[-i]=z
   p=mul(p,pw(q,n))
  T+=m*(7*p[0]-sum(p))
 assert T==7**5,(z,T)
print('Independent character evaluation replay passed.')
