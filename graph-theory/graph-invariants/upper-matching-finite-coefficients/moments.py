from functools import lru_cache
from itertools import combinations
from math import comb
from fractions import Fraction as Q
import random,json
from group import mul,powp
random.seed(6132)
def decode(s):
 n=ord(s[0])-63; g=[set() for _ in range(n)];t=0
 for v in range(1,n):
  for u in range(v):
   if (ord(s[1+t//6])-63)>>(5-t%6)&1:g[u].add(v);g[v].add(u)
   t+=1
 return g
def bipartite(g):
 col={}
 for u in range(len(g)):
  if u in col:continue
  col[u]=0;todo=[u]
  while todo:
   x=todo.pop()
   for v in g[x]:
    if v in col:
     if col[v]==col[x]:return False
    else:col[v]=1-col[x];todo.append(v)
 return True
def cyc(g,t):
 sol=0
 def rec(u,w,used,k):
  if k==t:return u in g[w]
  return sum(rec(u,v,used|{v},k+1) for v in g[w]-used if v>u)
 return sum(rec(u,u,{u},1) for u in range(len(g)))//2
def stats(g,w7):
 C4=cyc(g,4);C5=cyc(g,5);C6=cyc(g,6);T=Z=0
 for u,v in combinations(range(len(g)),2):
  T+=comb(len(g[u]&g[v]),3)
  if w7 and v in g[u]:
   pairs=[(x,y) for x in g[u]-{v} for y in (g[v]-{u})&g[x]]
   Z+=sum(x!=a and y!=b and x!=b and y!=a for (x,y),(a,b) in combinations(pairs,2))
 return C4,C5,C6,T,Z
def match(g):
 n=len(g); E=[sum(1<<v for v in row) for row in g]
 @lru_cache(None)
 def rec(mask):
  if mask==0:return (1,)
  b=mask&-mask;u=b.bit_length()-1;rem=mask^b;out=list(rec(rem))
  if len(out)<8:out.append(0)
  t=E[u]&rem
  while t:
   l=t&-t;t-=l
   for k,x in enumerate(rec(rem^l)[:7],1):out[k]+=x
  return tuple(out)
 return rec((1<<n)-1)
def K(d,r,t):
 if t==4:return r*comb(d,2)**2
 if t==6:return 6*r*comb(d,3)**2
def target(d,r):return powp([comb(d,j)**2*__import__('math').factorial(j) for j in range(d+1)],r)
def test(g,counts):
 n=len(g);d=len(g[0]);a=d-1; M=n*d//2
 assert n%(2*d)==0 and all(len(row)==d for row in g)
 if cyc(g,3):return
 bip=bipartite(g); r=n//(2*d);C4,C5,C6,T,Z=stats(g,bip);S=K(d,r,4)-C4; U=K(d,r,6)-C6
 J=2*r*comb(d,2)*comb(d,3)-T; V=M*comb(a,2)**2*2-Z
 m=match(g); h=target(d,r); B=Q(4*a*a+16*(a-1),3)
 assert S>=0 and J>=0 and 4*J<=Q(16*(a-1),3)*S and U>=-Q(4*a*a,3)*S
 assert h[4]-m[4]==S
 assert h[5]-m[5]==(M-8*a)*S+C5
 assert h[6]-m[6]==(m[2]-8*a*M+44*a*a)*S+(M-10*a)*C5+U-4*J
 if bip and n>=14:
  assert V>=0
  assert h[7]-m[7]==(m[3]-8*a*m[2]+44*a*a*M-208*a**3)*S+(M-12*a)*(U-4*J)+4*V
  counts['bip7']+=1
 counts['triangle_free6']+=1;counts['with_pentagon']+=C5>0;counts['strict6']+=h[6]>m[6]
def graphs():
 for n in (12,18):
  raw=open('cub%02d.g6'%n).read().splitlines()
  for i,s in enumerate(raw):
   if i%max(1,len(raw)//240)==0:yield decode(s)
 for d,r in [(3,3),(3,4),(4,2),(4,3),(5,2),(6,2)]:
  n=d*r
  for _ in range(18):
   g=[set() for i in range(2*n)]
   ss=random.sample(range(n),d)
   for u in range(n):
    for j in ss:
     v=n+(u+j)%n;g[u].add(v);g[v].add(u)
   for __ in range(30):
    x,y=random.sample(range(n),2);u=random.choice(sorted(g[x]));v=random.choice(sorted(g[y]))
    if u!=v and v not in g[x] and u not in g[y]:
     for i,j in [(x,u),(y,v)]:g[i].remove(j);g[j].remove(i)
     for i,j in [(x,v),(y,u)]:g[i].add(j);g[j].add(i)
   yield g
if __name__=='__main__':
 from collections import Counter
 c=Counter()
 for g in graphs():test(g,c)
 print(json.dumps(c,sort_keys=True))
