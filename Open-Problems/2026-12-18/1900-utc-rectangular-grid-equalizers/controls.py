from check import *
def runs(O,n):
 return [i for i in range(n-1) if O>>i&3==3]
def ap(A):
 A=set(A)
 return any(a+c==2*b for a,c in combinations(sorted(A),2) for b in [(a+c)//2] if b in A)
def check_direct(n):
 pairs=list(combinations(range(n),2))
 X=[(i,i%2) for i in range(n)]
 Y=[(i,1-i%2) for i in range(n)]
 def d(p,q):return abs(p[0]-q[0])+abs(p[1]-q[1])
 E=[]
 for i,j in pairs:
  if not any(d(X[i],y)==d(X[j],y) for y in Y):
   E.append(sum(1<<k for k,t in enumerate(X) if k in (i,j) or d(X[i],t)==d(X[j],t)))
 assert sorted(set(E))==forms(n)
 return E
def controls():
 counter=None; tested=0
 for n in range(2,17):
  E=check_direct(n)
  for O in range(1<<n):
   good=all(O&e!=e for e in E)
   A=runs(O,n)
   if good:
    assert not ap(A)
    assert len(A)>=2*O.bit_count()-n-1
   elif counter is None and not ap(A):
    counter=(n,[i for i in range(n) if O>>i&1],A)
   tested+=1
 print('direct-distance edges / adjacency-run controls',tested,'converse counterexample',counter)
if __name__=='__main__':controls()
