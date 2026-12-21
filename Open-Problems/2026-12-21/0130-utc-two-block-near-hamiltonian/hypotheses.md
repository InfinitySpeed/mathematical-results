# Hypothesis and iteration ledger

Four adaptive rounds: 1–10 baseline and palette, 11–14 l=1 extension, 15–22 small-order closure, 23–25 sharp circular threshold. 25 entries assessed, including literature gates, deductions and experiments; 25 deferred. No deferred entry counted as tested.

| # | Idea | Status | Outcome |
|--:|---|---|---|
| 1 | Read original and updated statements separately | source | The full range has exception (4,1); target only s>=6. |
| 2 | Check min of quadratic and linear public bounds | exact | Both formulas retained; e.g. (4,2) prior upper 70. |
| 3 | Attempt to use s-1 for full graph directly | not proved | Available theorem requires a spanning directed cycle. |
| 4 | Replace the far palette by Hamiltonian exact bound | proved | Valid for each constituent cycle. |
| 5 | Apply the long-edge inequality on induced subsets | proved | Density is hereditary. |
| 6 | Add the short-edge degree cap | proved | At most 2(l-1) short neighbours per vertex. |
| 7 | Propagate far colours through the constituent-cycle tree | proved | At most one previously coloured contact. |
| 8 | Check two older neighbours still suffice | proved | v3 ear-attachment argument unchanged. |
| 9 | Remove label colours in the l=2 case | source | Already explicit in v3 prose, credited separately. |
| 10 | Optimize the simple Hall integer template | exact | No reduction of the original 133 via its unchanged witness caps. |
| 11 | Transfer contractions from l=2 to l=1 | proved | Forbidden C(k,1) implies forbidden C(k,2). |
| 12 | Run circular two-forest proof at threshold l=1 | proved | Both forest proofs survive with alpha=1 or beta=1. |
| 13 | Check forest split on circular admissible chords | checked | 2100 banks and 141349 included long edges; no cyclic forest. |
| 14 | Use the sharp Hamiltonian theorem again at l=1 | proved | At most k colours on every constituent. |
| 15 | Search for a counterexample to clique sufficiency | proved | Only exceptional tournament (4,2) needs strong connectivity. |
| 16 | Classify the six-vertex exception by SCC sizes | certified | 32768 tournaments, 80 failures all SCC (3,3). |
| 17 | Lift exceptional clique through an exterior return path | proved | Induced subgraph on spanning directed cycle contains the clique. |
| 18 | Reduce order m<=s+2 using vertex criticality | proved | Complement maximum degree <=2; false-twin triangles impossible. |
| 19 | Classify complement paths and cycles by vertex-deletable maximum matchings | proved | Isolates and a possible single C5. |
| 20 | Compute dihedral rim representatives | certified | All 32 orientations covered by 4 representatives. |
| 21 | Test join orientations with literal paths | certified | 262144 representative orientations times three parameters; no failures. |
| 22 | Recheck join orientations with subset DP | certified | Same full panel with a different arc ordering and orbit generator. |
| 23 | Force non-crossing for l=1 via four gaps | proved | Any crossing implies n<=3k-6. |
| 24 | Find matching crossing extremizer at 3k-6 | proved | Explicit four gaps; nonouterplanar subdivision. |
| 25 | Verify literal crossing extremizers and gap maximum | checked | 21 graph controls, 488285 gap cases. |
| 26 | Close the conjecture for all strong digraphs. | not tested | Deferred; no claim. |
| 27 | Solve orientations of the five-cycle join for s>=7. | not tested | Deferred; no claim. |
| 28 | Compile a fully formal finite certificate in Lean. | not tested | Deferred; no claim. |
| 29 | Determine global exact bound at (4,2). | not tested | Deferred; no claim. |
| 30 | Determine global exact bound at (3,3). | not tested | Deferred; no claim. |
| 31 | Determine global exact bound at (5,1). | not tested | Deferred; no claim. |
| 32 | Lower the marked palette coefficient uniformly. | not tested | Deferred; no claim. |
| 33 | Merge marked and far colours safely. | not tested | Deferred; no claim. |
| 34 | Compute the exact far palette at l=2. | not tested | Deferred; no claim. |
| 35 | Lower the all-order gap at large l. | not tested | Deferred; no claim. |
| 36 | Improve the edge count for circular long-edge graphs. | not tested | Deferred; no claim. |
| 37 | Find all extremizers for the outerplanarity threshold. | not tested | Deferred; no claim. |
| 38 | Classify two-block-free strong digraphs near minimum degree. | not tested | Deferred; no claim. |
| 39 | Extend to list colouring in the same bound. | not tested | Deferred; no claim. |
| 40 | Determine whether independent far sets allow two fewer reserved colours. | not tested | Deferred; no claim. |
| 41 | Use multi-source ear fronts for fewer label colours. | not tested | Deferred; no claim. |
| 42 | Lower the cycle contraction cutoff without losing switch restrictions. | not tested | Deferred; no claim. |
| 43 | Extend the vertex-critical reduction from surplus two to surplus three. | not tested | Deferred; no claim. |
| 44 | Compare independent-set transversals through all SCCs. | not tested | Deferred; no claim. |
| 45 | Prove direct sharp bounds for semicomplete multipartite digraphs. | not tested | Deferred; no claim. |
| 46 | Optimize weighted potentials with non-uniform mark separation. | not tested | Deferred; no claim. |
| 47 | Resolve the l=1 outerplanarity threshold with prescribed chords. | not tested | Deferred; no claim. |
| 48 | Find the optimal chromatic bound for short constituent cycles. | not tested | Deferred; no claim. |
| 49 | Design a global constructive colouring with fewer palettes. | not tested | Deferred; no claim. |
| 50 | Check minimality of the eight-vertex finite join certificate size. | not tested | Deferred; no claim. |
