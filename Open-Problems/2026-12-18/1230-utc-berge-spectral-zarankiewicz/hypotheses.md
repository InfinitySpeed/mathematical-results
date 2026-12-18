# Hypothesis ledger

Four rounds: representative/tuple reduction (1–7), truncation (8–10), exact lift (11–14), converse and obstruction (15–18). Eighteen assessed; 32 deferred, not tested. The replay counts are controls, not hypothesis counts.

| ID | Hypothesis or control | Test | Result |
| --- | --- | --- | --- |
| 01 | Select a private pair through the maximal coordinate | source Lemma 2.2; literal five-point replay | confirmed, prior |
| 02 | Representative graph can preserve forbidden skeleton | injective pair-to-triple map | confirmed, prior |
| 03 | Compare cubic weight with same selected-pair graph | termwise bound and literal weighted replay | confirmed, prior |
| 04 | Charge collision at each row before summing | union bound on equal tuple positions, exhaustive six-point replay | proved |
| 05 | Absorb the collision using its own lower moment | divide by Z^(s−2) or use the already-bounded case | proved |
| 06 | Restrict row support without changing distinct-tuple coefficient | same count with fewer common neighbors; prefix enumeration | proved |
| 07 | Substitute unit norm for the global spectral bound | Hölder and analytic coefficient evaluation | proved; exponent unchanged |
| 08 | Split off all-light triples by their actual edge count | truncation and 1,650 finite controls | proved |
| 09 | Optimize the threshold for an exponent deficit | balance E/m and m^alpha; bound the error by O(sqrt n) | proved conditional implication, not O(E/n) |
| 10 | Same threshold mechanism at s=3 yields a strict exponent transfer | alpha=0 under exactly the same argument | fails to improve the exponent |
| 11 | Uneven pair coordinates could help the existing lift | AM–GM and 168 unbalanced checks | refuted |
| 12 | A Perron maximizer on the doubled side is proportional to B^T u | sharp Hölder plus 168 attaining checks | proved |
| 13 | Tensor prefactor survives after optimizing the bipartite mass split | analytic maximum at 1/3 and 2/3; explicit numerical controls | refuted; prefactor cancels exactly |
| 14 | The complete-bipartite control recovers the published book-family radius | compute the rank-one rectangular operator norm | confirmed, prior special case |
| 15 | Double-cover graph K(s,t) may use a projected vertex twice | requires a diagonal 1, which is absent | refuted |
| 16 | Passing from n to 3n loses the desired asymptotic comparison | sample n vertices uniformly, compare binomial coefficients | refuted |
| 17 | Transpose preserves rectangular l3 norms | one-by-four and four-by-one rank-one controls | refuted |
| 18 | Use the graph l2 norm in place of l3 without loss | star obstruction | refuted |

## Not tested

19. Full l3 vs E/n comparison.
20. Füredi leading t−s+1 for tensor.
21. sharp distinct term on triangle-free graphs.
22. exact collision term via multiplicity partitions.
23. optimal error exponent.
24. exact leading constant for s=t=4.
25. extremizers at s=t=4.
26. regular representative forcing.
27. weight-flatness stability.
28. balanced book conjecture for s≥4.
29. construct s=4 counterexample.
30. crossed star summation.
31. nonlinear Schatten analogue.
32. l3 additive decomposition into regular pieces.
33. dual 3/2 cut optimization.
34. sparse residual stars with optimal weighted orientation.
35. strong l3 interpolation via actual rectangular z.
36. sharp monotonicity under isolated vertices with equality cases.
37. certified finite spectral maxima for n≥8.
38. uniform stability under missing edges.
39. triangle-free norm separation from unrestricted norm.
40. actual density ratio for K4,4.
41. induced subgraph diameter control.
42. weight-sensitive private-pair choice.
43. two-private-pair average.
44. lower constants in linear family.
45. threshold optimization with actual degree budget.
46. localized second spectral moment.
47. large-support exact obstruction.
48. tensor lift requiring fewer than 3n vertices.
49. codegree-aware reverse implication.
50. formal Lean replay.
