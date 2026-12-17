from itertools import combinations
from functools import lru_cache
from collections import Counter
import json
d=4; n=8
rows=[sum(1<<j for j in c) for c in combinations(range(n),d)]
rows.sort()
def read(P):
 assert len(P)==n and all(r.bit_count()==d for r in P)
 assert all(sum(r>>j&1 for r in P)==d for j in range(n))
 @lru_cache(None)
 def rec(i,m):
  if i==n:return (1,)
  z=list(rec(i+1,m)) + [0]
  q=P[i]&m
  while q:
   l=q&-q;q-=l
   for k,x in enumerate(rec(i+1,m^l),1):z[k]+=x
  return tuple(z)
 return rec(0,(1<<n)-1)
def second(P):
 dp={0:1}
 for r in P:
  w=Counter(dp)
  for m,a in dp.items():
   q=r&~m
   while q:
    l=q&-q;q-=l;w[m|l]+=a
  dp=w
 z=[0]*(n+1)
 for m,v in dp.items():z[m.bit_count()]+=v
 return tuple(z)
counts=[0]*(n+1);mx=[0]*(n+1);win=[None]*(n+1); total=0
def dfs(P,deg,parts):
 global total
 i=len(P);counts[i]+=1
 if i==n:
  total+=1
  q=read(tuple(P))
  assert q==second(P)
  for k,v in enumerate(q):
   if v>mx[k]:mx[k]=v;win[k]=P
  return
 for r in rows:
  if P and r<P[-1]:continue
  # Lexicographically smallest next row among permutations fixing
  # all previous rows. Use its lowest available bit positions.
  if any((v:=r&c) and (w:=c&~r) and v.bit_length()>(w&-w).bit_length() for c in parts):continue
  dd=[a+(r>>j&1) for j,a in enumerate(deg)]
  if any(a>d or a+n-i-1<d for a in dd):continue
  dfs(P+[r],dd,[s for c in parts for s in (c&r,c&~r) if s])
dfs([], [0]*n,[(1<<n)-1])
target=read((15,)*4+(240,)*4)
assert mx==list(target)
print(json.dumps(dict(prefixes=counts,complete=total,maximum=mx,witnesses=win,target=target)))
