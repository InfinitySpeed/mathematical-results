from verify import *
import random
from pathlib import Path
rng=random.Random(301003)
def match(V,k):
 if not V:
  if k==0:yield ()
  return
 a,*X=V
 if len(V)>2*k:
  yield from match(X,k)
 if k>0:
  for i,b in enumerate(X):
   for Y in match(X[:i]+X[i+1:],k-1):yield ((a,b),)+Y
def trace(E,pairs,A):
 from collections import Counter
 deg=Counter(v for e in E for v in e)
 M={}
 for x,y,z in pairs:
  M[x,y]=z;M[x,z]=y
 seen=set(); ends=Counter()
 for i,(u,v) in enumerate(E):
  for start,nextv in ((u,v),(v,u)):
   if (start,i) in M or i in seen:continue
   hit={start};j=i;v=nextv
   while True:
    if j in seen or v in hit:return None
    seen.add(j);hit.add(v)
    if (v,j) not in M:
     ends[start]+=1;ends[v]+=1;break
    j=M[v,j];x,y=E[j];v=x^y^v
 if len(seen)!=len(E):return None
 return tuple(ends[i] for i in range(len(deg)))
def theta_trial():
 total=ext=0
 for r in range(3,8):
  for _ in range(80):
   lengths=[rng.randrange(2,5) for i in range(r)]
   if rng.randrange(2):lengths[rng.randrange(r)]=1
   b=[rng.randrange(r%2,r+1,2),rng.randrange(r%2,r+1,2)];E=[];first=[];last=[];center=[]
   for L in lengths:
    Q=list(range(len(b),len(b)+L-1))
    b.extend(2*rng.randrange(2) for _ in Q)
    first.append(len(E)); last.append(len(E)+L-1)
    E.extend(zip([0]+Q,Q+[1]));center.append(Q)
   adj0=adj(len(b),E)
   inside=[(v,adj0[v][0][1],adj0[v][1][1]) for v in range(2,len(b)) if b[v]==0]
   can=False
   for A in match(list(range(r)),(r-b[0])//2):
    for B in match(list(range(r)),(r-b[1])//2):
     p=inside+[(0,first[x],first[y]) for x,y in A]+[(1,last[x],last[y]) for x,y in B]
     if trace(E,p,())==tuple(b):can=True;break
    if can:break
   assert can==theta_ok((0,1,center),b),(r,E,b)
   total+=1;ext+=can
 return total,ext
def split_trials():
 aa=Counter()
 for p in sorted(Path('.').glob('n?.g6')):
  for line in p.open():
   n,E=graph6(line.strip());E=tuple(E);D=[len(a) for a in adj(n,E)];A=adj(n,E)
   for w in range(n):
    left=set(range(n))-{w};groups=[]
    while left:
     Q=[left.pop()]
     for v in Q:
      for u,_ in A[v]:
       if u in left:left.remove(u);Q.append(u)
     groups.append(set(Q)|{w})
    if len(groups)<2:continue
    for _ in range(9):
     b=[rng.randrange(d%2,d+1,2) for d in D]
     aa['sampled_cut_vertex_profiles']+=1
     if not cuts(D,E,b):continue
     es=[]
     for U in groups:
      F=tuple((u,v) for u,v in E if u in U and v in U)
      DD=[len(a) for a in adj(n,F)];d=DD[w]
      ee=min(d,b[w]+D[w]-d)
      B=[b[v] if v in U else 0 for v in range(n)];B[w]=ee
      assert all((DD[v]-B[v])%2==0 and 0<=B[v]<=DD[v] for v in range(n))
      assert cuts(DD,F,B),(E,w,b,F,B)
      es.append(ee);aa['cut_feasible_slice_profiles']+=1
     assert b[w]<=sum(es) and 2*max(es)<=sum(es)+b[w] and (sum(es)-b[w])%2==0
     aa['feasible_original_profiles']+=1
 return dict(aa)
print('theta transition oracle:',theta_trial(),flush=True)
print('split cut checks:',split_trials(),flush=True)
