#!/usr/bin/env python3
"""Independent valuation-edge generator: loop over three absolute valuations."""
import json,sys,pathlib,itertools

def ep(a,p):
 e=0
 while a%p==0:a//=p;e+=1
 return e,a
def w(cls,p,k,L,tail=True):
 q=p**k;U=tuple(x for x in range(q) if x%p); s=len(U);ix={u:i for i,u in enumerate(U)}
 v=list(map(lambda a:ep(a,p),cls))
 X=[(n+v[0][0],v[0][1]*u,n*s+i) for n in range(L) for i,u in enumerate(U)]
 Y=[(n+v[1][0],v[1][1]*u,n*s+i) for n in range(L) for i,u in enumerate(U)]
 Z=[(n+v[2][0],v[2][1]*u,n*s+i) for n in range(L) for i,u in enumerate(U)]
 E=set()
 for gx,gy,gz in __import__('itertools').product(range(L),repeat=3):
  b=[gx+v[0][0],gy+v[1][0],gz+v[2][0]]
  o=min(b)
  if b.count(o)<2:continue
  C=[a*p**(b[i]-o)%q for i,(r,a) in enumerate(v)]
  assert sum(a%p!=0 for a in C)>=2
  i=next(i for i,x in enumerate(C) if x%p);j,k0=[j for j in range(3) if j!=i]; inv=pow(C[i],-1,q)
  for u in U:
   for x in U:
    y=-(C[j]*u+C[k0]*x)*inv%q
    if y not in ix:continue
    V=[0]*3
    for t,uu in [(i,y),(j,u),(k0,x)]:V[t]=[gx,gy,gz][t]*s+ix[uu]
    E.add(tuple(sorted(set(V))))
 if tail:
  for i,j in [(0,1),(0,2),(1,2)]:
   for x,ua,a in [X,Y,Z][i]:
    for y,ub,b in [X,Y,Z][j]:
     if x==y and (ua+ub)%q==0:E.add(tuple(sorted({a,b})))
 return L*s,sorted(t for t in E if len(t)<3 or not any(tuple(v for j,v in enumerate(t) if i!=j) in E for i in range(3)))

if __name__=='__main__':
 path=pathlib.Path(__file__).with_name('templates.json')
 T=json.load(sys.stdin) if len(sys.argv)>1 and sys.argv[1]=='-' else json.loads(path.read_text())
 for typ in ['recurringValuation','ordinaryValuation']:
  for p,k,L,N,M,_ in T[typ]:
   n,E=w([1,14,-2],p,k,L,typ=='recurringValuation')
   assert (n,len(E))==(N,M),(typ,p,k,L,N,M,n,len(E))
  print(typ,len(T[typ]),sum(r[4] for r in T[typ]))
