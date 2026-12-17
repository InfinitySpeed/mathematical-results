import json, math, sys
from pathlib import Path
from itertools import combinations
from functools import lru_cache
from fractions import Fraction as Q
def check(c,B):
 h=6*len(B);v=[0]*h
 for b in B:
  assert len(b)==4 and b[0]==0 and all(x<y for x,y in zip(b,b[1:]))
  for x,y in combinations(b,2):
   assert c<=y-x<c+h;v[y-x-c]+=1
 assert v==[1]*h
def tiny(m):
 U=frozenset(range(2,6*m+2))
 blocks=[frozenset(y-x for x,y in combinations((0,a,b,c),2)) for a,b,c in combinations(sorted(U),3)]
 rows=[r for r in blocks if len(r)==6 and r<=U]
 nodes=0
 @lru_cache(None)
 def recurse(t):
  nonlocal nodes
  nodes+=1
  if not t:return True
  k=max(t)
  return any(recurse(t-r) for r in rows if k in r and r<=t)
 return recurse(U),len(rows),nodes
def lift(A,B,P,c):
 q=len(P);H=q//2
 assert q%2 and all(sorted(p[j]-p[i] for p in P)==list(range(-H,H+1)) for i,j in combinations(range(4),2))
 assert 6*len(A)==q*c-H-2
 L=[*A]
 for b in B:
  for p in P:
   z=[q*x+y for x,y in zip(b,p)];L.append([x-z[0] for x in z])
 assert len(L)==len(A)+q*len(B);check(2,L)
 return L
def classes(seed):
 ans=[]
 for k in sorted(seed):
  for c in (1,3):
   a=12*k+3;d=2*c-1
   if a%d:continue
   q=a//d
   if 5<=q<=201 and q not in [9,11] and q%2:
    ans.append((k%q,q,c,k))
 return ans
def crt(a,u,b,v):
 g=math.gcd(u,v)
 if (b-a)%g:return None
 w=u//g*v
 j=0 if v==g else ((b-a)//g)*pow(u//g,-1,v//g)%(v//g)
 return (a+u*j)%w,w
def density(C):
 # Inclusion-exclusion, retaining exact CRT residues.
 D={}
 for a,u,*_ in C:
  K={(a,u):1}
  for (b,v),sign in D.items():
   t=crt(a,u,b,v)
   if t is not None:K[t]=K.get(t,0)-sign
  for t,z in K.items():D[t]=D.get(t,0)+z
 return sum((Q(z,v) for (_,v),z in D.items() if z),Q())
def bonferroni(C):
 return sum(Q(1,u) for _,u,*_ in C)-sum(Q(1,math.lcm(u,v)) for (a,u,*_),(b,v,*_) in combinations(C,2) if (a-b)%math.gcd(u,v)==0)
if __name__=='__main__':
 p=Path(__file__).parent
 data=json.loads((p/'certificates.json').read_text())
 A={int(m):B for m,B in data['seeds'].items()};P={int(q):B for q,B in data['pdm'].items()}
 for m,B in A.items():assert m==len(B);check(2,B)
 for m in range(1,5):
  counter=tiny(m);assert not counter[0];print('exact small',m,counter)
 src={1:{int(m):B for m,B in data['inner1'].items()},2:A,3:{int(m):B for m,B in data['inner3'].items()}}
 for c,values in src.items():
  for m,B in values.items():assert len(B)==m;check(c,B)
 lcount=dif=0
 for q,T in P.items():
  for c in (1,2,3):
   aa=q*(2*c-1)-3
   if aa%12 or aa//12 not in A:continue
   for m,B in src[c].items():
    L=lift(A[aa//12],B,T,c)
    lcount+=1;dif+=6*len(L)
 C=classes(A);D=density(C);LB=bonferroni(C)
 print('seeds',sorted(A),'PDMs',sorted(P),'whole lifts',lcount,'differences checked',dif)
 print('classes [residue, modulus, inner threshold, seed size]',C)
 print('density',D,float(D),'independent Bonferroni',LB,float(LB))
 assert D>=LB>Q(15,100)
