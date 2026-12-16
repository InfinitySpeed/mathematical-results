# Hypothesis register

Four adaptive stages; 14 examined (including two literature checks and two bounded timeouts); 36 untested.

1. **Fixed-alphabet dynamic programming alone solves all multiplicities** (Literature). False distinction: need completeness of a generating list.
2. **General max-norm d upper bound is a discrete exact value** (Literature). Not asserted; primary d bound is a comparator.
3. **All balanced multiplicities reduce to indecomposable zero-sum atoms** (Cone reduction). Proved using nonnegative integer generation and zero-return concatenation.
4. **Antipodal orientation reduction preserves every non-pair sign atom** (Cone reduction). Proved; all 256 d4 antipodal orientations audited.
5. **Independent lattice parallelepiped certificate for sign d4** (Cone reduction). Verified 2392 frames and 54384 pivot tuples; two backends agree after adding pairs.
6. **Sign cube d5 can always be ordered at radius two** (Exact ordering). Verified on all 3192 atoms with two independent Hilbert computations.
7. **Ternary cube d3 radius two upper bound** (Exact ordering). Verified 2361 atoms; exactly two exceptions to radius one.
8. **Any nonzero noncorner ternary step permits buffering the exceptions** (Exact ordering). Proved and all 36 buffer pairs independently replayed.
9. **Necessary opposite balance for sign-only radius one** (Exact ordering). Proved by zero at every even prefix.
10. **Extremal radius m for lengths 2m has complementary-cut threshold** (Short input). Proved using the unique critical prefix.
11. **Eight sign vectors can force radius three already at d6** (Short input). False: 278256 normalized arrangements certified feasible by two tests.
12. **Dimension seven admits a unique eight-vector obstruction** (Short input). Proved by two 1344904-case enumerations and exact column-permutation orbit comparison.
13. **Dimension-six sign complete cone calculation at current budget** (Negative diagnostic). No verdict: both solver passes timed out.
14. **Dimension-four ternary complete cone calculation at current budget** (Negative diagnostic). No verdict: timeout.

## Not tested

15. Complete exact sign dimension six via symmetry-aware cones.
16. Complete exact ternary dimension four via decomposition.
17. Find a sign dimension-six radius-three obstruction.
18. Derive symbolic dimension-five ordering without enumerating atoms.
19. Derive ternary-three atom theorem without a Hilbert computation.
20. Find an exact formula for least dimension forcing radius three at length ten.
21. Classify all sign-length-ten radius-three obstructions.
22. Generalize affine obstruction to longer Sylvester systems.
23. Determine exact asymptotic sign-restricted Steinitz growth.
24. Compare dense and sparse alphabet mixtures rigorously.
25. Find a fixed-dimension bound for mixed sign and ternary coordinates.
26. Quantify minimal number of zero coordinates required for radius one in d4.
27. Characterize radius-one ternary d4 by forbidden primitive supports.
28. Bound the lengths of Hilbert atoms structurally for sign d6.
29. Determine signed permutation orbits of all d5 atoms.
30. Find an output-polynomial certified atom generator.
31. Use support matroids to improve upper bounding cones.
32. Analyze min ℓ₂ radius among sign vertices.
33. Analyze ℓ₁ radius among ternary vertices.
34. Extend exact length-eight thresholds to asymmetric max gauges.
35. Prove a limit on the first n admitting radius-three at d7.
36. Construct extremal bipolar prefix orderings in Unicode-free formal certificates.
37. Formalize dimension-three buffer lemma in Lean.
38. Formalize finite circuit ray completeness in Lean.
39. Compare shortest certificate size on rational cube grids.
40. Classify cardinality-dependent Steinitz for 2m+1 with ternary alphabet.
41. Study relation with discrepancy transference.
42. Find worst case for rectangular integer lattices.
43. Look for primitive vectors with support larger than d+1.
44. Optimize integer box DP by balanced complement.
45. Compare atomic basis to all reachable closed walks at radius two.
46. Study simultaneous signed and unsigned prefixes.
47. Obtain an independent exact d5 lattice-cone replay without packages.
48. Characterize extremal radius m−1 at length 2m.
49. Extend graph reachability method to prescribed endpoints.
50. Test stronger prefix bound after deleting one designated element.
