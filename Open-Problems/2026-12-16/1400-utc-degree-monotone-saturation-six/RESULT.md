# A stronger lower bound for degree-monotone path saturation at threshold six

**Theorem.** For every \(n>6\),
\[
 \sigma_6(n)\ge n+\left\lceil\frac{38n-178}{148}\right\rceil .
\]
In particular the lower leading coefficient improves from \(5/4\) to \(93/74=1.256756\ldots\). Take the maximum with Davoodi's existing bound for small orders. This is a lower bound, not an exact value; the leading upper coefficient remains \(8/5\). For \(n=1000\) the lower bound is 1256 rather than 1250. This theorem uses a finite exhaustive table with two replay modes, and an argument valid at all orders.

## Definitions and charging identities

Let \(G\) be 6-saturated on \(n>6\) vertices. Write \(s=e(G)-n\), let \(H\) be induced by the vertices of degree at least three, and put \(b=|V(H)|\), \(T=\sum_{v\in H}(d_G(v)-3)\). Let \(\ell\) count leaves. By [Davoodi, Lemma 2.2](https://arxiv.org/html/2612.23384v1#S2), there are no isolates, \(\ell\le1\), leaves attach only to a vertex of degree at least four, and degree-two components have at most two vertices and exactly two incidences with \(H\). Thus
\[
 b=2s+\ell-T,\qquad
 n\le 4b+T-2e(H)\le 2b+T+2c,
\]
where \(c\) counts the tree components of \(H\). For the first inequality, the number of degree-two vertices is bounded by the incidence count \(3b+T-2e(H)-\ell\). Define \(Q=T-2c\). The displayed inequalities imply \(n\le4s+2-Q\).

A local maximum has no neighbor of larger degree in \(G\). Call it deficient when it ends no increasing path of order six. By [Davoodi, Lemma 2.1](https://arxiv.org/html/2612.23384v1#S2), deficient local maxima form a clique: when inserting an edge between nonadjacent local maxima, a new increasing path has to use that edge last, and its prefix before that edge is increasing in \(G\) and avoids the other endpoint. At most one component of \(H\) contains a deficient local maximum; call such a component exceptional, if it exists. In a component of \(H\) without deficient local maxima, call the component clean.

## Finite lemma for the degree-three pieces

Let \(C\) be a component induced by the vertices of degree exactly three in \(G\), and assume it contains no deficient local maximum. Let \(t_i\) count neighbors of its vertex \(i\) of degree at least four, and \(t=\sum t_i\). Then \(t\ge1\), \(|V(C)|\le2t\), and if \(C\) is a tree then \(3|V(C)|\le4t\).

Here is the complete finite test. The graph \(C\) is connected and subcubic, and contains no seven-vertex path, since every path in it has constant degrees in \(G\). Its order is at most 14: a spanning tree also has maximum degree three and diameter at most five, so its center is either a vertex of radius at most two or an edge with at most two levels on each side.

For every such \(C\), choose integers \(0\le t_i\le3-d_C(i)\). If \(i\) is a cut vertex of \(C\), require \(t_i\ge1\). Otherwise a monotone path ending at a cut vertex with \(t_i=0\) reaches it through only one component of \(C-i\), and can be extended along an unused neighbor in another; such an \(i\) is a deficient local maximum. To see the one-component assertion, once an increasing path first enters vertices of degree three it cannot return to degree two, and it cannot encounter a degree-at-least-four vertex before ending at degree three.

If \(3-d_C(i)-t_i>0\), \(i\) has at least one degree-two neighbor, and the number of degree-two vertices available as a prefix is between one and two. Otherwise both bounds are zero. With these lower and upper prefix labels, keep precisely the following **relaxed** necessary tests:

1. Counting the lower prefix, no path to a boundary vertex (\(t_i>0\)) has order six, since a higher neighbor could be appended. No path to any other vertex has order seven.
2. Counting the upper prefix, every vertex with \(t_i=0\) must admit an ending path of order at least six, since it is a nondeficient local maximum.
3. For each nonedge between two vertices with zero boundary count, at least one must admit such a path avoiding the other, by the local-maximum insertion lemma.

Prefix counts are included in path orders. Repeating the last two tests with optimistic upper labels can only admit extra cases; the survivors need not be realizable saturated graphs. The complete census and its independent path replay are in [replay.js](replay.js). They agree on all 99 graph types and all 258 label profiles, with 72, 38, and 25 survivors after the three filters. None of the survivors has \(t=0\). The survivor minima, recorded as (order, edges, minimum \(t\)), are:
\[
 (1,0,1),(2,1,2),(3,2,3),(3,3,3),
 (4,3,3),(4,4,2),(5,4,7),(5,5,5).
\]
These imply the finite lemma. If \(C\) does contain a deficient local maximum, there is at most one such \(C\) in all of \(H\), because distinct degree-three pieces have no edge between them. The 14-vertex bound still applies to that piece.

## Clean trees need three units of excess

Write \(T_i\) for the part of \(T\) in a component \(H_i\). In a clean tree of \(H\), every internal degree-three vertex must neighbor a special vertex (one of degree at least four), or that internal vertex is a deficient local maximum by the cut argument. The finite lemma excludes \(T_i=0\). With one special vertex, all cubic internal vertices are adjacent to it, so any path ending there has at most three high vertices, and at most two low predecessors. Therefore a clean tree with \(T_i\le2\) must have two special vertices, both of degree four.

The unique path between the two specials has length at most three: each internal cubic vertex on it must touch one of the specials, and any extra such adjacency would form a cycle. Every off-path cubic piece attached to a special is a star with at most two leaves: only the attachment vertex can be internal (otherwise a second attachment to a special would create a cycle or put that piece on the connecting path). If it has a leaf, that leaf is a local maximum of degree three, and paths ending there have at most three high vertices and two low predecessors. Therefore such an off-path piece is just one vertex. Similarly every off-path branch attached to an internal cubic vertex of the connecting path consists of a single leaf, because any further internal vertex would not touch a special.

If the specials are adjacent, at most three high vertices can occur before and including either special; if their distance is two, the internal cubic vertex can have at most one extra leaf, again allowing only three high vertices before and including the target special. A path cannot traverse a special then step down to degree three. If their distance is three, write the connecting path as \(z,a,b,w\), with \(a,b\) cubic. Nondeficiency of both specials forces a cubic leaf at each of \(a,b\), to permit four high vertices on a path ending at the opposite special. Those two leaves are nonadjacent local maxima. Any increasing path to either leaf avoiding the other contains at most three high vertices and two low predecessors, since a path ending cubic cannot pass through a special vertex. Their insertion therefore violates saturation. This excludes every clean tree with \(T_i\le2\).

## From the finite lemma to the all-order bound

In a component \(H_i\), write \(b_i=|V(H_i)|\) and \(p_i\) for its number of specials. Then \(p_i\le T_i\), and the sum of their degrees in \(G\) is \(3p_i+T_i\). Thus the finite lemma gives \(b_i\le p_i+2(3p_i+T_i)\le9T_i\) for a clean component. In the exceptional component, at most one degree-three piece needs its separate 14-vertex allowance: \(b_i\le9T_i+14\).

For a clean tree \(H_i\), all the cubic pieces are trees. For such a piece with \(t\ge1\), the bound \(3|C|\le4t\) implies \(|C|\le1+\frac32(t-1)\) (check \(t=1,2,3\) integrally; the inequality follows directly for \(t\ge3\)). Contract each cubic piece, leaving \(p_i\) specials, \(k\) contracted vertices and \(f\) special-special edges. The contracted graph is a tree. The sum of the boundary counts of the pieces is \(p_i+k-1-f\). The incidences consumed at specials are \(p_i+k-1+f\le3p_i+T_i\), so \(k\le2p_i+T_i+1-f\). Hence
\[
 b_i\le p_i+k+\tfrac32(p_i-1-f)\le \tfrac92p_i+T_i-\tfrac12\le\tfrac{11T_i-1}{2}.
\]
It follows that \(2b_i+T_i+2\le12T_i+1\le37(T_i-2)\), since \(T_i\ge3\). A clean non-tree instead costs at most \(2b_i+T_i\le19T_i\le37T_i\). In an exceptional tree the cost is at most \(19T_i+30\le37(T_i-2)+104\); in an exceptional non-tree it is at most \(19T_i+28\le37T_i+104\). Add the component inequalities to obtain \(n\le37Q+104\). Together with \(n\le4s+2-Q\) this gives \(s\ge(38n-178)/148\). The ceiling follows from integrality.

## Checks and scope

Run node replay.js. Generator A grows by leaves and by internal edges; any target graph can first grow a spanning tree, then add its remaining edges. Generator B adds each new vertex with any nonempty neighbor subset of size at most three, using a connected vertex order. Both use the same exact individualization/refinement routine. They visit 1,346 and 2,763 candidate extensions respectively, recovering the same types. The first path test is a recursive ending-path maximum; the second explicitly stores every simple path by vertex mask and initial/final endpoints and tests its length by counting bits. No upper construction improvement or q>6 estimate is asserted.

See [the literature gate](STATE-OF-THE-ART.md) for what was already public.
