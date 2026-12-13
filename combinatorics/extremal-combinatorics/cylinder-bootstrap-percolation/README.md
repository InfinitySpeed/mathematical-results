# The exact three-neighbour bootstrap percolation minimum on every cylinder

We answer Question 3.2 of Neal Bushaw and Alexander Clifton,
[3-Neighbor bootstrap percolation on two-dimensional grids](https://arxiv.org/html/2608.06133v2#S3),
for every simple cylinder C_m × P_n (m≥3, n≥1). The threshold is three
throughout, including at the boundary. The objective counts initial seeds.

## Formula

Let f(m,n) denote the minimum and L=ceil((m(n+1)+2[m odd])/3).
For n=1, f=m. For n≥2, the two smallest circumferences have formulas
f(3,n)=n+2 and f(4,n)=floor(3n/2)+1+[n=3].
For m≥5, f(m,2)=m+[m odd] and f(m,3)=ceil(3m/2).
In all other cases,
   
    f(m,n) = L + [m even, n odd, 3 divides m(n+1), and not P(m,n)].

P is the following explicitly determined predicate (defined for n≥2):
* If m is odd, P is false.
* If m=4, P holds precisely for n in {2,5}.
* If m≥6 is even and n is even, P holds precisely when 3 divides m(n+1).
* If m≥6 is even and n=3, P is false.
* Otherwise, P(m,n)=P(m/2,(n−1)/2).

Every recursion strictly decreases both arguments and stays in the valid range.
In particular its running time involves only logarithmically many reductions,
not a search on the cylinder. For example f(12,9)=40, f(18,9)=61,
f(24,11)=96, and f(24,15)=129.

The upper-bound certificates are computer-assisted. The equivalence step that
settles every pending case is a mathematical argument and needs no search.

## From percolation to a perfect configuration

For n≥2 let S be the seed set and U its complement; marks are the vertices of U
in the two boundary rows. Repeated leaf removal shows that S percolates exactly
when U induces a forest and each component contains at most one mark. Indeed
an unmarked vertex can be deleted when it has at most one remaining healthy
neighbour, and a marked one only when isolated; a cycle or a path between two
marks is stable. For a percolating S let e be the number of seed–seed edges and
c0 the number of unmarked healthy components. Counting edges gives

    3|S| = m(n+1)+e+c0.

For odd m each of the two rims contributes at least one seed–seed edge.
Call a percolating S **perfect** if e=c0=0: it is independent and every healthy
component has exactly one mark. Thus P is exactly existence of a perfect set,
and for an even circumference and integral m(n+1)/3 this is exactly attaining
the unrounded counting bound. For odd m a rim cannot alternate, so P is false.

## Lemma: independent percolating seeds are monochromatic

Suppose m is even. An independent percolating S must alternate along each rim:
adjacent seeds are forbidden by independence, and adjacent healthy vertices
would be two connected marks. To see that the two rims have the same seed
colour in the bipartite checkerboard, and that there are no other-colour
seeds inside, triangulate the annulus cell by cell. Each square has at least one
seed, since a healthy square is a cycle. If there are two seeds, they are
opposite, so use the diagonal between them. If there is one, draw the diagonal
from it to its opposite vertex. Every diagonal meets S and every triangle has
a seed. The full subcomplex on U is therefore exactly the original induced
healthy graph. The full subcomplex on S is a graph, X, of seed diagonals and
isolated seed vertices. Every edge of X joins equal checkerboard colours.

The complement of X in the annulus deformation-retracts onto the induced
healthy graph: in the simplex containing a point outside X, discard the seed
barycentric weights and renormalize the healthy weights, then linearly
interpolate to this point in the simplex. This definition agrees on all
shared faces. As the healthy graph is a forest, every loop in the complement
is contractible there.

If a component of X touched neither rim, take a small regular neighbourhood
of that connected component, contained in the interior of the annulus and
disjoint from the other components. Its outer boundary in the plane is a loop
in the complement, winding once around a point of the component. It cannot
contract in the complement, a contradiction. So every component touches a rim.

There must also be a component touching both rims. Otherwise embed the annulus
in the plane and adjoin the disk inside the inner rim to all components of X
that meet that rim. This is a connected compact set, disjoint from the outer
rim and the remaining components. The outer boundary of a small regular
neighbourhood of this set lies in the complement and winds around the inner
disk, a contradiction. These neighbourhoods can be made from disks at
vertices and strips along edges, taken sufficiently small. A component
spanning both rims has the same checkerboard colour at both ends because
all its edges are diagonals. The rim colours therefore agree, and the
first part shows that every seed has this same colour.

## Lemma: exact halving when the length is odd

Let m≥6 be even and n≥5 odd. In a perfect configuration, name the seed colour
black and the other colour white. Every white vertex is healthy. Call a
healthy black vertex a connector. Every black vertex on either rim is a seed,
by alternation of the rims.

Two diagonally adjacent connectors in an elementary square would give a
healthy 4-cycle, since its other two vertices are white. Thus two connectors
can share a white neighbour only when they are opposite around that white
vertex. In particular every shared white vertex has exactly two connector
neighbours. In the graph on connectors obtained by suppressing shared whites,
edges join connectors at axial distance two, preserving their row parity.
The only connectors adjacent to white boundary marks have odd row index,
as the two rim indices 0 and n−1 are even. An even-row connector would
therefore lie in an unmarked component, impossible. There are none.

By a rotation if necessary let black have x+y odd. The surviving possible
connector positions are x even, y odd. They form a smaller cylindrical grid
H=C_(m/2) × P_((n−1)/2) after dividing x by two and replacing y by (y−1)/2.
For m=6 this grid has the ordinary triangular cycle; every reduced horizontal
edge still has one distinct midpoint. The other cases are just as literal
because m/2≥3 and (n−1)/2≥2. Every interior white vertex is the midpoint of
one edge of H. Every boundary white vertex is a leaf of the corresponding
boundary vertex of H if that vertex is a connector, and otherwise an isolated
mark. All edges to other black positions end at seeds.

Let T be the connector set in H, and Q its complement. At an edge of H with
neither endpoint in T the midpoint white would be an isolated unmarked
vertex. Thus Q is independent. A midpoint on an edge with exactly one endpoint
in T is a harmless unmarked leaf, and with both endpoints in T it subdivides
their edge. Consequently the remaining healthy components are precisely
the components of the induced graph H[T], with edges subdivided and leaves
attached. In those components the original boundary marks correspond
bijectively to the boundary vertices of H[T]. So the perfect conditions in
the original cylinder are exactly that Q be independent and that H[T] be
a forest with one boundary vertex per component, i.e. that Q be perfect in H.

Conversely, from a perfect Q in H declare all whites healthy, declare precisely
the black positions in T healthy, and seed every other black position.
The midpoint and boundary-leaf description just given proves perfection in
the larger cylinder. This proves the equivalence in both directions.

## Elementary small cases

For n=1 no vertex can be activated by its degree-two neighbourhood. For n=2
every vertex is a mark, so healthy vertices must be independent. The two rims
give at most 2 floor(m/2) healthy vertices, reached by alternating columns
of singleton healthy vertices, omitting a column when the circumference is odd.
For n=3 each column has at most two healthy vertices. Two adjacent columns
cannot both have two: their marks either meet directly on a rim or are joined
through the two middle cells. The sum of neighbouring column occupancies is
therefore at most three, giving at most floor(3m/2) healthy vertices. Equality
is attained by placing the two boundary vertices in floor(m/2) nonadjacent
columns and only the middle vertex in all remaining columns.

For m=3, a boundary row has at most one healthy vertex, and every interior row
at most two. Choose alternating distinct pairs of healthy vertices in interior
rows, so consecutive pairs are joined by a single edge. At either boundary
use the omitted vertex of its neighbouring interior row. Thus both marks are
isolated and the bound is sharp; n=2 is already covered.

For m=4 each boundary row has at most two healthy vertices. Three healthy
vertices in an interior row induce a path; two consecutive such rows create
a cycle because their paths share at least two column positions. Thus at most
floor((n−1)/2) interior rows can have three healthy vertices, and the total
number of healthy vertices is at most 2n+floor((n−1)/2). At length three,
the middle triple and two healthy vertices in each boundary would connect
two marks: both boundary pairs must be opposite, and any such pair overlaps
the interior triple. Thus the bound loses one healthy vertex in this case.
Sharp configurations, in decimal row masks of healthy vertices, are (10,5),
(5,14,1), and (10,5,11,5) at lengths 2, 3 and 4. For odd n≥5 use
(5,14,5) followed by (11,5) repeated (n−3)/2 times. Consecutive rows then
have a single shared column. The third row consists of two disconnected
vertices, separating the parts containing the end marks. For even n≥6 append
a row 10 to the preceding odd construction; both new marks are isolated.
The former end row 5 is no longer marked, so this preserves validity.

## Remaining cases and certificates

The elementary small formulas f(m,1), f(m,2), f(m,3), f(3,n), f(4,n) and their
constructive proofs are from the preceding research dossier
[at immutable commit f2af2ee](https://github.com/InfinitySpeed/mathematical-results/tree/f2af2ee0de802c26866f30e9097148878843964f/Open-Problems/2026-12-13/0200-utc-cylinder-bootstrap-percolation).
They imply exactly the claimed perfect cases for m=4 and rule out n=3.
For m≥5 and n≥4, [UPPER-BOUND.md](UPPER-BOUND.md) proves L≤f≤L+1, and
more precisely f=L except possibly at even m, odd n and integral m(n+1)/3.
It uses width-six substitutions and exact repeating frontier vectors in six
fixed base circumferences. In particular when m≥6 and n≥4 are even, reaching
L is guaranteed, and perfection then holds exactly at integral m(n+1)/3.
For n=2 it is an alternating checkerboard on an even circumference.
All stops in the recursive test are now proved.

Run `python3 answer.py m n` for the value, `python3 verify.py` (GCC needed)
for the previous exact upper-bound certificates, and
`python3 check_reduction.py` for independent direct checks of the recursion,
including literal expansion of positive witnesses. Finite tests are controls;
the halving equivalence, not numerical extrapolation, proves full coverage.

No public submission or claim of established priority or peer review is made.
