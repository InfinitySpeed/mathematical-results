from itertools import combinations
from replay import seed
from random import Random

def bridge_closure(s,t,j,H):
 n=s+t+j; H=set(H); steps=[]; verts=set(range(n))
 while H:
  out=set()
  for X in combinations(range(n),j):
   Y=verts-set(X)
   E=[(a,b) for a,b in H if a in Y and b in Y]
   A=[set() for _ in range(n)]
   for a,b in E:A[a].add(b);A[b].add(a)
   def flood(a):
    S={a}; todo=[a]
    while todo:
     x=todo.pop()
     for y in A[x]-S:S.add(y);todo.append(y)
    return S
   for a,b in E:
    A[a].remove(b);A[b].remove(a)
    A0=flood(a)
    if b not in A0:
     B0=flood(b);L=Y-A0-B0; mask=1
     while L:
      S=flood(min(L));L-=S;mask|=mask<<len(S)
     if any(k<=s and mask>>(s-k)&1 for k in (len(A0),len(B0))):out.add((a,b))
    A[a].add(b);A[b].add(a)
  if not out:break
  steps.append(len(out));H-=out
 return steps,len(H)

def rank_check(n,d,E,p=101):
 b={}
 for a,z in E:
  v=[0]*(n*d)
  for k in range(d):v[a*d+k]=pow(z+1,k,p);v[z*d+k]=-pow(a+1,k,p)
  for i,t in enumerate(v):
   if t%p==0:continue
   if i in b:
    v[i:]=[(x-t*y)%p for x,y in zip(v[i:],b[i][i:])]
   else:
    mult=pow(t%p,-1,p);b[i]=[(a*mult)%p for a in v];break
 return len(b)

for s,t,j in [(3,5,2),(4,7,2),(3,10,2),(3,11,2),(3,12,2)]:
 n=s+t+j;allE=set(combinations(range(n),2));H=allE-set(seed(s,t,j));steps,left=bridge_closure(s,t,j,H)
 print('independent closure',s,t,j,steps,left,'rank',rank_check(n,j+1,H),flush=True)

for n in range(3,15):
 for d in range(1,n):
  E=list(combinations(range(n),2))
  assert rank_check(n,d,E)==n*d-d*(d+1)//2
  # Sharp for structural erasure: K_d joined to independent vertices.
  e=[(u,v) for u,v in E if u<d]
  assert rank_check(n,d,e)==len(e)==n*d-d*(d+1)//2
print('matrix complete and sharp structural controls',sum(n-1 for n in range(3,15)),flush=True)
rng=Random(51937);trials=0
for n in range(5,13):
 for j in range(0,n-2):
  d=j+1
  for _ in range(10):
   # Reverse-generate legal erasures by inserting a sole crossing.
   E=set()
   for __ in range(45):
    v=list(range(n));rng.shuffle(v); X=set(v[:j]); rest=v[j:]; z=rng.randrange(1,len(rest));S=set(rest[:z]);T=set(rest[z:])
    C={tuple(sorted((a,b))) for a in S for b in T}
    if not (C&E):E.add(rng.choice(sorted(C)))
   assert rank_check(n,d,E)==len(E)
   trials+=1
print('reverse-generated independent erased graphs',trials,flush=True)
