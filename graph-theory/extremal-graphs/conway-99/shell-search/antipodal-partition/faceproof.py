from itertools import combinations
# Coordinates are relabelled; row permutations and arbitrary independent face
# complements preserve the problem. Fix the first row zero, then map any
# first column to the smallest possible weight-four word avoiding row zero.
W=[sum(1<<j for j in c)for c in combinations(range(1,8),4)]
W=sorted(W)
def normalize(rows):
 dup=[a for a in set(rows) if rows.count(a)>1]
 assert len(dup)==1 and rows.count(dup[0])==2
 return tuple(sorted(a^dup[0] for a in rows))
assert len(W)==35
side=0; shapes={}
for ids in combinations(W[1:],5):
 X=(W[0],)+ids
 p=[0]+[1^((X[0]&u).bit_count()%2)for u in ids]
 if any(((X[i]&X[j]).bit_count()%2)!=(1^p[i]^p[j]) for i,j in combinations(range(6),2)):continue
 assert sum(p)==3
 order=sorted(range(6),key=lambda j:p[j])
 rows=tuple(sorted(sum(((X[j]>>i)&1)<<z for z,j in enumerate(order))for i in range(8)))
 rows=normalize(rows)
 shapes[rows]=shapes.get(rows,0)+1
 side+=1
target=tuple(sorted([0,0,56+1,56+2,56+4,7+8,7+16,7+32]))
assert shapes=={target:48},shapes
# Independent classification: enumerate both three-column types separately
# as triangles of odd intersections and require every cross intersection even.
A=[];B=[]
for s in combinations(W,3):
 if all((x&y).bit_count()%2 for x,y in combinations(s,2)):
  (A if W[0] in s else B).append(s)
keys=set()
for U in A:
 for V in B:
  if any((u&v).bit_count()%2 for u in U for v in V):continue
  S=U+V
  rows=tuple(sorted(sum(((x>>i)&1)<<j for j,x in enumerate(S))for i in range(8)))
  assert normalize(rows)==target
  keys.add(frozenset(S))
assert len(keys)==side
print('column sets',side,'normalized row multiset',target,'second count',len(keys),'shape dictionary',shapes)
