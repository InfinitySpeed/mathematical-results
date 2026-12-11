from itertools import combinations
# Exhaust simple labelled cubic graphs by resolving the smallest vertex with positive residual demand.
def graphs(d,E=()):
    if not any(d):yield E;return
    u=next(i for i,s in enumerate(d) if s)
    for S in combinations((v for v in range(u+1,len(d)) if d[v]),d[u]):
        F=E+tuple((u,v) for v in S)
        if any((a,u) in E and (a,v) in E for v in S for a in range(u)):continue
        dd=list(d);dd[u]=0
        for v in S:dd[v]-=1
        yield from graphs(dd,F)
# A graph with three edge colors has an oriented four-color cover, independently below:
# three perfect matchings -> 2-factor even cycles in any pair -> integer 4-flow f+2g.
# Rather than invoke the theorem, directly solve the four-root model to check cut/order exceptions.
from ladder_check import plus
from itertools import permutations
R=[tuple((i==a)-(i==b) for i in range(4)) for a,b in permutations(range(4),2)]
RS=set(R)
neg=lambda a:tuple(-x for x in a)
T=[(a,b,neg(plus(a,b))) for a in R for b in R if neg(plus(a,b)) in RS]
def cover(n,E):
    A=[[] for _ in range(n)]
    for i,(a,b) in enumerate(E,1):A[a].append(i);A[b].append(-i)
    w={}
    def dfs(todo):
        if not todo:return True
        i=max(todo,key=lambda j:sum(abs(e) in w for e in A[j]))
        for t in T:
            add=[]
            for e,z in zip(A[i],t):
                if e<0:z=neg(z)
                if abs(e) not in w:w[abs(e)]=z;add.append(abs(e))
                elif w[abs(e)]!=z:break
            else:
                if dfs(todo-{i}):return True
            for j in add:del w[j]
        return False
    if not dfs(set(range(n))):return False
    return all(not any(map(sum,zip(*(w[e] if e>0 else neg(w[-e]) for e in a)))) for a in A)
for n in (6,8):
    count=0
    for E in graphs([3]*n):
        assert cover(n,E),E
        count+=1
    print(n,count)
