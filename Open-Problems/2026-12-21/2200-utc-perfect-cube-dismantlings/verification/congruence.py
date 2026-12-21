
def compose(A,B):
 k=len(A);m=len(B[0])
 return tuple(tuple(m*A[i//m][j//m]+B[(i//m)*k+j//m][i%m][j%m] for j in range(k*m)) for i in range(k*m))
def congr(A,m):
 n=len(A)
 return all(len({A[i][j]//m for i in range(a,a+m) for j in range(b,b+m)})==1 for a in range(0,n,m) for b in range(0,n,m))
from itertools import permutations, product
def latin(n):
 rows=list(permutations(range(n)))
 def visit(a,m):
  if len(a)==n:
   yield a
   return
  for r in rows:
   if all(not (q>>p)&1 for q,p in zip(m,r)):
    yield from visit(a+(r,),tuple(q|(1<<p) for q,p in zip(m,r)))
 return tuple(visit((),(0,)*n))
A=latin(2);B=latin(3)
sets=[{compose(top,bot) for top in A for bot in product(B,repeat=4)},
      {compose(top,bot) for top in B for bot in product(A,repeat=9)}]
assert [len(x) for x in sets]==[41472,6144]
assert not (sets[0]&sets[1])
assert all(congr(x,3) and not congr(x,2) for x in sets[0])
assert all(congr(x,2) and not congr(x,3) for x in sets[1])
# Nested decompositions of size 8: independently construct the intersection.
# Check every element on a tensor-defined explicit labelled 2^21 family
# is redundant; the independent uniform table check below samples its members.
import random
rng=random.Random(221220)
all4=latin(4)
nested={compose(top,bot) for top in A for bot in product(A,repeat=4)}
assert len(nested)==32 and all(congr(x,2) for x in nested)
for _ in range(2000):
 top=rng.choice(A)
 quads=tuple(rng.choice(all4) for i in range(4))
 w=compose(top,quads)
 assert congr(w,4) and congr(w,2)==all(q in nested for q in quads)
 quads=tuple(rng.choice(tuple(sorted(nested))) for i in range(4))
 w=compose(top,quads)
 assert congr(w,4) and congr(w,2)
print("literal order-six disjoint catalogs", *(len(x) for x in sets))
print("order-four nested shapes",len(nested),"order-eight nested/non-nested controls 4000")
