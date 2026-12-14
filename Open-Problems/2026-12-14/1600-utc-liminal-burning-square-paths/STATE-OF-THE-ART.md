# Baseline at 2026-12-14 16:00 UTC

For the path on t² vertices, determine the smallest reveal capacity k forcing the ordinary optimal horizon t in the persistent-reveal liminal burning game. Each round spreads from already burned vertices, then reveals up to k previously unrevealed vertices, then ignites one revealed unburned vertex if available. Previously revealed vertices remain eligible. The initial outbreak has one source.

- Bonato, Marbach, Marcoux and Mishura, [Discrete Mathematics 349, 115198](https://doi.org/10.1016/j.disc.2026.115198), [arXiv:2505.10727v1](https://arxiv.org/abs/2505.10727), Section 1 rules, Theorem 13 general path bounds, Section 6 asks for exact path values.
- Ambrose et al., [arXiv:2509.20572v2](https://arxiv.org/abs/2509.20572), Theorem 3.1 claims an exact value at k=2, outside this target. Theorem 1.2 and Section 3 reduce the initial obstruction for the optimal horizon on square paths to positions of the largest odd interval in a tiling by 1,3,...,2t−1. Use the Section 3 tiling argument directly; the displayed outer summation in Theorem 1.2 appears to have a range issue (the subset-placement sum can be as large as (t−1)²). This work credits the first-reveal obstruction and does not claim it as an improvement. The paper does not settle the multi-round threshold.
- December 3 Luminary Research Archive, *Unbounded Consecutive Gaps in Liminal Burning*, studies clique paths and does not settle this square-path threshold. The omega-institute formalizations located concern hypercubes, not square-length paths.
- Searched exact thresholds, k-star, Ambrose, P25/P36 and more recent liminal-burning work; no exact multi-round square-path result located. No claim of exhaustive priority. The campaign index has no older entry for this topic.

Target: a genuine multi-round threshold or a certified new finite instance. A first-move lower bound alone is baseline, not a result.
