from itertools import combinations
from collections import Counter
import math
P=list(combinations(range(14),2))
P=[x for x in P if x[0]//2!=x[1]//2]
B=[[int(i in e)for e in P]for i in range(14)]
def rank(M,p):
 M=[list(map(lambda x:x%p,row))for row in M];v=0
 for j in range(len(M[0])):
  i=next((i for i in range(v,len(M))if M[i][j]),None)
  if i is None:continue
  M[v],M[i]=M[i],M[v];row=[x*pow(M[v][j],-1,p)%p for x in M[v]]
  for k in range(v+1,len(M)):
   a=M[k][j]
   if a:M[k]=[(x-a*y)%p for x,y in zip(M[k],row)]
  v+=1
  if v==len(M):break
 return v
pairs=[set(e)for e in P]
G=[[len(x&y) for y in pairs]for x in pairs]
H=[[len(x&y)+len({z^1 for z in x}&y)for y in pairs]for x in pairs]
Z=[[8-g for g in r]for r in G]
ans=rank(B,2),rank(G,2),rank(H,2),rank(B,3),rank(Z,3)
assert ans==(13,12,6,14,13)
print('ranks',ans)
def dp(n,lo,hi):
 a=[0]*(n*hi+1);a[0]=1
 for k in range(n):
  b=[0]*len(a)
  for s in range(k*lo,k*hi+1):
   if a[s]:
    for q in range(lo,hi+1):b[s+q]|=a[s]<<(q*q)
  a=b
 return a
from functools import lru_cache
dp=lru_cache(None)(dp)
tot=0;ok=Counter()
for i in range(1,34):
 for j in range(i,(99-i)//2+1):
  k=99-i-j;s=[i,j,k]
  if k<j or len({x%3 for x in s})!=1:continue
  p=i*j+i*k+j*k
  for h in range(1,7*i+1):
   if any((7*z-h)%3 for z in s):continue
   n=[87*h+6*i*j-4*p,87*h+6*i*k-4*p,87*h+6*j*k-4*p][::-1]
   if any(t<0 or t%9 for t in n):continue
   tot+=1
   for l,x in enumerate(s):
    lo=max(0,(16-x)//2);hi=min(7,*[y for r,y in enumerate(s)if r!=l])
    if lo>hi or not x*lo<=h<=x*hi or not (dp(x,lo,hi)[h]>>(n[l]//9)&1):break
   else:
    F=[[14*x-2*h if a==b else h for b in range(3)]for a,x in enumerate(s)]
    for v,w,r in [(27,-9,1),(44,11,-2)]:
     M=[[v*x*(a==b)+w*F[a][b]+r*x*y for b,y in enumerate(s)]for a,x in enumerate(s)]
     assert all(x>=0 for x in [M[z][z]for z in range(3)]) and all(M[a][a]*M[b][b]>=M[a][b]**2 for a,b in combinations(range(3),2))
    ok[tuple(s)]+=1
assert (tot,sum(ok.values()),len(ok))==(629,108,13)
print('ternary moments',tot,sum(ok.values()),sorted(ok.items()))
def support_square(k):
 pairs=list(combinations(range(8),2));F=[set()for _ in range(8)]
 def e(a,b):F[a].add(b);F[b].add(a)
 for i in range(4):e(i,(i+1)%4);e(4+i,i);e(4+i,(i+1)%4)
 if k:e(4,6)
 Q={(a,b):2-int(b in F[a])-len(F[a]&F[b])for a,b in pairs}
 ss=[set(x)for t in range(3,9)for x in combinations(range(8),t)if all(Q[a,b]>0 for a,b in combinations(x,2))]
 good=0
 for l in range(1<<len(ss)):
  takes=[x for i,x in enumerate(ss)if l>>i&1]
  if any(len(x&y)>2 for x,y in combinations(takes,2)):continue
  rem={(a,b):v-sum(a in x and b in x for x in takes) for (a,b),v in Q.items()}
  if any(x<0 for x in rem.values()):continue
  req=[14-len(F[z])-sum(z in x for x in takes)-sum(v for ab,v in rem.items()if z in ab) for z in range(8)]
  if min(req)<0 or len(takes)+sum(rem.values())+sum(req)>91:continue
  good+=1
 return good
c=[support_square(k)for k in range(2)]
assert c==[35,7]
print('square exterior profiles',c)
