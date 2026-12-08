from itertools import combinations,product
from pathlib import Path
import math
I=0; A=range(1,5); B=range(5,8)
class Formula:
 def __init__(self):self.n=0;self.cnf=set()
 def var(self):self.n+=1;return self.n
 def clause(self,*ls):
  if any(l is True for l in ls):return
  t={l for l in ls if l is not False}
  if any(-l in t for l in t):return
  self.cnf.add(tuple(sorted(t)))
 def exact(self,xs,k):
  assert 0<=k<=len(xs)
  prev=[True]+[False]*(k+1)
  for i,v in enumerate(xs,1):
   nex=[True]
   for j in range(1,k+2):
    if j>i:nex.append(False);continue
    a,b=prev[j],prev[j-1];q=self.var()
    # q <=> a or (b and v). Boolean constants use identity checks.
    self.clause(inv(a),q);self.clause(inv(b),-v,q)
    self.clause(-q,a,b);self.clause(-q,a,v);nex.append(q)
   prev=nex
  self.clause(prev[k]);self.clause(inv(prev[k+1]))
 def write(self,p):
  with p.open('w')as f:
   f.write(f'p cnf {self.n} {len(self.cnf)}\n')
   for row in sorted(self.cnf):f.write(' '.join(map(str,row))+' 0\n')
def inv(x):return not x if isinstance(x,bool) else -x
def make(strength,seed=0):
 f=Formula();step={p:f.var() for p in range(1,8)} # false=step1, true=step2
 E={(i,j):[f.var()for _ in range(5)] for i,j in combinations(range(8),2) if not(i in A and j in A)}
 def edge(i,j,t):return E[i,j][t%5] if i<j else E[j,i][-t%5]
 f.clause(-step[1])
 for (i,j),es in E.items():
  for x,y,z in combinations(es,3):f.clause(-x,-y,-z)
  for p in (i,j):
   if p==I:continue
   for a,b in combinations(range(5),2):
    adj1=(b-a)%5 in (1,4)
    f.clause(-es[a],-es[b], step[p] if adj1 else -step[p])
 for i,j,k in combinations(range(8),3):
  if all(e in E for e in ((i,j),(i,k),(j,k))):
   for x,y in product(range(5),repeat=2):f.clause(-edge(i,j,x),-edge(j,k,y),-edge(i,k,x+y))
 for i in range(8):
  f.exact([v for p,es in E.items() if i in p for v in es],9 if i==I else 7)
 # Entire branch reduction is valid even before excluding independent tens:
 if strength:
  for a in A:
   es=E[I,a]
   for j in range(5):f.clause(*[v for k,v in enumerate(es)if k!=j])
  for b,c in combinations(B,2):
   for v in E[b,c]:f.clause(-v)
 if strength>=2:
  for a in list(A)[1:]:f.clause(-step[a])
 # Exact forbidden ten-sets for the (2,2,2,2,2) orbit occupancy in the
 # anticomplete quartet + I. Global translation reduces I pairs to two.
 for ip in ((0,1),(0,2)):
  for ts in product((1,2),repeat=4):
   guards=[step[a]if d==1 else -step[a] for a,d in zip(A,ts)]
   opts=[[q for q in combinations(range(5),2)if (q[1]-q[0])%5 not in (d,-d%5)] for d in ts]
   for pp in product(*opts):
    f.clause(*guards,*(edge(I,a,y-x)for a,pair in zip(A,pp)for x in ip for y in pair))
 return f
base=Path('cases');base.mkdir(exist_ok=True)
for k,name in enumerate(('direct','degrees','gaps')):
 f=make(k);f.write(base/(name+'.cnf'));print(name,f.n,len(f.cnf))
