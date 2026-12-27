# Hypothesis ledger

Four adaptive rounds: 13 resolved structural questions; 37 explicitly deferred. Structural question counts and oracle instance counts are separate.

- H1 [I] Distance-two demands with both hubs available. Proved/replayed: retain a same-hub choice; diagonal relation, two implications.
- H2 [I] Star-only leaf or missing incidence. Proved/replayed: fix missing incidence bits; no undefined infinite comparison.
- H3 [I] Same-hub requests alone always suffice. Refuted: demand A–B on K2,2 requires a crossing; opposite-shore single-hub leaves also force it.
- H4 [I] A direct edge between hubs can be ignored. Refuted: requesting endpoints of a uniquely shortest direct hub edge forces it.
- H5 [II] Fix one shortest hub witness rather than all. Proved/replayed: at least one simple shortest path, with at most two edges.
- H6 [II] A shortest demand can cross without any shortest hub path. Refuted by shortest-subpath argument.
- H7 [II] A hub witness through a demanded endpoint breaks the construction. Refuted by walk erasure; finite legal walk of original distance.
- H8 [III] Finite weighted relations can require an opposite-only relation with both projections full. Refuted by sum of both diagonals; independently 28125 selected-state checks.
- H9 [III] Nonnegative lengths rather than strictly positive suffice. Proved: sum argument includes equality; walk erasure still works.
- H10 [III] Weighted projections with one eligible hub at one endpoint need a higher-order constraint. Refuted: relation with singleton projection is a Cartesian product.
- H11 [III] Arbitrary independent nonnegative edge costs can be optimized in a closure computation. Proved and cut witnesses compared against complete enumeration.
- H12 [IV] Cycles with arbitrary weights need global subset enumeration. Refuted: tied-side signatures give a single class; 500 complete comparisons.
- H13 [IV] Different demand walks create cost coupling across articulation points. Refuted: exact chain projection and additive optimum; 180 complete mixed-block comparisons.

## Not tested this pass

- H14: single maxflow for all hub-witness branches. Untested.
- H15: near-linear algorithm in the unit-cost two-hub model. Untested.
- H16: exact count of optimal preservers. Untested.
- H17: lexicographic optimality with an extra secondary objective. Untested.
- H18: flow dynamic updates for adding a demand. Untested.
- H19: flow dynamic updates for deleting a demand. Untested.
- H20: flow dynamic updates for changing a cost. Untested.
- H21: distance tolerance additive one. Untested.
- H22: distance tolerance additive two. Untested.
- H23: multiplicative stretch near one. Untested.
- H24: directed two-hub acyclic lengths. Untested.
- H25: directed two-hub symmetric lengths. Untested.
- H26: directed incidence asymmetry. Untested.
- H27: negative edge costs. Untested.
- H28: signed lengths with no negative cycle. Untested.
- H29: connected output required. Untested.
- H30: survivability of one deleted edge. Untested.
- H31: survivability of one deleted nonhub vertex. Untested.
- H32: two independently retained geodesics per demand. Untested.
- H33: edge-disjoint geodesic multiplicity. Untested.
- H34: three hubs on complete bipartite unit-cost hosts. Untested.
- H35: three hubs with a demand-matching restriction. Untested.
- H36: three hubs with forest demand graph. Untested.
- H37: three hubs with bounded demand bandwidth. Untested.
- H38: three hubs with planar demand graph. Untested.
- H39: subdivided three-hub graph with all endpoints original. Untested.
- H40: subdivided two-hub graph with interior demands. Untested.
- H41: weighted theta blocks with arbitrary endpoints. Untested.
- H42: transferring between adjacent two-hub blocks on a two-separator. Untested.
- H43: kernel by number of demanded vertices. Untested.
- H44: two-hub on-line incremental costs. Untested.
- H45: cover-three approximation lower bound. Untested.
- H46: sharp polynomial approximation on cover three. Untested.
- H47: weighted-edge-cost generalized grid instances. Untested.
- H48: exact optimum on weighted outerplanar graphs. Untested.
- H49: polynomial bounded block excess without a small cover. Untested.
- H50: implications for the general extremal size conjecture. Untested.
