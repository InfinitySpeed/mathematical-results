# Literature comparison

Explicit searches used the original title, author names, “001 002 112”, “ternary separating codes”, “repeated smaller symbol”, “ordered alphabet sunflower”, “support entropy”, “weighted polynomial interpolation”, and recent works by the authors. No exact prior 2.5872 or stronger case-I bound was located. Relevant works (scope of inspection indicated):

1. Costa–Della Fiore, **Sunflowers and Friends**, https://arxiv.org/html/2612.41326v1, full relevant sections 2 and 4, Theorem 4.1 and Table 2. Direct baseline and source of interpolation argument.
2. Bucić–He–Lee, **Proof of the Erdős–Szemerédi sunflower conjecture**, https://arxiv.org/html/2610.26686v1, abstract and vector-sunflower Theorem 2: all repeated-letter types separate, weaker restriction than case I. Gives bounds in general size and arity, not numerical case-I result.
3. Costa–Della Fiore–Fontana, **Slice and Partition Rank Criteria for Polynomial Zero-Avoidance**, https://arxiv.org/abs/2607.29490, abstract: support entropy dual certificates for EGZ polynomial relation; no stated case-I number.
4. Girardi–Della Fiore–Lami–Dalai, **Trifferent codes have exponential growth strictly below 3/2**, https://arxiv.org/abs/2612.20309, abstract and ancillary file listing: different relation 012 only, not implication for case I.
5. Ahmadi–Norouzi, **A Polynomial Improvement of Naslund–Sawin Bound**, https://arxiv.org/abs/2606.30593, abstract: polynomial factor gain for binary sunflower-free families.
6. Naslund, **Upper Bounds For Families Without Weak Delta-Systems**, https://arxiv.org/abs/2203.13370, abstract: equal-size intersections, different binary relation.
7. Kupavskii–Sagdeev–Zakharov, **Cutting corners**, https://arxiv.org/abs/2211.17150, abstract: Ramsey product results and weak sunflower estimates for k≥4.
8. Karingula–Lovett, **Limitations of the slice rank method in additive combinatorics**, https://arxiv.org/abs/2609.27044, abstract: prescribed-support obstructions for k≥4, not the present ternary k=3 problem.
9. Naslund–Sawin, **Upper bounds for sunflower-free sets**, https://arxiv.org/abs/1606.09575, abstract: general vector sunflower result c_D=(3/2^{2/3})(D−1)^{2/3}, for D=3 trivial 3, not stronger case I.
10. Christandl–Vrana–Zuiddam, **Universal points in the asymptotic spectrum of tensors**, https://arxiv.org/abs/1709.07851, abstract: support functionals/spectral points theory underpinning baseline; no numerical case-I estimate.
11. Sakabe–Doğan–Walter, **Strassen's support functionals coincide with the quantum functionals**, https://arxiv.org/abs/2601.21553, abstract: general minimax and tensor invariants, no specific case-I estimate.


Della Fiore's [interpolation note](https://doi.org/10.5281/zenodo.25411724) is acknowledged in the baseline; its [abstract](https://aixiv.online/abs/2612.07540) concerns binary sunflower estimates. We do not claim novelty for the underlying interpolation framework. The direct Zenodo record was not accessible.

A renewed exact arXiv-ID code search returned 20 public GitHub results. The substantive mathematical match was [Davis's weak Δ-system review](https://github.com/1337isnot1337/solved-conjectures/blob/2b01f676a73017c9f0afb4dcd022fd77deff79a3/results/erdos-szemeredi-weak-delta-systems/REVIEW.md), concerning lower bounds for weak triple avoidance and explicitly distinguishing these sunflower upper bounds. It does not derive the case-I constant. Exact numerical and phrase searches in Zenodo, Hexagon and the web did not locate an identical bound. Searches are bounded; priority remains provisional.

The comparison with Theorem 4.1 is exact: the witness p=388/445 proves its variational constant exceeds 2.683445; the new certificate is strictly below 2.5872. Neither the exact capacity nor other ternary relations are determined here.