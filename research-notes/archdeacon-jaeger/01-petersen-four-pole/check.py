"""Independent verifier: integer vector arithmetic and spanning-tree elimination."""
from itertools import product
from pathlib import Path
import json
Z=(0,)*5
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def neg(a):return tuple(-x for x in a)
def r(ij):
 i,j=ij;assert 0<=i<5 and 0<=j<5 and i!=j
 return tuple((x==i)-(x==j) for x in range(5))
ROOT=tuple(r((i,j)) for i in range(5) for j in range(5) if i!=j)
H=set(ROOT)
def incidence(n,E,W,P=(),B=()):
 assert len(E)==len(W)
 D=[Z]*n
 for (u,v),x in zip(E,W):
  assert u!=v and x in H
  D[u]=add(D[u],x);D[v]=add(D[v],neg(x))
 for u,x in zip(P,B,strict=True):D[u]=add(D[u],x)
 assert all(x==Z for x in D)
def span(E,P):
 # Union-find builds a spanning tree and an independent list of chords.
 V=sorted(set(P)|{v for e in E for v in e});leader={i:i for i in V}
 def root(x):
  while leader[x]!=x:x=leader[x]
  return x
 T=[];C=[]
 for i,(u,v) in enumerate(E):
  a,b=root(u),root(v)
  if a==b:C.append(i)
  else:leader[a]=b;T.append(i)
 pending=set(T);order=[]
 while pending:
  d={v:[] for v in V}
  for i in pending:
   for v in E[i]:d[v].append(i)
  v=next(v for v in V if len(d[v])==1)
  i=d[v][0];pending.remove(i);order.append((v,i))
 return C,order,V

def exact(E,P,B,C,order,V):
 # A tree edge is forced by conservation at a leaf. Therefore enumerating
 # all chords tests all possible fillings, without SAT or search pruning.
 for X in product(ROOT,repeat=len(C)):
  D={v:Z for v in V}
  def assign(i,x):
   u,v=E[i]; D[u]=add(D[u],x);D[v]=add(D[v],neg(x))
  for v,x in zip(P,B,strict=True):D[v]=add(D[v],x)
  for i,x in zip(C,X):assign(i,x)
  for v,i in order:
   x=neg(D[v]) if E[i][0]==v else D[v]
   if x not in H:break
   assign(i,x)
  else:
   if not any(d!=Z for d in D.values()):return True
 return False

def main():
 for f in sorted(Path('out').glob('*.witness.json')):
  d=json.loads(f.read_text());incidence(d['n'],d['edges'],[r(x) for x in d['colors']]);print('independent verified',f.name)
 internal=json.load(open('fourpole-witnesses.json'))
 expected=set()
 for a,b,c in product(range(20),repeat=3):
  R2=[(i,j) for i in range(5) for j in range(5) if i!=j]
  d=neg(add(add(r(R2[a]),r(R2[b])),r(R2[c])))
  if d not in H:continue
  raw=R2[a]+R2[b]+R2[c]+next(p for p in R2 if r(p)==d)
  used=list(dict.fromkeys(raw));expected.add(tuple(used.index(v) for v in raw))
 assert len(expected)==24
 for name,d in internal.items():
  E,P=d['internal_edges'],d['ports'];C,order,V=span(E,P)
  assert {tuple(i for p in s['boundary'] for i in p) for s in d['patterns']}==expected
  total=0; matching=[0,0,0]; good_both=0
  for s in d['patterns']:
   B=[r(p) for p in s['boundary']];w=s['witness'];assert exact(E,P,B,C,order,V)==(w is not None)
   if w is not None:incidence(max(V)+1,E,[r(p) for p in w],P,B);total+=1
   cap=[add(B[0],B[i]) in H for i in [1,2,3]]
   for i,x in enumerate(cap):matching[i]+=x
   if name=='W' and any(cap):assert w is not None
   if name=='square' and cap[0] and w is None:print('square cap obstruction:',s['boundary'])
   if name=='square' and cap[0] and cap[2]:assert w is not None;good_both+=1
  print('exact',name,'boundary classes',len(d['patterns']),'admitted',total,'cap types',matching,'adjacent square-cap overlaps',good_both)
if __name__=='__main__':main()
