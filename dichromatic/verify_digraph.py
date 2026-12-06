"""Generate and check the 92-vertex witness for dichromatic number 3."""
import json,sys
from itertools import combinations
n=4; arcs={(0,1),(1,2),(2,0)}; representatives=[tuple(range(4))]
for stage in range(3):
    nextarcs={(0,1),(1,2),(2,0)}
    nextrep=[]
    for a in range(3):
        offset=3+a*n; b=(a+1)%3
        nextarcs.update((x+offset,y+offset) for x,y in arcs)
        for rep in representatives:
            newrep=tuple(x+offset for x in rep);nextrep.append(newrep)
            for x in (newrep[stage],newrep[3]):nextarcs.update(((b,x),(x,a)))
    arcs,representatives,n=nextarcs,nextrep,3+3*n
contractions=[[16,45],[4,44],[109,121],[99,108],[38,39],[30,34],[29,33],[2,19],[0,88],[54,90],[46,89],[1,130],[95,96],[118,126],[90,117],[100,104],[92,103],[29,40],[3,28],[96,126],[89,125],[0,66],[43,65],[11,26],[5,10],[84,105],[105,108],[77,81],[76,80],[49,67],[43,48],[99,101],[80,98],[58,63],[8,9],[55,61],[42,54],[61,72],[4,37],[17,37],[1,101],[100,102],[40,48],[48,51],[23,25],[3,22],[52,53],[12,16],[2,13],[49,53],[35,60],[47,60],[64,90],[1,76],[11,17]]
for i,j in contractions:
    assert i<j<n
    def rename(x): return i if x==j else x-(x>j)
    arcs={(rename(a),rename(b)) for a,b in arcs}
    n-=1
assert n==92 and len(arcs)==314
V=set(range(n))
O=[{b for a,b in arcs if a==v} for v in range(n)]
I=[{a for a,b in arcs if b==v} for v in range(n)]
A=[o|i for o,i in zip(O,I)]
for i in V:
    assert not O[i]&I[i]
# In any transitive triangle the tail and the middle vertex share the head as an out-neighbor.
for i,j in arcs:
    assert not O[i]&O[j]
# Enumerate all induced directed simple paths of eligible increasing-root order.
def paths(path):
    root,tail=path[0],path[-1]
    forbidden=set(path)|set().union(*(A[v] for v in path[1:-1]))
    for j in O[tail]-forbidden:
        if j<root: continue
        if j in A[root]:
            assert not (len(path)>=3 and root in O[j]),('long induced cycle',path,j)
        else:
            paths(path+[j])
for root in V:
    for tail in O[root]:
        if root<tail: paths([root,tail])
triangles=[tuple(c) for c in combinations(range(n),3)
           if all(O[i].intersection(c) and I[i].intersection(c) for i in c)]
assert len(triangles)==150

def dicoloring(q):
    masks=[(1<<q)-1]*n
    masks[0]=1
    # Propagate each not-all-equal clause if two entries are already forced equal.
    def search(x):
        while True:
            changed=False
            for i,j,k in triangles:
                for a,b,c in ((i,j,k),(i,k,j),(j,k,i)):
                    u=x[a]
                    if u==x[b] and (u & (u-1))==0:
                        v=x[c]&~u
                        if not v:return None
                        if v!=x[c]:x[c]=v;changed=True
            if not changed:break
        remaining=[v for v in V if x[v].bit_count()>1]
        if not remaining:return [v.bit_length()-1 for v in x]
        def priority(v):
            return (-x[v].bit_count(),sum(1 for tri in triangles if v in tri and any(x[y].bit_count()==1 for y in tri if y!=v)))
        a=max(remaining,key=priority)
        for c in range(q):
            if x[a]&(1<<c):
                y=x.copy();y[a]=1<<c
                solution=search(y)
                if solution is not None:return solution
        return None

    return search(masks)
assert dicoloring(2) is None
w=dicoloring(3);assert w is not None and len(set(w))==3
assert all(len({w[i] for i in tri})>1 for tri in triangles)
print('92 vertices, 314 arcs, no transitive triangle or induced directed cycle of length >=4.')
print('Exact constraint search: no 2-dicoloring; found a valid 3-dicoloring.')
if len(sys.argv)>1:
    with open(sys.argv[1],'w') as f:json.dump({'n':n,'arcs':sorted(arcs),'3_coloring':w},f,indent=2)
