from validate import *
import random
from collections import Counter
rng=random.Random(80126); seen=set()
for r in [10]:
 K=Counter(); trials=0
 while sum(K.values())<100:
  cuts=[0]+sorted(rng.sample(range(1,20),r-1))+[20]
  lens=[y-x for x,y in zip(cuts,cuts[1:])]
  ovs=[1]*(r-1); choices=[i for i in range(r-1) if min(lens[i:i+2])>=2]
  if choices and rng.randrange(2):ovs[rng.choice(choices)]=2
  mu=[0]*r
  for i in reversed(range(r-1)):mu[i]=mu[i+1]+lens[i+1]-ovs[i]
  lam=tuple(x+y for x,y in zip(lens,mu))
  if lam[0]<r or (lam,tuple(mu)) in seen:continue
  if (lens,ovs)>(lens[::-1],ovs[::-1]):continue
  seen.add((lam,tuple(mu)))
  W=coeff(lam,mu);assert W==tableaux(lam,mu)
  d,t,g=oracle(W)
  if g==0:assert check(W)==(d==t)
  K[g]+=1
 print(r,dict(K),flush=True)
# Products with distinct and repeated linear factors; optionally add a complex pair.
def mul(A,B):
 C=[0]*(len(A)+len(B)-1)
 for i,a in enumerate(A):
  for j,b in enumerate(B):C[i+j]+=a*b
 return C
for i in range(240):
 p=[1]
 for _ in range(i%13):p=mul(p,[rng.randint(1,7),rng.randint(1,6)])
 if i%2:p=mul(p,[1,0,1])
 assert check(p)==(i%2==0)
print('artificial root controls',240)
