from disk_search import can
from itertools import permutations,product
S=[tuple(map(tuple,s)) for s in __import__('json').load(open('disk-spectra.json'))['S']]
def sub(a,b):
 v=tuple(i-j for i,j in zip(a,b))
 assert sorted(v)==[-1,0,0,0,1],(a,b)
 return v.index(1),v.index(-1)
e=[tuple(int(i==j) for i in range(5)) for j in range(5)]
def signature(vertices):
 return can(tuple(sub(vertices[i],vertices[(i+1)%4]) for i in range(4)))
B={signature([e[i] for i in q]) for q in product(range(5),repeat=4) if all(q[i]!=q[(i+1)%4] for i in range(4))}
extra={}
for orient,f in product((0,1),repeat=2):
 T=set()
 for x,y in product(range(2,5),repeat=2):
  r=tuple(a+b-h for a,b,h in zip(e[0],e[1],e[y]))
  q=[e[0],e[x],e[f],r]
  if orient:q=q[1:]+q[:1]
  T.add(signature(q))
 extra[orient,f]=T
print('B',[S.index(s) for s in sorted(B)])
print('extra',{k:[S.index(s) for s in sorted(m)] for k,m in extra.items()})
Q={o:B|extra[0,o[0]]|extra[1,o[1]] for o in product((0,1),repeat=2)}
count=0
for p in permutations(range(4)):
 for a,b in product(Q,repeat=2):
  att={can(tuple((s[i][1],s[i][0]) for i in p)) for s in Q[a]}
  if not att&Q[b]:
   print('FAIL',p,a,b)
   count+=1
print(count,'fail on',24*16)
