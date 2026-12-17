from collections import defaultdict, Counter
from itertools import product, combinations
import random
from functools import lru_cache
from itertools import islice

@lru_cache(None)

def square_path(L,a,b,u,v,force=None):
    if L>5:
        w=square_path(L-3,a,b,u,v,force)
        return w[:3]+w
    for x in product(range(5), repeat=L-1):
        w=(a,)+x+(b,)
        if (w[1]==4)!=u or (w[-2]==4)!=v:continue
        if any(w[i]==w[j] for i in range(len(w)) for j in range(i+1,min(len(w),i+3))):continue
        if force and w[force[0]]==force[1]:continue
        return w
    raise AssertionError((L,a,b,u,v,force))

def components(A):
    seen=set()
    for x in range(len(A)):
        if not A[x] or x in seen:continue
        seen.add(x); Q=[x]
        for u in Q:
            for v,_ in A[u]:
                if v not in seen: seen.add(v);Q.append(v)
        yield Q

def solve(c,edges):
    n=len(c); S=[[] for _ in c]; L=[[] for _ in c]; direct=[[] for _ in c]
    degree=[0]*n
    for i,(u,v,p) in enumerate(edges):
        assert c[u]!=c[v]
        degree[u]+=1;degree[v]+=1
        if p==1:direct[u].append(c[v]);direct[v].append(c[u])
        else:
            A=S if p==2 else L
            A[u].append((v,i));A[v].append((u,i))
    if any(degree[i] and not S[i] and not L[i] and not any(x%2 for x in Counter(direct[i]).values()) for i in range(n)):
        return None
    short_def={}; fresh=set(); short_tree_count=0
    for C in components(S):
        O=[v for v in C if degree[v]%2]
        T=set(C)-set(O)
        if len(T)%2:
            if O:T.add(O[0])
            else:
                root=next((v for v in C if len(S[v])%2),C[0])
                T.remove(root);short_def[root]=None
        root0=C[0]; parent={root0:None}; Q=[root0]
        for u in Q:
            for v,i in S[u]:
                if v not in parent:parent[v]=(u,i);Q.append(v)
        for v in reversed(Q[1:]):
            if v in T:
                u,i=parent[v];fresh.add(i)
                if u in T:T.remove(u)
                else:T.add(u)
        assert root0 not in T
    for root in short_def:
        if all(i in fresh for v,i in S[root]):
            v,ban=S[root][0];Q=[v];parent={v:None}
            for w in Q:
                for z,i in S[w]:
                    if i!=ban and z not in parent:parent[z]=(w,i);Q.append(z)
            assert root in parent
            fresh.symmetric_difference_update([ban])
            z=root
            while z!=v:
                z,i=parent[z];fresh.symmetric_difference_update([i])
        short_def[root]=next(i for v,i in S[root] if i not in fresh)
    owner={}
    def augment(v,seen):
        for u,i in L[v]:
            if i in seen:continue
            seen.add(i)
            if i not in owner or augment(owner[i],seen):
                owner[i]=v
                return True
        return False
    long_def={}
    for C in components(L):
        demand=[v for v in C if degree[v]%2==0 and not S[v]]
        missed=[v for v in demand if not augment(v,set())]
        count=sum(len(L[v]) for v in C)//2
        assert len(missed)==(1 if len(demand)==len(C) and count==len(C)-1 else 0)
        if missed:
            v=missed[0];long_def[v]=L[v][0][1]
    result={}
    parity=[set() for _ in c]
    def add(a,k):
        if k in parity[a]:parity[a].remove(k)
        else:parity[a].add(k)
    for i,(u,v,p) in enumerate(edges):
        a,b=c[u],c[v]
        if p==1:w=(a,b)
        elif p==2:w=(a,4 if i in fresh else next(x for x in range(4) if x not in (a,b)),b)
        else:w=square_path(p,a,b,owner.get(i)==u,owner.get(i)==v)
        result[i]=w;add(u,w[1]);add(v,w[-2])
    for v,i in long_def.items():
        u,w,p=edges[i]; assert not (u in long_def and w in long_def)
        j=1 if v==u else -2
        x=result[i]
        if not parity[v]:
            y=square_path(p,c[u],c[w],owner.get(i)==u,owner.get(i)==w,(j,x[j]))
            add(u,x[1]);add(w,x[-2]);add(u,y[1]);add(w,y[-2]);result[i]=y
    for v,i in short_def.items():
        u,w,p=edges[i]
        if not parity[v]:
            x=result[i];y=(c[u],next(a for a in range(4) if a not in x),c[w])
            add(u,x[1]);add(w,x[-2]);add(u,y[1]);add(w,y[-2]);result[i]=y
    # Independent verifier explicitly expands the subdivided graph.
    cc=list(c); G=[[] for _ in c]
    for i,(u,v,p) in enumerate(edges):
        w=result[i];assert len(w)==p+1
        x=u
        for color in w[1:-1]:
            z=len(cc);cc.append(color);G.append([x]);G[x].append(z);x=z
        G[x].append(v); G[v].append(x)
    for x,A in enumerate(G):
        assert all(cc[x]!=cc[y] for y in A)
        assert not A or any(q%2 for q in Counter(cc[y] for y in A).values())
    return True

