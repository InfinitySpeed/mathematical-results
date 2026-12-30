"""Independent integer lower-bounded max-flow for the full rim-cycle lemma.
Uses no pair-color enumeration, no DP recurrence, no third-party code."""
from collections import deque,Counter
from transfer import r,gen

class Dinic:
 def __init__(self,n): self.g=[[] for _ in range(n)]
 def add(self,u,v,c):
  p=len(self.g[u]);q=len(self.g[v])
  a=[v,c,q];b=[u,0,p];self.g[u].append(a);self.g[v].append(b)
  return a,c
 def flow(self,s,t):
  ans=0
  while True:
   d=[-1]*len(self.g);d[s]=0;Q=deque([s])
   while Q:
    u=Q.popleft()
    for v,c,j in self.g[u]:
     if c and d[v]<0:d[v]=d[u]+1;Q.append(v)
   if d[t]<0:return ans
   it=[0]*len(self.g)
   def dfs(u,z):
    if u==t:return z
    while it[u]<len(self.g[u]):
     e=self.g[u][it[u]];v,c,j=e
     if c and d[v]==d[u]+1:
      f=dfs(v,min(c,z))
      if f:
       e[1]-=f;self.g[v][j][1]+=f;return f
     it[u]+=1
    return 0
   while True:
    f=dfs(s,10**9)
    if not f:break
    ans+=f

def solve(x,a,k,M,par=0):
 n=len(x);hub=n;S=n+1;T=n+2;SS=n+3;TT=n+4
 # bipartite graph: left parity par; right other parity and hub.
 f=Dinic(n+5);bal=[0]*(n+3);arcs=[]
 def add(u,v,l,h):
  assert 0<=l<=h
  bal[u]-=l;bal[v]+=l
  e,c=f.add(u,v,h-l);arcs.append((u,v,l,e,c));return len(arcs)-1
 d=[x[i-1]+x[i]+a[i] for i in range(n)]
 for i in range(n):
  l=int(d[i]==k)
  if i%2==par:add(S,i,l,1)
  else:add(i,T,l,1)
 add(hub,T,max(0,sum(a)-k+2),2)
 idx=[]
 for i,c in enumerate(x):
  U,V=i,(i+1)%n
  if U%2!=par:U,V=V,U
  idx.append(add(U,V,0,c-M[i]))
 jdx=[]
 for i,c in enumerate(a):
  if i%2==par:jdx.append(add(i,hub,0,c))
  else:jdx.append(None)
 add(T,S,0,n+2)
 tot=0
 for i,b in enumerate(bal):
  if b>0:f.add(SS,i,b);tot+=b
  if b<0:f.add(i,TT,-b)
 if f.flow(SS,TT)!=tot:return None
 def get(i):
  if i is None:return 0
  u,v,l,e,c=arcs[i];return l+c-e[1]
 y=[get(i) for i in idx];z=[get(i) for i in jdx]
 assert all(0<=y[i]<=x[i]-M[i] and 0<=z[i]<=a[i] for i in range(n))
 assert sum(z)<=2 and sum(z)>=max(0,sum(a)-k+2)
 for i in range(n):
  j=y[i-1]+y[i]+z[i]
  assert int(d[i]==k)<=j<=1
 return y,z

def trial(N=100000):
 tests=0;counts=Counter()
 for i in range(N):
  n=2*r.randrange(2,25);k=r.randrange(2,30)
  x,a=gen(n,k);M=[(j+i)%2 for j in range(n)]
  if any(t<m for t,m in zip(x,M)):continue
  # Alternate permutation of parity via rotation. Fractional target check with
  # denominator k-1 uses integer inequalities; literal flow result is separate.
  den=k-1
  assert sum(a)<=2*den
  assert all(x[j-1]+x[j]+a[j]-1<=den for j in range(n))
  y,z=solve(x,a,k,M)
  assert y is not None
  F=[m+t for m,t in zip(M,y)]
  assert all(0<=F[j]<=x[j] for j in range(n))
  assert max(F[j-1]+F[j]+z[j] for j in range(n))<=2
  assert max([sum(a)-sum(z)]+[x[j-1]+x[j]+a[j]-F[j-1]-F[j]-z[j] for j in range(n)])<=k-2
  counts[sum(a)-k]+=1;tests+=1
 print('independent circulation exact tests',tests,'of',N,'hub slack histogram',dict(counts))
if __name__=='__main__':trial()
