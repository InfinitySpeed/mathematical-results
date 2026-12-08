# A 3/8 maximum-degree bound for the Erdős–Gyárfás problem

**Theorem.** A finite simple graph on n vertices with minimum degree at least
three and without a simple cycle of length 4 or 8 satisfies
\(\Delta\le\lfloor 3(n-1)/8\rfloor\). More precisely, each vertex v
satisfies `16 deg(v) + |V minus N₂[v]| <= 6(n−1)`, where N₂[v]
is the set of vertices at graph distance at most two from v.
For a counterexample minimal first by order and then by edge count, the
inequality is strict before rounding. In particular, at order 41 such a
counterexample has maximum degree at most **14**.

The preceding result in this repository was 5/13 in place of 3/8
([proof](degree-refinement-5-over-13.md)). The coefficient decreases by 2.5%.
This does not prove that no counterexample of order 41 exists.

## Setup and path rules

Use the definitions and short-path rules from [the original proof](degree-bound.md).
Fix a vertex v of degree d. Its neighbors A induce a matching and isolated
vertices. B is its distance-two layer, C is everything outside v, A and B,
and H is the graph induced by B and C. Every vertex of B has a unique parent
in A, and each A vertex has at least one child. Write s=|B|−d and c=|C|.
A vertex in B is good if its parent has only one child. The good set Q has
size at least d−s, and there are at most s parents with multiple children.
The parents of good vertices are matched in A. Good vertices are mates if
their parents are adjacent in that matching. The rules we use are:

1. A two-edge H path between distinct B vertices with matched parents forces
   the parents to be matched to each other, unless the parents are identical.
2. A three-edge H path from a good x into B ends at a child of x's parent's
   matching partner.
3. No four-edge H path starts at a good vertex and ends in B.
4. Good mates are not adjacent.

Also, any four-edge path between B vertices with distinct parents, whose
interior avoids those parents and v, gives a C8 using the path through the
parents and v. We use this even when one intermediate vertex is itself in A.

The components induced by Q are isolated vertices, edges, and paths on
three vertices. A vertex outside Q adjacent to a non-isolated good vertex
has exactly one good neighbor (the contact property). Each vertex of B has
at least two neighbors in H. In particular good vertices in edge components
are within distance three from C, by the original short-witness proof.
Good vertices with no petal (triangle entirely in B) are within distance
four from C. Choose one petal per possible good center and write P for
their number. All their 2P terminals are bad vertices and use distinct
bad parents by the original petal lemma. A good petal center is isolated in
Q: for any good neighbor y, the two paths starting y–center and traversing
the two terminals in opposite orders would force the terminals to have the
same parent by rule 2, making a C4 with the center.

## Reserve three-vertex components

For each of the R three-vertex components, reserve a distinct contact u in
C for each leaf x, as in the original proof. If y is the opposite leaf, the
path y–middle–x–u–b would contradict rule 3 for any B-neighbor b of u
other than x. Hence each contact has at least two C-neighbors. Two
contacts cannot share a C-neighbor, by rule 3 on the path through that
neighbor between their distinct good leaves. Let U be the contacts
and their C-neighbors; |U|≥4R. For any C-neighbor t of a contact u at
x, a neighbor b of t in B other than x must be y by rule 2 along
x–u–t–b and the fact that the opposite leaf y is the only child of its parent.
Thus every vertex of U has only leaves of its own component as B-neighbors.
A shortest witness path of length 1, 2, 3 or 4 ending in U cannot start at a
good vertex outside these components: its start would be a leaf, adjacent
to a leaf, or the mate of a leaf by the two- or three-edge rule.

## Count the remaining shortest witnesses

For every nonpetal good vertex outside the reserved components choose
a shortest H path to C. Its endpoint t lies outside U; internal vertices
are in B. If two good mates x,y share an H-neighbor a, each other
H-neighbor of x lies in C by rule 2 on y–a–x–b. This applies symmetrically.

