from itertools import permutations,combinations,product
import json
from pathlib import Path
C=json.loads(Path(__file__).with_name('catalogue.json').read_text())
P=(4,8,16,32); pairs=list(combinations(range(3),2))
# Single hub has one common attachment, thus p=0; triangle p=1,2.
gadgets=[dict(n=1,path=[[0]]*3),dict(n=3,path=[[1,2]]*3)]+C
for idx,old in enumerate(C):
 m=41-old['n']
 hits=[]
 for j,g in enumerate(gadgets):
  if g['n']>=old['n']:continue
  for p in permutations(range(3)):
   paths=[g['path'][pairs.index(tuple(sorted((p[u],p[v]))))] for u,v in pairs]
   F=[{t for t in range(1,m) if any(t+x+2 in P for x in L)} for L in paths]
   if all(f<=set(q) for f,q in zip(F,old['forbid'])):hits.append((j,g['n'],p))
 print(idx,old['n'],hits)
