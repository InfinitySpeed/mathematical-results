from construct import audit,clique_tree
from collections import deque
from random import Random
def interval(blocks):
 n=max(map(max,blocks))+1
 A=[[] for _ in range(n+len(blocks))]
 for i,B in enumerate(blocks,n):
  for v in B:A[i].append(v);A[v].append(i)
 for s in range(n):
  Q=deque([(s,-1,0,0)])
  while Q:
   v,p,k,w=Q.popleft()
   if v<n and k>=2 and not(k<=5<=w):return False
   for u in A[v]:
    if u!=p:Q.append((u,v,k+(u>=n),w+(len(blocks[u-n])-1 if u>=n else 0)))
 return True
def run():
 R=Random(8820); ok=0
 for _ in range(3600):
  n=1;B=[]
  for j in range(R.randrange(1,11)):
   s=R.randrange(1,5)
   B.append((R.randrange(n),*range(n,n+s)));n+=s
  _,E=clique_tree(B)
  v=interval(B);assert v==audit(n,E)
  if v and n>=3:
   assert 3*len(E)>=5*(n-1)-1
   ok+=1
 print('3600 independent block-tree controls; saturated (n>=3):',ok)
if __name__=='__main__':run()
