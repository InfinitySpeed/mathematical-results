# Hypothesis ledger

These are scoped attempts, not 50 completed experiments. Analytic checks and numerical searches are separately identified.

## Iteration 1: baseline and exact weighted compression
01. A public theorem could already close edge-normalized C6 — rejected by the two original papers and focused primary search.
02. The six-vertex inducibility catalogue is an improved edge bound — rejected; normalization differs.
03. The objective is multi-affine on one side at a time — proved.
04. Edge masses permit an affine transfer for noncooccurring rows — proved.
05. Transfer to a support of mutually compatible rows — proved.
06. The same transfer works on columns — proved.
07. With four rows, support types can be reduced to pairs and co-singletons — proved.
08. Two pair types in a minimal column support must intersect — proved.
09. The intersecting pairs split into a triangle or star — proved.
10. A co-singleton can be used with a pair missing neither of its endpoints — rejected.
11. The triangle of pairs has a sharp six-block product bound — proved.
12. One pair with two co-singletons reduces to a single three-row quotient — proved.

## Iteration 2: sharp branches and independent arithmetic
13. Star supports could break the conjectured constant — rejected by an exact two-leaf coefficient inequality.
14. The sum of pair contributions can be charged to b_i(B−b_i) — proved.
15. Positive star equality can use three or more leaves — rejected in the exact proof.
16. The inequality for co-singletons is a weighted triangle inequality — proved.
17. The co-singleton bound extends to complements with chain-graph components — proved; 200 exact direct controls.
18. Equality of the weighted triangle inequality could use more than three edges — rejected by reversing mass transfers.
19. Equality could return a nontwin after a flat move — rejected by a multiaffine corner audit.
20. The four-by-four count formula agrees with literal inducedness — all 65,536 labeled matrices agree.
21. Arbitrary integer-weighted four-row blow-ups could contradict the bound — none of 7,000 controls; the analytic result is separate.
22. The sharp argument applies whenever columns are two-neighbor or co-singleton types, even with arbitrarily many rows — proved; 700 additional mixed controls.
23. An unweighted equality example exists for every positive m divisible by six — proved by explicit unbalanced parts.

## Iteration 3: pruning and attempted five-row closure
24. Optimal row masses give equal first derivatives on surviving coordinates — proved.
25. Removing one smallest mass and renormalizing has an exact cubic loss formula — proved.
26. Loss bounds telescope to a universal bipartite factor 8/3 — proved; integer identities independently checked.
27. At five rows the pruning upper factor 32/25 can be attained — rejected by the four-row equality classification.
28. Loss of compactness at zero row mass defeats a uniform strict gap — rejected by positive-edge component factorization in the limit.
29. The four-row classification extends directly to five rows without new column types — rejected; degree-three types appear.
30. Five-row maximal compatible column patterns can be enumerated up to relabeling — 162 labeled maximal supports, 13 orbits.
31. Numerical optimization on these supports finds a counterexample to factor 1 — not supported, 416 starts; not a proof.
32. The six-row analogous shadow remains as small as the five-row shadow — rejected; 11,741 maximal labeled supports.
33. Restricted direct random weighted five-row trials find a counterexample to factor 1 — not supported, 300 controls; not a proof.

## Untested routes beyond this pass
34. Certify the five-row interval globally by branch-and-bound on the 13 templates.
35. Derive a universal quadratic certificate for five-row degree-three column patterns.
36. Prove an explicit numerical gap below 8/3 via effective compactness.
37. Apply a higher-order derivative inequality to three simultaneous row deletions.
38. Compress simultaneously in the left and right cost-weighted support polytopes.
39. Classify the equality obstructions at compatibility clique number five.
40. Find the exact r-dependent constants for r≥5.
41. Optimize the original auxiliary two-section codegree argument for bipartite graphs.
42. Use stability of the weighted triangle inequality to obtain quantitative stability in the exact classes.
43. Find all exact integer maxima for m not divisible by six in the proven classes.
44. Replace the exact chain-component condition by a bounded induced-matching-number condition.
45. Lift the proof to an explicit improvement for graphs with triangles.
46. Improve the unrestricted graph bound using neighborhood signatures of an external edge.
47. Certify a new lower construction outside the six-cycle blow-ups, should one exist.
48. Compare asymptotic error terms for odd m close to a valid blow-up budget.
49. Adapt the compression to edge-normalized C8.
50. Adapt the pruning method to local directed-graph certificates.

**33 pursued, 17 untested.** The count includes one literature gate and two baseline/scope checks, not 33 independent numerical experiments. Random starts and repeated weights do not count as separate hypotheses.
