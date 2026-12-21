from math import comb,gcd
from functools import reduce
from itertools import permutations
import sys,json,time
def shapes(n,r):
 def rec(lens,ovs,left):
  if len(lens)==r:
   if not left:
    mu=[0]*r
    for i in reversed(range(r-1)):mu[i]=mu[i+1]+lens[i+1]-ovs[i]
    lam=tuple(x+y for x,y in zip(lens,mu))
    # Keep both orientations on rectangles of equal height and width;
    # remove 180-degree rotations by reversed geometry.
    key=(tuple(lens),tuple(ovs))
    if key<=(key[0][::-1],key[1][::-1]):
     yield lam,tuple(mu),key
   return
  rest=r-len(lens)-1
  for x in range(1,left-rest+1):
   if lens:
    for y in range(1,min(lens[-1],x)+1):
     yield from rec(lens+[x],ovs+[y],left-x)
   else:yield from rec([x],[],left-x)
 yield from rec([],[],n)
def bareiss(a):
 n=len(a);s=1;prev=1
 for k in range(n-1):
  if a[k][k]==0:
   p=next((i for i in range(k+1,n) if a[i][k]),None)
   if p is None:return 0
   a[k],a[p]=a[p],a[k];s=-s
  p=a[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    t=a[i][j]*p-a[i][k]*a[k][j]
    a[i][j]=t//prev
   a[i][k]=0
  prev=p
 return s*a[-1][-1]
def height(lam,mu):
 return max(sum(a<=j<b for a,b in zip(mu,lam)) for j in range(lam[0]))
def coeff(lam,mu):
 n=sum(lam)-sum(mu);r=len(lam)
 d=[[lam[i]-mu[j]-i+j for j in range(r)]for i in range(r)]
 base=[0]; W=[]
 lower=height(lam,mu)
 for k in range(1,n+1):
  if k<lower:s=0
  else:
   H=[comb(k+i-1,i) for i in range(max(max(x) for x in d)+1)]
   s=bareiss([[H[x] if x>=0 else 0 for x in row] for row in d])
  base.append(s)
  W.append(sum((-1)**i*comb(n+1,i)*base[k-i] for i in range(k+1)))
 assert min(W)>=0 and any(W)
 return W
def prim(a):
 while a and a[-1]==0:a.pop()
 if a:
  g=reduce(gcd,a,0);return [x//g for x in a]
 return []
def prem(a,b):
 a=a[:];sg=(b[-1]>0)-(b[-1]<0);d=abs(b[-1])
 while a and len(a)>=len(b):
  j=len(a)-len(b);num=a[-1]*sg
  a=[x*d for x in a]
  for i,v in enumerate(b):a[i+j]-=num*v
  a=prim(a)
 return a
def vt(l):return sum(x*y<0 for x,y in zip(l,l[1:]))
def check(a):
 while a and a[0]==0:a=a[1:]
 a=prim(a);deg=len(a)-1
 if deg<2:return True
 b=prim([i*a[i] for i in range(1,len(a))])
 W=[a,b]
 while 1:
  c=prem(a,b)
  if not c:break
  a,b=b,[-x for x in c];W.append(b)
 dist=vt([x[-1]*(-1)**(len(x)-1) for x in W])-vt([x[-1] for x in W])
 g=W[-1]
 if dist!=deg-(len(g)-1):return False
 return len(g)==1 or check(g)
if __name__=='__main__':
 n,r,C=map(int,sys.argv[1:]); j=0;bad=0;start=time.monotonic()
 for lam,mu,key in shapes(n,r):
  if lam[0]<r:continue
  j+=1
  W=coeff(lam,mu)
  if not check(W):
   print('FAIL',json.dumps([lam,mu,W]),flush=True);bad+=1
  if j%500==0:print('at',n,r,j,bad,flush=True)
  if j>=C:print('cap',n,r,j,bad,flush=True);break
 else:print('end',n,r,j,bad,flush=True)
 print('seconds',time.monotonic()-start,flush=True)
