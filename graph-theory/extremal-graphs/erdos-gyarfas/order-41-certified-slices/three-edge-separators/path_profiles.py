import ast,itertools,sys,json
from pathlib import Path
P=Path(__file__).parent
pairs=list(itertools.combinations(range(3),2));P2={4,8,16,32}
def profile(n,E):
 A=[set() for _ in range(n)]
 for u,v in E:A[u].add(v);A[v].add(u)
 def paths(u,v):
  L=set()
  def visit(x,avail,d):
   if v in A[x]:L.add(d+1)
   for y in A[x]&avail:visit(y,avail-{y},d+1)
  visit(u,set(range(n))-{u,v},0)
  return sorted(L)
 return [paths(u,v) for u,v in pairs]
def mask(d,L):return [q for q in range(1,d) if any(q+s+2 in P2 for s in L)]
cats=[]
for n in range(4,21):
 for line in (P/f'n{n}.log').read_text().splitlines():
  if not line.startswith('[('):continue
  E=ast.literal_eval(line); pp=profile(n,E); forb=[mask(41-n,L) for L in pp]
  print(n,pp,forb)
  cats.append({'n':n,'E':E,'path':pp,'forbid':forb})
(P/'catalogue.json').write_text(json.dumps(cats,indent=2)+'\n')
