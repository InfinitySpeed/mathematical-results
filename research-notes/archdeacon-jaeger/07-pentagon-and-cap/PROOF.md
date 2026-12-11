# Progress on orientable five-cycle double covers (O5CDC)

The conjecture is not proved. We work with signed edge roots
(e_a-e_b) for distinct palette colors (a,b), summing to zero at every
vertex. Each coordinate gives a balanced directed subgraph; the two
nonzero coordinates on an edge give opposite uses of it. See
[Mattiolo et al.](https://arxiv.org/abs/2510.19411).

## What the smaller calculations say

A prescribed internal edge in a cubic factor is **flexible relative to
the cap** if, keeping the labels at the cap vertex fixed, one can vary
its signed root. Ordered cap triangles normalize by a palette
permutation **and, if necessary, global reversal**. If an edge uses at
least one of the two colors missing at the cap, exchanging those two
colors gives flexibility. For an unordered version, this operation
requires exactly one of the two colors to appear. Both factors in a
3-edge sum can be normalized and then glued independently; so wires on
opposite shores can use different roots as soon as one factor has the
required flexibility. A verified cap property within a simple factor
also gives separation of any two distinct edges there: choose an
endpoint of one of the edges not incident to the other, fix that star
and vary the other edge.

For two designated edges in a planar bridgeless cubic factor whose joint
deletion leaves a connected graph, a four-coloring of its plane dual
gives a reference cover. If the color pairs coincide, the dual edges
cannot be parallel (that would give a two-edge cut). Recolor a face
touching exactly one of the edges with the fifth color. More generally
unordered separation is preserved by a 3-edge sum if one capped factor
is planar and the other already has unordered separation for non-cut
pairs: an internal edge on the planar side either has an incident face
off the cap, so may be recolored while preserving the cap, or is dual-
parallel to one cap edge, forcing the same unordered label as that seam.
In the latter case the opposite internal marked edge can be separated
from the corresponding seam edge in its factor. If both pairs were
two-edge cuts, their two pieces hanging only from that seam would join
into an isolated piece after deleting the marked pair, against the
non-cut hypothesis. For a marked seam edge paired with an internal
one, or two internal edges on the same side, the connectivity test
reduces to the corresponding cut test in that capped factor; two
distinct seam edges have distinct unordered labels.

## Pentagon: a genuine unconditional case

**Theorem.** Let G be a simple cyclically 4-edge-connected cubic graph
of girth at least five and C a pentagon. If B=G−V(C) is bipartite, then
G has an O5CDC having C as one of its directed monochromatic cycles.

The five exterior neighbors u0,...,u4 of C, taken in cyclic order,
are distinct: a repeated neighbor creates a triangle or square.
The exterior B is connected, since every component would have at least
three edges to C and there are only five ports (cyclically 4-connected
cubic graphs here are 3-edge-connected). B has no bridge: on its side
with k≤2 ports the shore in G has boundary k+1≤3 and its complement
contains C. It must be acyclic, hence a cubic tree shore of size
(k+1)−2=k−1. But it contains k distinct exterior neighbors, a
contradiction. The difference of the two port counts equals three
times the difference in the side sizes of B, and there are five
ports; the split is therefore 4+1. Name the minority color class R
and take u0∈R, u1,u2,u3,u4∈L.

Complete B to a cubic bipartite H by adding e=u1u0 and a new vertex x
on side R adjacent to u2,u3,u4. We need e and f=xu4 in one perfect
matching. Remove their four endpoints and apply Hall to a set S of
remaining left vertices with neighbor set T in the remaining right
vertices. If |T|<|S|, let W=S∪T∪{u0,x}. All 3|S| edges incident to S
stay in W, so the boundary has at most 3(|T|+2−|S|)≤3 edges. Two of
them are e and f. Removing x and the added wire e gives a proper
nonempty shore in B cut by at most one edge, impossible. Hall
therefore gives the perfect matching containing e and f. Its
complement is bipartite 2-regular, so split it into two matchings.

Assign the matchings the three cyclic roots on three palette colors,
orienting H edges from L to R, the same triple at all L and its negative
at R. Write r for the label of e. The pentagon boundary is then
(r,−r,−r2,−r3,−r), where r2,r3,r are the three distinct roots at x's
neighbors (read toward x). The assignment of the other two matching
colors can be chosen so that the three negative roots in positions
2,3,4 form a directed color triangle in that order. This ensures the
full sequence is a directed closed walk of length five in the palette:
r,−r form a two-step excursion at the starting color of that triangle,
which is the head (positive index) of r. Write this sequence as
e_{a_(i-1)}−e_{a_i}. On interior edge i use
e_{a_i}−e_p for a new common color p. This balances the restored C
and puts the same color on every edge of a directed orientation of C
(with the sign corresponding to its consistent direction).
In fact four colors suffice in this restricted case.

## Another near-bipartite exterior case

Under the same assumptions, suppose B−h is bipartite for one edge h,
the five terminals all belong to one side R, and the endpoints of h
lie on the other side L. Then G is 3-edge-colorable, and hence admits
an O4CDC by the classical equivalence for cubic graphs (e.g. Lemma 3.6
of [Zhang et al.](https://www.math.wvu.edu/~cqzhang/Publication-files/my-paper/Comb-2004-Simutan-color.pdf)).
This argument does not assert that a particular pentagon is a
monochromatic cycle in the resulting O4CDC.

First, if a bridgeless cubic graph has, for a bipartition of its vertices,
exactly two same-side edges, one per class, it has a perfect matching
containing them: the sides have equal size by degree sums. Delete the
endpoints of both edges. A Hall violation on S of one side with
neighbors T in the remaining opposite side would give the shore formed
by S, T and the two deleted opposite endpoints with at most
3(|T|+2−|S|)−2 ≤ 1 boundary edges (subtract the two incidences of the
internal same-side edge). This is impossible in a connected bridgeless
graph. The complement of that matching is an even 2-factor.

For each choice i of a middle port, complete B by a three-vertex path
with its middle vertex on R and both ends on L. Attach u_i to the middle
and attach the two neighboring pairs of remaining cyclic ports at the
two ends. This graph is bridgeless: B is bridgeless and all added path
edges/ports can be bypassed via connected B. It has exactly two bad
edges, h and the new middle port. A matching containing both matches
the path's leaves with one exterior terminal from each pair. Restrict
to the bipartite graph B−endpoints(h) and drop those leaf edges. This
matches all remaining L, all nonterminal R, and exactly two terminals,
neither u_i. Thus for every i there is such an attainable terminal pair
avoiding u_i. The attainable two-element sets are the bases of a rank-2
transversal matroid after contracting the nonterminals: basis exchange
also follows by flipping the symmetric-difference alternating path
between terminals of two such matchings. Among nonloops, bases are
exactly pairs in distinct parallel classes. If no adjacent cyclic pair
were attainable, two distinct parallel classes would require two loops
to separate them in the cyclic list of five terminals. There would
be at most three active terminals, including one parallel class of size
one. Its sole terminal would then occur in every base, contradiction.
So an adjacent pair is attainable. Put the matching in
B−endpoints(h), the edge h, and the three ports complementary to the
adjacent pair into a matching of G. Complete it by the pentagon edge
joining the two vertices of C corresponding to the adjacent pair.
It is now a perfect matching of G. Its complement consists of cycles
in B−h and a cycle using a path in B−h between the two remaining
terminals (of even length because they are both in R), two port
edges, and the four-edge path of C. Thus every cycle is even, giving
a proper 3-edge-coloring. This proves O5CDC for this near-bipartite class,
but does not by itself ensure a prescribed directed color cycle.

A simpler additional one-defect case is when exactly two of the five
ports lie on the side opposite the endpoints of h and those two ports
are nonconsecutive. Place each vertex of C in the class opposite
its exterior neighbor. All port edges cross; C has precisely one
same-side edge, on the side opposite h. The same two-defect Hall
argument gives a 3-edge-coloring.

## Exact limitation: all five path caps can pass but no pentagon lift

Work symbolically at the five ports. A path cap with three vertices
and two adjacent pairs (0,1),(3,4), middle port 2, permits exactly
those balanced boundary tuples for which each paired sum is a nonzero
root. Rotate to obtain five caps. The cyclic boundary
((01,12,23,34,40)), writing ab for e_a−e_b, passes **all five** caps:
each adjacent sum telescopes to a root. It cannot extend across the
pentagon. Since the partial sums are e0−ei, one would need a root
z=e_a−e_b such that z−e0+ei is a root for every i. If a=0, i=b gives
zero. If b=0, any i distinct from a,0 gives a coefficient −2. Otherwise
choose i outside {0,a,b} to get four nonzero coordinates. All cases
fail. This is a counterexample to an argument about arbitrary local
boundary data, not a graph exterior or a counterexample to Archdeacon–
Jaeger. There is also a complete local classification: the five
interior roots form a length-5 closed walk in the rook graph of ordered
pairs of distinct palette colors. Changes either all affect one
coordinate (one closed directed boundary walk avoiding the fixed color),
or split 3+2 (a three-label cycle in one coordinate and a reversal pair
in the other; every intermediate ordered pair must avoid the diagonal).
That follows because each coordinate used must change at least twice.

## Independently checked finite evidence

For the complete published [House of Graphs](https://houseofgraphs.org/meta-directory/snarks) girth-at-least-five snark census at orders
10,18,20,22,24,26,28,30 (31,646 graphs in total):

- **39,259,140 cap-vertex/internal-edge pairs:** each admits a balanced
  assignment with exactly one endpoint color of the marked root in the
  cap's three-color palette. Swapping the two spare colors changes both
  its signed label and its unordered pair. This independently certifies
  both forms of flexibility. It does not prove flexibility at higher
  orders. The solver emits a bank of covers; a separate checker verifies
  balancing and normalizes via intersecting the port pairs.
- **306,339 marked pentagons:** each is a directed single-color cycle
  in an independently checked O5CDC. The checker enumerates pentagons
  by opposite neighbor choices and independently tests directed color
  consistency around each pentagon. This is a finite census, not a proof
  about arbitrary pentagon exteriors.

This concerns precisely the listed catalogues and relies on their
completeness. No independent isomorphism census was generated. See
`replay.sh`, the input hashes and original verification logs.
