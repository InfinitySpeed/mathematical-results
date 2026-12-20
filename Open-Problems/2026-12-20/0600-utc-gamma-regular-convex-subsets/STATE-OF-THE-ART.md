# Baseline: convex subsets of gamma-regular point sets
Occurrence 20 December 2026, 06:00 UTC. Baseline frozen before numerical tests.

**Target:** Antić–Balko–Furukawa–Glišić–Valtr, [arXiv:2612.29202v1](https://arxiv.org/html/2612.29202v1), Problem 14, not the classical Erdős–Szekeres conjecture, the ordinary spread-only Problem 13, or the already answered computational Problem 5. Fix d>=2 and 1/d<gamma<1. Construct general-position sets of n points with spread O(n^gamma) and the precise regularity of Definition 7, and bound the maximum convex-position subset from above. Spread is computed from each subset's own minimum pair distance. The regularity assertion is Delta(Q)>=|Q|^gamma/3 when |Q|>=n^[gamma(1-gamma)/((d-1)(1+gamma))].

| Primary baseline | What it establishes |
|---|---|
| Antić et al., Definition 7 and Theorem 8 | For gamma-regular sets under spread O(n^gamma), guaranteed convex subset Omega(n^((1-gamma)/(1+gamma))). |
| Antić et al., Problem 14 | No corresponding upper-bound construction reported for gamma>1/d. Exact exponent remains open. |
| Antić et al., Theorems 1, 2 and 9 | Matching dense endpoint gamma=1/d; Bukh–Dong theorem and randomized proof. It does not impose the stronger regularity at gamma>1/d. |
| Antić et al., Appendix D, Theorem 10 and Lemma 26 | Column construction with O(n^(1-gamma)) for general spread bounds, using Károlyi–Valtr [doi:10.1007/s00454-003-0009-4](https://doi.org/10.1007/s00454-003-0009-4); the stronger regularity is not asserted. |
| [Valtr 1992](https://doi.org/10.1007/BF02187831), also stated by Antić et al. §1 | O(n^(2(1-gamma)/3)) planar example for spread alone. Do not compare it as a stronger regular-set result without establishing the subset-scale condition. |

Checked alternative searches for gamma-regularity, convex independence, regular fractal point sets, the primary paper, and the forward catalogue listing ([Problem 14](https://isitsolved.com/posed), posed-6526). No matching solution surfaced; the catalogue is orientation only, not a proof or a priority guarantee. The rotation index has no prior run on this target. Success is an all-large-n upper construction satisfying the literal regularity constant, not merely an upper bound on the number of grid points in balls of a fixed radius.
