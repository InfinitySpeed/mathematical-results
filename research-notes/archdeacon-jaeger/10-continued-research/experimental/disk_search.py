from verify_planar_caps import *
from itertools import product
W=[(i,(i+1)%4,4) for i in range(4)]
T1=[(0,1,2),(0,2,3)];T2=[(0,1,3),(1,2,3)]
WR=wf(W)
B=[(i,(i+1)%4) for i in range(4)]
PERMS=list(permutations(PALETTE))
def signature(g):
  return tuple(g[tuple(sorted(e))] if e[0]<e[1] else NEG(g[tuple(sorted(e))]) for e in B)
def can(S):
  return min(tuple((p[t[1]],p[t[0]]) if f else (p[t[0]],p[t[1]]) for t in S) for p in PERMS for f in (0,1))
def spectral(F):return {can(signature(g)) for g in normalized_flows(F)}
def aspos(x):
  return tuple(int(i==x[0])-int(i==x[1]) for i in PALETTE)
VEC=set(map(aspos,ROOTS))
def vadd(a,b):return tuple(x+y for x,y in zip(a,b))
def vsub(a,b):return tuple(x-y for x,y in zip(a,b))
def extend(F,S):
  edges=wf(F)
  neb={}
  for a,b in edges:
    neb.setdefault(a,set()).add(b);neb.setdefault(b,set()).add(a)
  A={(0):(0,)*5}
  for i in range(3):A[i+1]=vadd(A[i],aspos(S[i]))
  assert vadd(A[3],aspos(S[3]))==A[0]
  if any(vsub(A[a],A[b]) not in VEC for a,b in edges if a in A and b in A):return None
  def rec(todo):
    if not todo:return dict(A)
    ds={}
    for v in todo:
      nn=sorted(neb[v]&A.keys())
      if not nn:continue
      a=nn[0]
      D={vadd(A[a],r) for r in VEC}
      for j in nn[1:]:D={d for d in D if vsub(d,A[j]) in VEC}
      if not D:return None
      ds[v]=D
    v=min(ds,key=lambda u:len(ds[u]))
    for d in sorted(ds[v]):
      A[v]=d
      ok=rec(todo-{v})
      if ok:return ok
    del A[v]
    return None
  return rec(set(neb)-A.keys())
def down(T):
  d=wf(T);present=set(map(frozenset,T));N=set(sum(T,()))
  return any(frozenset((a,b,c)) not in present and all(tuple(sorted(t)) in d for t in [(a,b),(b,c),(a,c)]) for a,b,c in __import__('itertools').combinations(N,3))
def trial(F,rng):
  E=wf(F);sel=rng.choice([e for e,h in E.items() if len(h)==2]);a,b=sel
  f,g=[i for i,_ in E[sel]]; T=F[f];U=F[g];x=next(j for j in T if j not in sel);y=next(j for j in U if j not in sel)
  if tuple(sorted((x,y))) in E:return F
  q=T.index(a)
  if T[(q+1)%3]!=b:a,b=b,a
  V=F[:];V[f]=(x,a,y);V[g]=(y,b,x);wf(V);return V
def main():
  import collections
  WSpec=spectral(W); print('W4 signatures:',len(WSpec),flush=True)
  for t in [T1,T2]:
    s=spectral(t);print('tree signatures:',len(s),'bad:',len(s-WSpec), sorted(s-WSpec),flush=True)
  r=random.Random(5829); tested=collections.Counter();states=set()
  for v in range(5,15):
    F=W[:]
    while max(sum(F,()))+1<v:
      q=r.randrange(len(F));a,b,c=F.pop(q);w=1+max(max(a,b,c),max(sum(F,())))
      F.extend([(a,b,w),(b,c,w),(c,a,w)])
    for i in range(1000):
      F=trial(F,r)
      if down(F):continue
      t=tuple(sorted(tuple(sorted(f)) for f in F))
      if t in states:continue
      states.add(t);tested[v]+=1
      for s in sorted(WSpec):
        if not extend(F,s):
          print('NOT all wheel states extend',v,F,s,dict(tested),flush=True);return
    print('done',v,tested[v],flush=True)
if __name__=='__main__': main()
