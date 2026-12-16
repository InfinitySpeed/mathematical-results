# Hypothesis ledger (2026-12-16 15:00 UTC)

Counts are hypotheses, not runs. Completed 14 materially different tests, 36 without a verdict. The two exact methods are cross-checks, not additional mathematical assertions.

## Iteration 1 — Literal model and known baseline
1. The extremes can be forced by comparability to every old member: proved.
2. Exactly two lower-to-upper comparabilities sharing a lower endpoint characterize the forbidden induced poset: proved, and hyperedge counts matched independent role enumeration.
3. All coatoms plus extremes always saturate: literature construction, independently replayed.
4. Adding only vertices hit by an old fork would suffice to find unsaturation: rejected; the new vertex may be any role, and maximal independent sets of the full four-edge hypergraph handle this.

## Iteration 2 — Exhaustive search, changed after the literal cost at six
5. Theorem 9 lower bound is not sharp at n=3,4,5,6: all four exact n+2 values proved by exhaustive exclusion and the known upper construction (rounding applies to the bound).
6. Branch on a specific uncovered vertex or one of its full witness triples: proved complete and independently compared with literal enumeration.
7. Quotient the root choices by incidence signatures fixing that vertex: proved complete; each equal signature vector is induced by a coordinate permutation, including coincident columns.
8. Memoize only the selected vertex set, irrespective of branch order: proved sound, since all forbiddances and future branches depend on that set.

## Iteration 3 — Missing one-step coordinates
9. Assume every coordinate has a one-step pair: the all-order n+2 lower bound follows from a rainbow tree.
10. Relax to r<n and exactly two components of a chosen rainbow forest: proved impossible via forced intermediate sets.
11. In a strict improvement, even one missing coordinate is impossible: proved by combining 9 and 10; this does not assert that step pairs exist unconditionally.

## Iteration 4 — What alternatives to the known construction survive?
12. At most one interior non-coatom forces the known family or a one-singleton swap: classified analytically.
13. A one-singleton swap works already at n=3: falsified; the exact onset is n=4, with independent literal controls through n=10.
14. Any minimum family must consist of all coatoms: false for every n≥4 by the swap.

## Untested or unfinished after the four completed iterations
15. Exact n=7 via full witness branching.
16. Exact n=8 via SAT with explicit LRAT checking.
17. Rank-pattern quotient for optima n≥7.
18. Classify extremizers with exactly two interior non-coatoms.
19. Can a strict improvement miss exactly two step coordinates?
20. Rule out three rainbow components with three distinct missing-label projections.
21. Rule out a repeated missing-label projection among three components.
22. Size lower bound using the comparability order of bounding cubes.
23. Charge an unresolved witness collision to a missing step coordinate.
24. Match the Lemma 2 witnesses to a disjoint upper-chain accounting.
25. Use a Hall-deficient set to force a forbidden fork.
26. Build an injection for coordinates in a minimal member using maximal-clique covers.
27. Improve Theorem 9 for families of width three.
28. Improve Theorem 9 for families of width four.
29. Improve Theorem 9 for laminar minimal members.
30. Improve Theorem 9 for disjoint minimal members.
31. Degree-one witness roles force a two-step pair.
32. All extremizers have maximal-chain-distance one from an extremizer in n−1 dimensions.
33. Characterize which saturated families survive deletion of a coordinate.
34. Analyze gluing across a two-coordinate separator.
35. Analyze gluing when both intervals have exact endpoint.
36. Bound multiplicity of identical incidence columns.
37. Rule out one-coordinate contractions without preserving all witness roles.
38. Determine minimal size with prescribed number of represented coordinates.
39. Can a family have no represented coordinate in arbitrarily high dimension?
40. Build a sharp upper family with exactly three missing coordinates.
41. Can a minimal family contain a full square?
42. Can a minimal family have positive density of two-element sets?
43. Bridge use of coatom incidence and minimum-member size via two shadows.
44. Replace singleton matching by a fractional certificate after symmetrization.
45. Determine the extremal n for fixed family size eight.
46. Extend canonical generators by coordinate splitting.
47. Rule out a unique fork base in a strict improvement.
48. Exact formula with all minimal members of size two.
49. Find collections with arbitrary large width but no one-step labels.
50. Determine whether the global saturation minimum is n+2 for every n≥2 by analytic descent.
