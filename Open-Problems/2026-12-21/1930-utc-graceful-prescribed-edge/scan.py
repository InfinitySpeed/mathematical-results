import sys,json
from itertools import permutations,combinations_with_replacement
from collections import Counter
def solve(edges,n,root,maxv=0):
 A=[[] for _ in range(n)]
 for a,b in edges:A[a].append(b);A[b].append(a)
 m=n-1; a,b=root;V=[-1]*n; V[a]=0;V[b]=m
 order=sorted(range(n),key=lambda u:-len(A[u]))
 nodes=0
 def rec(unused,diffs):
  nonlocal nodes
  nodes+=1
  if unused==0:return V[:]
  i=max((u for u in order if V[u]<0),key=lambda u:sum(V[v]>=0 for v in A[u]))
  adj=[V[v] for v in A[i] if V[v]>=0]
  opts=unused
  while opts:
   bit=opts&-opts;opts^=bit; x=bit.bit_length()-1; needed=0
   for y in adj:
    z=1<<abs(x-y)
    if not(z&diffs) or z&needed:break
    needed|=z
   else:
    V[i]=x;r=rec(unused^bit,diffs^needed)
    if r:return r
    V[i]=-1
  return None
 r=rec((1<<m)-2,(1<<m)-2)
 if r:
  assert sorted(r)==list(range(n));assert sorted(abs(r[u]-r[v]) for u,v in edges)==list(range(1,n))
 return r,nodes
def canonical(E):
 n=len(E)+1;A=[[] for _ in range(n)]
 for a,b in E:A[a].append(b);A[b].append(a)
 def root(u,p):
  return "("+ "".join(sorted(root(v,u) for v in A[u] if v!=p))+")"
 d=list(map(len,A)); leaves=[i for i in range(n) if d[i]<=1]; left=n
 while left>2:
  old,leaves=leaves,[]
  left-=len(old)
  for u in old:
   d[u]=0
   for v in A[u]:
    if d[v]>0:
     d[v]-=1
     if d[v]==1:leaves.append(v)
 return min(root(u,-1) for u in leaves)
def grow(level,n):
 out={}
 for E in level:
  for u in range(n-1):
   F=E+[(u,n-1)]
   out.setdefault(canonical(F),F)
 return list(out.values())
def scan(limit):
 failures=[]; level=[[]]
 for n in range(2,limit+1):
  count=Counter();first=None
  level=grow(level,n)
  for E in level:
   count['trees']+=1
   for edge in E:
    r,t=solve(E,n,edge)
    count['edges']+=1;count['nodes']+=t
    if not r:
     count['fail']+=1
     failures.append((n,E,edge))
  print(n,dict(count),flush=True)
  if failures:
   json.dump(failures,open('fail.json','w'));break
if __name__=='__main__':scan(int(sys.argv[1]))
