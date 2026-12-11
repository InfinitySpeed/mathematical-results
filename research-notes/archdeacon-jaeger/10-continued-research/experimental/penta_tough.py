from transport5_full import *
from disk_search import trial,wf,down
from penta_search import pairpar
from collections import Counter
import random,json
V=set(product(range(5),repeat=2))-set(zip(range(5),range(5)))
from disk_search import aspos,VEC, vadd, vsub
from functools import lru_cache
def extend5(F,S):
 edges=wf(F)
 neb={}
 for a,b in edges:
    neb.setdefault(a,set()).add(b);neb.setdefault(b,set()).add(a)
 A={(0):(0,)*5}
 for i in range(4):A[i+1]=vadd(A[i],aspos(S[i]))
 assert vadd(A[4],aspos(S[4]))==A[0]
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
def conv(v):return (v.index(1),v.index(-1))
@lru_cache(None)
def alls():
 P=set()
 for x in product(VEC,repeat=4):
   h=tuple(-sum(v) for v in zip(*x))
   if h not in VEC:continue
   z=tuple(map(conv,x+(h,)))
   if z!=can(z):continue
   P.add(z)
 return tuple(sorted(P))
def main():
 r=random.Random(938907)
 types={}
 num=Counter()
 for want in range(7,15):
    F=[(i,(i+1)%5,5) for i in range(5)]
    while max(sum(F,()))+1<want:
      q=r.randrange(len(F));a,b,c=F.pop(q)
      w=1+max(max(a,b,c),max(sum(F,())))
      F.extend([(a,b,w),(b,c,w),(c,a,w)])
    seen=set()
    for _ in range(6000):
      F=trial(F,r);E=wf(F)
      key=tuple(sorted(E))
      if key in seen:continue
      seen.add(key)
      if down(F):continue
      if any(a<5 and b<5 and (b-a)%5 not in (1,4) for a,b in E):continue
      N={}
      for a,b in E:
        N.setdefault(a,set()).add(b);N.setdefault(b,set()).add(a)
      if any(all(j in N[i] for j in range(5)) for i in N if i>=5):continue
      M=tuple(pairpar(N,j,(j+2)%5) for j in range(5))
      if all(x==(p,) for x in M for p in (M[0][0],)):
         S=frozenset(s for s in alls() if extend5(F,s))
         types.setdefault((M[0][0],S),F)
         num[want,M[0][0]]+=1
    print(want,sum(num.values()),len(types),flush=True)
 with open('penta-tough-results.json','w') as f:
    json.dump([(b,list(s),F) for (b,s),F in types.items()],f)
 for b in (0,1):
    ss=[s for (k,s) in types if k==b]
    if ss:
      m=set.intersection(*map(set,ss))
      p=(0,2,4,1,3)
      acc=m&{can(tuple(s[j][::-1] for j in p)) for s in m}
      print('PARITY',b,'types',len(ss),'intersection',len(m),'common after pentagram',len(acc),sorted(acc))
if __name__=='__main__':main()