Here are the possible collisions between two shortest paths at one t.
Two length-two paths must share their intermediate or make a forbidden
four-edge path. A length-three path x–u–z–t forces z to be t's only
B-neighbor: another B-neighbor z' makes an eight-cycle by closing
x–u–z–t–z' via the parents and v (z' cannot be x or u by shortestness).
All length-three paths there also share u, or the two starts again form
a forbidden four-edge path. Consequently 2+2 and 3+3 collisions would be
mates sharing an H-neighbor and lacking a C-neighbor, which is impossible
by the preceding paragraph. In a 1+3 collision the direct start must be
z, a good mate of x sharing u; this is impossible for the same reason.

For a length-four path x–u–z–w–t, rule 2 matches the parent of w to the
parent of x. Two such paths sharing an endpoint cannot have distinct
predecessors: equal predecessor parents give a C4 through t; distinct
parents must be matched by rule 1, making one predecessor the other start
by its unique-child property, inconsistent with distance to C. The
predecessor also fixes the start. In a 3+4 collision, the sole B-neighbor
of t is w and the length-three start has a two-edge path to w, so rule 1
identifies it with x, impossible. In a 1+4 collision the direct start
must be w, because any other direct start would have a two-edge path
through t to w and hence be x by rule 1. Thus the direct start and x
are mates. A length-two start at t must use w as intermediate (otherwise
rule 2 through t to w identifies it with x), and then it must be z by rule
3 and shortestness of the length-four path. The good z and x would be
mates sharing u. Thus 2+4 is impossible.

For a 1+2 collision with direct start x and path y–u–t, necessarily x=u.
Otherwise y–u–t–x makes x and y mates, and any second H-neighbor b of y
besides u is in B and distinct from x by nonadjacency of mates. Now
x–t–u–y–b violates rule 3. For a 2+3 collision, the paths have form
y–z–t and x–u–z–t. Necessarily y=u: otherwise x–u–z–y makes mates,
and any second H-neighbor b of x besides u is in B and distinct from y
and z by nonadjacency of mates and shortestness respectively.
Then y–z–u–x–b violates rule 3. In both allowed collisions the shorter
and longer starts are adjacent and form an edge component of Q.

Finally, two direct starts at t are mates and are isolated in Q by the
contact property. Reassign one to an additional C-neighbor given by the
shared-neighbor observation. The alternative cannot see the other mate
(C4), nor any other direct start (that would require a second mate).
A length-two start there would neighbor the isolated good vertex by the
1+2 case; 1+3 is impossible; and a length-four start would have to be
its mate, which has distance one. Thus this alternative is exclusive.
It is outside U and rerouting creates no collision. After this rerouting
all collisions are of type 1+2 or 2+3 (J_a in total), or 1+4 (J_m).
There cannot be a third start by the allowed length pairs.

## Charge bad parents and count

Charge one bad parent for each adjacent collision: the longer endpoint in
its edge component has another H-neighbor besides the shorter endpoint,
which is bad and lies in B. Charge two bad parents for each mate collision:
its distance-four start is isolated in Q and has two bad neighbors in B,
with different parents by C4-freeness. The charged parents and chosen
petal-terminal parents are all distinct. For different owners x,y with
distinct children of the same parent a, the four-edge path x–child–a–child′–y
closes to C8 through the owners' parents and v. If the children coincide,
the two good owners are mates, which is impossible when one is in an edge
component by the contact property. Two distance-four collision owners
cannot be mates since their mates are direct nonpetal starts, so neither
can mate a petal center. Petal-terminal parents were already distinct.
Each edge component can give at most one collision. Thus

    2P + J_a + 2J_m <= s,
    |Q| <= P + 3R + (c−|U|) + J_a + J_m <= s/2 + c + J_a/2.

This already gives d<=3(s+c)/2 using J_a<=c, hence 8d<=3(n−1).

