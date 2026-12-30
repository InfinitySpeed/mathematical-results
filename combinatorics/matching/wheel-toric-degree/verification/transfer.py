import random
from itertools import product
r=random.Random(301230)
def selectF(x,a,k,M,N,c=2, return_f=False):
  # x rim capacities, a spokes, M/N disjoint binary rim transfers
  n=len(x);c=min(c,k)
  d=[x[i-1]+x[i]+a[i] for i in range(n)]
  l=[max(0,d[i]-k+c) for i in range(n)]
  u=[c-max(0,N[i-1]+N[i]-M[i-1]-M[i]) for i in range(n)]
  low=max(0,sum(a)-k+c)
  # dynamic program adjacent x plus total spokes
  for init in range(M[-1],min(c,x[-1])+1):
    dp={(init,0):[]}
    for i in range(n):
      nd={}
      ys=range(M[i],min(c,x[i])+1) if i!=n-1 else [init]
      for (prev,total),path in dp.items():
        for y in ys:
          for z in range(max(0,l[i]-prev-y),min(c-total,a[i],u[i]-prev-y)+1):
            nd[(y,total+z)]=path+[(y,z)] if return_f else []
      dp=nd
      if not dp:break
    for (prev,total),path in dp.items():
      if total>=low:
        return path if return_f else True
  return None if return_f else False
def gen(n,k):
  # random feasible aggregate generated as sum matchings.
  x=[0]*n;a=[0]*n
  for j in range(k):
    z=r.randrange(n//2)*2 if r.random()<.9 else -1
    if z>=0:a[z]+=1
    mask=0 if z<0 else 1<<z
    es=list(range(n));r.shuffle(es)
    for i in es:
      m=(1<<i)|(1<<((i+1)%n))
      if not (mask&m) and r.random()<.85:
        x[i]+=1;mask|=m
  return x,a
def test(Ncases=50000,c=2):
  tested=0
  for it in range(Ncases):
    n=r.randrange(2,9)*2;k=r.randrange(1,10)
    x,a=gen(n,k)
    st=r.randrange(n);length=r.randrange(1,n+1);par=r.randrange(2)
    if length==n and n%2:continue
    M=[0]*n;N=[0]*n
    for j in range(length):
      (M if j%2==par else N)[(st+j)%n]=1
    if any(x[i]<M[i] for i in range(n)):continue
    xx=[x[i]-M[i]+N[i] for i in range(n)]
    if any(xx[i-1]+xx[i]+a[i]>k for i in range(n)):continue
    tested+=1
    if not selectF(x,a,k,M,N,c):
      print('FAIL',n,k,x,a,M,N,'tested',tested,flush=True)
      return
  print('PASS',tested,'of',Ncases, 'c',c, flush=True)
if __name__=='__main__':test()
