"""Exact controls for the triangle-shell transition theorem."""
from itertools import combinations, product
import numpy as np
from sympy import Poly, symbols, factor_list
def golay_graph():
 x=symbols('x')
 fs=[p for p,j in factor_list(Poly(x**11-1,x,modulus=3))[1] if p.degree()==5]
 assert len(fs)==2
 g=fs[0]
 eps=set()
 for j in range(11):
  y=Poly(x**j,x,modulus=3).rem(g)
  v=tuple(int(y.nth(i))%3 for i in range(5))
  assert v!=(0,)*5
  eps.add(v);eps.add(tuple(-a%3 for a in v))
 assert len(eps)==22
 Z=np.array(list(product(range(3),repeat=5)),dtype=np.int16)
 D=(Z[:,None,:]-Z[None,:,:])%3
 A=np.zeros(D.shape[:2],dtype=np.int16)
 for e in eps:A|=np.all(D==e,axis=2)
 return A
def rook():
 Z=list(product(range(3),repeat=2))
 return np.array([[sum(x==y for x,y in zip(a,b))==1 for b in Z] for a in Z],dtype=np.int16)
def verify(A):
 n=len(A);k=int(A[0].sum())
 assert np.all(A.sum(1)==k) and np.array_equal(A,A.T) and not A.diagonal().any()
 assert np.array_equal(A@A,(k-2)*np.eye(n,dtype=np.int16)-A+2)
 N=[set(np.flatnonzero(A[i])) for i in range(n)]
 def unique(i,j):return next(iter(N[i]&N[j]))
 lines=sorted({tuple(sorted((i,j,unique(i,j)))) for i in range(n) for j in N[i]})
 axes=[sorted({tuple(sorted((j,unique(i,j)))) for j in N[i]}) for i in range(n)]
 def rook_independent(vertices):
  return len(set(vertices))==9 and all(A[vertices[v],vertices[w]]==int(v//3==w//3 or v%3==w%3) for v,w in combinations(range(9),2))
 lookup={}
 for a in range(n):
  for X,Y in combinations(axes[a],2):
   def far(x,y):
    v=(N[x]&N[y])-{a}
    assert len(v)==1
    return next(iter(v))
   G=[a,*X,Y[0],far(X[0],Y[0]),far(X[1],Y[0]),Y[1],far(X[0],Y[1]),far(X[1],Y[1])]
   lookup[a,X,Y]=rook_independent(G)
 edges=profile=gridflags=hits=0
 for T in lines:
  S=sorted(set.union(*(N[a] for a in T))-set(T)); R=sorted(set(range(n))-set(T)-set(S))
  H=A[np.ix_(S,S)];B=A[np.ix_(S,R)];K=A[np.ix_(R,R)]
  assert np.all(H.sum(1)==3) and np.all(B.sum(0)==6)
  match=np.zeros((len(R),len(R)),dtype=np.int16)
  smap={s:i for i,s in enumerate(S)}
  for a in T:
   groups=[g for g in axes[a] if not set(g)<=set(T)]
   code={}
   for t,v in enumerate(R):
    y=tuple(sorted(N[a]&N[v]))
    assert len(y)==2 and not A[y]
    assert y not in code
    code[y]=t
   assert len(code)==4*len(list(combinations(groups,2)))
   for X,Y in combinations(groups,2):
    v=[code[tuple(sorted((x,y)))] for x,y in product(X,Y)]
    flag=all(K[v[i],v[j]] for i,j in [(0,1),(0,2),(1,3),(2,3)])
    assert flag==lookup[a,X,Y]
    hits+=flag;gridflags+=1
   for a0 in sorted(N[a]&set(S)):
    i=smap[a0];ix=np.flatnonzero(B[i]);Ki=K[np.ix_(ix,ix)]
    degree=Ki.sum(1)
    assert np.array_equal(degree,1-(H@B)[i,ix])
    match[np.ix_(ix,ix)]+=Ki
  assert match.max(initial=0)<=1
  overlap=B.T@B
  assert np.array_equal(match,K*(overlap==1))
  Q=K-match
  Zq=[set(np.flatnonzero(row)) for row in Q]
  assert all(len(Zq[i]&Zq[j])==1 for i in range(len(R)) for j in Zq[i] if i<j)
  e=np.sum(B*(H@B),axis=0)//2
  assert np.array_equal(Q.sum(1),k-12+2*e)
  edges+=int(K.sum())//2;profile+=len(R)
 print('n',n,'k',k,'root triangles',len(lines),'remote vertices counted',profile,'remote edges counted',edges,'grid flags',gridflags,'positive',hits,'total rooted grids',sum(lookup.values()),flush=True)
if __name__=='__main__':
 verify(rook());verify(golay_graph())
