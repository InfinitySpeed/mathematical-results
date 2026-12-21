# Four iterations

| ID | Adaptation and test | Result |
|---|---|---|
| 01 | Replace independent vertices in a dominating set by clique neighbors. Literal graph enumeration checks exact oracle. | Proved equality. |
| 02 | Given 01, compare packing with disjoint hyperedges under graph distance. | Proved equality; clique vertices only occur in singleton packings. |
| 03 | Given 01–02, express maximum graph degree in terms of incidence. | Proved equality. |
| 04 | Allow repeated neighborhoods (repeat on 480 seeded families). | Equalities unchanged when repetitions counted for degree. |
| 05 | Given incidence expression, exhaust greedy selection of disjoint small edges analytically. | Every remaining edge has size at least r. |
| 06 | After 05, count large remaining edges by incident pairs. | At most kf/r. |
| 07 | After 06, apply independent sampling plus deterministic repair. | Extra cost at most L/r. |
| 08 | Combine approximate stages by reserving one matching slot for any nonempty remainder. | Improves the ratio bound to ceil(sqrt(L)). |
| 09 | Check a deterministic majority family at 11 sizes instead of assuming large uniformity alone is sufficient. | Exact cover k-r+1; this family does not give the needed low-degree scaling. |
| 10 | Start random family with m=k and demand no disjoint pair. | Mathematically gives the order but a weaker coefficient than final. |
| 11 | Grow m to k^(3/2)/log² k, control maximum loads. | Simultaneous o(k) maximum load via a binomial tail. |
| 12 | Given 11, demand zero disjoint pairs by the first moment. | Suffices at r² around 3k log k, not the desired improvement. |
| 13 | Replace 12 by deletion of one endpoint of every disjoint pair. | Proved intersection and stable avoidance whenever misses exceed pair count; literal checks on four seeded cases. |
| 14 | Set r² around (5/2)k log k and compare all missed-edge counts to total deletions. | Exponents separate by a positive constant for any fixed epsilon. |
| 15 | Given 11–14, use k=floor((1-eta)D) to hit all degree caps. | Proves liminf, not merely a subsequence bound. |
| 16 | Check the diameter-two property of all lower witnesses. | Follows from intersecting incidence and gamma>1. |

Rounds: 01–04 exact reduction; 05–08 upper proof; 09–12 lower-family choice; 13–16 deletion refinement and degree caps.

Not tested (34; distinct proposed follow-up structures, no result claimed):

17 exact leading constant; 18 second-order lower term; 19 second-order upper term; 20 deterministic construction; 21 balanced load; 22 regular incidence; 23 nonuniform edge distributions; 24 preferential pair repair; 25 deletion by minimum vertex cover of the disjointness graph; 26 hyperedge resampling; 27 greedy conditional expectation; 28 explicit finite degree guarantee; 29 exact D=5; 30 exact D=6; 31 uniform linear families; 32 bounded pair intersections; 33 triple-wise intersection; 34 fractional matching; 35 fractional domination; 36 integral/fractional gap; 37 weighted transversal; 38 weighted matching; 39 cost-constrained alteration; 40 twin elimination; 41 structural stability near the upper constant; 42 cographs; 43 chordal graphs; 44 co-bipartite graphs; 45 all induced-P5-free graphs; 46 induced-P6-free graphs; 47 diameter-three extremizers; 48 minimum-degree parameter; 49 order parameter at bounded maximum degree; 50 connected dominating sets.
