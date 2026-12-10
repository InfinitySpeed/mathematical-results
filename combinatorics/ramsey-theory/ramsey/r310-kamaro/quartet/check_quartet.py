from itertools import product,combinations
from collections import Counter
R=[x for x in product(range(3),repeat=3) if 5<=sum(x)<=7]
N=Counter()
for rows in product(R,repeat=4):
 ta=[7-sum(row) for row in rows]
 cols=[sum(row[j] for row in rows) for j in range(3)]
 for tb in product(range(3),repeat=3):
  if sum(ta)+sum(tb)!=9:continue
  for x,y,z in product(range(3),repeat=3):
   if [cols[0]+x+y+tb[0],cols[1]+x+z+tb[1],cols[2]+y+z+tb[2]]!=[7]*3:continue
   N['labelled degree profiles']+=1
   assert ta==[2]*4 and sorted(tb)==[0,0,1] and x==y==z==0
   for types in product((1,2),repeat=7):
    if any(w==2 and types[i]!=types[4+j] for i,row in enumerate(rows) for j,w in enumerate(row)):continue
    N['profiles with step types (before voltage checks)']+=1
    assert len(set(types))==1
for d in (1,2):
 pairs=[p for p in combinations(range(5),2) if (p[1]-p[0])%5 in ((2*d)%5,(-2*d)%5)]
 iq=(0,2*d%5)
 options={}
 for mask in pairs:
  remain=[v for v in range(5) if all((v-u)%5 not in mask for u in iq)]
  options[mask]=next(q for q in combinations(remain,2) if (q[1]-q[0])%5 not in (d,-d%5))
 for masks in product(pairs,repeat=4):
  vertices=[(0,v)for v in iq]+[(i+1,v)for i,x in enumerate(masks)for v in options[x]]
  assert len(set(vertices))==10
  for (i,u),(j,v) in combinations(vertices,2):
   if i==j and i: assert (u-v)%5 not in (d,-d%5)
   elif i==0 and j: assert (v-u)%5 not in masks[j-1]
  N['independent ten reconstructions']+=1
print(dict(N))
