# Hypothesis ledger

21 assessed, 29 deferred, over four rounds. No numeric control alone is a proof.

1. Round 01: Check Yang's L=5 exceptions using the original product. Confirmed {2,7,10}; known control.
2. Round 01: Reapply the original all-poles-simple strategy at L=7. Fails: weights 4 and 6 already repeat a pole at −1 in y.
3. Round 01: Use a single denominator with the entire odd numerator. Fails as a lower-bound proxy at r=4,d=4,n=17.
4. Round 01: Use three steps starting at the smallest permitted index regardless of parity. Fails at core weights 4,5,6; f_31<−1.
5. Round 01: Inspect the full unweighted interval denominator outside the transformed series. No counterexample to −1 found in the bounded exploratory comparison; no theorem claimed.
6. Round 02: Use the first odd-start consecutive triple. Works for all r≥4; pairwise coprime.
7. Round 02: Split by total multiplicity in the triple. Exact triangular coefficient count.
8. Round 02: Separate positive and negative derivative contributions by parity. Exact two-interval formula; independent base computation agrees.
9. Round 02: Use the unfiltered interval length comparison. Proves f_t≥−1 for every odd-start triple.
10. Round 02: Force an extra slot on the rising interval. Proves f_t≥0 for t≥B.
11. Round 02: Clear nontrivial poles of just the triple. Proves the exact slope f_(t+M)−f_t=1.
12. Round 03: Split the odd numerator by parity. Exact slope 2^(r−2) for the combined x-series.
13. Round 03: Use one affine-drift period to seed nonnegativity. Valid; exact signs checked.
14. Round 03: Propagate with a full window for each remaining denomination. Valid by the single-step recurrence.
15. Round 03: Reverse the order of the remaining factors. All 62 certificates independently pass in reverse order.
16. Round 03: Rebuild literal prefix from the untransformed product. Matches all 94,074 coefficients with no negative value below −1.
17. Round 03: Separate equality degrees from the lower bound. Exactly one negative degree on levels 23 through 129.
18. Round 04: Pair each late negative expansion term with a positive term by transferring copies. Works above K_L when at least one coordinate is large enough.
19. Round 04: Make target windows disjoint while preserving each denomination congruence. Verified analytic injectivity, and 1,953 actual transfer windows checked.
20. Round 04: Use the tighter cutoff B instead of a whole period as source-window width. Works by two-interval comparison and positive drift; 10,066,320 tail checks.
21. Round 04: Compare cutoff scale to original level. Obtains an explicit O(L^5) reduction, not a solution for unbounded L.

## Deferred, not tested
22. Universal all-level -1 via direct partition injection.
23. Exact negative-degree set above 129.
24. Prove degree-2-only for every L≥23.
25. Best asymptotic cutoff.
26. Polynomial-time proof certificate uniform in both parameters.
27. Generalize to nonconsecutive triples.
28. Even-start triple corrected by a fourth part.
29. Other parities of a,b,c.
30. Four-factor Fourier comparison.
31. Minimum possible total transfer offset.
32. Collision-free shared transfer offsets.
33. Optimize the base period by grouping repeated residues.
34. Closed expression for seed U(L).
35. Analytic positivity of all denominator seed windows.
36. Automatic certificate compression for large levels.
37. Infinite subfamily with degree-2-only.
38. Transfer via C_L/C_(L−2).
39. Direct monotonicity of the odd numerator alone.
40. q-binomial middle-rank transfer.
41. Boundary subset-sum interval certificates.
42. Difference inequalities over larger strides.
43. Weighted odd-part analog.
44. q-series extension with multiplicity caps.
45. Exact H_1 inequality.
46. Upper bounds on positive jumps.
47. Explicit global Sundaram threshold.
48. Independent larger-r run.
49. Compare with complete Gaussian strips.
50. Two-denominator local certificate for every level.
