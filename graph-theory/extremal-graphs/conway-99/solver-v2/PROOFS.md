# Mathematical checks for the optional filters

The full arguments below are for an SRG(99,14,1,2), not arbitrary output from
the relaxed SAT formula. Only clauses necessary for such a graph are added.

## Root factorization

A 3-by-3 rook grid uses all the common-neighbour quotas of its pairs internally.
Every outside point therefore attaches to at most one point of the grid.
The 90 leaving edges give exactly one attachment for all 90 outside points.
If F_a, F_b are the fibers of grid points a,b, an x in F_a has
2-[a~b] neighbours in F_b: these are precisely the common neighbours of
x and b besides a when a~b. The root's exterior fiber consists of its ten
near points off the grid; each of its 40 nonmatched pairs has its second
common neighbour at the uniquely labelled exterior point with that pair.
These 40 points must each attach to one of the four far points of the
grid. For each far point b and each x in the root fiber exactly two of
the labels containing x attach to b. This is the encoded partition
into four 2-factors; there is no constraint that a 2-factor is connected.

## Three intersecting grids

Given three signed axes with all three pair grids, a point whose two
near labels lie on other axes projects to one point in each of the
three four-point far squares. There are 24 such points. The far squares
are mutually anticomplete: each point in one already sees the other
grid at its shared near-axis endpoint. A point using exactly one of
the three axes can project to at most one far square, by domination.
Thus for a pair of square points in two different squares, the
common-neighbour contribution from the 24 points is 1 when the shared
sign agrees (the shared near point supplies the other neighbour),
and 2 when it disagrees. A triple cannot repeat since the resulting
two exterior points would then share three common neighbours.

Let N_j count triples with j disagreements on the three shared signs.
The marginals give N_1+2N_2+3N_3=48 and the triple count gives
N_0+N_1+N_2+N_3=24, so N_3=2N_0+N_1. There are only eight possible
triples with all signs disagreeing, so N_0<=4. With exactly four,
all eight all-disagree triples are forced, N_1=0, N_2=12. A triple with
two disagreements has exactly one agreeing pair; once that agreeing
pair is known, the other two signs are forced. Fill the unfilled
agreeing pair marginals this way, then check all marginals. Exactly
16 four-corner masks pass. The encoding only needs implications
from a full three-edge witness to its corner flag: it can never
erase a genuine corner.

## Prism-partner codegrees

