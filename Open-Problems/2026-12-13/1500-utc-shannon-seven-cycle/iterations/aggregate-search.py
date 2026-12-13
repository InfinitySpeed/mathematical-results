import itertools as I, math as M, json
from functools import lru_cache
import numpy as np
from scipy.optimize import milp, LinearConstraint, Bounds
N=13
Q=7**5
@lru_cache(None)
def power(k,d):
 P=[[1,0,0,0,0,0,0]]
 for _ in range(k):
  Z=[[0]*7 for _ in range(len(P)+1)]
  for i,A in enumerate(P):
   for j,a in enumerate(A):
    Z[i][j]+=a; Z[i+1][(j+d)%7]+=a; Z[i+1][(j-d)%7]+=a
  P=Z
 return P
def mult(P,R):
 S=[[0]*7 for _ in range(len(P)+len(R)-1)]
 for i,A in enumerate(P):
  for j,B in enumerate(R):
   for a,x in enumerate(A):
    for b,y in enumerate(B):
     S[i+j][(a+b)%7]+=x*y
 return S
def col(k,a,b,c):
 P=power(N-k,0)
 for d,j in enumerate((a,b,c),1): P=mult(P,power(j,d))
 return [6*t[0]-sum(t[1:]) for t in P]
def rr(k,a,b,c):
 t=7*M.cos(M.pi/7)/(1+M.cos(M.pi/7))
 vals=[1+2*M.cos(2*M.pi*j/7)/(2*M.cos(M.pi/7)) for j in range(1,4)]
 vals[-1]=0
 vals=[v*t/7 for v in vals]
 return 2*sum(M.prod(v**e for v,e in zip(vals,p)) for p in [(a,b,c),(b,c,a),(c,a,b)])
T=(7*M.cos(M.pi/7)/(1+M.cos(M.pi/7)))**N/7**8-1
P=[];mat=[]
for k in range(5,14):
 for a in range(k+1):
  for b in range(k-a+1):
   c=k-a-b
   if (a,b,c)>min((b,c,a),(c,a,b)): continue
   if rr(k,a,b,c)>T: continue
   P.append((k,a,b,c));mat.append(col(k,a,b,c)+[N-k,M.comb(N-k,2)])
target=[Q-1]+[-M.comb(N,j)*2**j for j in range(1,N+1)]+[13*400,78*57]
m=len(P)
A0=np.array(mat,dtype=float).T
A=[[*row,0,0,0] for row in A0]
lo=target.copy();hi=target.copy()
def add(row,l,h):
 A.append(row);lo.append(l);hi.append(h)
z=lambda j:[M.comb(N-p[0],j) for p in P]
add(z(3)+[-49,0,0],2288,2288)
add(z(4)+[0,-7,0],715,715)
add(z(5)+[0,0,-8],0,np.inf)
add([0]*m+[0,1,-5],0,np.inf)
add([0]*m+[56,-4,10],-286,np.inf)
add([0]*m+[-168,6,-10],-3588,np.inf)
cons=LinearConstraint(A,lo,hi)
print('Vars',len(P),flush=True)
r=milp(np.zeros(len(P)+3),integrality=np.ones(len(P)+3),bounds=Bounds(0,np.inf),constraints=cons,options={'time_limit':30})
print(r.status,r.message,flush=True)
if r.x is not None:
 x=[int(round(v)) for v in r.x]
 assert [sum(a*b for a,b in zip(row,x)) for row in zip(*mat)]==target
 assert all(l<=sum(float(a)*b for a,b in zip(row,x))<=h for row,l,h in zip(A,lo,hi)); print('Incidence aux:',x[-3:]); J=[(p,a) for p,a in zip(P,x) if a];print(J,flush=True)
 json.dump(J,open('strong-moment-survivor.json','w'))
