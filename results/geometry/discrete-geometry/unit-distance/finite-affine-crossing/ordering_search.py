from crossing_update import *
import numpy as np
from scipy.optimize import minimize_scalar
from math import floor,ceil,exp,expm1,log1p

def approx(a,p,k):
 q=p*p; t=int(a); T=(t+1)*(a-t/2)
 if k==0:return a
 P=exp(k*log1p(-q));ans=T*(-expm1((k+1)*log1p(-q)))/((k+1)*q)
 for i in range(min(t,k)+1):
  ans+=P*(a-i/2-T/(i+1))
  P*= (k-i)/(i+1)*q/(1-q)
 return ans

def optimize(a,b,d):
 a0,b0=float(a),float(b)
 def score(p,k):
  f=approx(a0,p,k); gap=f-approx(a0,p,k+1)
  if gap<=1e-14:return -1e20
  return (k/2+f/(2*gap))*d-b0/(2*p*gap)
 ps=np.linspace(max(.025,.55*(1.5*b0/a0)/d),min(.98,1.8*(1.5*b0/a0)/d),48)
 ks=sorted({max(0,round(d*d*.5*b0**-1*float(x))) for x in np.linspace(.7,5.6,180)})
 z=max((score(p,k),p,k) for k in ks for p in ps)
 fine=[]
 for k in range(max(0,z[2]-max(6,z[2]//200)),z[2]+max(6,z[2]//200)+1):
  r=minimize_scalar(lambda p:-score(p,k),method='bounded',bounds=(min(ps),max(ps)),options={'xatol':1e-12})
  fine.append((-r.fun,r.x,k))
 _,p0,k=max(fine)
 return F(round(p0*1000000),1000000), k

def solve(n,arm):
 old=bound(n,arm); density=old/n
 # Both input bundles use already published graph-theoretic crossing
 # premises for arm 1; arm 2 adds Uyar's preprint structural premises.
 seeds=[(F(5),F(203,9)),marked(F(5),F(203,9),F(7),F(93,100))]
 if arm==2:
  seeds.extend([marked(F(5),F(45,2),F(160,23),F(93,100))])
 certs=[]
 for i,(a,b) in enumerate(seeds):
  dd=(density-0.007*density)
  p,k=optimize(a,b,dd)
  A,B=secant(a,b,p,k)
  scaled=10**14
  AA,BB=floor(A*scaled),ceil(B*scaled)
  certs.append((i,p,k,AA,BB))
 def rejected(m):
  cap=(n*(n-1)-wedges(n,m))//4
  return any(A*m-B*n>cap*10**14 for _,_,_,A,B in certs)
 lo,hi=2*n,old+1
 if not rejected(old):return old,[]
 while hi-lo>1:
  mid=(lo+hi)//2
  if rejected(mid):hi=mid
  else:lo=mid
 assert lo>=2*n and rejected(lo+1)
 return lo,[f'{i}:{p}:{k}:{A}:{B}' for i,p,k,A,B in certs]
if __name__=="__main__":
 for n in (100,200,300,500,1000,1500,2000,3000,5000,10000,30000,100000):
  for arm in (1,2):
   u,cs=solve(n,arm); print(n,arm,u,' '.join(cs),flush=True)