In fact 2J_a<=c. For an adjacent collision at t distinguish a B-neighbor
b of t: the direct start for 1+2, and the predecessor for 2+3. In 2+3 the
predecessor is bad, because otherwise the shorter good start would have
two good neighbors and be in a reserved three-vertex component. The
distinguished b have distinct parents. This holds for good children by
uniqueness. For bad ones, equality of children contradicts the contact
property (each sees its shorter good start); and distinct bad children
of the same parent give a four-edge path between their shorter good
starts through that shared parent and hence a C8.

Each collision endpoint t has a C-neighbor. The 2+3 endpoint has only
one B-neighbor by the length-three property; for 1+2 any other B-neighbor
z has the same parent, the matching partner of the longer start's parent
by rule 2 on longer–b–t–z. Thus at most one such z exists (two form a C4
through t and that parent). Minimum degree three gives the claimed C-neighbor.
Distinct collision endpoints cannot share a C-neighbor, since the four-edge
path between their distinguished b through that common neighbor closes
to C8 using their distinct parents. Nor can two endpoints be adjacent.
For two 1+2 collisions, prepend the first longer good start to
b_i–t_i–t_j–b_j; for a mixed pair orient from 1+2 and append the shorter
2+3 start; for two 2+3 collisions prepend the first shorter start.
These are forbidden four-edge H paths. The endpoint vertices and one
C-neighbor from each are therefore pairwise distinct, proving 2J_a<=c.
We obtain the stronger local inequality d<=3s/2+5c/4.

## Strict inequality for a smallest counterexample

Equality in 8d<=3(n−1) forces c=0. All good vertices then have petals
and |Q|=s/2. Every bad parent is used exactly once by the chosen petals,
and has exactly two children because their total excess is s. Let T be
the other children, one per bad parent. No t in T can see a good vertex:
for its terminal sibling u in a petal with center x, an edge t–y to
a different good y would give the four-edge path y–t–parent–u–x and
hence a C8 via the parents and v. An edge t–x would instead give a C4.
No chosen terminal u sees a vertex t in T: in its petal x–u–z, the
path x–z–u–t would force p(t) to be the matching partner of p(x) by rule 2.
But the mate parent of x must already be a good parent in a smallest
counterexample **chosen edge-minimal at that order**: x's parent has
degree three, and, more directly, at equality the root's A neighbors
are all cubic (otherwise delete an edge between the root and a
higher-degree neighbor). Consequently its matched A neighbors have
one child each. This makes p(t) a good parent, a contradiction.

It suffices to argue for the smallest counterexample chosen edge-minimal
at that order, since that is the search class of interest. The vertices
of T have minimum degree two within T and have distinct parents. They
induce no four-edge path (close it via the parents and v) and no C4.
Each connected component is a triangle: minimum degree two gives a
cycle, necessarily a triangle as longer cycles are forbidden, and a
neighbor outside a triangle would extend a path to length four using
minimum degree two, or give a C4 if it only connects to that triangle.

Every petal pairs two vertices of T by a length-six path through their
parents and the petal. Contract each T triangle to a vertex and put one
edge for each such pairing, producing a cubic multigraph. A loop lifts
using the two-edge connector in its triangle to a C8, and a pair of
parallel edges lifts via two such connectors to a C16. These are forbidden
in an Erdős–Gyárfás counterexample. Any simple power-of-two cycle of
length L in the resulting simple cubic graph lifts to a simple cycle
of length 8L, selecting the length-two connector in each triangle.
The vertices of the chosen triangles and paths are disjoint except for
their intended endpoints. Hence the smaller cubic graph is itself a
counterexample, contradiction. This proves strictness for a counterexample
minimal by order and then by edge count. At order 41 this yields d<=14. A short independent check for this particular order is that d=15 would force s=10, c=0 and |Q|=5. In an edge-minimal counterexample all A vertices at such a root are cubic, so the good parents are precisely the matched vertices of A; their number must be even.
