# At most 114 induced rook grids in a Conway graph

12 December 2026 · Research note · Unrefereed

Suppose a strongly regular graph with parameters (99,14,1,2) exists.
Write g for its number of induced 3 by 3 rook grids. We prove

$$63g \le 7227+16.5=7243.5,$$

so **g ≤ 114**. We use the [transport bound and uniqueness of a core](bound-117/README.md). The argument
does not use the 117-profile catalogue or its SAT certificates.

## Loss of witnesses at low-degree lines

Use [Cinna Davis's grid and crossing lemmas](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md)
([project](https://itsdavis.com/projects/conway-99/)). At each point p
the graph D on its seven triangles (lines) joins two when they span a grid.
Write e for its edge count, m for its number of disjoint edge pairs,
and h_j for the number of degree-j axes. A line has the same degree at
each of its three points. Put M = Σm and H_j = Σh_j over the 99 points.
Then Σe = 9g. Every graph edge has a unique line, so H_j also counts
graph edges on degree-j lines.

There are b = 2079 − 9g squares outside grids. A pair of grids meeting
only at p gives at least two crossing squares outside grids. Count each
such witness with its pair of opposite internal sides and its point p.
For fixed opposite sides the two triangle tips are nonadjacent and p
is a common neighbor. For each p the two grids are unique, since each
contains p and a nonneighbor of p on the specified side.

**If one side has line degree j, there are at most j choices of p.**
Indeed its witnessing grid contains that line. In this grid p is one of
the two points off the line adjacent to its tip, on the perpendicular
through the tip. These two candidates are adjacent. Two common neighbors
of nonadjacent tips cannot be adjacent, since their edge would have both
tips as common neighbors. Thus each grid contributes at most one choice.

For sides of degrees j,k the loss from the maximum two is therefore at
least the average of (2−j)₊ and (2−k)₊. Each edge lies on 12 squares,
two per containing grid and hence 12−2j outside grids. Summing over the
two opposite pairs of every outside square gives

$$2M \le 4b-12H_0-5H_1.$$

## Paying for red intersections

Set r = h₆ and call degree-six lines red. Degree five is impossible
by the [incidence support lemma](solver-v2/PROOFS.md), since a missing
axis pair cannot be the only missing pair incident to an axis.
Using m = C(e,2) − Σ h_j C(j,2) and Σ j h_j = 2e gives the identity

$$m+6h_0+\tfrac52 h_1=5e-31+4(1-r)+R,$$
$$R=\tfrac12(e-10)(e-11)+2h_0+h_1+\tfrac12h_3.$$

All terms in R are nonnegative. Let q count edges of D meeting every
edge of D, including themselves. We claim

$$4(1-r)+R\ge -4\binom r2+\tfrac52 q\, [r\le1].$$

For r ≥ 2 this follows immediately. For q = 0 it also holds.
Otherwise a covering edge uv gives e = deg(u)+deg(v)−1.
If q ≥ 2, two covering edges share an endpoint, and every edge
either contains this endpoint or joins the other two endpoints.
Thus the graph is a star (possibly with isolated vertices), or a
triangle with isolated vertices, or a star with an extra edge between
two leaves. In the last case at most two edges cover if the star has
at least three leaves, and e ≤ 7, so R ≥ 6. For a star or triangle
e ≤ 6 and q ≤ 6. For e ≤ 5 we have R ≥ 15, and for e = 6 the six
leaves give R = 16. This proves the claim for q ≥ 2.
For q = 1 only r = 1 needs checking. Then e ≤ 9, so R ≥ 3 for e ≤ 8.
At e = 9 the covering degrees are 6 and 4, leaving two leaves of
degree one, as required.

Sum the claim. Each pair of red axes is a red/red position on a unique
grid. In a grid with a red rows and c red columns the charge is 4ac.
By the [opposite-edge crossing lemma](RED-FILTER.md), any position
with a red row and red column both off the position has a covering
edge in D. At such a position every red axis must be one of the two
grid axes, since a third universal axis would give a disjoint edge.
When min(a,c) = 1, assume a = 1. The two nonred rows give four
qualifying positions for c = 1 and six for c = 2 or 3. All have
r ≤ 1 and pay 5/2 units each, covering 4ac. These payments are
distinct because a local edge determines its grid. Grids without red
intersections cost nothing. At most one core (a,c ≥ 2) remains.
Type 22 costs at most 16. Type 23 has three red/nonred positions
with an off-position red line in each direction, so costs at most
24 − 15/2 = 16.5.

## An all-red grid forces every exterior point to have zero red axes

Let C be such a grid and let x outside C have unique neighbor p in C.
The two axes of C at p are universal. There cannot be a disjoint
axis edge there, by the crossing lemma. Thus the triangle L on px
has degree two. Its two grids contain respectively the row and
column of C through p. Their perpendiculars to L at x are distinct
lines U,V projecting bijectively to that row and column. Indeed
each grid gives the three matching edges, and sharing another axis
at x would make the two grids identical.

Any red axis at x would have to be U or V since it must pair with L.
It would therefore force a grid Q on U,V. This grid misses C.
Indeed Q intersects the two grids through L exactly in U and V,
respectively, since distinct grids sharing a line have no further
common point. This excludes the row and column of C through p.
Finally a point of C far from p
has a neighbor in the row through p, and that row point already
has its matched neighbor in Q, precluding this last intersection.

The matching from C to Q now transports two crossing lines.
Every red line maps to a line or an independent triple. An independent
triple meets every line in a rook grid, so each line parallel to a
transported line must also transport. All six lines therefore transport
and extend to grids by redness. This contradicts the [three-extension
bound](bound-117/README.md), proving the assertion.

Thus in the type-33 case the 90 exterior points contribute at least
4 each from 4(1−r)+R, more than the 36 charged at the nine core
points. There is no need to spend their payments elsewhere.

Consequently

$$4158-18g=2b\ge M+6H_0+\tfrac52 H_1
\ge 45g-31\cdot99-16.5.$$

Hence 63g ≤ 7243.5, whereas 63 × 115 = 7245.

The optional [axis enumeration](axis-slack.py) uses the NetworkX graph
atlas to recompute the identity and the local inequality over all 588
unlabelled seven-vertex graphs without degree five. The minimum doubled
margin is zero. The geometric steps above are separate from that calculation.
