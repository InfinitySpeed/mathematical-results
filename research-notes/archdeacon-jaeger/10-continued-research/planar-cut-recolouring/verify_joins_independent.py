"""Independent finite check using fully labelled boundary tuples and bit sets.
No orbit normalizer, graph or SAT library, or files are used."""
from collections import Counter
from itertools import product, permutations

def neg(x): return x[::-1]
def diff(x,y): return tuple(a-b for a,b in zip(x,y))
E=[tuple(int(i==j) for i in range(5)) for j in range(5)]
R={(i,j):diff(E[i],E[j]) for i in range(5) for j in range(5) if i!=j}
U={r:e for e,r in R.items()}

def sig(q):
    return tuple(U[diff(a,b)] for a,b in zip(q, q[1:]+q[:1]))

def mirror(S): return S|{tuple(map(neg,q)) for q in S}

def face_states(k):
    return mirror({sig([E[i] for i in a]) for a in product(range(5),repeat=k)
            if all(a[i]!=a[(i+1)%k] for i in range(k)) and (k==4 or len(set(a))<5)})

def rotate(q,i): return q[-i:]+q[:-i] if i else q

def split_states(k,i,odd):
    S=set()
    for a,b in permutations(range(5),2):
      pp=(set(range(5))-{a,b})
      L=list(E[a])
      for x in pp:
       for rr in product(pp,repeat=k-3):
        if len(set(rr))!=len(rr):continue
        qq=[E[a],E[x],E[b if odd else a]]
        qq.extend(tuple(h+j-t for h,j,t in zip(E[a],E[b],E[y])) for y in rr)
        S.add(sig(rotate(qq,i)))
    return mirror(S)

def tree4(q=0):
    return {rotate((x,y,u,v),q) for x,y,u,v in product(R,repeat=4)
       if (s:=tuple(a+b for a,b in zip(R[x],R[y]))) in U
       and all(a+b+c==0 for a,b,c in zip(s,R[u],R[v]))}

def W5():
    # c indexed by rim vertices; normalize the central potential to zero.
    P={a:{b for b in R if diff(R[a],R[b]) in U} for a in R}
    out=set()
    for a in R:
     for b in P[a]:
      for c in P[b]:
       for d in P[c]:
        for e in P[d]&P[a]:
         out.add(sig([R[i] for i in (a,b,c,d,e)]))
    return out

def classes(k):
    N=2 if k==4 else 5
    types={}
    S=face_states(k)
    refl={(i,x):split_states(k,i,x) for i in range(N) for x in (0,1)}
    for t in product((0,1),repeat=N):
        types[('open',*t)]=S.union(*(refl[i,b] for i,b in enumerate(t)))
    if k==4:
        types[('tree',)]=tree4()
    else:
        types[('wheel',)]=W5()
        Q=classes(4)
        Q[('tree2',)]=tree4(1)
        for i in range(5):
         for x,T in Q.items():
          Z=set()
          for (a,b),*tail in T:
           for c in set(range(5))-{a,b}:
            for x1,y1 in (((a,c),(c,b)),((c,b),(a,c))):
             Z.add(rotate((x1,y1,*tail),i))
          types[('chord',i,*x)]=Z
    return types

def equiv(k,S,T,p):
    return any(tuple(neg(q[j]) for j in p) in T for q in S)

def check():
    C=classes(4);N=0
    for p in permutations(range(4)):
     for a,b in product(C,repeat=2):
      N+=1
      assert equiv(4,C[a],C[b],p),(a,b,p)
    print("4-terminal arbitrary joins:",N,"verified",flush=True)
    for t in [(0,1),(1,0),(1,1)]:
      assert any({tuple(s[j] for j in p) for s in C[('tree',)]}<=C[('open',*t)] for p in permutations(range(4)))
    assert not any({tuple(s[j] for j in p) for s in C[('tree',)]}<=C[('open',0,0)] for p in permutations(range(4)))
    print("4-terminal one-sided tree reductions: all three profiles with an odd path verified",flush=True)
    C=classes(5);listS=sorted(set.union(*C.values()))
    order={s:i for i,s in enumerate(listS)}
    code={t:sum(1<<order[s] for s in S) for t,S in C.items()}
    fails=[];N=0
    for p in ((0,)+tail for tail in permutations(range(1,5))):
     mp={}
     for s in listS:
      q=tuple(neg(s[j]) for j in p)
      mp[s]=1<<order[q] if q in order else 0
     for a,b in product(C,repeat=2):
      if a not in code or b not in code:raise AssertionError
      N+=1
     for a,S in C.items():
      m=0
      for s in S:m|=mp[s]
      for b,L in code.items():
       if not m&L:fails.append((p,a,b))
    A=[(p,('open',)+(x,)*5,('open',)+(x,)*5)
       for p in [(0,2,4,1,3),(0,3,1,4,2)] for x in (0,1)]
    assert N==95256 and fails==A,(N,fails)
    print("5-terminal joins:",N-len(fails),"verified of",N)
    print("Exceptions:",fails)
if __name__=='__main__':check()