The neighbours attaching to a fixed triangle split into three fibers.
Their three pairwise cross blocks are perfect matchings (apply the
same lambda/mu argument as above), so its prism partners are pairwise
vertex-disjoint. Thus intersecting base triangles have no common
partner. Suppose two disjoint base triangles L and M have a common
partner T. Each projects with three distinct labels to T.
Any base-to-base edge must preserve the label: within each base
triangle its edge to either of the other label classes already
uses the unique cross matching for the fibers of T. With one
base-to-base edge, its uniquely determined tip is in every common T,
so there is at most one; with two, the three triangles form an
induced rook minus an edge, ruled out by the prior Davis lemma.
With three they form a full rook; two grids containing a common
nonadjacent pair must coincide (that pair's two common neighbours
fix the square and then the grid's opposite triangle tips). This
gives at most one partner.

For anticomplete L,M, any two common partners are anticomplete too:
an edge between them must preserve both a label in L and a label in M
by the same cross-block argument, making two common neighbours of
an edge. Write W=3I-A+J/9. The SRG identity gives W^2=7W and W1=0.
For triangle indicators, the W-Gram entries on the diagonal are 4,
between anticomplete triangles +1, and between prisms -2.
For n partners take normalized all-ones combinations on the base pair
and the partners; their 2x2 determinant is 15-3n>=0, so n<=5.
If n=5, h=2(1_L+1_M)+sum 1_T has Wh=0 and weight 27, so an outside
vertex has weighted neighbour count exactly 3. But L and M have
18 distinct joint neighbours (two per label pair), of which 15 lie
on partners; an outside joint neighbour has weight at least 4.
If n=4 the same h has weight 24 and h^T Wh=4. On L and M the entries
of Wh are 2/3, and on the partners -1/3. Since ||Wh||²=28 and Wh
sums to zero, the weighted degrees d outside have sum 216 and
squared sum 600. At least six outside are joint L/M neighbours,
with d>=4. The integral inequality d²>=5d-6+2[d>=4] gives sum
of squares at least 606, a contradiction. Hence at most three.

A lazy cut uses a conjunction of the needed face and matching edges,
plus the exact cross-edge pattern for disjoint bases. Their negated
disjunction is a consequence of these bounds. At the endpoint 117,
the extra budget cut uses the prior certified 22-prism cap, as noted
in the README: a witness of a missing tip edge suffices for each
of 23 distinct prisms. The unique tips are forced by lambda=1.

# V2: all-target filters and certificates

## Missing-cell rank and sign support

Use the seven axes at the root and let F be the complement of the axis
graph, with one edge for each nongrid cell. Davis defines z_e = (3I-A+J/9)
times the indicator of the nine-point patch. Full grids give zero, and
the sum of the incident z_e at each axis is zero. Every missing e has
a nonzero z_e: on its own far cell it has value 2 minus internal degree,
and that cell has at most two edges. Therefore every missing edge occurs
in some coordinate of the kernel of the unsigned incidence matrix.
Removing its column cannot drop the rank. The rank equals seven minus
the number of bipartite components, including isolated vertices.

If the kernel has dimension one, write z_e = c_e u for a single vector
u and nonzero coefficients c_e. For e,f sharing an axis, choose a point
in the far cell of f with z_f>0. At this point z_e is minus a neighbour
count, hence nonpositive. If c_e and c_f had the same sign it would be
positive. Thus incident coefficients have opposite signs and the missing
graph cannot have a vertex of degree three or more. It has no vertices
of degree one by the incidence equations. It is consequently a union
of cycles, each of even length by the incidence equations; nullity one
means it is a single even cycle. On seven axes the only options are C4
and C6, both already excluded geometrically by Davis. The sign filter
is safe at every target. No bibliographical priority is claimed.

## Defect core

For a fixed axis profile, let B_e be the four far vertices of a missing
cell and let D be the union of such cells. At w in B_f, the coordinate
z_e(w) is 2 minus its neighbour count into B_e if e=f; minus that count
if e and f share an axis; and 1 minus that count otherwise. Use the zero
sum for each axis and the resulting zero sum over all missing cells.
This fixes the degree of w into D to 2 plus the number of missing cells
disjoint from f in the axis labels. A present cell sharing an axis with
f has no far edge to w, because w already sees that grid at a near
vertex. Thus the near/far codegree quota of a near vertex whose axis is
in f is exact even using D only; for other near vertices it is a valid
upper bound. Every codegree among vertices of D has a valid upper bound
using only D plus their fixed near labels. These constraints do not use
the target g. In projection mode add the edges from D to each present
cell disjoint in axes: every such w has exactly one neighbour there.
Now all codegrees for pairs in D are fully represented and exact.
For a present-cell far vertex the same missing-vector equations fix
the corresponding counts into missing cells. No assumption is made
about feasibility of the omitted present-to-present edges.

## Lazy global budget

For a vertex v choose a matching on its fourteen currently present
neighbours. In a valid graph the same fourteen edges fix its
neighbourhood and the chosen seven matching edges must form its seven
axes. A far corner of an axis pair, if exhibited with positive edges
to its two near labels, is the unique common neighbour besides v.
Two exhibited corners and one wrong square edge therefore forbid that
axis pair independently of the rest of the assignment. After exhibiting
s such distinct non-grids, v is in at most 21-s grids; the corresponding
capacity literal can be forced off. One proof clause need retain only
the matching, the present neighbourhood and its selected two-corner
witnesses. A valid graph always extends to unary capacities equal to
its actual grid counts, summing to nine times its number of grids.
The optional root dominance compares these capacities to the count at
the chosen root; a root of maximum grid incidence exists, and the
restriction is not used for a prescribed axis branch.
