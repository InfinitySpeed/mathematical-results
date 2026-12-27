# Finite planar unit-distance bounds using affine crossing certificates

Let u(n) denote the most unit-distance pairs among n distinct planar points.
These are upper bounds for fixed cardinalities, not candidate configurations
and not an improved asymptotic exponent.

| Points | Earlier finite crossing calculation | New, published graph-theoretic inputs | New, with Uyar's additional structural results |
|---:|---:|---:|---:|
| 1,000 | 15,391 | 15,371 | 15,353 |
| 2,000 | 40,288 | 40,167 | 40,114 |
| 5,000 | 142,442 | 141,751 | 141,546 |
| 10,000 | 368,017 | 365,862 | 365,303 |
| 30,000 | 1,641,933 | 1,630,477 | 1,627,814 |
| 100,000 | 8,372,424 | 8,307,857 | 8,293,473 |
| 1,000,000 | 185,239,756 | 183,933,053 | 183,361,365 |

The comparison is against [our earlier finite crossing method](../finite-exact-sampling/),
evaluated at these sizes and with every exact sample size tested. It is not a
claim that anyone had published a separate table at these seven sizes. At one
million points the decrease relative to the earlier calculation is 1,306,703
with the first set of cited inputs and 1,878,391 with the second.

## Derivation, including vertices of small degree

For a unit-distance graph of minimum degree at least three, the circle-arc
construction and crossing comparison of
[Ágoston–Pálvölgyi, Lemma 5 and Proposition 12](https://arxiv.org/html/2006.06285)
give

    4 cr_lower(n,m) + W(n,m) <= n(n−1),

where W(n,m) is the smallest possible sum of binomial(degree,2) over
integer degrees with total 2m. Equivalently, if w is the piecewise-linear
interpolation of binomial(d,2) at the nonnegative integers, W(n,m)/n =
w(2m/n). This expression is nondecreasing in the edge density m/n.

Take an integer threshold M exceeding 2n. If a counterexample to u(n)<M
has m>=M edges, iteratively delete vertices of degree at most two.
The remaining core has k>0 vertices and at least m−2(n−k) edges, so its
edge density is at least 2+(M−2n)/k>=M/n. It cannot be empty since
m>2n. For either a universal affine crossing bound Am−Bn (A>0) or an
applicable cubic bound m^3/(D*n^2) at a minimum density, dividing the
displayed circle-arc inequality by the surviving order makes its left
side a nondecreasing function of density and its right side k−1. Thus
strict failure of the inequality at (n,M) also excludes every possible
core. This is why the endpoint checks below require no hidden positive
minimum-degree assumption on the original point set.

Apply [Uyar, Lemmas 4.1 and 4.2 and Theorem 1.1](https://aliuyar.dev/math/crossing-lemma-below-1-27/)
for the new lines and cubic coefficients. In the published-input arm,
the combinatorial premises are Büngener–Kaufmann's slope-five bound and,
for the marked-replay lines that use it, the published simple 5-plane
cap of 7(n−2). The probabilistic amplification itself is from Uyar's preprint.
The second arm uses Uyar's additional crossing inequalities and simple
5-plane cap; those structural premises are not independently validated
here. At one million points the two arms simply apply Theorem 1.1's
D=26.692 and D=26.432 rows, respectively, and the same finite wedge term.

## Reproduction

- Run `python3 certificate.py` from this folder. For each affine certificate,
  two different exact rational evaluations of the binomial expectation
  are compared before checking the final inequality. The new endpoint
  rejection uses strict rational inequalities, without relying on search
  tolerances. `ordering_search.py` is the optional numerical parameter
  discovery script (NumPy/SciPy), not part of proof verification.
- Run `g++ -O3 -std=c++17 -fsanitize=signed-integer-overflow -fno-sanitize-recover=all check_million.cpp -o check-million && ./check-million`
  for a separate implementation of the old crossing thresholds and the two
  new million-point checks, using integer cross multiplication.

This is an exact-arithmetic deduction from the stated published and
preprint inputs, not a new verification of their geometric premises.
