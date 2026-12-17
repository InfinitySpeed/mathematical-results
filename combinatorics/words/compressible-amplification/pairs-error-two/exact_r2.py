"""Exact optimal partitions for binary cyclic pair queries at error 2."""
from functools import cache
from pathlib import Path
import json

def interval(rows):
 return {(b,j) for b,(a,c) in enumerate(rows) for j in range(a,c+1)}

BANK={(tuple(map(tuple,P)),k):[list(map(tuple,Q)) for Q in T]
      for P,k,T in json.loads(Path(__file__).with_name("templates.json").read_text())}
def solve(P,k):
 T=BANK[(tuple(sorted(P)),k)]
 assert sum(len(Q)==3 for Q in T)==k
 return [Q.copy() for Q in T]

def dist(x,y):
 b,j=x; c,k=y
 return max(2*abs(b-c),abs(j-k)+abs(b-c))
def shift(Q,db=0,dj=0):
 return [(b+db,j+dj) for b,j in Q]
def partcheck(P,T):
 L=[x for Q in T for x in Q]
 assert len(L)==len(P) and set(L)==P
 assert all(1<=len(Q)<=4 and all(dist(x,y)<=2 for x in Q for y in Q) for Q in T)
def anchor(Q):return min(j for b,j in Q)
def frontier(T,c):
 return frozenset((b,j-c) for Q in T if anchor(Q)<c for b,j in Q if j>=c)
def pump(P,T,p,added,cut,active):
 assert added>=0 and added%p==0
 assert all({b for b,j in P if j==c}==active for c in range(cut,cut+p))
 assert frontier(T,cut)==frontier(T,cut+p)
 R=[Q for Q in T if anchor(Q)<cut]
 mid=[Q for Q in T if cut<=anchor(Q)<cut+p]
 assert all(len(Q)==4 for Q in mid)
 for i in range(added//p+1):R.extend(shift(Q,dj=i*p) for Q in mid)
 R.extend(shift(Q,dj=added) for Q in T if anchor(Q)>=cut+p)
 P2={(b,j+added if j>=cut+p else j) for b,j in P}
 P2.update((b,j) for b in active for j in range(cut+p,cut+p+added))
 partcheck(P2,R)
 return [shift(Q,dj=-added//2) for Q in R]

def odd_core(m,trim):
 P=interval([(-i-1,i) for i in range(m)])
 if trim:P-={(m-1,-m),(m-1,m-1)}
 return P
def odd_extension(m,trim):
 P=interval([(-m-i,m+i-1) for i in range(5)])
 P={x for x in P if x[0]>0 or (trim and x[1] in (-m,m-1))}
 if trim:P-={(4,-m-4),(4,m+3)}
 return P
@cache
def odd_ex(m,trim):
 pumpbase={0:(8,-5),1:(9,-4),2:(6,-4),3:(7,-5)}
 base,c=pumpbase[m%4]
 P=odd_extension(min(m,base),trim);T=solve(P,0)
 assert T is not None
 partcheck(P,T)
 if m<=base:return T
 return pump(P,T,4,2*(m-base),c,{1,2,3,4})

def even_wedge_pair(L):
 # Rows (-a..a) and (-a-1..a+1). Peel the two outer Ts.
 assert L%4==1
 lo,hi=0,1;T=[]
 while L>1:
  a=(L-1)//2
  for x in (-a,a):T.append([(lo,x),*((hi,x+j) for j in (-1,0,1))])
  lo,hi=hi,lo;L-=4
 T.append([(lo,0),(hi,-1),(hi,0),(hi,1)])
 return [Q.copy() for Q in T]

def even_suffix(P,L,trim):
 b=17 if trim==2 else 13
 l=min(b,L);a=(l-1)//2
 X=interval([(-a,a),(-a-1,a+1),(-a-1,a+3-trim)])
 Y=solve(X,int(trim==2));assert Y is not None
 partcheck(X,Y)
 if L>b:Y=pump(X,Y,8,L-b,-3 if trim==2 else -6,{0,1,2})
 partcheck(P,Y)
 return Y

def optimal(n):
 assert n>=3
 m=n//2
 if n%2==0:
  T=[]
  full=m if m%2==0 else m-3
  for i in range(0,full,2):T.extend(shift(Q,db=i) for Q in even_wedge_pair(2*i+1))
  trim=0 if m%2==0 else (2 if m%4==3 else 1)
  if trim:
   L=2*(m-3)+1;a=(L-1)//2
   X=interval([(-a,a),(-a-1,a+1),(-a-1,a+3-trim)])
   T.extend(shift(Q,db=m-3) for Q in even_suffix(X,L,trim))
  corners=[ [(-1,-m)], [(-1,m)] ]
  if trim: corners[0].append((m-1,-m+1))
  if trim==2:corners[1].append((m-1,m-1))
  P=interval([(-i,i) for i in range(m)])|{(-1,-m),(-1,m)}
 else:
  trim=m%4 in (1,2) or m==4
  b={0:8,1:1,2:2,3:3}[m%4]
  if m==4:b=4
  X=odd_core(b,trim);T=solve(X,2 if m==4 else 0)
  assert T is not None
  for a in range(b,m,4):T.extend(shift(Q,db=a-1) for Q in odd_ex(a,trim))
  corners=[[(-1,-m-1)],[(-1,m)]]
  if trim:
   corners[0].append((m-1,-m))
   corners[1].append((m-1,m-1))
  P=odd_core(m,False)|{(-1,-m-1),(-1,m)}
 # Corner row coordinate -1 is an isolated symbolic label here. To use
 # distance in a changing-height board, put endpoints at bottom row+1.
 def fix(x):return (m,x[1]) if x[0]==-1 else x
 T=[[fix(x) for x in Q] for Q in T+corners]
 P={fix(x) for x in P}
 partcheck(P,T)
 assert len(T)==2+(n*n//4-2+3)//4
 return [Q.copy() for Q in T]

if __name__=='__main__':
 for n in range(3,241):optimal(n)
 for n in (257,300,401,502):optimal(n)
 print('PASS: optimal partitions at 242 lengths (integer diameter and cardinality checks).')
