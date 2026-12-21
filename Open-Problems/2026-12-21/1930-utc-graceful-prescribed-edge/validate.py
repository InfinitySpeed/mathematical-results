from scan import *
from pathlib import Path
L=[[]]; ncases=0; placements=0
data=dict(json.loads(Path('budgets.json').read_text()))
for n in range(2,8):
 L=grow(L,n)
 catalog={ (tuple(map(tuple,E)),tuple(e)):set(r) for E,e,r in data[n] }
 for E in L:
  for a,b in E:
   for r in range(3 if n<=6 else 2):
    possible=False
    for A in combinations_with_replacement(range(n),r):
     F=E+[(a0,n+j) for j,a0 in enumerate(A)]
     m=n+r-1; ids=[j for j in range(m+1) if j not in (a,b)]
     placements+=1
     for p in permutations(range(1,m)):
      V=dict(zip(ids,p));V[a]=0;V[b]=m
      if len({abs(V[u]-V[v]) for u,v in F})==m:
       possible=True;break
     if possible:break
    assert possible==(r not in catalog.get((tuple(E),(a,b)),{}))
    ncases+=1
print('independent permutation cases',ncases,'placements',placements)
print('direct paths')
for n in range(2,15):
 E=[(i,i+1) for i in range(n-1)]; vals=[]
 for i in range(n//2):
  t,_=solve(E,n,(i,i+1))
  vals.append(int(bool(t)))
 print(n,''.join(map(str,vals)),flush=True)
