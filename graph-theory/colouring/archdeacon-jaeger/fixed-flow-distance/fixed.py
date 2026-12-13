"""Find fixed F5 flows which cannot be lifted to orientable five-colour covers."""
from itertools import product, permutations, combinations
from random import Random
from collections import Counter
import json

def incidence(n,E):
  adj=[[] for _ in range(n)]
  for i,(u,v) in enumerate(E):adj[u].append((v,i,1));adj[v].append((u,i,-1))
  assert all(len(L)==3 for L in adj)
  return adj

def tree(n,E):
  adj=incidence(n,E)
  P=[None]*n;P[0]=(0,-1,0);order=[0]
  for u in order:
    for v,e,s in adj[u]:
      if not P[v]:P[v]=(u,e,-s);order.append(v)
  assert len(order)==n
  return adj,P,order

def nz_flows(n,E):
  adj,P,order=tree(n,E)
  free=sorted(set(range(len(E)))-{e for v,e,s in P})
  for f in product(range(1,5),repeat=len(free)):
    x=[0]*len(E)
    for i,z in zip(free,f):x[i]=z
    ok=True
    for v in reversed(order[1:]):
      u,e,sign=P[v]
      x[e]=(-sum(s*x[j] for _,j,s in adj[v] if j!=e)*sign)%5
      if x[e]==0:ok=False;break
    if ok: yield x

def elimination(M,n):
    M=[[v%5 for v in r] for r in M]; rank=0;cols=[]
    for j in range(n):
        i=next((k for k in range(rank,len(M)) if M[k][j]),None)
        if i is None:continue
        M[i],M[rank]=M[rank],M[i]
        p=pow(M[rank][j],-1,5); M[rank]=[(p*x)%5 for x in M[rank]]
        row=M[rank]
        for k,r in enumerate(M):
            if k!=rank and r[j]:M[k]=[(x-r[j]*y)%5 for x,y in zip(r,row)]
        cols.append(j);rank+=1
    return M[:rank],cols

def matrix(n,E,f):
    adj,P,order=tree(n,E)
    b={}
    for v,arcs in enumerate(adj):
        x,y,z=[s*f[j]%5 for u,j,s in arcs]
        assert (x+y+z)%5==0
        # prefix sums for a triangle with outgoing roots of consecutive differences x,y,z.
        # take first centre as zero: the following offsets are -z/2 and y/2
        for (_,e,_),w in zip(arcs,(0,-3*z,3*y)):b[v,e]=w%5
    T=[[0]*n for _ in range(n)]
    for v in order[1:]:
        u,e,_=P[v]
        T[v]=T[u][:];T[v][u]+=b[u,e];T[v][v]-=b[v,e]
    return [[x-y + (b[u,e] if i==u else 0) - (b[v,e] if i==v else 0)
             for i,(x,y) in enumerate(zip(T[u],T[v]))] for e,(u,v) in enumerate(E)]

def lift(n,E,f):
    M,cols=elimination(matrix(n,E,f),n)
    free=sorted(set(range(n))-set(cols))
    # Global reflection allows setting one free sign to +1.
    if not free:return None
    for q in product((1,4),repeat=len(free)-1):
        s=[0]*n
        for j,y in zip(free,(1,*q)):s[j]=y
        for i,j in enumerate(cols):
            k=-sum(M[i][c]*s[c] for c in free)%5
            if k not in (1,4):break
            s[j]=k
        else:return s
    return None

def exact_local(n,E,f,dim=5):
    """Independent CSP without eliminating variables."""
    adj=incidence(n,E)
    def states(v):
        V=[]
        for a,b,c in permutations(range(5),3):
           R=[(a,b),(b,c),(c,a)]
           for r in permutations(R):
              if all((x-y-s*f[i])%5==0 for (x,y),(_,i,s) in zip(r,adj[v])):V.append(r)
        return sorted(set(V))
    D=[states(v) for v in range(n)]
    pos={(u,i):j for u,L in enumerate(adj) for j,(_,i,_) in enumerate(L)}
    def go(Q):
       Q=Q[:]
       while True:
          change=False
          for i,(u,v) in enumerate(E):
             a,b=pos[u,i],pos[v,i]
             for u,v,a,b in ((u,v,a,b),(v,u,b,a)):
                z={(y,x) for x,y in (r[a] for r in Q[u])}
                new=[r for r in Q[v] if r[b] in z]
                if not new:return None
                if len(new)<len(Q[v]):Q[v]=new;change=True
          if not change:break
       i=min(range(n),key=lambda j:len(Q[j]) if len(Q[j])>1 else 100)
       if len(Q[i])==1:return Q
       for q in Q[i]:
           R=Q[:];R[i]=[q];ans=go(R)
           if ans:return ans
       return None
    # Translation symmetry fixes the first edge's first label at root.
    if D[0]:D[0]=[x for x in D[0] if x[0][0]==0]
    return go(D)

def graphs():
    yield 'K4',4,list(combinations(range(4),2))
    yield 'K33',6,list(product(range(3),range(3,6)))
    yield 'K3prism',6,[(0,1),(0,2),(1,2),(3,4),(3,5),(4,5),(0,3),(1,4),(2,5)]
    yield 'Petersen',10,sorted({tuple(sorted(e)) for i in range(5) for e in [(i,(i+1)%5),(i,i+5),(i+5,(i+2)%5+5)]})
    yield 'Wagner',8,sorted({tuple(sorted(e)) for i in range(8) for e in [(i,(i+1)%8),(i,(i+4)%8)]})
    yield 'Heawood',14,[(x,7+y) for y in range(7) for x in sorted((y,(y+1)%7,(y+3)%7))]
    R=Random(153)
    for n in range(8,21,2):
     for i in range(10):
       while True:
          stubs=list(range(n))*3;R.shuffle(stubs)
          E=sorted(tuple(sorted(e)) for e in zip(stubs[::2],stubs[1::2]))
          if len(set(E))==len(E) and all(u!=v for u,v in E):
             try:tree(n,E)
             except AssertionError:continue
             break
       yield f'Random{n}-{i}',n,E

def main():
 D={}
 for name,n,E in graphs():
    if name.startswith('Random') and not name.endswith('-0'):continue
    passes=0;fails=0;fx={}
    for j,f in enumerate(nz_flows(n,E)):
        if j>=20000:break
        x=lift(n,E,f)
        if x:passes+=1;fx.setdefault('liftable',f)
        else:fails+=1;fx.setdefault('not_liftable',f)
        if j<60 or (not x and fails==1) or (x and passes==1):
           y=exact_local(n,E,f)
           assert bool(x)==bool(y),(name,f,x,y)
    print(name,n,passes,fails,flush=True)
    D[name]=dict(n=n,edges=E,passed=passes,failed=fails,examples=fx)
    open('data.json','w').write(json.dumps(D,indent=2))
if __name__=='__main__':main()
