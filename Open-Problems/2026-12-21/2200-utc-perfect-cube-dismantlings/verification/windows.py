from math import factorial
from collections import Counter
import json
S=10**14
N=25
def floor_root(n,k):
 lo,hi=0,1 << ((n.bit_length()+k-1)//k)
 while hi-lo>1:
  mid=(lo+hi)//2
  if mid**k<=n: lo=mid
  else: hi=mid
 return lo
def ceildiv(a,b):return (a+b-1)//b
def enclosure(N,upper=False):
 rnd=ceildiv if upper else lambda a,b:a//b
 B=[S]
 for j in range(1,N+1):
  x=floor_root(factorial(j)*S**j,j)
  B.append(rnd(B[-1]*(x+upper),S))
 c=[0]+B[1:]
 r=S+floor_root(2*S*S,2)+upper
 sc=[rnd(x*r,S) for x in c]
 # Q(z)=(1+C(z))*sum_{k>=0}(k+1)*(s*C(z))**k
 power=[S]+[0]*N
 total=power.copy()
 for k in range(1,N+1):
  power=[0]+[rnd(sum(power[i-j]*sc[j] for j in range(1,i+1)),S) for i in range(1,N+1)]
  for i,t in enumerate(power):total[i]+=(k+1)*t
 Q=[total[i]+rnd(sum(total[i-j]*c[j] for j in range(1,i+1)),S) for i in range(N+1)]
 return B,Q
B,A=enclosure(N,False)
_,U=enclosure(N,True)
def lower_gt(a,h,num,den):return a*den**h>S*num**h
def upper_lt(a,h,num,den):return a*den**h<S*num**h
assert all(a<=b for a,b in zip(A,U))
assert lower_gt(A[15],15,4768983,10**6) and upper_lt(U[15],15,4768984,10**6)
assert all(lower_gt(A[h],h,4769,1000) for h in range(1,25) if h!=15)
assert lower_gt(B[25],25,4769,1000)
print("exact: h=15 in (4.768983,4.768984); other h >= 4.769 (25-onward by B_h)")
print("8-block counts", 2*256**4+256*2**16-2**21, 2*264**4+264*2**16-2**21)
