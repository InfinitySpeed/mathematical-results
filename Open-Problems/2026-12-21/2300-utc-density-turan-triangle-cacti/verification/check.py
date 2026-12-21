from random import Random
from itertools import product
from math import sqrt,isclose
from fractions import Fraction as F
def tri(a,b,X,Y,Z):
 if not a or not b or Z>=a*b:return float('inf')
 u,v,z=X/a,Y/b,Z/(a*b)
 return max((u+v+sqrt((u-v)**2+4*z*u*v))/(2*(1-z)),u+v/(1-z),v+u/(1-z))
def pd(ds,cs):
 p=ds[0]
 for d,c in zip(ds[1:],cs):
  if p<=0:return False
  p=d-c/p
 return p>0
def splits(ds,cs):
 for i in range(len(ds)):
  yield ds[i:]+ds[:i+1],cs[i:]+cs[:i]
def cyok(ds,cs):
 return all(pd(A,B) for A,B in splits(ds,cs))
def exact_tri(ds,cs):
 x,a,b=ds;X,Z,Y=cs
 if min(ds)==0:return False
 if X>=x*a or Y>=x*b or Z>=a*b:return False
 U=1-X/(x*a);V=1-Y/(x*b);W=1-Z/(a*b)
 return min(U*V+W,U*W+V,V*W+U)>1
def part(n, d, E, M):
 w=[F(1,n)]*n
 D=[]
 for S in E:
  D.append(sum(w[i]*w[j] for i,j in S))
 return D
def system(seed):
 # two cut vertices, three triangles, three bridges
 R=Random(seed); G=[(0,1,2),(1,3,4),(2,5),(3,6,7),(4,8),(7,9)]
 E=[];B=[]
 M=2
 for block in G:
  if len(block)==2: E.append(block)
  else:
   r,u,v=block;E.extend(((r,u),(u,v),(r,v)))
 weights=[[F(k,6),F(6-k,6)] for k in (R.randrange(1,6) for _ in range(10))]
 Fbd=[{(i,j) for i in range(M) for j in range(M) if R.randrange(8)==0} for _ in E]
 budget=[sum((weights[u][i]*weights[v][j] for i,j in fb),start=F(0)) for (u,v),fb in zip(E,Fbd)]
 actual=any(all((p[u],p[v]) not in fb for (u,v),fb in zip(E,Fbd)) for p in product(range(M),repeat=10))
 remaining=[1.0]*10;idx=len(E)
 for block in G[::-1]:
  if len(block)==2:
   r,u=block; idx-=1; bad=budget[idx]/remaining[u] if remaining[u]>0 else 1
  else:
   r,u,v=block; idx-=3; X,Z,Y=map(float,budget[idx:idx+3]);bad=tri(remaining[u],remaining[v],X,Y,Z)
  remaining[r]=max(0,remaining[r]-bad)
 assert remaining[0]<1e-10 or actual
 return 1-actual,remaining[0]>1e-10
if __name__=='__main__':
 R=Random(2359); exceed=0; variants=[0,0,0]
 for _ in range(24000):
  x,a,b=[F(R.randrange(1,65),64) for j in range(3)]
  X,Y,Z=[p*F(R.randrange(33),32) for p in (x*a,x*b,a*b)]
  ex=exact_tri([x,a,b],[X,Z,Y])
  assert ex==cyok([x,a,b],[X,Z,Y])
  t=tri(float(a),float(b),float(X),float(Y),float(Z))
  if abs(float(x)-t)>1e-10:assert ex==(x>t)
  if Z<a*b:
   ts=[tri(float(a),float(b),float(X),float(Y),float(Z)),float(X/a+Y/b/(1-Z/(a*b))),float(Y/b+X/a/(1-Z/(a*b)))]
   if ts[0]>max(ts[1:])+1e-10: variants[0]+=1
   elif ts[1]>ts[2]+1e-10: variants[1]+=1
   elif ts[2]>ts[1]+1e-10: variants[2]+=1
 print('24000 exact triangle checks; strict winning split shapes:',variants)
 results=[0,0]
 for i in range(2500):
  a,b=system(i);results[0]+=a;results[1]+=b
 print('2500 10-class literal checks; no-transversal, certified-positive:',results)
def exact_examples():
 q=F(1,16); halves=[(F(3,8),8,10),(F(5,16),0,11),(F(5,16),0,11)]
 assert sum(x for x,_,_ in halves)==1
 for x,l,m in halves:
  ds=[x,1-l*q,1-m*q]
  assert not cyok(ds,[q]*3) and not exact_tri(ds,[q]*3)
  for eps in (F(1,256),F(1,1024),F(1,65536)):
   assert cyok([x,1-l*(q-eps),1-m*(q-eps)],[q-eps]*3)
   assert exact_tri([x,1-l*(q-eps),1-m*(q-eps)],[q-eps]*3)
 print('heterogeneous bouquet: critical 15/16; rational two-kernel checks on each of three blocks')
exact_examples()
