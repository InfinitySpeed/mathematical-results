from itertools import product,combinations
def norm(x):
  if not any(x): return None
  a=next(t for t in x if t)
  return tuple(t*a%3 for t in x)
P=sorted({norm(x) for x in product(range(3),repeat=3) if any(x)})
def dot(x,y):return sum(a*b for a,b in zip(x,y))%3
A=[sum(1<<j for j,y in enumerate(P) if dot(x,y)==0) for x in P]
def switches(A):
 for i,j in combinations(range(13),2):
  for c in range(13):
   if A[i]>>c&1 and not(A[j]>>c&1):
    for d in range(13):
     if A[j]>>d&1 and not(A[i]>>d&1):yield i,j,c,d
sw=set(switches(A));first=min(sw);i,j,c,d=first
orbit=set()
for rows in product(P,repeat=3): # projective rows alone not sufficient; include all nonzero scalings below
 if len(set(rows))<3:continue
 for signs in product((1,2),repeat=3):
  M=[tuple(s*t%3 for t in r) for s,r in zip(signs,rows)]
  images=[norm(tuple(dot(r,x) for r in M)) for x in P]
  if None in images or len(set(images))!=13:continue
  p=[P.index(x) for x in images]
  l=[A.index(sum(1<<p[t] for t in range(13) if mask>>t&1)) for mask in A]
  a,b,u,v=l[i],l[j],p[c],p[d]
  orbit.add((a,b,u,v) if a<b else (b,a,v,u))
assert orbit==sw
print('first orbit',len(orbit),first)
print(*A)

