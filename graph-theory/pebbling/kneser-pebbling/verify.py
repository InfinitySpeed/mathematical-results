from math import comb, log, exp
from fractions import Fraction
def old(t):
 N=lambda d:comb(t,d//2)*comb(t+1,(d+1)//2)
 C=lambda d: ((d+1)//2)*2**(t+1-d)
 ct=3*t//2+1 if t%2==0 else 3*(t+1)//2
 return 1+(sum(N(d)*C(d) for d in range(1,t))+N(t)*ct)//min(ct,*(C(d) for d in range(1,t)))
for t in range(55,100):
 n=comb(2*t+1,t); B=old(t)
 # log lower bound exact: floor(1000log2 n)
 l=(n**1000).bit_length()-1
 assert (200*B)**200*1000**109<=9**200*n**218*l**109
# envelope at100: 1 + (9/2)^100/10 exact
t=100;n=comb(2*t+1,t);l=(n**1000).bit_length()-1
B=Fraction(1)+Fraction(9,2)**100/10
assert (200*B.numerator)**200*1000**109<=9**200*n**218*l**109*B.denominator**200
# Target ratio n(t+1)/n(t) = (4t+6)/(t+2) > 4.5^(100/109) for t>=100.
assert 406**109*2**100>102**109*9**100
print('Conj2 direct bound finite t=55..99 and analytic envelope start verified')
# Prefix exact counts and triangular cover for improved h=ceil(k/2)
def N(t,d):return comb(t,d//2)*comb(t+1,(d+1)//2)
def TC(t,d,h):
 j=d//2
 if d==2*h+1:return 1
 if d<2*h+1:return 1
 if d%2:return comb(t-h,j-h)**2
 return comb(t-h,j-h)*comb(t-h,j-h-1)
def coeff(t,d,i):
 k=d//2;h=(k+1)//2
 if 2*h+1>d: h=max(0,(d-1)//2)
 return Fraction(N(t,d)*TC(t,i,h)*2**(d-i),N(t,i)*TC(t,d,h))
def bound(t,L):
 x={};res=[Fraction(0)]*(t+1)
 for d in range(t,L-1,-1):
  x[d]=1-res[d]
  assert x[d]>=0
  for i in range(1,d+1):res[i]+=x[d]*coeff(t,d,i)
 assert all(res[i]==1 for i in range(L,t+1))
 for d in range(L-1,0,-1):
  x[d]=max(0,1-res[d])
  for i in range(1,d+1):res[i]+=x[d]*coeff(t,d,i)
 assert all(r>=1 for r in res[1:])
 weight=sum(N(t,d)*res[d] for d in range(1,t+1))
 return weight.numerator//weight.denominator+1
for t in [10,20,30,40,55,80,100,150,200]:
 L=min(t,t//2+4)
 b=bound(t,L);n=comb(2*t+1,t);print(t,b,float(Fraction(b,n)),float(Fraction(b-n,n)))
