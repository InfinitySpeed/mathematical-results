# Uniform variance decay and exact fixed-width arborescence laws

A study of normalized inward-arborescence counts in uniformly sampled Eulerian orientations of complete bipartite graphs, extending the variance analysis of Pico Gilman, [Ratios of Bounds on Arborescences](https://arxiv.org/abs/2612.00800), Question 3.4.

## Results

- Uniform variance bound O(max(n,m)^−2) for every positive even pair of dimensions by an exact three-column heat-bath moment contraction. When both dimensions grow, the bound is o(max(n,m)^−2), without restrictions on their ratio.
- Joint first correction to the expected normalized count, and a finite-dimensional Gaussian limit for centered codegrees.
- Exact fixed-even-width chi-square fluctuation law with explicit variance constant. Exact maximum arborescence counts at widths four and six, including every admissible order and all maximizing row-line count patterns.
- Effective eventual polynomial structure in each residue at arbitrary fixed width. Extension to dense regular incidence matrices with any limiting density strictly between zero and one.

The original joint Θ(1/min(n,m)) rate was already refuted along an asymmetric subsequence by [trureturing](https://www.trureturing.org/research/gilman-2026-arborescence-variance/). The sharp joint variance rate, where both sides grow, is still undetermined.

## Files

- [Proof](PROOF.md)
- [Dense incidence extension](DENSE-INCIDENCE-EXTENSION.md)
- [Literature and scope](AUDIT.md)
- Exact finite checks: run each `verify-*.js` with Node.js. The finite computations are reproducible checks and finite base cases; the analytic arguments establish the infinite claims.
