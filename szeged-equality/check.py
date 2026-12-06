from itertools import product,combinations,permutations
from math import prod
from collections import Counter

def canonical(adj):
    n=len(adj)
    classes={}
    for i,x in enumerate(adj):
        classes.setdefault(frozenset(x|{i}),[]).append(i)
    V=list(classes.values()); d=len(V)
    def key(seq):
        return tuple(len(V[i]) for i in seq),tuple(int(V[j][0] in adj[V[i][0]]) for i,j in combinations(seq,2))
    return min(map(key,permutations(range(d))))

def clique_plus(k,extra):
    n=k+3
    adj=[set() for _ in range(n)]
    for a,b in list(combinations(range(k),2))+extra: adj[a].add(b);adj[b].add(a)
    return adj

# k must be 7 for three outsiders. The eight-clique examples are expanded directly.
cases=[]
for K,ex in [(8,[(6,8),(8,9),(9,7)]),(7,[(5,7),(5,8),(7,8),(7,9),(9,6)]),(8,[(6,8),(7,8),(7,9),(8,9)]),(7,[(5,7),(6,7),(6,8),(6,9),(7,8),(8,9)])]:
    A=[set() for _ in range(10)]
    for a,b in list(combinations(range(K),2))+ex:A[a].add(b);A[b].add(a)
    cases.append(canonical(A))
assert len(set(cases))==4
counts=Counter()
records=[]; checked=0
for outside in range(8):
 for pat in range(1,256):
  A=[i for i in range(8) if pat>>i&1]; V=A+[8,9,10]
  E=list(combinations(A,2))+[(i,8+j) for i in A for j in range(3) if i>>j&1]+[e for j,e in enumerate([(8,9),(8,10),(9,10)]) if outside>>j&1]
  Adj=[set() for _ in range(11)]
  for a,b in E:Adj[a].add(b);Adj[b].add(a)
  def conn(rem):
   goal=set(V)-{rem}; seen={next(iter(goal))}; stack=list(seen)
   while stack:
    for x in (Adj[stack.pop()]&goal)-seen:seen.add(x);stack.append(x)
   return seen==goal
  if any(not conn(i) for i in [-1,8,9,10]):continue
  cuts={i for i in A if not conn(i)}
  D=[[0 if a==b else 1 if b in Adj[a] else 11 for b in range(11)] for a in range(11)]
  for k in V:
   for a in V:
    for b in V:D[a][b]=min(D[a][b],D[a][k]+D[k][b])
  C={}
  for a,b in combinations(V,2):
   B=(a,b);C[B]=C.get(B,0)-D[a][b]
   for u,v in E:
    if (D[a][u]-D[a][v])*(D[b][u]-D[b][v])<0:
     T=tuple(sorted({a,b,u,v}));C[T]=C.get(T,0)+1
  terms=[(c,S) for S,c in C.items() if c]
  missing=[(u,v) for u,v in combinations(V,2) if v not in Adj[u]]
  def gap(w):return sum(c*prod(w[x] for x in S) for c,S in terms)
  def check(w,n,active):
   global checked
   checked+=1
   m=sum(w[u]*w[v] for u,v in missing)
   if m<=1 or (m==n-3 and any(sum(w[v] for v in V if v!=u and v not in Adj[u])==m for u in V)):return
   if gap(w)!=2*n:return
   assert n==10
   lbl=[i for i in range(11) for _ in range(w[i])]
   full=[{v for v,j in enumerate(lbl) if v!=u and (i==j or j in Adj[i])} for u,i in enumerate(lbl)]
   ix=cases.index(canonical(full))
   can_grow=[]
   for i in active:
    w[i]+=1
    if gap(w)==2*n+2:can_grow.append(i)
    w[i]-=1
   if can_grow:
    assert ix in (0,1) and len(can_grow)==1
    marks=[v for v,i in enumerate(lbl) if i==can_grow[0]]
    twins=[x|{i} for i,x in enumerate(full)]
    assert marks and all(twins[v]==twins[marks[0]] for v in marks)
    groups=Counter(map(frozenset,twins))
    assert groups[frozenset(twins[marks[0]])]==max(groups.values())
    assert list(groups.values()).count(max(groups.values()))==1
   counts[ix]+=1
   records.append((n,outside,tuple(w),tuple(can_grow)))
  for c in product(*(range(2 if i in cuts else 1,4) for i in A)):
   w=[0]*8+[1,1,1]
   for i,v in zip(A,c):w[i]=v
   active=[i for i in A if w[i]==3]
   n=sum(w)
   if n>=10:check(w,n,active)
   elif active:
    extra=10-n
    for offsets in product(range(extra+1),repeat=len(active)):
     if sum(offsets)!=extra:continue
     for i,v in zip(active,offsets):w[i]+=v
     check(w,10,active)
     for i,v in zip(active,offsets):w[i]-=v
assert checked==503244 and len(records)==39
assert tuple(counts[i] for i in range(4))==(9,6,18,6)
for i in (0,1):
    assert any(active for _,_,_,active in records)
print(checked,'templates, all 39 equality seeds classified:',dict(counts))
print('All allowed one-clone extensions checked; only the two families can grow.')
