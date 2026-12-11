from itertools import product, permutations
from collections import Counter
import json
from search import graph

# Radix 5: zero at degree three (or 4 on a boundary) iff vector sum zero.
# Each coefficient lies in [-4,4], so reduction by powers of 5 proves it.
R={(i,j):5**i-5**j for i in range(5) for j in range(5) if i!=j}
H=set(R.values()); inverse={v:k for k,v in R.items()}
def canon(seq):
 a={}; out=[]
 for x in seq:
  i,j=inverse[x]
  for k in (i,j):
   if k not in a:a[k]=len(a)
  out.append(R[a[i],a[j]])
 return tuple(out)
patterns=sorted({canon((a,b,c,-a-b-c)) for a,b,c in product(H,repeat=3) if -a-b-c in H})
assert len(patterns)==len(set(patterns))

def solve(E,ports,B):
 V=sorted(set(ports)|{v for e in E for v in e})
 U={v:[] for v in V};D=[H]*len(E)
 for i,(a,b) in enumerate(E):
  U[a].append((i,1));U[b].append((i,-1))
 ext={v:sum(b for a,b in zip(ports,B) if a==v) for v in V}
 assert all(len(U[v])+ports.count(v)==3 for v in V)
 def propagate(D):
  stable=False
  while not stable:
   stable=True
   for v in V:
    ids=[i for i,s in U[v]]
    T=[set() for i in ids]
    for vals in product(*(D[i] for i in ids)):
     if sum(x*s for x,(i,s) in zip(vals,U[v]))+ext[v]==0:
      for t,x in zip(T,vals):t.add(x)
    if any(not t for t in T):return
    for i,t in zip(ids,T):
     if t!=D[i]:D[i]=t;stable=False
  pending=[i for i,x in enumerate(D) if len(x)>1]
  if not pending:return [next(iter(x)) for x in D]
  i=min(pending,key=lambda i:len(D[i]))
  for x in sorted(D[i]):
   M=D.copy();M[i]={x};r=propagate(M)
   if r is not None:return r
 return propagate(D)

def verify(E,P,B,w):
 S=Counter()
 for (a,b),x in zip(E,w,strict=True):
  i,j=inverse[x];S[a,i]+=1;S[a,j]-=1;S[b,i]-=1;S[b,j]+=1
 for v,x in zip(P,B,strict=True):
  i,j=inverse[x];S[v,i]+=1;S[v,j]-=1
 assert all(x==0 for x in S.values())

def main():
 E0=graph('petersen')[1];E=[e for e in E0 if not set(e)&{0,1}]
 P=[4,5,2,6]
 square=[(0,1),(1,2),(2,3),(3,0)]
 assert set(P)=={(set(e)-{0,1}).pop() for e in E0 if len(set(e)&{0,1})==1}
 out={}
 for name,G,ports in [('W',E,P),('square',square,[0,1,2,3])]:
  data=[]
  for B in patterns:
   w=solve(G,ports,B)
   if w is not None:verify(G,ports,B,w)
   if name=='square':
    q=any(x+B[0] in H and x+B[0]+B[1] in H and x-B[3] in H for x in H)
    assert q==(w is not None)
   data.append({'boundary':[inverse[x] for x in B],'witness':None if w is None else [inverse[x] for x in w]})
  out[name]={'internal_edges':G,'ports':ports,'patterns':data}
  print(name,len(patterns),sum(x['witness'] is not None for x in data),flush=True)
 with open('fourpole-witnesses.json','w') as f:json.dump(out,f,indent=2)
if __name__=='__main__':main()
