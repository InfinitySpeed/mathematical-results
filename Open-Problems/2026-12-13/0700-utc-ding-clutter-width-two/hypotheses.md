# Hypothesis ledger

Four adaptive rounds: small exact census; structural component/selector proofs; fixed-pair lift and independent split replay; scope extension and negative examples. Different labels or individual clutters are tests of a structural hypothesis, not distinct hypotheses.

| ID | Idea | Outcome |
| --- | --- | --- |
| H01 | Positive minimal 3-cover with capacities in {1,2} | Proved using contraction at zero and deletion at capacity three. Used every run. |
| H02 | Restrict capacities two to a minimal vertex cover of the 2-edge graph | Proved by dominance; all tested cover vectors use it. |
| H03 | Drop odd pair cycles at the 2-idealness gate | Proved by complementary half-events; exact graph prefilter used. |
| H04 | Bound a low-only edge by the number of tight components it meets | Proved the lower bound three for arbitrary independent low class, by two minor reductions. |
| H05 | Rescue when high vertices form a transversal | Proved by mixing a half packing and the high transversal in proportions 2:1. |
| H06 | Could a larger edge introduce a new binary quotient constraint? | No, by flipping one or two entire components; 42,858 exact partition checks. |
| H07 | Can two selector colours use a common outside pair in the pair-centred 2/3-uniform subclass? | No, contracting one endpoint gives a triangle; exact finite colour controls. |
| H08 | Can two selector colours meet at an outside vertex when no triple avoids the selectors? | No, examine the third pair of a wedge; literal small colour census agrees. |
| H09 | Are disjoint bipartite selector supports sufficient for full idealness? | Yes, conditional randomized bipartite covers combine without double-use; exact finite controls. |
| H10 | Exact antichain enumeration with arbitrary higher edge size through order six | 4,043,864 labelled width-two families at n=6 and no relevant minimal obstruction. |
| H11 | Does 2-idealness alone force 3-idealness when a pair is present? | Refuted at order six; 720 labelled witnesses in two orbits, all retaining a proper width-three obstruction. |
| H12 | Can deletion and contraction reconstruct the original clutter without guessing surviving edges? | Yes; proved upward-containment equivalence and exact reconstruction. |
| H13 | Can the reconstructed fixed-pair search certify full order seven? | Complete through order seven; both generators agree on 5,445,780 anchored clutters and all aggregate counts. |
| H14 | Can independent split gluing and integral covers audit the larger search? | See final alternate generator and exact dual certificate counts. |
| H15 | Can the same finite search handle order eight with exactly one pair and all other edges triples? | Attempted but incomplete at the rotation cutoff; no conclusion. |
| H16 | Can a pendant pair be essential to any r-obstruction? | No. Augment its neighbour's selection and add the pendant when that neighbour is missing; the pair inequality gives the exact remaining capacity. |
| H17 | Does a mixed selector wedge remain possible with outside-only triples? | Only with its base triple present and uncoloured opposite pair; full 65,536 finite controls. |
| H18 | Can an alternating three-edge attachment path occur in a rank-three unique-pair minimum counterexample? | No; it gives a witnessed proper six-vertex non-3-ideal deletion minor. |
| H19 | Can a base triple made only of red-incident vertices occur in an oriented minimal example of order at least 9? | No; selecting one red neighbour per vertex preserves a non-3-ideal deletion minor on at most eight vertices. |
| H20 | Can split-star copies of known cubic cores yield width-two 2-ideal obstructions without extra edges? | Refuted on all 12 split templates over C5^3, Fano and C8^3. |
| H21 | Extend the single-pair order-eight scan to arbitrary mixed edge sizes. | Untested in this run. |
| H22 | Extend the order-eight scan to an arbitrary number of pair edges. | Untested in this run. |
| H23 | Establish a structural theorem for two independent pair edges. | Untested in this run. |
| H24 | Disallow all width-two examples in rank exactly three. | Untested in this run. |
| H25 | Analyze whether every minimal counterexample has an overlapping all-low triple. | Untested in this run. |
| H26 | Determine whether a high–high pair can occur in a minimal example. | Untested in this run. |
| H27 | Repair split-star non-2-idealness by new two- and three-edges admissible for a fixed positive obstruction. | Exhausted three C5^3 seeds and the Fano two-block seed (5,351 nodes), no completion. C8^3 reached the 12,000-processed-node cap. |
| H28 | Find a 3-minimal example by gluing two b(C5) traces along a separator. | Untested in this run. |
| H29 | Replace exhaustive comparisons by isomorphism-free generation. | Untested in this run. |
| H30 | Provide a machine-checked formalization of the exact census. | Untested in this run. |
| H31 | Prove an all-order selector classification when higher edges can avoid both selectors. | Untested in this run. |
| H32 | Generalize the selector classification to attached four-edges. | Untested in this run. |
| H33 | Classify the signed three-variable cube fibres of 2-ideal clutters. | Untested in this run. |
| H34 | Characterize rainbow low edges under a stronger lexicographic component ordering. | Untested in this run. |
| H35 | Analyze whether transverse fractional packing is preserved under pair-component contraction. | Untested in this run. |
| H36 | Determine whether marked copies of proper triple cores force a smaller width-three minor. | Untested in this run. |
| H37 | Eliminate the possible order-12 width-three b(C7) lifts separately. | Untested in this run. |
| H38 | Eliminate the possible order-12 width-three 9-cycle lifts separately. | Untested in this run. |
| H39 | Eliminate the possible order-12 width-three (10,4,3,2) lifts separately. | Untested in this run. |
| H40 | Find an exact graph-theoretic criterion for 3-ideality of rank-three clutters. | Untested in this run. |
| H41 | Test the class in which each outside vertex appears in at most one attached triple. | Untested in this run. |
| H42 | Classify the minimal signed quotient obstructions with four variables. | Untested in this run. |
| H43 | Determine which cube-ideal component faces always admit one-third marginals. | Untested in this run. |
| H44 | Generalize the all-low component obstruction to normalized r-covers with more than two weights. | Untested in this run. |
| H45 | Translate low-only edges to disjoint transversal constraints after blocker duality. | Untested in this run. |
| H46 | Use trace reconstruction for authenticated cross-check against an external ideal-clutter census. | Untested in this run. |
| H47 | Derive an explicit size-eight certificate from local forbidden minors instead of enumeration. | Untested in this run. |
| H48 | Can all minimal low-edge witnesses be chosen inclusion-minimal under component projection? | Untested in this run. |
| H49 | Does a diameter bound hold on minimal tight components? | Untested in this run. |
| H50 | Find a useful obstruction in the full high–high component graph. | Untested in this run. |
