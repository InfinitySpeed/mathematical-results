from math import comb
from fractions import Fraction
def N(t,d):return comb(t,d//2)*comb(t+1,(d+1)//2)
def pref(t,d):
 k=d//2;h=(k+1)//2
 if d%2==0:h=min(h,k-1)
 return h,2*h+1
def A(t,d,i):
 h,D0=pref(t,d)
 if i<=D0:return 1
 return comb(t-h,i//2-h)*comb(t-h,(i+1)//2-1-h)
def coef(t,d,i):return Fraction(N(t,d)*A(t,d,i)*2**(d-i),N(t,i)*A(t,d,d))
ratios=badmax=identities=checks=0
for t in range(16,151):
 P=[Fraction(0)]*(t+1);a=[Fraction(0)]*(t+1);x=[Fraction(0)]*(t+1)
 for d in range(t,0,-1):
  x[d]=max(0,1-a[d]);h,D0=pref(t,d);k=d//2
  terminal=A(t,d,d)
  denom=comb(k,h)*(comb(k+1,h+1) if d%2 else comb(k,h+1))
  assert Fraction(N(t,d),terminal)==Fraction(comb(t,h)*comb(t+1,h+1),denom);identities+=1
  for i in range(1,d+1):
   q=coef(t,d,i);a[i]+=x[d]*q
   if i<d:
    if i<D0 or d==2:
     P[i]+=x[d]*q
     assert i<=t//2+2
    else:
     assert q<=coef(t,d,i+1);ratios+=1
 E=[max(0,v-1) for v in a]
 for i in range(1,t):
  assert E[i]<=E[i+1]+P[i];checks+=1
 for i in range(1,t//2+3):
  assert sum(N(t,j) for j in range(1,i+1))<=2*N(t,i)
  checks+=1
 excess=sum(N(t,i)*E[i] for i in range(1,t+1))
 assert excess<=2*sum(N(t,i)*P[i] for i in range(1,t+1))
 assert sum(N(t,i)*P[i] for i in range(1,t+1))<=sum(x[d]*Fraction(N(t,d)*2**d,A(t,d,d)) for d in range(1,t+1))
 checks+=2
print(dict(tested=135,exact_binomial_identities=identities,ratio_checks=ratios,other_exact_inequalities=checks))
assert 768*57*111*77**55 < 4*100**55
assert 58*113*77<57*111*100
assert 4**55>111*2**100
for t in range(16,501):
 J=(t+3)//4
 for h in range(1,J+1): assert (t-h+1)*(t+1-h)>=4*h*(h+1)
 for k in range(t//2+1):
  h=(k+1)//2
  assert 2*(k+1)*comb(k,h)**2>=4**k
  if k>=2: assert 3*comb(k,h+1)>=comb(k,h)
print('constants and central binomial controls passed')
