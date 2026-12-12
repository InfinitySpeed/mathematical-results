# Order 41: reduce to 3-vertex-connected graphs

**Status:** exact reduction, not a proof of order 41. No novelty or priority claim beyond the sources and finite replays reported here.

## At most two degree-two vertices

**Finite lemma.** Every simple graph on 4 through 21 vertices with minimum degree at least two and at most two vertices of degree two contains a cycle of length 4, 8, or 16. The zero-defect case follows from Ducoffe and Dumitru, [Theorem 5.1](https://arxiv.org/html/2609.28594#S5.Thmtheorem1). For one or two defects, the finite replay here checks all 36 (order, defect count) combinations. For the connected instances used below, the first route fixes the degree-two vertices as a single colour cell, uses sequential degree counters and excludes 4-, 8-, and 16-cycles directly. All 36 completed with zero survivors.

The second route uses no auxiliary variables in the degree encoding: for degree at least d, every set of all incident edges except any d-1 of them must contain a present edge; at most two is encoded by forbidding every positive triple. It explicitly forbids all 4-cycles, runs the native search only up to length 8, does not impose connectivity, and tests each residual graph using a separate exact simple-cycle search. The 27 survivors (1 at order 19, 7 at 20, and 19 at 21) all have two defects and an explicit 16-cycle. The two routes share the native symmetry engine; these are cross-checked exact enumerations, not standalone LRAT certificates. For background and related results, see Olsen's [one-defect block enumeration](https://github.com/mcolsen/erdos-gyarfas/blob/main/notes/block-program.md) and Fang's [subcubic two-defect enumeration](https://hexagonmath.org/2612.01080v1). The two-defect calculation here permits all other degrees to exceed three.

## Structural deduction

**Corollary.** If an order-41 counterexample exists, every such graph is 3-vertex-connected. More generally, under the finite lemma no *connected* minimum-degree-three power-free graph on at most 41 vertices has a separating set of at most two vertices.

Proof. Given a cut set S with 1 or 2 vertices, choose a smallest component A of G-S. Then |A| is at most floor((41-|S|)/2). Let S' be the vertices of S with a neighbour in A; H = G[A union S'] is connected, has at most 21 vertices, and every vertex in A retains its full degree, at least three. In particular |H| >= 4, and at most two vertices of H have degree below three.

Successively delete leaves. Deleting a leaf cannot increase the number of vertices of degree below three: the leaf is lost and only its neighbour can newly enter that set. A connected tree with at most two such vertices is impossible on four or more vertices: it must have exactly two leaves and hence be a path, which has no vertex of degree three. Therefore the deletion process leaves a nonempty connected 2-core. It cannot be a triangle, since that has three vertices of degree two. The core has order 4 through 21 and at most two degree-two vertices, so it contains a forbidden cycle by the finite lemma. A disconnected order-41 graph of minimum degree three already contains a minimum-degree-three component of order at most 40, to which the published bound applies. QED.

## A case-free contraction test

In a hypothetical order-41 counterexample, each vertex v must lie on a cycle of length 6, 10, 18, or 34 having exactly two of v's neighbours on that cycle. To see this, contract the closed neighbourhood of v to one vertex q and simplify. There is no 4-cycle in the original graph, so any outside vertex has at most one neighbour in the contracted set, preserving its degree. Also the neighbours of v induce a matching, so each has an outside neighbour, and these outside neighbours are distinct across different neighbours of v. Thus q has degree at least deg(v) >= 3. The quotient has 41-deg(v) <= 38 vertices, and the published bound gives a cycle of length 4, 8, 16, or 32. It must use q. The two edges at q cannot lift to the same original neighbour of v: that would give a forbidden cycle of the same length in G. Via the two different neighbours and v, the cycle lifts with exactly two extra edges. No other vertex on the lift is a neighbour of v. If deg(v) >= 10 the quotient has at most 31 vertices, so length 34 is also unavailable as a lift.

Consequently, a proof that every remaining candidate has **some** vertex failing this rooted cycle condition would close order 41 without separately proving the high-degree profiles. The condition itself is necessary, not a contradiction.

## Reproduction

The scripts expect the pinned EG/SMS stack (set EG_ROOT), as in the [adjacent baseline archive](../fixed-auxiliary/README.md). Run `python two_ports.py 1 4 21`, `python two_ports.py 2 4 21`, and `python independent.py 4 21`. Archived totals and all 27 surviving edge lists with their explicit 16-cycles can be checked separately. `global41.py` is a single unrestricted-by-profile search driver with marked maximum-degree vertex, a freely selected set of four of its neighbours, explicit C4 clauses, and the pre-existing proper-3-core cut. It does not encode the new separator or rooted-cycle constraints and is not an exhaustion receipt.
