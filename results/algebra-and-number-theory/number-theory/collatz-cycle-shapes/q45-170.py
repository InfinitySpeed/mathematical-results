from fractions import Fraction as Q

def logi(n,P=200):
 z=Q(n-1,n+1);p=z;S=Q(0)
 for j in range(P):
  S+=2*p/(2*j+1);p*=z*z
 return S,S+2*p/((2*P+1)*(1-z*z))
a,b=logi(2);c,d=logi(3)
K,P=31150961018190238869556,49373105075258054570781
Dlo,Dhi=P*a-K*d,P*b-K*c
assert 0<Dlo<Dhi<1
U=2505634374454258582968792
L0=(1-Q(2,3)**1000)*(1-Dhi)/Dhi
L=L0.numerator//L0.denominator+1
assert L==2505629421834653605942532
from functools import lru_cache
from collections import Counter
U=2878511785547064931873539
floors=(84,100,130,136,140,140,140,141,184)
counts=Counter(); survivors=[]
@lru_cache(None)
def P(k):
 a=3**k
 return a,pow(a,-1,2**512),a-2**k

def run(lo,hi,A,B,C,totk,i):
 counts[i]+=1
 def literal(n):
  counts['tested']+=1;y=(A*n+C)//B
  for f in floors[i:]:
   t=y+1;k=(t&-t).bit_length()-1
   z=((3**k*t)>>k)-1;y=z//(z&-z)
   if y<2**f or y<n:return
  survivors.append(n)
 if lo==hi:literal(lo);return
 assert i<len(floors)
 Y=(A*lo+C)//B; Z=(A*hi+C)//B;F=2**floors[i];ainv=P(totk)[1]
 for k in range(1,(Z+1).bit_length()):
  a,inv,c=P(k);Hi=hi
  if i==0:
   v=(U+1)*(1-Q(2,3)**k);Hi=min(Hi,(v.numerator-1)//v.denominator)
   if Hi<lo:continue
  AA=a*A;CC=a*C+c*B
  maxell=(((AA*Hi+CC)//B)//F).bit_length()-1-k
  if maxell<=0:continue
  assert k<512
  j0=(((2**k-1-Y)//2)*ainv)%(2**k)
  first=lo+2*B*j0;stride=2*B*2**k
  if first>Hi:continue
  if (Hi-first)//stride<32:
   for n in range(first,Hi+1,stride):literal(n)
   continue
  for ell in range(1,maxell+1):
   assert k+ell<511
   b=2**(k+ell);BB=b*B
   vmin=max(lo,-(-(BB*F-CC)//AA))
   r=((b-c)*inv)%(2*b);wmin=-(-(vmin-lo)//(2*B))
   wr=(((r-Y)//2)*ainv)%b
   wmin+=(wr-wmin)%b;lv=lo+2*B*wmin
   if lv>Hi:continue
   hv=Hi-(Hi-lv)%(2*BB)
   run(lv,hv,AA,BB,CC,totk+k,i+1)
run(L+(L%2==0),U-(U%2==0),1,1,0,0,0)
assert counts==Counter({2:76526,'tested':33243,1:958,0:1})
assert not survivors
print(counts, len(survivors))
