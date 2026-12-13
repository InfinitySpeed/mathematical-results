# Reserving the unused neighbor of a shortest-witness collision

**Theorem.** Let G be a finite simple graph on n vertices of minimum degree
at least three, with no cycle of length 4 or 8. At any vertex v, put
d = deg(v) and let c count the vertices at distance greater than two from v
(including vertices in other components). Then

    8d + c <= 3(n - 1).

This strengthens the local coefficient of c from 1/2 to 1 after
normalizing the [previous inequality](../../degree-refinement-3-over-8.md).
It does not improve the worst-case degree coefficient or prove order 41.

## Proof

Use the notation and path rules of the
[pinned witness framework](https://github.com/InfinitySpeed/mathematical-results/blob/31de69893e68f43ff8ab34bd12c1a8ff6257efc9/graph-theory/extremal-graphs/erdos-gyarfas/degree-refinement-3-over-8.md).
Write B for the distance-two layer, C for the outside layer, H for the
subgraph induced by B and C, and s = |B| - d. A vertex of B is good
if it is the only child of its neighbor in the distance-one layer.
There are at least d-s good vertices. No simple four-edge path of H from
a good vertex ends in B.

The framework reserves P good petal centers and the 3R good vertices of
the R three-vertex good components, together with the set U in C consisting
of their leaf contacts and their C-neighbors; |U| >= 4R. Each remaining
good vertex receives a shortest witness path to C, ending outside U.
After the double-direct rerouting, endpoint collisions are adjacent-start
pairs of types 1+2 or 2+3 (number J_a), or mate pairs of type 1+4 (number
J_m), and 2P+J_a+2J_m <= s. The numbers in a type are the distances of
the two starts to C. For each adjacent-start collision endpoint t, the
framework supplies a C-neighbor w; these w are distinct and none is an
adjacent-start collision endpoint. Let b be the distinguished B-neighbor
of t.

In type 1+2 the witnesses are b–t and y–b–t. In type 2+3 the shorter
witness is y–b–t and the longer one starts at a good neighbor of y.
In both types y is good and at distance two from C. If w has a B-neighbor
z other than b, then y–b–t–w–z is a forbidden simple four-edge path:
z cannot equal y because y is at distance two from C. Thus w has at most
one B-neighbor, namely b.

In particular w cannot be a reserved contact, since such a contact sees a
good leaf and b is not a leaf of a reserved component (it is either the
direct start in the two-vertex component or the bad predecessor). If w
is a C-neighbor of a reserved contact a with good leaf l, the path
l–a–w–t–b contradicts the four-edge rule. Here t is outside U, and
b is not l, so the path is simple. Hence w is outside U.

If w has no B-neighbor, it cannot be a witness endpoint. Otherwise,
replace the final step to t in each witness of the pair by the step
from b to w. These are still shortest paths to C. The pairwise
collision exclusions apply to any shortest witnesses, regardless of which
endpoint was chosen. For 1+2, another direct start is impossible because
b is the only B-neighbor, and a third start of length 2, 3 or 4 would
give respectively the forbidden pair 2+2, 1+3 or 2+4. For 2+3, a third
start of length 1, 2, 3 or 4 would give respectively 1+3, 2+2, 3+3 or
2+4. Therefore only the two starts already assigned to t can use w.
So w is entirely unused in the witness assignment.

The number of good vertices is at most
P + 3R + (c - |U| - J_a) + J_a + J_m <= c + P + J_m <= c + s/2.
Combining with the lower bound d-s gives d <= 3s/2+c. The equality
n-1 = 2d+s+c gives the claimed inequality.

The optional local cross-check `node audit-reservation.mjs` enumerates
54 candidate third paths, up to three new interior labels. It finds none
that satisfies the path rules. It is not needed for the proof.

## Application at order 41

Suppose v is the unique vertex of degree above 3, with d=14, and let t
count the matching edges among its neighbors. The neighbors are cubic:
matched ones have one child each and unmatched ones have two children
each, with no shared child by C4-freeness. Thus s=14-2t and c=12-s.
For t=6 and t=7 the resulting values of c are 10 and 12, respectively;
the theorem requires c <= 8. These two exclusions are analytic.
Combining them with the [existing structural and certified exclusions](README.md)
for t=0 through t=5 closes the entire unique-high-vertex degree-14 case.
Smaller high degrees and the unrestricted order-41 problem are not settled.
