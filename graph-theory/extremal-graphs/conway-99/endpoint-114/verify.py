"""Rebuild and verify endpoint certificates using only integer arithmetic."""
from pathlib import Path
import json
import sys
HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE.parent/'bound-117'))
from geo import system as model,G,H

def rows(b,c):
 g=114
 V,U=model(g,b,14,6534-54*g,case=c)
 # Remove the maximum-rare-degree assertion and all rows using the
 # maximum itself; only its safe universal upper bound filters types.
 assert U[59][1]==-1
 del U[59:70]
 n=len(V)
 U.append(([0]*n+[int(z[4])for z in G]+[0]*len(H),0))
 U.append(([2*v[1]+12*v[2]+5*v[3] for v in V]+[0]*(len(G)+len(H)),4*(2079-9*g)))
 for mask in range(1,16):
  ds=[d for d in (1,2,3,4) if mask>>(d-1)&1]
  L=[-int(v[8]==1 and any(v[60+7*d+6] for d in ds))for v in V]
  Q=[]
  for a,h,r,s,*_ in G:
   Q.append(r*sum(x in ds for x in h)*int(r>=2 and s>=1)
          +s*sum(x in ds for x in a)*int(s>=2 and r>=1))
  U.append((L+Q+[0]*len(H),0))
 return V,U

def check(U,terms):
 assert terms and len({i for i,k in terms})==len(terms)
 assert all(type(i) is int and type(k) is int and 0<=i<len(U) and k>0 for i,k in terms)
 S=[0]*len(U[0][0]); rhs=0
 for i,k in terms:
  a,r=U[i];rhs+=k*r
  for j,u in enumerate(a):S[j]+=k*u
 assert min(S)>=0 and rhs<0

endpoints={0:92,1:87,2:87}
A=[r for p in sorted(HERE.glob('rational-*.json')) for r in json.loads(p.read_text())]
assert len(A)==sum(endpoints.values()) and {(b,c)for b,c,*_ in A}=={(b,c)for c,last in endpoints.items()for b in range(1,last+1)}
for b,c,T in A:check(rows(b,c)[1],T)
print(len(A),'exact rational certificates')
B=json.loads((HERE/'integer.json').read_text())
expected={(88,1,(1,3),5,d) for d in (-1,1)}|{(88,2,(1,2),2,d) for d in (-1,1)}
assert len(B)==4 and {(b,c,tuple(typ),k,sign)for b,c,typ,k,sign,*_ in B}==expected
for b,c,typ,k,sign,T in B:
 V,U=rows(b,c)
 U.append(([0]*len(V)+[sign*int(tuple(sorted(q[2:4]))==tuple(typ))for q in G]+[0]*len(H),k if sign==1 else -(k+1)))
 check(U,T)
print('4 exact integer branch certificates: b=88 excluded in the last two cases')
C=json.loads((HERE/'feasible89.json').read_text())
assert {c for b,c,_ in C}=={1,2} and all(b==89 for b,c,_ in C)
for b,c,L in C:
 V,U=rows(b,c)
 assert len({j for j,t in L})==len(L)
 assert all(type(j) is int and type(t) is int and 0<=j<len(U[0][0]) and t>0 for j,t in L)
 assert all(sum(a[j]*t for j,t in L)<=r for a,r in U)
print('2 exact integer count profiles at b=89; neither is a graph')

def strengthened(b,c,k):
 V,U=rows(b,c);L=len(H)
 def row(p,q,r):U.append(([p(v)for v in V]+[q(z)for z in G]+[0]*L,r))
 def ty13(z):return set(z[2:4])=={1,3}
 row(lambda v:0,lambda z:int(min(z[2:4])>=2),0)
 row(lambda v:int(v[8]==0),lambda z:0,11)
 row(lambda v:-int(not (v[:2]==[11,20] and v[8]==2)),lambda z:-z[2]*z[3]+2*int(ty13(z)),-99)
 if k==0:
  row(lambda v:0,lambda z:int(ty13(z)),1)
 else:
  row(lambda v:0,lambda z:-int(ty13(z)),-2)
  row(lambda v:-int(not (v[:2]==[11,20] and v[8]==2)),lambda z:-z[2]*z[3]+3*int(ty13(z)),-99)
 return V,U

Z=json.loads((HERE/'r0-rational.json').read_text())
target={(b,c,k)for b in range(89,96)for c in range(2)for k in range(2)}-{(95,1,0)}
assert len(Z)==len(target) and {(b,c,k)for b,c,k,L in Z}==target
for b,c,k,L in Z:check(strengthened(b,c,k)[1],L)

def tree(U,T):
 if 'cert' in T:
  assert set(T)=={'cert'}
  check(U,T['cert']);return 1
 ix=T['indices'];assert ix and len(set(ix))==len(ix)
 f=T['floor'];assert type(f) is int
 n=len(U[0][0]);assert all(type(i) is int and 0<=i<n for i in ix)
 pos=set(ix); a=[int(i in pos)for i in range(n)]
 V,W=T['branches']
 return tree(U+[(a,f)],V)+tree(U+[([-t for t in a],-f-1)],W)

K=json.loads((HERE/'r0-branch95.json').read_text())
ell=tree(strengthened(95,1,0)[1],K)
assert ell==5
print(len(Z),'further rational certificates and',ell,'integer-tree leaves; b>=96')
q=json.loads((HERE/'feasible96.json').read_text())
b,c,k,L=q;assert (b,c,k)==(96,1,0)
U=strengthened(b,c,k)[1]
assert len({j for j,t in L})==len(L)
assert all(type(j) is int and type(t) is int and 0<=j<len(U[0][0]) and t>0 for j,t in L)
assert all(sum(a[j]*t for j,t in L)<=r for a,r in U)
print('Exact integer count profile at b=96; not a graph')

def last(b,c,k):
 V,U=strengthened(b,c,1 if k==2 else 0);L=len(H)
 def row(p,q,r):U.append(([p(v)for v in V]+[q(z)for z in G]+[0]*L,r))
 def ty13(z):return set(z[2:4])=={1,3}
 if k==0:row(lambda v:-int(not (v[:2]==[11,20] and v[8]==2)),lambda z:-z[2]*z[3]+3*int(ty13(z)),-99)
 if k==1:
  row(lambda v:0,lambda z:-int(ty13(z)),-1)
  row(lambda v:-int(v[8]==0),lambda z:0,-10)
 return V,U
D=json.loads((HERE/'r0-last96.json').read_text())
assert len(D)==5 and {(b,c,k)for b,c,k,L in D}=={(96,c,k)for c in range(2)for k in range(3)}-{(96,1,0)}
for b,c,k,L in D:check(last(b,c,k)[1],L)
n=tree(last(96,1,0)[1],json.loads((HERE/'r0-branch96.json').read_text()))
assert n==3
print(len(D),'further rational certificates and',n,'integer-tree leaves; b>=97')
b,c,k,L=json.loads((HERE/'feasible97.json').read_text())
assert (b,c,k)==(97,0,0)
U=last(b,c,k)[1]
assert len({j for j,t in L})==len(L)
assert all(type(j) is int and type(t) is int and 0<=j<len(U[0][0]) and t>0 for j,t in L)
assert all(sum(a[j]*t for j,t in L)<=r for a,r in U)
print('Exact integer count profile at b=97; not a graph')
