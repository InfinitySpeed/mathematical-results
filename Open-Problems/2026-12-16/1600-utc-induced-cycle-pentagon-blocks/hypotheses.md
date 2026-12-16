# Research ledger

4 adaptive iterations, 17 tested hypotheses, 33 not tested to a verdict. Two different exact algorithms independently replay every table value; this is one test of a mathematical claim, not two.

## Iteration 1: purely local pentagon triples
1. Forbid all three ports and keep at least 8 of 15 vertices: false, some tables give 6.
2. Allow any one port and guarantee 8: verified, minimum 8 in each column.
3. Allow any one port and guarantee 9: false, minimum is 8.
4. Every chart has at least one one-port allowance reaching 9: false, sixteen charts have all three optima at 8.
5. The local number of red ports must be even: proved by the parity of the sum of internal degrees, confirmed by every table.
6. Every prescribed two-red-port pattern with the remaining port forbidden is feasible for every pentagon chart: verified, minimum 7.

## Iteration 2: from chart optima to all-order guarantees
7. Choose one port per cell with no conflict and attain size 8 per pentagon cell: proved by Hall (each cubic quotient vertex has at least two distinct incident matching choices, counting a loop once; any set has at least its size in incident edges, since each vertex has ≥2 choices and a chosen edge is counted at most twice).
8. The sum of the three exact pentagon pair-only maxima is at least 24: verified, sharp for 24 charts. This validates fractional perfect-matching averaging when the quotient is bridgeless cubic.
9. Fairly choose the available half-edge on the non-red matching under that same perfect-matching averaging: verified local average ≥26/3 per pentagon cell.
10. Switch to the uniform binary cycle space, permitting no red edges at some cells: verified a stronger worst average of 283/32 for 3 live ports in a pentagon cell.
11. For a cell with two live ports the pentagon expectation remains at least 270/32 in the loopless case: verified, and 256/32 at zero live ports.

## Iteration 3: arbitrary cell charts and bridges
12. In any component with bridges, number of two-live cells ≥ number of zero-live cells +2: proved by the bridge tree.
13. With no loops the analogous three-live count also holds: proved by the bridge degrees and nontrivial components having at least two cells. With loops it fails, as in the three-loop star control.
14. The same local states can handle all 333, 335, and 355 cells: all cyclic charts and state entries verified. In particular every required red pair is feasible. A universal 8-vertex local target fails on smaller cells, so use weighted sums.
15. Arbitrary mixtures and loopless quotients preserve a uniform bound above one-half: proved by combining local minima and the bridge inequalities.

## Iteration 4: lift the restriction on loops and verify actual examples
16. Independent permissions at the two ends of a blue loop would be safe: false; both could select state 1, introducing an extra edge. Orient the loop as a choice of exactly one half-edge. The corrected expectation and global 17/32 bound were verified.
17. Gluing these local witnesses produces an induced (not just ordinary) union of cycles on nontrivial multigraph quotients: proved from interface compatibility and replayed on 800 expanded graphs, 4,160 cell instances, including bridgeless, parallel-edge, bridge-heavy, and loopy quotients.

## Remaining ideas, no verdict in this pass
18. Determine the optimal universal coefficient in the mixed class.
19. Determine the optimal coefficient in the pure pentagon-cell class.
20. Determine sharp constants for each individual cell type with loops.
21. Classify equality for the cut-count bound after bridge removal.
22. Optimize the distribution over even subgraphs tailored to local port weights.
23. Optimize the orientations of blue bridge edges by tree dynamic programming.
24. Optimize the orientations on a blue path.
25. Optimize all blue components of treewidth two.
26. Formulate a compact relaxation for all blue components.
27. Prove a guarantee with some cells formed from five-cycle pairs rather than triples.
28. Allow one unsubdivided 5-cycle as a five-port cell.
29. Extend to a 357 triple.
30. Extend to a 337 triple, possibly with internal matching structure different from the current three-polygon model.
31. Extend to a 557 triple.
32. Extend to 777 with larger local certificates.
33. Add individual square cells with four ports.
34. Analyze mixed three-port cells formed from chorded cycles rather than a factor presentation.
35. Lift through a two-edge cut with overlapping 2-factor blocks.
36. Optimize ratios separately for even quotient order modulo four.
37. Construct extremizers using weighted tree-of-block recurrences.
38. Determine whether repeated extremal matching charts achieve their local minima globally.
39. Classify exact optima on two-cell quotients with arbitrary chart choices.
40. Classify exact optima on four-cell quotients with arbitrary chart choices.
41. Strengthen via red cycles chosen with a biased edge marginal.
42. Use disjoint red circuits rather than the full uniform binary subspace.
43. Derive a universal local inequality for one isolated pentagon with three active matching edges.
44. Replace uniform bridge permissions by chart-dependent probabilities.
45. Use matching to transfer coverage deficits between neighboring cells.
46. Derive a parity obstruction forcing strictness in a larger class.
47. Analyze chorded pentagons wired internally to one another.
48. Compare with optimum induced cycle cover after arbitrary edge deletion from a cell.
49. Extend by subdivision and suppression without losing the coefficient.
50. Settle the Henning–Joos–Löwenstein–Sasse conjecture for all cubic graphs.
