# Four adaptive iterations; 16 investigated, 34 not tested

| ID | Stage | Hypothesis | Result |
|---|---:|---|---|
| H1 | 1 | The old k+1 conjecture may already fail at k=6 | Proved with K2 joined to five independent vertices; smallest order seven. |
| H2 | 1 | The first failure only works through vacuity | Refuted by the eight-vertex split graph with six independent vertices and seven colours. |
| H3 | 1 | The complete-split value is controlled by one alternating distance and one independent-side palette | Proved for all parameters; checked 40,816 exact small colour partitions. |
| H4 | 1 | One dominating vertex improves the published worst diameter-two cap | Refuted; split constructions reach the same cap at all sufficiently large orders. |
| H5 | 1 | The number t of universal vertices yields a new exact order-by-order cap | Proved by first using universal representatives, then a matching split witness. |
| H6 | 2 | An extremal transversal can switch its critical orientation after one representative change | Ruled out by connected versus disconnected overlap after deleting the changed representative. |
| H7 | 2 | The large palette can change while its orientation stays fixed | Ruled out by the unique connected component of size at least k−2 in the overlap. |
| H8 | 2 | For connected G the globally disconnected orientation can be G itself | Impossible because every cross-palette pair would be nonadjacent in G. |
| H9 | 2 | For odd k the defect colour-pairs are pairwise intersecting | Proved by lifting any two disjoint defect pairs to one transversal. |
| H10 | 2 | Pairwise intersection alone suffices for odd k | Refuted: edges touching the same actual vertex from two other colours coexist; exact condition added. |
| H11 | 3 | The even case reduces to connected components and Stirling numbers | Proved; 240 brute colour-count controls, 41 positive. |
| H12 | 3 | The minimal k=6 seven-vertex universal example is unique | Proved by classification and 32,768 exhaustive apex-fixed controls. |
| H13 | 4 | Complement connectivity forces a strict improvement of the generic cap | Proved by the critical case classification. |
| H14 | 4 | That improvement is sharp at all n≥R−1 | Proved via two anchors with the same colour, checked in 45 finite hosts. |
| H15 | 4 | Small co-connected boundary n=R−2 has a nontraceable pair for k=6 or 7 | Refuted by two exhaustive path verifiers on 4,860 and 445,560 eligible graphs. |
| H16 | 4 | For all k≥8 and n≤R−3 the co-connected class can attain n+1 | Proved by three nonempty anchor groups when n≥k, and trivial otherwise whenever the class exists. |

## Not tested or unresolved

- H17: Co-connected order n=R−2 for k≥8.
- H18: Closed formula for labelled odd-k extremal partitions.
- H19: Graph-only recognition of odd-k critical palettes.
- H20: Polynomial-time odd-k recognition.
- H21: Hardness of odd-k colour-partition counting.
- H22: Classification at r=R−2 for general diameter two.
- H23: Quantitative stability under almost-critical representatives.
- H24: Count of near-critical transversals.
- H25: Minimum edits from critical to general diameter two.
- H26: Planar diameter-two subclasses.
- H27: Outerplanar subclasses for k≥4.
- H28: Bounded clique number at fixed universal count.
- H29: Bounded independence number at fixed universal count.
- H30: Minimum degree on both edges and nonedges.
- H31: Vertex-transitive diameter-two graphs.
- H32: Connected strong product host.
- H33: Cartesian product k≥4.
- H34: Diameter three with one universal vertex impossible by definition; analogous radius two.
- H35: Characterize sufficient radius-two covers.
- H36: Diameter bound with constrained side colours.
- H37: Rainbow cycles at fixed distance instead of paths.
- H38: Rainbow induced paths instead of AP paths.
- H39: Monochromatic paths with prescribed endpoints.
- H40: Rainbow paths in weighted diameter-two metrics.
- H41: Robustness under deletion of one universal vertex.
- H42: Exact enumeration for all graphs of order 8 at n=R−2 parameters.
- H43: Classification of all near-extremal graph orders.
- H44: Continuous graphon limits of extremal palettes.
- H45: Stability with random vertex recolouring.
- H46: Fixed t and number of high-degree near-universal vertices.
- H47: Sparse distance-two graphs in the complement.
- H48: Logical first-order characterization uniform in k.
- H49: Formal proof in Lean.
- H50: Independent detailed bibliographic priority review for the co-connected refinement.
