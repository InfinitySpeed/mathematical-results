from scan import grow
from itertools import combinations
def by_parity(E,n,a,b):
 D=[0]*n
 for u,v in E:D[u]^=1;D[v]^=1
 m=n-1;k=sum(D)-D[a]-D[b]
 total=m*(m+1)//2
 literal=any((sum(S)+m*D[b]-total)%2==0 for S in combinations(range(1,m),k))
 theorem=not(m%2==1 and D[a]==D[b]==0 and k==n-2)
 assert literal==theorem
 return not theorem
def marked(E,a,b):
 A=[[] for _ in range(len(E)+1)]
 for u,v in E:A[u].append(v);A[v].append(u)
 def f(u,p):
  return "("+''.join(sorted(f(v,u) for v in A[u] if v!=p))+")"
 return tuple(sorted((f(a,b),f(b,a))))
L=[[]];N=P=R=0
for n in range(2,12):
 L=grow(L,n);C=H=0
 for E in L:
  for a,b in E:
   x=by_parity(E,n,a,b);N+=1;P+=x
  R+=len({marked(E,a,b) for a,b in E})
 print(n,len(L),N,P,R)
