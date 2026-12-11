from functools import lru_cache
from itertools import permutations,product
from paired_disk import colors,universally_safe
PERM=list(permutations(range(5)))
@lru_cache(None)
def can(S):
 return min(tuple((p[t[1]],p[t[0]]) if f else (p[t[0]],p[t[1]]) for t in S) for p in PERM for f in (0,1))
e=[tuple(int(i==j) for i in range(5)) for j in range(5)]
def sub(a,b):
 v=tuple(i-j for i,j in zip(a,b))
 assert sorted(v)==[-1,0,0,0,1],(a,b)
 return v.index(1),v.index(-1)
def sig(verts):
 return can(tuple(sub(verts[i],verts[(i+1)%len(verts)]) for i in range(len(verts))))
def go(n,kk):
 parts=[]
 for i,z in kk:
  kinds=[]
  for f in (0,1):
   T=set()
   for cc in product(range(2,5),repeat=n-2):
    if any(cc[j]==cc[j+1] and j!=z-2 for j in range(n-3)):continue
    q=[e[0]]+[e[u] for u in cc[:z-1]]+[e[f]]
    q += [tuple(a+b-h for a,b,h in zip(e[0],e[1],e[u])) for u in cc[z-1:]]
    q=q[-i:]+q[:-i] if i else q
    T.add(sig(q))
   kinds.append(T)
  parts.append(kinds)
 F={sig([e[i] for i in C]) for C in colors(n) if universally_safe(C)}
 Q=[F.union(*(k[b] for k,b in zip(parts,bits))) for bits in product((0,1),repeat=len(parts))]
 Q=[frozenset(s) for s in Q]
 states=set().union(*Q)
 faults=[]
 for p0 in permutations(range(1,n)):
    p=(0,)+p0
    M={s:can(tuple((s[j][1],s[j][0]) for j in p)) for s in states}
    QQ=[{M[s] for s in q} for q in Q]
    nfail=sum(not (a&b) for a,b in product(QQ,Q))
    if n==5 and nfail:
      from verify_planar_caps import caps,normalized_flows
      tf=next(t for nm,t,n in caps() if nm=='k5 hub')
      w=set()
      for g in normalized_flows(tf):w.add(can(tuple(g[(j,j+1)] if j!=4 else g[(0,4)][::-1] for j in range(5))))
      wm={can(tuple(s[j][::-1] for j in p)) for s in w}
      print("wheels",[len(wm&Q[j]) for j in (0,31)],[len(QQ[i]&w) for i in (0,31)])
      x=sig(e)
      m=can(tuple(x[j][::-1] for j in p))
      print("exceptions",p,[(i,j,m in b,x in a) for i,a in enumerate(QQ) for j,b in enumerate(Q) if not a&b])
    if nfail:faults.append((p,nfail))
 print(n,'types',len(F),[list(map(len,k)) for k in parts],'signatures',len(states),'Q',len(Q),'failed wiring types',len(faults),'failed pairs',sum(f[1] for f in faults),flush=True)
 print(faults[:10],flush=True)
if __name__=='__main__':
 go(4,[(i,2) for i in range(2)])
 go(5,[(i,2) for i in range(5)])
 go(6,[(i,3) for i in range(3)])
