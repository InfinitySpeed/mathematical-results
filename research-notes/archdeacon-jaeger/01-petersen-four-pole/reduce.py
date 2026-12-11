from fourpole import H,inverse,R,solve,verify
from search import graph,verify as verify_full
import json
from pathlib import Path
from itertools import combinations
W=[e for e in graph('petersen')[1] if not set(e)&{0,1}]
P=[4,5,2,6]
V=sorted({v for e in W for v in e})

def adj(E):
 d={}
 for a,b in E:d.setdefault(a,set()).add(b);d.setdefault(b,set()).add(a)
 return d
Wadj=adj(W)
def find(E):
 A=adj(E)
 done=set()
 def visit(M):
  if len(M)==len(V):
   S=frozenset(M.values())
   if S in done:return
   done.add(S)
   outs=[next(iter(A[M[p]]-S)) for p in P]
   yield tuple(M[v] for v in V),tuple(outs)
   return
  u=max((u for u in V if u not in M),key=lambda u:len(Wadj[u]&M.keys()))
  F=[M[w] for w in Wadj[u] if w in M]
  C=A[F[0]] if F else A
  for x in sorted(C):
   if x not in M.values() and all((v in Wadj[u])==(z in A[x]) for v,z in M.items()):
    yield from visit(M|{u:x})
 yield from visit({})

def bridgeless(E):
 A=adj(E)
 for a,b in E:
  seen={a};stack=[a]
  while stack:
   v=stack.pop()
   for w in A[v]:
    if (v,w) in [(a,b),(b,a)] or w in seen:continue
    seen.add(w);stack.append(w)
  if len(seen)!=len(A):return False
 return True

def edge(u,v):return tuple(sorted((u,v)))
def reductions(E):
 S=E.copy();meta=[]
 while True:
  j=max(max(e) for e in S)+1;k=j+1
  for I,O in find(S):
   D=set(I);N=[e for e in S if not (set(e)&D)]
   # Use the same cap pairing as the two removed Petersen vertices.
   D={*N,edge(j,k),*(edge(O[t],j if t%2==0 else k) for t in range(4))}
   if len(D)!=len(N)+5 or not bridgeless(D):continue
   meta.append((I,O,j,k))
   S=sorted(D);break
  else:return S,meta

def lift(labels,I,O,j,k):
 M=dict(zip(V,I)); Q=[M[v] for v in P]
 def read(u,v):return labels[edge(u,v)]*(1 if u<v else -1)
 B=[read(j if i%2==0 else k,x) for i,x in enumerate(O)]
 w=solve(W,P,B); assert w is not None
 verify(W,P,B,w)
 for i,x in enumerate(O):del labels[edge(j if i%2==0 else k,x)]
 del labels[edge(j,k)]
 def set_edge(u,v,x):
  e=edge(u,v);assert e not in labels
  labels[e]=x*(1 if u<v else -1)
 for (a,b),x in zip(W,w):set_edge(M[a],M[b],x)
 for a,b,x in zip(Q,O,B):set_edge(a,b,x)

def main():
 for f in sorted(Path('data').glob('*.json')):
  if f.stem.endswith('-reduced'):continue
  name=f.stem;n,E=graph(f); G,history=reductions(E)
  U=sorted({u for e in G for u in e});rid={u:i for i,u in enumerate(U)}
  A=[[] for _ in U]
  for a,b in G:A[rid[a]].append(rid[b]);A[rid[b]].append(rid[a])
  json.dump({'adjacencyList':A},open(f'data/{name}-reduced.json','w'))
  json.dump({'vertices':U,'steps':history},open(f'out/{name}.reduction.json','w'))
  print(name,n,'->',len(U),'W contraction count',len(history),flush=True)
if __name__=='__main__':main()
