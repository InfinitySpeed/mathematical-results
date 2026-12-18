# Adaptive run ledger

Four rounds, 15 assessed and 35 untested (listed below). Bulk pattern-pair evaluations are not individual hypotheses.

1. Equal-probability binary model: equal pattern weight enforced.
2. Proper-border coefficient signatures: exact by prefix/suffix matching, approximate in bias evaluation.
3. Target paths with at least two sign alternations in their overlap differences: heuristic filter, not a needed condition in the theorem.
4. Search lengths 5 through 9 on the listed bias grid: no surfaced witness under the filter.
5. Length ten, p=0.16: no surfaced witness under the filter before changing bias.
6. Length ten, p=0.22: three alternating signs surfaced. Across completed screening, 11817 pattern/bias pairs ran the score DP before stopping.
7. Earliest observed sign at horizon 16: exact literal replay and prefix replay.
8. First observed reversal at horizon 18: same independent replays.
9. Second observed reversal at horizon 22: same independent replays.
10. No extra changes in the eight tested horizons 16–23: exact vectors independently reproduced.
11. Single rational p suffices; all three signs certified with integer weights.
12. Direct interval positivity at horizon 16: homogeneous coefficient check.
13. Direct interval negativity at horizon 18: homogeneous coefficient check.
14. Direct interval positivity at horizon 22: homogeneous coefficient check.
15. A common nonempty interval, not three separate neighborhoods: all three coefficient criteria intersect.

Bias grid in search order: 0.16, 0.22, 0.27, 0.33, 0.4, 0.11, 0.07, 0.03, 0.45, 0.49. At shorter lengths the search used n≤3l; all tests stopped when the exact-witness candidate was found. The DP kernel is archived in screen-kernel.js; check.mjs does not depend on that kernel.

## Untested hypotheses

16. Exclude all shorter equal-weight binary pairs over all real biases.
17. Prove length ten minimal among arbitrary alphabets.
18. Prove length ten minimal among binary alphabets.
19. Find a third reversal in this witness.
20. Find a third reversal for any binary pair of length ten.
21. Find a third reversal with longer binary patterns.
22. Find arbitrary reversal counts as length grows.
23. Bound reversal counts at fixed length uniformly in coin bias.
24. Bound reversal counts at fixed length uniformly in alphabet size.
25. Prove a bound in terms of discrepancy polynomial degree.
26. Prove a bound in terms of the number of proper borders.
27. Test exact algebraic endpoints of the common interval.
28. Find every disjoint interval for these three horizons.
29. Isolate all roots of the horizon-22 polynomial.
30. Screen general biased alphabets of cardinality three.
31. Screen general biased alphabets of cardinality four.
32. Screen general biased alphabets of cardinality five.
33. Encode the witness with balanced blocks.
34. Preserve signs under rational perturbations outside the common interval.
35. Solve whether every winning probability stays below one half.
36. Find a second witness with no proper cross-overlaps.
37. Find a second witness with two-shift borders.
38. Find a second witness whose patterns are both primitive and unbordered except at one shift.
39. Prove an eventual sign cutoff with an explicit dependence on bias.
40. Prove a uniform eventual sign cutoff away from degeneracy.
41. Derive a short hand-enumeration certificate for the horizon-22 coefficients.
42. Formalize the integer replay in Lean.
43. Use renewal decompositions to control the initial sign window.
44. Test variation-diminishing properties of the multiplier in the source.
45. Characterize when the first and eventual signs agree.
46. Test closure of reversal witnesses under concatenated pattern padding.
47. Test closure under adding a rare independent symbol.
48. Measure the largest possible gap on a reversal at fixed length.
49. Order pairs by peak-to-trough lead difference.
50. Prove stability bounds for the reversal locations.
