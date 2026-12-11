from transport_general import *
from disk_search import T1,spectral
from verify_planar_caps import caps,normalized_flows

def lower(n, parts):
 F={sig([e[i] for i in C]) for C in colors(n) if universally_safe(C)}
 M={}
 for i,z in parts:
   for f in (0,1):
    T=set()
    for cc in product(range(2,5),repeat=n-2):
     if any(cc[j]==cc[j+1] and j!=z-2 for j in range(n-3)):continue
     q=[e[0]]+[e[u] for u in cc[:z-1]]+[e[f]]
     q += [tuple(a+b-h for a,b,h in zip(e[0],e[1],e[u])) for u in cc[z-1:]]
     q=q[-i:]+q[:-i] if i else q
     T.add(sig(q))
    M[i,f]=T
 return {tuple(bits):F.union(*(M[i,b] for (i,z),b in zip(parts,bits))) for bits in product((0,1),repeat=len(parts))}
def any_spec(T,n):
 S=set()
 for g in normalized_flows(T):
    S.add(can(tuple(g[(j,j+1)] if j!=n-1 else g[(0,n-1)][::-1] for j in range(n))))
 return S
Q=lower(5,[(i,2) for i in range(5)])
L={f'open/{bits}':v for bits,v in Q.items()}
wheel=any_spec(next(t for nm,t,n in caps() if nm=='k5 hub'),5)
L['wheel']=wheel
Q4=lower(4,[(i,2) for i in range(2)])
for k,t in enumerate([T1,[(0,1,3),(1,2,3)]]):Q4[(2,k)]=any_spec(t,4)
for i in range(5):
 for k,T in Q4.items():
  R=set()
  for s in T:
   a,b=s[0]
   for c in set(range(5))-{a,b}:
    for x,y in [((a,c),(c,b)),((c,b),(a,c))]:
     z=(x,y)+s[1:]
     z=z[-i:]+z[:-i]
     R.add(can(z))
  L[f'chord/{i}/{k}']=R
R=list(L)
F=[]
for i,p0 in enumerate(permutations(range(1,5))):
 p=(0,)+p0
 for a in R:
  M={can(tuple(s[j][::-1] for j in p)) for s in L[a]}
  for b in R:
   if M.isdisjoint(L[b]):F.append((p,a,b))
print('families',len(L),'tests',len(L)**2*24,'exceptions',len(F),flush=True)
for X in F[:40]:print(X)
