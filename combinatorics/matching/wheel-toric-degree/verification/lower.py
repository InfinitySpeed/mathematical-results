from itertools import combinations,combinations_with_replacement
from collections import defaultdict
n=4
E=[(i,(i+1)%n) for i in range(n)]+[(i,n) for i in range(n)]
M=[]
for m in range(1<<len(E)):
    vertices=[]
    for i,e in enumerate(E):
        if m>>i&1:vertices.extend(e)
    if len(vertices)==len(set(vertices)):M.append(m)
def multiset_sum(items):
    return tuple(sum((M[i]>>e)&1 for i in items) for e in range(len(E)))
F=defaultdict(list)
for c in combinations_with_replacement(range(len(M)),4): F[multiset_sum(c)].append(c)
for a,L in F.items():
    if len(L)<2:continue
    unseen=set(range(len(L)));cs=[]
    while unseen:
        Q=[unseen.pop()];out=Q[:]
        for j in Q:
            jset=set(L[j])
            S=[i for i in unseen if jset&set(L[i])]
            unseen.difference_update(S);Q.extend(S);out.extend(S)
        cs.append(out)
    if len(cs)>1:
        print('matchings',len(M),'fibers',len(F),'a',a,'fiber size',len(L),'component sizes',[len(c) for c in cs])
        for c in L:print([[E[e] for e in range(len(E)) if M[i]>>e&1] for i in c])
        break
else:raise AssertionError
