"""Structural filters for the case h=1, Delta=14, two edges among the hub neighbors."""
from itertools import combinations_with_replacement
from collections import Counter

def build(kind,L):
    A=[set(),set()]
    def path(u,v,t):
        order=[u]
        for _ in range(t-1):
            order.append(len(A));A.append(set())
        order.append(v)
        for i,j in zip(order,order[1:]):
            assert i!=j and j not in A[i]
            A[i].add(j);A[j].add(i)
    for (u,v),t in zip(((0,1),(0,1),(0,1)) if kind=='theta' else ((0,0),(1,1),(0,1)),L):
        path(u,v,t)
    assert [len(x) for x in A]==[3,3]+[2]*(len(A)-2)
    if len(A)>26 or (26-len(A))%3!=0:return None
    for _ in range((26-len(A))//3):
        q=len(A);A.extend([{q+1,q+2},{q,q+2},{q,q+1}])
    return A

def simple_paths(A,start,k):
    def go(path,k):
        if not k:
            yield path[-1]
        else:
            for v in A[path[-1]]:
                if v not in path:yield from go(path+[v],k-1)
    return go([start],k)

def inspect(A):
    # A C_k has a simple path of length k-1 returning to a neighbor.
    if any(v in A[u] for k in (4,8,16) for u in range(len(A)) for v in simple_paths(A,u,k-1)):return 'cycle'
    r=list(range(len(A)))
    def root(x):
        while x!=r[x]:x=r[x]
        return x
    for u in range(2,len(A)):
        for v in simple_paths(A,u,4):
            if v>=2:r[root(v)]=root(u)
    groups=Counter(root(v) for v in range(2,len(A)))
    if max(groups.values())>2:return 'equality'
    if list(groups.values()).count(2)>10:return 'paired-capacity'
    return 'survive'

def run():
    data=Counter(); survivors=[]
    for kind in ('theta','barbell'):
        if kind=='theta':
            lengths=(L for L in combinations_with_replacement(range(1,10),3) if L.count(1)<=1)
        else:
            lengths=((a,b,c) for a,b in combinations_with_replacement(range(3,10),2) for c in range(1,10))
        for L in lengths:
            A=build(kind,L)
            if A is None:continue
            k=inspect(A);data[kind,k]+=1
            if k=='survive':survivors.append((kind,L))
    print(sorted(data.items()))
    print('survivors',survivors)
if __name__=='__main__':run()
