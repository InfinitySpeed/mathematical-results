from collections import defaultdict, Counter
from itertools import combinations
from pathlib import Path
import sys
k=int(sys.argv[1])
C=tuple(int(x,16) for x in Path('ref.hex').read_text().split()[1:])
assert len(set(C))==646 and all(x.bit_count()==15 for x in C)
cs=set(C)
print("reference distances",sorted(Counter((a^b).bit_count() for a,b in combinations(C,2)).items()))
assert min((a^b).bit_count() for a,b in combinations(C,2))>=12
D=defaultdict(list)
seen=set()
for line in Path(f'blockers{k}.tsv').read_text().splitlines():
 w,*claimed=line.split()
 w=int(w,16)
 assert w not in cs and w not in seen and w.bit_count()==15
 seen.add(w)
 ids=tuple(i for i,c in enumerate(C) if (w^c).bit_count()<12)
 assert ids==tuple(int(j) for j in claimed if int(j)>=0)
 assert len(ids)<=k
 D[ids].append(w)
print("word counts", sorted(Counter(len(ids) for ids in D for x in D[ids]).items()))
assert () not in D, 'Size-647 direct extension'
G=defaultdict(list)
F={frozenset(s) for s in D}
H={s for s in F}
for s in F:
 for u in s:G[u].append(s)
level=Counter()
queue=list(F)
i=0
while i<len(queue):
 s=queue[i];i+=1
 if len(s)==k:continue
 for u in s:
  for t in G[u]:
   w=s|t
   if len(w)<=k and w not in H:
    H.add(w);queue.append(w)
def solve(pool, n, prefix=()):
 if n==0:return prefix
 if len(pool)<n:return None
 for i,x in enumerate(pool[:len(pool)-n+1]):
  tail=[y for y in pool[i+1:] if (x^y).bit_count()>=12]
  z=solve(tail,n-1,prefix+(x,))
  if z is not None:return z
 return None
for s in sorted(H,key=lambda v:(len(v),sorted(v))):
 a=sorted(s)
 Q=[word for b in range(1,len(a)+1) for t in combinations(a,b) for word in D.get(t,())]
 level[len(s)]+=1
 z=solve(Q,len(s)+1)
 if z is not None:
  out=sorted(cs-{C[i] for i in s}|set(z))
  assert len(out)==647
  assert min((x^y).bit_count() for x,y in combinations(out,2))>=12
  Path('candidate.hex').write_text(''.join(f'{x:08X}\n' for x in out))
  print('GAIN', sorted(s), [hex(x) for x in z])
  break
else:
 print("exact connected supports",sorted(level.items()),"total",sum(level.values()))
