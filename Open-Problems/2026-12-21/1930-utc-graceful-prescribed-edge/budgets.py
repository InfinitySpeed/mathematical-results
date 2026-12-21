from scan import *
from pathlib import Path
C=Counter();L=[[]]; errors=[]
for n in range(2,10):
 L=grow(L,n);cur=Counter(); witnesses=[]
 for E in L:
  for e in E:
   missing=[]
   for r in range(3):
    places=list(combinations_with_replacement(range(n),r))
    ok=False
    for A in places:
     F=E+[(a,n+j) for j,a in enumerate(A)]
     u,k=solve(F,n+r,e);cur['nodes'+str(r)]+=k
     if u:ok=True;break
    if not ok:missing.append(r)
   if missing: witnesses.append([E,e,missing])
   cur['edges']+=1
   for r in missing:cur['fail'+str(r)]+=1
 print(n,len(L),dict(cur),flush=True)
 errors.append([n,witnesses])
 Path('budgets.json').write_text(json.dumps(errors))
