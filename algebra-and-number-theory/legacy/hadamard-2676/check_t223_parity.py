import random
from collections import Counter
p=223
h=pow(3,74,p); invh=pow(h,-1,p)
D=37
f=sum(1<<j for j in (37,33,32,31,29,25,23,22,20,18,17,16,13,10,9,8,7,6,3,2,0))
def mul(a,b):
 v=0
 while b:
  if b&1:v^=a
  b>>=1;a<<=1
  if (a>>D):a^=f
 return v
def pw(a,k):
 z=1
 while k:
  if k&1:z=mul(z,a)
  a=mul(a,a);k>>=1
 return z
P=[pw(2,k) for k in range(p)]
assert len(set(P))==p and pw(2,p)==1
def trace(a):
 s=0
 for _ in range(D):
  s^=a;a=mul(a,a)
 assert s in (0,1)
 return s
trmask=[sum(trace(mul(P[k],1<<j))<<j for j in range(D)) for k in range(p)]
ks=[1,invh,h,-1,-invh,-h]
groups=[]
seen={0}
for x in range(1,p):
 if x in seen:continue
 o=(x,x*h%p,x*h*h%p);seen.update(o);groups.append(o)
orbit=[0]*p
for i,o in enumerate(groups,1):
 for x in o:orbit[x]=i
reps=[];seen={0}
for x in range(1,p):
 if x in seen:continue
 reps.append(x);seen.update(a*x%p for a in [1,h,h*h,-1,-h,-h*h])
def support(a,b,c,d):
 assert mul(a,d)^mul(b,c)==1
 w=(a,b,a^b,c,d,c^d)
 U=[sum((v&trmask[-k*x%p]).bit_count() for k,v in zip(ks,w))&1 for x in range(p)]
 C=[(U[x]<<1)|U[x*h%p] for x in range(p)]
 assert C[0]==0
 return C
def equations(C):
 LR=[]
 for t in reps:
  R=N=0
  for x in range(p):
   y=(x+t)%p
   if C[x]==C[y]:
    N+=1;R^=(1<<orbit[x])^(1<<orbit[y])
  assert not N%2
  LR.append((R,N//2%2))
 return LR
def rank(LR):
 R={}
 for v,b in LR:
  while v:
   j=v.bit_length()
   if j not in R:R[j]=(v,b);break
   u,c=R[j];v^=u;b^=c
  if not v and b:return -1
 return len(R)
if __name__=='__main__':
 R=random.Random(23)
 ranks=Counter();spaces=Counter()
 for i in range(2000):
  a,b,c,d=R.getrandbits(37),R.getrandbits(37),R.getrandbits(37),0
  if a:d=mul(pw(a,(1<<37)-2),1^mul(b,c))
  else:
   if not b:continue
   c=pw(b,(1<<37)-2);d=R.getrandbits(37)
  C=support(a,b,c,d)
  ranks[rank(equations(C))]+=1
  spaces[sum(C[x]==0 for x in range(p))]+=1
 print("h",h,"groups",len(groups),"reps",len(reps),"ranks",ranks,"spaces range",(min(spaces),max(spaces)))

