# Stronger exact lower bound on QAPLIB tai256c

The minimum objective is **at least 44,713,936**. The previously published feasible value remains **44,759,294**. Thus this instance is not solved; the gap is 45,358, about 0.1013% of the feasible value.

This strengthens our [previous exact bound of 44,706,334](https://github.com/InfinitySpeed/mathematical-results-2026-12-06/tree/main/quadratic-assignment) by 7,602, reducing the remaining gap by 14.35%. It concerns tai256c, [described as the largest unsolved QAPLIB instance by Fujii et al.](https://optimization-online.org/2023/12/an-exceptionally-difficult-binary-quadratic-optimization-problem-with-symmetry-a-challenge-for-the-largest-unsolved-qap-instance-tai256c/). The [QAPLIB catalogue](https://qaplib.mgi.polymtl.ca/) and [updated comparison ledger](https://tommanmaz.github.io/qap_collection.html) give public comparators. No optimality or independent catalogue acceptance is claimed. Research and verification were AI-assisted.

## Why this bound holds

The exact instance reduces to choosing 92 occupied vertices on a 16-by-16 torus. Assign the selected-pair correlation for each displacement orbit a variable (g_d). Symmetrize over the square's eight rotations and reflections, and include the normalization of the pair counts, Fourier positivity with conservative rational coefficients, and exact three-occupancy inequalities.

In addition to the distribution in each 4-by-4 window, include a nonnegative distribution in each 5-by-3 window. The distributions come from uniformly sampling translated, globally symmetrized torus configurations, so their weights sum to one; each displacement moment agrees with (g_d). Within each window, projection onto either side of a one-step shift gives equal marginals. The two window distributions must also project to the same distribution on their common **4-by-3** subwindow. This extra equality tightens the relaxation. Both distributions are formed using only symmetries preserving the corresponding window.

A candidate dual is rounded and checked exactly. If (r) is the remainder of the objective coefficients after subtracting the dual constraints, subtract any negative residuals conservatively using (0≤g_d≤92) and the simplex constraint for each of the two patch distributions. The resulting bound is the exact rational (11178483605288025367/250000000000). The original objective is an even integer, so rounding up to the next even value gives **44,713,936**. The calculation does not accept a floating-point optimiser result as a certificate.

## Replay

Install NumPy and SciPy and run:

```sh
python3 wide_patch.py tai256c.dat dual-wide.json
```

Obtain the original instance from the [previous pinned evidence](https://github.com/InfinitySpeed/mathematical-results-2026-12-06/tree/main/quadratic-assignment) or from QAPLIB. The script checks the instance SHA-256 `e7d72083d49f4768e5a15a02ee33fde038a794e7407e5e485c3c110f1509fafd` before using it. In this replay mode no LP solve is needed.
