from itertools import product,combinations
import numpy as np
from scipy.optimize import linprog
def add(x,y): return tuple((a+b)%7 for a,b in zip(x,y))
def neg(x): return tuple(-a%7 for a in x)
def dot(x,y): return sum(a*b for a,b in zip(x,y))%7
def calc(cols):
 r=len(cols[0]); V=list(product(range(7),repeat=r)); z=V[0]; R=[x for x in V if x<=neg(x)]
 B={z}
 for x in cols:
  C={add(y,x) for y in B}
  if B&C:return
  B|=C
 D={add(x,neg(y)) for x in B for y in B}
 # Optimize the real symmetric kernel f on D, f(0)=1, and nonnegative Fourier transform.
 s=[x for x in R if x in D and x!=z]; P=np.array([[2*np.cos(2*np.pi*dot(a,x)/7) for x in s] for a in R[1:]])
 opt=linprog(-2*np.ones(len(s)),A_ub=-P,b_ub=np.ones(len(R)-1),bounds=[(None,None)]*len(s),method='highs')
 o=7**r/(1-opt.fun)
 # round to rationals with denom 10^6 and add diagonal slack independently
 cert=[round(float(t)*10**6) for t in opt.x]
 return len(D),o,s,cert
if __name__=='__main__':
 E=[(1,0),(0,1)]
 for x in product(range(7),repeat=2):
  if x<neg(x) and all(x):
   t=calc(E+[x])
   if t: print(x,t[0],t[1],t[3])
