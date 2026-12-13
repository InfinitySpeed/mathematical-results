import json,sympy as S,sys,itertools
from fractions import Fraction as Q
def enum_exp(n,h):
 for d in range(h+1):
  for ids in itertools.combinations_with_replacement(range(n),d):
   yield tuple(ids.count(i) for i in range(n))
def encode(m,n,am,bm,g):
 V=[(d,i) for d,z in enumerate([m,n]) for i in range(z) if i not in (am,bm)[d]]
 k=len(V); zero=(0,)*k
 eq=[]
 for gg in g:
  p={zero:-1}
  for i,j in gg:
   x=tuple(int((0,i)==v or (1,j)==v) for v in V)
   p[x]=p.get(x,0)+1
  eq.append({e:t for e,t in p.items() if t})
 return k,eq
def lin(eq,k,maxdeg):
 zero=(0,)*k;basis={};terms={}
 def subtract(p,q,d):
  for x,b in q.items():
   r=p.get(x,0)-d*b
   if r:p[x]=r
   elif x in p:del p[x]
 for mu in enum_exp(k,maxdeg):
  for j,f in enumerate(eq):
   if not f:continue
   p={tuple(a+b for a,b in zip(e,mu)):Q(c) for e,c in f.items()};co={(j,mu):Q(1)}
   while p:
    h=max(p,key=lambda e:(sum(e),e));a=p[h]
    if h==zero:return [[i,list(t),str(v/a)] for (i,t),v in sorted(co.items())]
    if h not in basis:
     basis[h]=({e:c/a for e,c in p.items()},{e:c/a for e,c in co.items()});break
    b,c=basis[h];subtract(p,b,a);subtract(co,c,a)
 return None
def gen(data):
 for a in data:
  m,n,am,bm=a['m'],a['n'],a['am'],a['bm']
  if a.get('fail'):continue
  for i,g in enumerate(a['groups']):
   k,eq=encode(m,n,am,bm,g)
   for d in [1,2,3]:
    c=lin(eq,k,d)
    if c:break
   print(json.dumps([m,n,am,bm,i,d,c],separators=(',',':')),flush=True)
if __name__=='__main__':gen(json.load(sys.stdin))
