from math import comb
from fractions import Fraction as F
from itertools import combinations
checked=means=positive=literal=0
for t in range(1,81):
 n1=comb(2*t+1,t)
 for s in range(1,31):
  n=comb(2*t+s,t)
  p=[F(comb(t,j)*comb(t+s,j),n) for j in range(t+1)]
  q=[F(comb(t,j)*comb(t+1,j),n1) for j in range(t+1)]
  assert sum(p)==sum(q)==1
  TV=F(0);pos=F(0)
  for j in range(t+1):
   R=F(1)
   for r in range(2,s+1):R*=F((2*t+r)*(t+r-j),(t+r)**2)
   assert R==q[j]/p[j]
   deficit=max(0,1-R)
   assert deficit<=F(2*(s-1),t)*max(0,F(j)-F(t,2))
   TV+=p[j]*deficit;pos+=p[j]*max(0,F(j)-F(t,2));checked+=1
  assert TV<=F(2*(s-1),t)*pos
  mu=sum(j*p[j] for j in range(t+1))
  assert mu==F(t*(t+s),2*t+s)
  var=sum((j-mu)**2*p[j] for j in range(t+1))
  assert var<=F(t,4)
  assert max(0,pos-(mu-F(t,2)))**2<=var
  assert mu-F(t,2)<=F(s,4)
  means+=1
for t in range(1,5):
 for s in range(1,6):
  B=range(t,t+t+s);Ns=comb(t+s,t+1)
  allBs=[set(b) for b in combinations(B,t+1)]
  for j in range(t+1):
   for out in combinations(B,j):
    p=sum(set(out)<=b for b in allBs)
    assert F(p,Ns)==F(comb(t+1,j),comb(t+s,j));literal+=1
print({'t_s_pairs':means,'likelihood_checks':checked,'literal_containment_checks':literal})
def A(t,d,i,h):
 if i<=2*h+1:return 1
 return comb(t-h,i//2-h)*comb(t-h,(i+1)//2-1-h)
def N(t,d):return comb(t,d//2)*comb(t+1,(d+1)//2)
def ind(t,d,hy):
 k=d//2;h=(k+1)//2 if hy==0 else 2*k//3
 if 2*h+1>d:h=(d-1)//2
 return [F(N(t,d)*2**(d-i)*A(t,d,i,h),N(t,i)*A(t,d,d,h)) for i in range(1,d+1)]
num=0
for t in range(3,41):
 a=[F(0)]*(t+1)
 for d in range(t,0,-1):
  x=max(0,1-a[d])
  for i,q in enumerate(ind(t,d,0),1):a[i]+=x*q
 assert all(x>=1 for x in a[1:])
 w1=sum(a[i]*N(t,i) for i in range(1,t+1));n1=comb(2*t+1,t)
 single={}
 for d in range(1,t+1):
  single[d]=sum(q*N(t,i) for i,q in enumerate(ind(t,d,1),1))/N(t,d)
 K=max(single.values())
 for s in range(1,9):
  n=comb(2*t+s,t)
  w=F(n,n1)*w1
  TV=F(0)
  for j in range(1,t+1):
   d=min(2*j,2*(t-j)+1);m=comb(t,j)*comb(t+s,j)
   R=F(n,n1)*F(comb(t+1,j),comb(t+s,j))
   TV+=m*max(0,1-R)
   w+=max(0,1-R*a[d])*m*single[d]
  assert w<=F(n,n1)*w1+K*TV
  num+=1
print({'exact_transfer_cost_checks':num})
