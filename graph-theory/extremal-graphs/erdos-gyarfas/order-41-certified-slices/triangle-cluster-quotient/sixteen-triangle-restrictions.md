# Sixteen-triangle restrictions at order 41

This strengthens the [triangle-cluster quotient](README.md) for a hypothetical minimum-order, then edge-minimal Erdős–Gyárfás counterexample with 41 vertices and exactly 16 triangles. Its quotient has nine vertices. **It cannot contain a four-petal cluster, contains at most two three-petal clusters, and must have at least six original vertices of degree at least four.** This does not exclude order 41 or improve the unrestricted bound 40.

## Leaf-neighbor form of the square restriction

Use the quotient notation of the preceding note. A port is the original endpoint of a quotient edge in a cluster. For a windmill \(u\) of \(t_u\ge2\) triangles, let \(S_u\) be its quotient neighbors reached through leaf ports. The two leaves of each triangle give a pair in a perfect matching of \(S_u\); thus \(|S_u|=2t_u\), whether or not the hub has its own ports. A leaf has only one external edge. Across distinct leaves, port distance is one within a pair and two otherwise. The high vertices of the original graph are independent.

For two windmills \(u,v\), let \(d_x\in\{0,1,2\}\) be the distance at \(x\in S_u\cap S_v\) between the ports of its edges to \(u,v\). The earlier full-windmill argument applies to these leaf incidences without requiring either windmill to be full: for distinct \(x,y\in S_u\cap S_v\), the quotient square has total distance at least two, so its only allowed total is five. Consequently
\[
d_x+d_y=1+[xy\text{ paired at }u]+[xy\text{ paired at }v].
\]
There cannot be four common neighbors, and when there are exactly three their distances are \(0,1,1\), with the two distance-one neighbors paired at exactly one of \(u,v\). For completeness, on four neighbors a value two would require the other three values to be at least one, making all three pairs with that neighbor appear in both matchings. Thus all values are at most one with at most one zero. The remaining at least three ones would require every edge of a triangle to occur in a union of two matchings, impossible. On three neighbors, summing the equations gives twice the total distance as three plus the total number of pairs from the two matchings. Each matching contributes at most one; exactly one is necessary by parity, giving the stated distances.

We also use the existing quotient triangle cut: the sum of its three port distances is either two or six. This follows by testing the integer interval \([3+D,3+2D]\) for lengths four and eight; \(D=0\) would be an original triangle and cannot span distinct clusters.

## A four-petal cluster is impossible

Suppose \(U\) has four petals. It then uses all eight other quotient vertices as leaf neighbors. Any other windmill must have at most two petals, or it would share at least five leaf neighbors with \(U\). Every two-petal windmill \(V\) has \(U\in S_V\), since otherwise their leaf-neighbor intersection would have size four. They share exactly three leaf neighbors and hence have a unique distance-zero witness \(X\). The triangle \(U,V,X\) forces both remaining port distances to be one: they are each one or two, since both edges at each of \(U,V\) have different leaf ports. Thus \(U\) pairs \(V,X\), and \(V\) pairs \(U,X\).

If there are \(s\) two-petal windmills, their witnesses are distinct by the matching at \(U\), and none is another two-petal windmill (its port to \(U\) is a leaf and cannot be reused). Hence \(s\le 8-s\). Counting triangles gives \(16\le4+2s+(8-s)\), so \(s=4\) and the other four clusters are all single triangles. Write the four matched pairs at \(U\) as \((V_i,X_i)\). Each witness \(X_i\) has both its edges to \(U,V_i\) at the same port, its high vertex; the other two vertices of its triangle are cubic. Each of those leaves needs an external edge. In the simple quotient it cannot reach \(U\) or \(V_i\) again. An edge to \(X_j\) would make a triangle with \(U\) whose distance is two plus the two distances at the one-petal clusters. A leaf port on the edge contributes one, yielding three or four, both forbidden. Finally, an edge from a leaf of \(X_i\) to \(V_j\), \(j\ne i\), has a triangle through \(U\) with distances two, one and a positive distance at \(V_j\) (its port to \(U\) is a leaf and cannot be reused). The sum is four or five, also forbidden. No endpoint remains for the external edge.

## At most two three-petal clusters, and at least six high vertices

Two three-petal windmills have leaf sets of size six in an order-nine quotient. Their intersection has exactly three vertices, and their complements are disjoint. In particular, they are adjacent by leaf ports at both ends. If there are three such windmills, each lies in the shared leaf set of the other two. Its distance between the relevant two leaf ports is positive and thus one by the three-common-neighbor restriction. The triangle of the three windmills has total distance three, a contradiction.

