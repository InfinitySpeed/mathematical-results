import itertools as I
R=[(a,b) for a in range(5) for b in range(5) if a!=b]
P=list(I.permutations(range(5)))
Z={(0,)*5}
def vec(r):return tuple((a==r[0])-(a==r[1]) for a in range(5))
def add(*rs):return tuple(map(sum,zip(*(vec(r) for r in rs))))
S={vec(r) for r in R}
def can(t):return min(tuple((p[b],p[a]) if inv else (p[a],p[b]) for a,b in t) for inv in (0,1) for p in P)
T=set()
for t in I.product(R,repeat=3):
 balances=add(*t)
 if balances not in S:continue
 t=t+((balances.index(-1),balances.index(1)),)
 if t in T:continue
 T.add(can(t))
T=sorted(T)
B=[((0,1),(2,3)),((0,2),(1,3)),((0,3),(1,2))]
M=[]
for t in T:
 ss=[add(t[i],t[j]) for (i,j),_ in B]
 m=sum((s0 in G)<<i for i,G in enumerate([Z]*3+[S]*3) if (s0:=ss[i%3]) is not None)
 M.append(m);print(len(M)-1,t,f'{m:06b}')
fully=[]
for k in range(len(T)+1):
 for ss in I.combinations(range(len(T)),k):
  union=0
  for i in ss:union|=M[i]
  if union==63 and not any(set(x)<=set(ss) for x in fully):fully.append(ss)
print('minimum covers',len(fully),{k:sum(len(x)==k for x in fully) for k in range(7)})
pairs=[(a,b) for a,b in I.combinations(fully,2) if not set(a)&set(b)]
print('disjoint',len(pairs),pairs[:8]);print('tests',[(i,sum(bool(x&(1<<i)) for x in M)) for i in range(6)])
