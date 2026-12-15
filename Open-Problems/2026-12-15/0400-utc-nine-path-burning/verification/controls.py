import random
from functools import lru_cache
from pathlib import Path
for m in range(27,37):
 rng=random.Random(571921+m)
 v=set();D=m*m;H=2*m+76
 @lru_cache(None)
 def cnt(i,q,s):
  if i==0:return int(s==0)
  return sum(cnt(i-1,x,s-x) for x in range(max(q,s-(i-1)*H),min(H,s//i)+1))
 N=cnt(9,78,D)
 def unrank(rank):
  i,q,s=9,78,D;row=[]
  while i:
   for x in range(max(q,s-(i-1)*H),min(H,s//i)+1):
    w=cnt(i-1,x,s-x)
    if rank<w:
      row.append(x);i,q,s=i-1,x,s-x;break
    rank-=w
   else:raise ValueError("rank outside domain")
  return row
 for h in rng.sample(range(N),1200):
  a=tuple(unrank(h));assert sum(a)==m*m and a[0]>=78 and a[-1]<=H
  v.add(a)
 assert len(v)==1200
 Path(f'control{m}.txt').write_text(''.join(' '.join(map(str,a))+'\n' for a in sorted(v)))
