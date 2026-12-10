# An explicit unit-distance coefficient from newer crossing bounds

For n distinct points in the Euclidean plane, define u(n) as the maximum
number of unordered pairs at distance one. Combining published results gives
the explicit bound
`u(n) ≤ (17689/2592)^(1/3) n^(4/3) < 1.896806 n^(4/3)`.
With two additional crossing inequalities from Ali Uyar's preprint,
the same method gives the conditional-on-those-inputs bound
`u(n) ≤ (2641971/400000)^(1/3) n^(4/3) < 1.876245 n^(4/3)`.

The comparison is [Ágoston and Pálvölgyi, Theorem 1](https://arxiv.org/html/2006.06285),
whose explicit coefficient is `(29/4)^(1/3) ≈ 1.9354383`.
This is a constant-factor corollary at the stated exponent, not an
improvement of the best asymptotic exponent or a claim that the
prefactor is optimal. The later exponent result of
[Chen and Wang](https://hexagonmath.org/pdf/2611.00452v1) is a different
kind of comparison.

## Arc graph inequalities

Apply the unit-circle arc construction of Ágoston–Pálvölgyi (Sections 3–4).
We can assume the unit-distance graph has minimum degree at least 3 by
induction on n: deleting a vertex of degree at most 2 loses at most 2
pairs, whereas C[n^(4/3)−(n−1)^(4/3)] > 2 for n ≥ 2 and for each
coefficient C treated here. The case n=1 is immediate.

Write u for the actual number of unit distances. The arc multigraph H
has n vertices, 2u edges and multiplicity at most two. The arc drawing's
crossings plus the vertex intersections counted by
sum_v binom(deg(v),2) are at most n(n−1), because two circles meet at most
twice. This gives
`cr(H) + 2u²/n − u ≤ n(n−1)` by convexity.
For even edge count the multigraph reduction in their Lemma 5 gives
`cr(H) ≥ 4 cr_min(n,u)`, where cr_min(n,u) is the smallest crossing
number of any simple n-vertex, u-edge graph.

In particular, a simple crossing lemma of the form
`cr(G) ≥ e³/(D n²)` when `e/n ≥ d` gives
`4u³/(D n²) + 2u²/n − u ≤ n(n−1)` when `u/n ≥ d`.
The inequality is increasing with u in this range.

## Published-input constant

Use [Büngener, Franz, Kaufmann and Pfister, GD 2026, Theorem 17 and
its proof](https://doi.org/10.4230/LIPIcs.GD.2026.33), which gives
`d=7.39, D=17689/648`. For n≥64, a counterexample to
`u ≤ (D/4)^(1/3)n^(4/3)` meets the density threshold. The cubic term
alone would exceed n², contradicting the arc bound. For n<64 the
common-neighbor bound gives the desired inequality: if 2u=nr+k,
the sum of the binomial degree terms is at least
`(n-k)binom(r,2)+k binom(r+1,2)` and cannot exceed n(n−1).
The exact integer checks for these 63 values are in `check.py`.

## Stronger constant using the preprint

Let `A=26.41971/4`, `C=A^(1/3)`, and `t=n^(1/3)`.
Use the following crossing-lemma rows, with exact rational parameters:

| Density threshold d | Denominator D | Input |
|---:|---:|---|
| 7.39 | 17689/648 | GD 2026 |
| 20 | 26.584 | Uyar, Theorem 1.1 |
| 772 | 26.41971 | Uyar, Theorem 1.1 |

The last two rows depend on the stronger crossing theory of
[Uyar's December 2026 preprint](https://aliuyar.dev/math/crossing-lemma-below-1-27/);
we do not independently certify its topological lemmas. We use its
simple graph crossing inequalities only as stated.

Suppose u exceeds C n^(4/3). Its density is then greater than C t.
If C t≥772 the cubic term from the last row gives the contradiction.
Otherwise select the row whose threshold d is largest at most C t, and
let b be the threshold of the next row. By evaluating the arc inequality
at C n^(4/3) and dividing by n², its left side is
`4A/D + 2C²/t − C/t²`. It must be less than 1. The last two terms
decrease for `t ≥ 1/C`. Since `t < b/C`, the expression is at least
`4A/D + A(2/b − 1/b²)`. This exceeds 1 for both bridges, as checked
with exact rational arithmetic in `check.py`. The least threshold
applies for n≥64. The same small-n argument as above closes the rest.

Run `python3 check.py` for rational arithmetic or `lean Arithmetic.lean` (tested on Lean 4.35.0) for the finite arithmetic. The arc construction and crossing inequalities are cited mathematical premises, not formalized anew in this Lean file.
