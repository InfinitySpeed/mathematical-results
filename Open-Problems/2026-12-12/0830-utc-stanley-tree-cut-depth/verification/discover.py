from functools import lru_cache
from collections import Counter
from itertools import combinations
import json

@lru_cache(None)
def trees(n):
 if n==1:return ((),)
 out=[]
 options=tuple((k,t) for k in range(1,n) for t in trees(k))
 def visit(left,i,B):
  if left==0:out.append(B);return
  for j in range(i,len(options)):
   k,t=options[j]
   if k>left:break
   visit(left-k,j,B+(t,))
 visit(n-1,0,())
 return tuple(out)
def parse(T):
 E=[];n=0
 def visit(A):
  nonlocal n
  v=n;n+=1
  for B in A:E.append((v,visit(B)))
  return v
 visit(T)
 return n,tuple(sorted(E))
def layers(n,E,d,roots=False):
 out=[Counter() for _ in range(d+1)] if not roots else [[Counter() for _ in range(d+1)] for v in range(n)]
 for k in range(d+1):
  for cut in combinations(range(len(E)),k):
   g=list(range(n));sz=[1]*n
   def find(a):
    while g[a]!=a:a=g[a]
    return a
   for i,(a,b) in enumerate(E):
    if i in cut:continue
    a,b=find(a),find(b);g[b]=a;sz[a]+=sz[b]
   F=[sz[v] for v in range(n) if g[v]==v]
   fs=tuple(sorted(F))
   if roots:
    for v in range(n):
     a=sz[find(v)];l=list(fs);l.remove(a);out[v][k][(a,tuple(l))]+=1
   else:out[k][fs]+=1
 return out
def key(A,v,p=-1):return tuple(sorted(key(A,x,v) for x in A[v] if x!=p))
def base(n):
 seen=set()
 for T in trees(n):
  n,E=parse(T);A=[[] for _ in range(n)]
  for a,b in E:A[a].append(b);A[b].append(a)
  sig=min(key(A,v) for v in range(n))
  if sig not in seen:
   seen.add(sig);yield n,E,A
if __name__ == '__main__':
 B={};G={};same={};coll={}
 for n in range(3,13):
  for n,E,adj in base(n):
   D=layers(n,E,3,True)
   for u,v in combinations(range(n),2):
    if key(adj,u)==key(adj,v):continue
    dep=next((k for k in range(1,4) if D[u][k]!=D[v][k]),None)
    if dep and len(B.setdefault(dep,[]))<6:B[dep].append((n,E,u,v))
   for u in range(n):
    for j in (1,2,3):
     sig=(n,tuple(tuple(sorted(D[u][k].items())) for k in range(j+1)))
     old=same.get((j,sig))
     if old is not None and old[2]!=key(adj,u):
      if len(coll.setdefault(j,[]))<6:coll[j].append(((n,old[0],old[1]),(n,E,u)))
     else:same[j,sig]=(E,u,key(adj,u))
   if n<=7:
    for u in range(n):
     for v in range(u+1,n):
      j=next((k for k in range(1,4) if D[u][k]!=D[v][k]),None)
      if j and len(G.setdefault(j,[]))<6:G[j].append(((n,E,u),(n,E,v)))
  if n>=8 and B.get(3) and coll.get(2):break
 for j,pairs in coll.items():
  for (n,E,u),(n,F,v) in pairs:
   A=layers(n,E,min(5,n-1),True)[u];C=layers(n,F,min(5,n-1),True)[v]
   t=next((k for k in range(1,len(A)) if A[k]!=C[k]),None)
   if t and len(G.setdefault(t,[]))<6:G[t].append(((n,E,u),(n,F,v)))
 print('base-depth examples',[(j,len(l),l[0][0]) for j,l in B.items()])
 print('gadget-depth examples',[(j,len(l),l[0][0][0]) for j,l in G.items()])
 print('truncated rooted collisions',[(j,len(l)) for j,l in coll.items()])
 with open('examples.json','w') as f:json.dump({'base':B,'gadget':G,'rooted-collisions':coll},f,indent=2)
