# Pure rational bivariate polynomial arithmetic; no CAS required.
from fractions import Fraction as Q
from collections import defaultdict
class P(dict):
 @staticmethod
 def wrap(x):return x if isinstance(x,P) else P({(0,0):Q(x)})
 def __add__(x,y):
  z=defaultdict(Q,x)
  for k,v in P.wrap(y).items():z[k]+=v
  return P({k:v for k,v in z.items() if v})
 __radd__=__add__
 def __neg__(x):return P({k:-v for k,v in x.items()})
 def __sub__(x,y):return x+-P.wrap(y)
 def __rsub__(x,y):return P.wrap(y)+-x
 def __mul__(x,y):
  z=defaultdict(Q)
  for (i,j),v in x.items():
   for (k,l),w in P.wrap(y).items():z[i+k,j+l]+=v*w
  return P({k:v for k,v in z.items() if v})
 __rmul__=__mul__
 def __truediv__(x,y):return x*Q(1,y)
 def __pow__(x,n):
  v=P.wrap(1)
  for _ in range(n):v=v*x
  return v
X=P({(1,0):Q(1)});Y=P({(0,1):Q(1)})
for t,z,w,fixed in ((6,3,3,True),(6,4,2,False),(7,3,3,True),(7,4,3,True),(7,5,2,False)):
 d=P.wrap(z)+(0 if fixed else X);r=w+Y;a=d-1; M=r*d*d
 m2=M*(M-1)/2-a*M
 m3=M*(M-1)*(M-2)/6-a*M*(M-2)+(5*a*a-2*a)*M/3
 B=(4*a*a+16*(a-1))/3
 h=(m2-8*a*M+44*a*a-B) if t==6 else (m3-8*a*m2+44*a*a*M-208*a**3-(M-12*a)*B)
 h*=3 if t==6 else 6
 assert all(v>=0 for v in h.values()) and h[0,0]>0
 assert all(v>=0 for v in (M-(10 if t==6 else 12)*a).values())
 print(t,z,w,fixed,len(h),min(h.values()),h[0,0])
