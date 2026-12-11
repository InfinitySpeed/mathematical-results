from pathlib import Path
from itertools import combinations
from collections import Counter
import json,re,subprocess,time

def graph(root):
 if root=='petersen':
  return 10,sorted({tuple(sorted(e)) for i in range(5) for e in [(i,(i+1)%5),(i,i+5),(i+5,(i+2)%5+5)]})
 A=json.load(open(root))['adjacencyList'];n=len(A)
 E=sorted((u,v) for u,ns in enumerate(A) for v in ns if u<v)
 assert len(E)*2==n*3 and all(len(set(ns))==3 and u not in ns and all(u in A[v] for v in ns) for u,ns in enumerate(A))
 return n,E

def encode(n,E,k):
 def v(i,c):return k*i+c+1
 def onehot(L):return [L]+[[-a,-b] for a,b in combinations(L,2)]
 out=[[] for _ in range(n)];inc=[[] for _ in range(n)];clauses=[]
 for j,(a,b) in enumerate(E):
  x=2*j; y=x+1
  out[a].append(x);inc[a].append(y)
  out[b].append(y);inc[b].append(x)
  for i in (x,y):clauses.extend(onehot([v(i,c) for c in range(k)]))
  clauses.extend([-v(x,c),-v(y,c)] for c in range(k))
 for a in range(n):
  assert len(out[a])==len(inc[a])==3
  for c in range(k):
   clauses.extend([-v(x,c),-v(y,c)] for Q in (out[a],inc[a]) for x,y in combinations(Q,2))
   for j,(p,q) in enumerate(zip(out[a],inc[a])):
    clauses.append([-v(p,c),*[v(e,c) for i,e in enumerate(inc[a]) if i!=j]])
    clauses.append([-v(q,c),*[v(e,c) for i,e in enumerate(out[a]) if i!=j]])
 # Standard relabelling: each cubic balanced vertex sees three distinct
 # colours and by permutations and reversal these two directed names can be fixed.
 clauses.extend([[v(0,0)],[v(1,1)]])
 return 2*len(E)*k,clauses

def verify(n,E,L,k):
 indeg=Counter();outdeg=Counter();adj=[set() for _ in range(n)]
 for (u,v),(x,y) in zip(E,L,strict=True):
  assert x!=y and 0<=x<k and 0<=y<k
  outdeg[u,x]+=1;indeg[v,x]+=1;outdeg[v,y]+=1;indeg[u,y]+=1
  adj[u].add(v);adj[v].add(u)
 assert indeg==outdeg
 # Independently refuse mislabelled bridge or disconnected instances.
 for i,(u,v) in enumerate(E):
  S={u};Q=[u]
  while Q:
   w=Q.pop()
   for z in adj[w]:
    if (w,z) in [(u,v),(v,u)]:continue
    if z not in S:S.add(z);Q.append(z)
  assert len(S)==n

def main():
 Path('out').mkdir(exist_ok=True)
 for fn in ['petersen',*sorted(str(p) for p in Path('data').glob('*.json'))]:
  name=Path(fn).stem;n,E=graph(fn); k=5
  N,C=encode(n,E,k)
  Path(f'out/{name}.cnf').write_text(f'p cnf {N} {len(C)}\n'+'\n'.join(' '.join(map(str,row))+' 0' for row in C)+'\n')
  t=time.monotonic()
  try:r=subprocess.run(['./kamaro',f'out/{name}.cnf',f'out/{name}.drat','17'],capture_output=True,timeout=22,text=True)
  except subprocess.TimeoutExpired:print(name,n,'timeout',flush=True);continue
  Path(f'out/{name}.log').write_text(r.stdout+r.stderr)
  if 's SATISFIABLE' not in r.stdout:print(name,n,r.returncode,r.stdout[-200:],flush=True);continue
  T={int(x) for l in r.stdout.splitlines() if l.startswith('v ') for x in l[2:].split()}
  assert all(any(v in T for v in cl) for cl in C)
  L=[next(c for c in range(k) if k*i+c+1 in T) for i in range(2*len(E))]
  L=list(zip(L[::2],L[1::2]))
  verify(n,E,L,k)
  json.dump({'source':fn,'n':n,'edges':E,'colors':L},open(f'out/{name}.witness.json','w'))
  print(name,n,'witness verified',N,len(C),round(time.monotonic()-t,4),flush=True)
if __name__=='__main__':main()
