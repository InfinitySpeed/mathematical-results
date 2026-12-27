# Hypothesis ledger

Four adaptive rounds, 14 resolved structural tests, 36 deferred. Finite validation counts supplement but do not inflate these totals.

- H1: Star/triangle clique dichotomy: proved directly.
- H2: Layerwise edge conflicts: excluded by vertex disjointness in L(G).
- H3: One global forward order covers every minimum triangle corner: proved and checked.
- H4: Reverse order covers every maximum corner simultaneously: proved and checked.
- H5: One per-layer midpoint covers all other triangle corners: proved and checked.
- H6: An absolute bound smaller than two on all graphs: refuted by K3.
- H7: Connected two-layer triangles sharing one edge across layers: impossible by missing wedge.
- H8: Same triangle in both layers in a connected nontriangle: impossible by external incidence.
- H9: Every two-layer triangle has a repeated star wedge: proved from external incidence.
- H10: Chromatic number at most 12 suffices for connected +1: proved using Theorem 14 of the baseline paper.
- H11: Three-layer bad triangles can be joined by an edge: impossible by two overlapping layer pairs.
- H12: A controlled single-edge reversal plus restoration can repair a bad triangle: proved and checked on 1,778 bad triangles.
- H13: Frozen-star center allocation always handles a bad triangle with one extra orientation: refuted by q=3,m=1.
- H14: With all critical triangles q=2, fixed-allocation feasibility is 2-SAT: proved by distributing two conjunctions.

## Deferred
- H15: connected e=3 with overlapping triangles. Untested.
- H16: linear but not vertex-disjoint triangles. Untested.
- H17: triangles sharing a common vertex. Untested.
- H18: triangles sharing a common edge. Untested.
- H19: all triangle blocks concentrated in one layer at k>=4. Untested.
- H20: two triangle-bearing layers at k>=4. Untested.
- H21: three layers with nontrivial triangle-block intersection graph. Untested.
- H22: forest triangle-block intersection graph. Untested.
- H23: bipartite triangle-block intersection graph. Untested.
- H24: planar triangle-block intersection graph. Untested.
- H25: single bad triangle with neighboring nonbad triangles. Untested.
- H26: two bad triangles sharing a vertex at k>=4. Untested.
- H27: max-degree-five host. Untested.
- H28: chordal host. Untested.
- H29: clique-sum decomposition. Untested.
- H30: edge-sum decomposition. Untested.
- H31: complete graphs of chromatic number at least thirteen. Untested.
- H32: complete multipartite host. Untested.
- H33: circulant host near chi threshold. Untested.
- H34: split graph host near chi threshold. Untested.
- H35: random dense graph with small equivalence cover. Untested.
- H36: minimal local obstruction to repacking. Untested.
- H37: dual SAT certificate for +1 failure. Untested.
- H38: fractional relaxation sharp gap. Untested.
- H39: list-oriented covering. Untested.
- H40: acyclic constraints on the ordinary-layer orientations. Untested.
- H41: acyclic constraints on all orientations. Untested.
- H42: weighted wedge coverage. Untested.
- H43: directed host variant. Untested.
- H44: multigraph host variant. Untested.
- H45: hypergraph line graph analogue. Untested.
- H46: clique graph analogue. Untested.
- H47: fixed-allocation complexity with q=3. Untested.
- H48: minimum number of star edits. Untested.
- H49: global choice of total order for one extra orientation. Untested.
- H50: no connected additive-two example beyond K3. Untested.