If two three-petal windmills \(U,V\) exist, let \(X\) be their shared distance-zero witness. The triangle \(U,V,X\) forces \(U\) to pair \(V,X\) and \(V\) to pair \(U,X\). In fact \(X\) is a singleton. Otherwise its two coincident ports must lie at its hub. Every other quotient vertex \(w\ne U,V,X\) is in \(S_U\cup S_V\), since that union has size nine. If \(Xw\) is an edge, take the resulting triangle with a windmill in whose leaf set \(w\) lies. At that windmill the distance is two (its port to \(X\) is already paired with the other windmill). At \(X\) the distance is zero or one (hub to port). The other distance is at most two, so the only allowed total is two, in particular the distance at \(X\) is zero. Thus every edge of \(X\) uses its hub, which is impossible because the leaves must have external edges. 

Finally, write \(h\) for the number of degree-at-least-four vertices of the original graph. Each is in a separate quotient vertex, and every cluster with at least two petals contains one. Give high-containing clusters capacity two triangles and the other clusters capacity one. If there is at most one three-petal cluster, the total is at most \(10+h\); if there are two, their extra two triangles raise capacity to \(11+h\), but their singleton witness lowers it by at least one. Hence \(16\le10+h\). More specifically, when exactly two three-petal clusters exist and their singleton witness is high, its lost capacity is two, giving \(h\ge7\) in that subcase.

These are restrictions on a minimum-order counterexample, not an exhaustive computation of the nine-vertex quotients. The previous quotient analysis and the general order-40 result used there are unchanged.

## Independent finite controls

Executing the following Python 3 code checks the small matching and local port claims independently of any graph solver. The proof does not depend on these checks.

```python
"""Exhaustive local controls for the nine-vertex triangle-cluster cuts."""
from itertools import product
from collections import Counter

def dist(t, p, q):
    if p == q: return 0
    if p == 0 or q == 0 or (p-1)//2 == (q-1)//2: return 1
    return 2

def peters(items):
    if not items:
        yield frozenset()
        return
    a, *r=items
    yield from peters(r)
    for b in r:
        for m in peters([c for c in r if c!=b]):
            yield m|{(a,b)}

def viable(k):
    ms=list(peters(list(range(k))))
    counts=Counter()
    for a,b,d in product(ms,ms,product(range(3),repeat=k)):
        if all(d[i]+d[j]==1+((i,j) in a)+((i,j) in b)
               for i in range(k) for j in range(i+1,k)):
            counts[tuple(sorted(d))]+=1
    return counts

assert viable(3)=={(0,1,1):6}
assert not viable(4)
triangle={d for d in range(7) if d and all(not 3+d<=p<=3+2*d for p in (4,8,16,32))}
assert triangle=={2,6}
four_windmill_leaf_extensions=two_triples_nontrivial_zero_extensions=0
for pi,pj in product(range(3), repeat=2):
    if (pi or pj) and 2+bool(pi)+bool(pj) in triangle:
        four_windmill_leaf_extensions+=1
# X_i -> V_j, U-V_j and X_j-V_j use petal 1. Remaining port
# at V_j is the hub (0) or a leaf of petal 2 (3,4).
for pj in (0,3,4):
    if 2+1+dist(2,1,pj) in triangle:
        four_windmill_leaf_extensions+=1
assert four_windmill_leaf_extensions==0
for t,r in product(range(1,5),range(3)):
    for leaf in range(1,2*t+1):
        if 2+dist(t,0,leaf)+r in triangle:
            two_triples_nontrivial_zero_extensions+=1
assert two_triples_nontrivial_zero_extensions==0
checks=0
for ty,tz in product(range(1,5),repeat=2):
    choices=[]
    for t in (ty,tz):
        choices.append([(u,v,e) for u,v,e in product(range(2*t+1),repeat=3)
                if dist(t,u,v)==1 and len([p for p in (u,v,e) if p])==
                len({p for p in (u,v,e) if p})])
    for (yu,yv,ye),(zu,zv,ze) in product(*choices):
        checks+=1
        assert not (1+dist(ty,yu,ye)+dist(tz,zu,ze) in triangle and
                    2+dist(ty,yv,ye)+dist(tz,zv,ze) in triangle)
print('local controls:',dict(common3=sum(viable(3).values()),common4=sum(viable(4).values()),
    forbidden_triangle_port_pairs=checks))

```

Expected output: `local controls: {'common3': 6, 'common4': 0, 'forbidden_triangle_port_pairs': 115600}`.
