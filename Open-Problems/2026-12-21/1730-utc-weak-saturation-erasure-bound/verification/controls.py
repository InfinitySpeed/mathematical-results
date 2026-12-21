from itertools import combinations
from pathlib import Path
from replay import closure
def cut_witnesses(s,t,j):
 n=s+t+j; E=list(combinations(range(n),2)); index={e:i for i,e in enumerate(E)}
 cuts=[]
 for S in combinations(range(n),s):
  T0=set(range(n))-set(S)
  for X in combinations(sorted(T0),j):
   cuts.append(sum(1<<index[tuple(sorted((a,b)))] for a in S for b in T0-set(X)))
 return E,index,cuts
for label,s,t,j in [('3102',3,10,2),('3112',3,11,2),('682',6,8,2)]:
 E,idx,cuts=cut_witnesses(s,t,j)
 if Path(f'construct{label}.txt').exists():
  toks=Path(f'construct{label}.txt').read_text().splitlines()[-1].split()
  H=0
  for v in toks[3:]:
   a,b=map(int,v.split(','));mask=1<<idx[a,b]
   assert not H&mask and any(c&mask and not c&H for c in cuts)
   H|=mask
  assert H.bit_count()==int(toks[0]) and all(c&H for c in cuts)
  print('reverse valid strict seed',s,t,j,'missing',H.bit_count(),flush=True)
 if j<s-3:continue
 clique=set(range(t)); hubs=set(range(t,t+s-1)); leaves=set(range(t+s-1,s+t+j))
 def cross(A,B):return sum(1<<idx[tuple(sorted((a,b)))] for a in A for b in B)
 G=sum(1<<i for i,(a,b) in enumerate(E) if a in clique and b in clique or (a in hubs)!=(b in hubs))
 H=((1<<len(E))-1)^G
 assert all(c&H for c in cuts)
 def add(a,b,A,B):
  global H
  bit=1<<idx[tuple(sorted((a,b)))]
  assert len(A)==s and len(B)==t and not A&B and cross(A,B)&H==bit
  H^=bit
 for x in sorted(leaves):
  for b in sorted(clique):add(x,b,{b}|hubs,{x}|(clique-{b}))
 for x,y in combinations(sorted(leaves),2):
  small=set(sorted(clique)[:s-1]);large=set(sorted((clique|hubs)-small)[:t-1])
  add(x,y,{x}|small,{y}|large)
 for a,b in combinations(sorted(hubs),2):
  available=sorted(clique|leaves)
  add(a,b,{a}|set(available[:s-1]),{b}|set(available[s-1:s+t-2]))
 assert H==0
 print('symbolic corrected strict upper checked',s,t,j,G.bit_count(),flush=True)
