from itertools import combinations
import random,sys
def sub(a,b):return a&b==a
def lt(a,b):return a!=b and sub(a,b)
def inc(a,b):return not sub(a,b) and not sub(b,a)
def pattern(t,u,z,p,q):
 v=[t,u,z,p,q]
 if len(set(v))!=5:return False
 # independent exact relation matrix: common z, exclusives p,q below t only
 target={(2,0),(2,1),(3,0),(4,0)}
 return {(i,j) for i in range(5) for j in range(5) if lt(v[i],v[j])}==target
def first(A,pred):
 return next(a for a in A if pred(a))
def second(A):
 return A[:2]
def third(A):
 return A[:3]
class Family:
 def __init__(self,k,r):
  self.k=k;self.r=r
  w=k+(r>k);t=r-(k if r>k else 0)
  cells=[(i,j,(i+j)%k) for i in range(k) for j in range(w)]
  for i in range(t):
   j=i if k%2 or i<k//2 else i+1 if i<k-1 else k//2 if w==k else k
   cells.append((i,j,(i+j)%k))
  self.u=len(cells);self.n=self.u+3;self.U=(1<<self.u)-1
  self.W=[1<<(self.u+i) for i in range(3)];self.full=self.U|sum(self.W)
  self.P=[[sum(1<<j for j,c in enumerate(cells) if c[i]==a) for a in range(p)] for i,p in enumerate([k,w,k])]
  self.mins=[{} for _ in range(3)];self.chains=[{} for _ in range(3)]
  self.F={0,self.full}
  for i in range(3):
   self.F.update([self.E(i),self.M(i)])
   for A in self.P[i]:
    parts=[A&B for B in self.P[(i-1)%3]]
    assert all(parts);v=sum(p&-p for p in parts)
    self.mins[i][A]=v;ch=[v]
    while v!=A:
     p=A^v;v|=p&-p;ch.append(v)
    self.chains[i][A]=ch
    self.F.update(self.L(i,z) for z in ch)
  for i in range(3):
   for A in self.P[i]:
    force=0
    for v in self.mins[(i+1)%3].values():force|=v&A
    choices=A^force;q=choices
    while True:
     self.F.add(self.H(i,force|q))
     if q==0:break
     q=(q-1)&choices
  self.expected=2*sum(map(len,self.P))+8+sum(e+2**e-1 for i in range(3) for A in self.P[i] for e in [A.bit_count()-len(self.P[(i+1)%3])])
  assert len(self.F)==self.expected
  assert self.expected<= (6*k+6*r+9 if r<=k else 8*k+7*(r-k)+10)
  # explicit-free theorem assumptions: each block A has a point singleton in both relevant intersections; e<=2.
  for i in range(3):
   for A in self.P[i]:
    s=[(A&B) for B in self.P[(i-1)%3] if (A&B).bit_count()==1]
    t=[(A&B) for B in self.P[(i+1)%3] if (A&B).bit_count()==1]
    assert set(s)&set(t)
    assert A.bit_count()-len(self.P[(i+1)%3])<=2
 def L(self,i,A):return A|self.W[i]
 def H(self,i,A):return (self.U^A)|self.E(i)
 def E(self,i):return self.W[i]|self.W[(i+1)%3]
 def M(self,i):return self.U|self.W[i]
 def witness(self,X):
  U=self.U;W=self.W;Y=X&U;T=X^Y;P=self.P;L=self.L;H=self.H;E=self.E;M=self.M
  if T==0:
   A,B=[a for a in P[0] if not sub(Y,a)][:2]
   return M(0),M(1),X,L(0,A),L(0,B),'empty-tags'
  if T.bit_count()==1:
   i=W.index(T);pr=(i-1)%3
   if Y==0:
    A,B,C=P[pr][:3]
    return H(pr,A),H(i,P[i][0]),X,L(pr,B),L(pr,C),'single-tag-empty'
   containing=[a for a in P[i] if sub(Y,a)]
   if containing:
    A=containing[0];B,C=[a for a in P[i] if a!=A][:2]
    miss=[d for d in P[pr] if not(Y&d)]
    if miss:return M(i),H(pr,miss[0]),X,L(i,B),L(i,C),'single-tag-partial-cross'
    Z=first(self.chains[i][A],lambda z:z.bit_count()==Y.bit_count())
    assert Z!=Y
    return H(i,B),H(i,A),L(i,C),X,L(i,Z),'lower-chain-exception'
   whole=[a for a in P[i] if sub(a,Y)]
   if not whole:
    A=first(P[i],lambda a:a&Y);B=first(P[i],lambda b:b!=A)
    return M(i),H(i,A),L(i,B),X,L(i,A),'single-tag-no-whole'
   A=whole[0];B=first(P[i],lambda b:not sub(b,Y))
   third=[c for c in P[i] if c not in (A,B) and c&Y]
   if third:
    return H(i,third[0]),X,L(i,A),E(i),L(i,B),'single-tag-whole-third'
   C=first(P[i],lambda c:c not in (A,B))
   return H(i,B),X,L(i,A),E(i),L(i,C),'single-tag-whole-two'
  i=next(i for i in range(3) if sub(E(i),T));nx=(i+1)%3
  absent=[a for a in P[i] if not sub(a,Y)]
  if len(absent)>=2:
   A,B=absent[:2]
   third=[c for c in P[i] if c not in (A,B) and c&Y]
   if third:return H(i,third[0]),X,E(i),L(i,A),L(i,B),'multi-tag-two-absent-third'
   if not Y:
    A,B,C=P[i][:3];return H(i,A),X,E(i),L(i,B),L(i,C),'all-tags-only'
   if not(A&Y):A,B=B,A
   C=first(P[i],lambda c:c not in (A,B))
   return H(i,A),X,E(i),L(i,B),L(i,C),'multi-tag-two-absent-two'
  if not absent:
   A,B=P[i][:2];C,D=P[nx][:2]
   return X,H(nx,D),L(nx,C),L(i,A),L(i,B),'multi-tag-full-grid'
  A=absent[0];Q=A&~Y
  if T==sum(W):
   B=first(P[i],lambda b:b!=A)
   return X,H(i,B),E(i),E(nx),E((i+2)%3),'all-tags-one-absent'
  miss=[b for b in P[nx] if not (b&Q)]
  if miss:
   R=miss[0];Rp=first(P[nx],lambda b:b&Q);Rpp=first(P[nx],lambda b:b not in (R,Rp))
   return H(nx,Rpp),X,L(nx,R),L(nx,Rp),E(nx),'multi-tag-one-absent-cross'
  B=first(P[nx],lambda b:not(Q&self.mins[nx][b]))
  # Because Q is contained in A and meets every successor block, only its intersection with B matters.
  Z=self.mins[nx][B];C,D=[a for a in P[i] if a!=A][:2]
  return X,M(nx),L(nx,Z),L(i,C),L(i,D),'upper-forced-point-exception'
 def check(self,X):
  if X in self.F:return None
  *v,case=self.witness(X)
  assert X in v and all(y==X or y in self.F for y in v),(self.k,self.r,X,case,v)
  assert pattern(*v),(self.k,self.r,X,case,v)
  return case

if __name__=='__main__':
 from collections import Counter
 allc=Counter();total=0;configs=0;g=random.Random(301230);size=0
 # Exhaustive independent witness replay n=12..18, plus broad random tests.
 for k in range(3,10):
  for r in range(2*k+1):
   a=Family(k,r);configs+=1;size+=len(a.F);c=Counter()
   xs=range(a.full+1) if k==3 else [g.randrange(a.full+1) for _ in range(3000)]
   for X in xs:
    z=a.check(X)
    if z:c[z]+=1
   # Deliberately test all lower/upper exception candidate variants; these are rare in random samples.
   for i in range(3):
    for A in a.P[i]:
     Y=A
     while True:
      if all(Y&B for B in a.P[(i-1)%3]):
       z=a.check(a.L(i,Y))
       if z:c[z]+=1
      if all(Y&B for B in a.P[(i+1)%3]):
       z=a.check(a.H(i,Y))
       if z:c[z]+=1
      if Y==0:break
      Y=(Y-1)&A
   allc.update(c);total+=sum(c.values())
 print('TOTAL',total,'configurations',configs,'sum_family_sizes',size,'cases',dict(allc))