def fixture(n,es,colors):return (n,es,colors)
def cycle(n):return [(i,(i+1)%n) for i in range(n)]
base=[
 ("path",7,[(i,i+1) for i in range(6)],[i%2 for i in range(7)]),
 ("odd cycle",5,cycle(5),[0,1,0,1,2]),
 ("even cycle",6,cycle(6),[i%2 for i in range(6)]),
 ("clique four",4,list(combinations(range(4),2)),list(range(4))),
 ("star",7,[(0,i) for i in range(1,7)],[0]+[1]*6),
 ("complete bipartite",7,[(i,j) for i in range(3) for j in range(3,7)],[0]*3+[1]*4),
 ("two triangles sharing vertex",5,[(0,1),(0,2),(1,2),(0,3),(0,4),(3,4)],[0,1,2,1,2]),
 ("wheel",7,cycle(6)+[(6,i) for i in range(6)],[0,1,0,1,0,1,2]),
 ("disconnected",6,cycle(3)+[(3,4)],[0,1,2,0,1,0]),
 ("diamond",4,[(0,1),(0,2),(1,2),(0,3),(1,3)],[0,1,2,2]),
]
num=0
for L in (3,4,5):
    for u,v in ((False,False),(False,True),(True,False)):
        w=square_path(L,0,1,u,v)
        for j,flag in [(1,u),(-2,v)]:
            if not flag:assert square_path(L,0,1,u,v,(j,w[j]))[j]!=w[j]
        num+=1
for L in range(6,21):
    for u,v in ((False,False),(False,True),(True,False)):
        w=square_path(L,0,1,u,v);assert len(w)==L+1
        assert w[0]==0 and w[-1]==1 and (w[1]==4)==u and (w[-2]==4)==v
        assert all(w[i]!=w[j] for i in range(L+1) for j in range(i+1,min(L+1,i+3)))
print("Stage 1:",num,"base endpoint patterns, plus all three modulo insertion classes.")
all_ok=0
for name,n,E,c in base:
    count=0
    for lp in islice(product((1,2,3),repeat=len(E)),25000):
        count+=bool(solve(c,[(*e,p) for e,p in zip(E,lp)]))
    print("Stage 2:",name,count)
    all_ok+=count
R=random.Random(2300)
for label,vals in [("only short", (1,2)),("only long",(1,3,4,5,8)),("mixed",(1,2,3,4,5,6,7,9))]:
    count=0
    for _ in range(1500):
        c=[R.randrange(4) for _ in range(R.randrange(4,17))]
        E=[(i,j,R.choice(vals)) for i,j in combinations(range(len(c)),2) if c[i]!=c[j] and R.random()<0.34]
        count+=bool(solve(c,E))
    print("Stage 3:",label,count)
    all_ok+=count
assert solve([0,1,0,1],[(0,1,1),(1,2,1),(2,3,1),(3,0,1)]) is None
assert solve([0,1,0,1],[(0,1,2),(1,2,1),(2,3,2),(3,0,1)])
assert solve([0,1,2],[(0,1,3),(1,2,3),(0,2,1)])
assert solve([0,1,2],[(0,1,2),(1,2,2),(0,2,2)])
print("Stage 4: uncovered fixed witness, repaired matching, all-demand long tree, and odd short-cycle defect.")
print("Expanded valid colorings in stages 2-3:",all_ok)
