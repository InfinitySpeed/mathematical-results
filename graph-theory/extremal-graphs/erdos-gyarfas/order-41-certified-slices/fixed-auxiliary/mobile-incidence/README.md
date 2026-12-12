# A shared incidence reduction without branching on high degrees

Fix an auxiliary doubling graph M, the number h of high vertices,
and the sum B of their degrees. Let L1 be the cubic vertices with
one high neighbor. Put m=|E(M)| and, for each high vertex v, define

    q(v) = max(0, 4 - deg_M(v)),
    e = B - 2m - sum_v q(v)
      = B - 4h - sum_v max(0, deg_M(v)-4).

The first equality uses |L1|=B-2m. Every high vertex v must receive
at least q(v) neighbors from L1. If e<0, the type is impossible.
Otherwise, relabel the L1 vertices so that a fixed block of q(v)
vertices attaches to each v, leaving exactly e mobile L1 vertices.
Each mobile vertex still attaches to exactly one high vertex.
This covers every allowed degree profile without separate choices
for the high-degree vertices; the low/low edges are not fixed.

For h=10 and B=41, the previous pointed cases have e=0 and the
remaining cases (maximum auxiliary degree at most four) have e=1.
The unique mobile vertex attaches to the unique degree-five vertex.
Thus an obligatory degree-four witness in a P2 or P3 cut can be
enforced directly against the mobile incidence literal. In particular
the mobile vertex cannot be the middle of an isolated low P3 with
two L2 ends: if they share a high neighbor there is a C4, and if
not, the middle's only possible shared witness has degree five
and cannot drop below degree three on removing this component.

The executable prototype combines these constraints with actual
eager cycle clauses from the fixed incidences. The ordinary exact
cycle/proper-core solver also inspects the dynamic incidence.
The attached pilot contains six successful native cases at m=10
and six at m=11, all disjoint from the preceding pointed frontier.
These are native zero receipts, not an unrestricted-order proof.
On this pilot the total verified counts are 277/859 and 495/1,053.

Unpack the parents' source and auxiliary catalogues, then unpack
mobile-pilot.tar.xz into the same scratch workspace. Invoke
`python3 trials/audit-mobile-h10-2147.py` to regenerate the inputs,
check their hashes, and check the recorded zero-result receipts.
