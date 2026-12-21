# Arithmetic means of powers: literature gate

Occurrence: 2026-12-21 03:30 UTC. This file records the public baseline before experiments.

For fixed k >= 2, let F_k(n) be the largest size of S contained in [n] for which every positive integer solution with all roots in S of x_1^k + ... + x_k^k = k w^k is diagonal. Repeated roots are allowed. The target is Hisatsuga–Miyazaki–Pohoata–Yang [arXiv:2612.29376v1, Conjecture 1.2](https://arxiv.org/html/2612.29376v1#S1.SS2): F_k(n) >= a_k n simultaneously for all n, with a_k > 0 depending only on k.

- Theorem 1.3 and Corollary 1.4 settle k=2, with a stronger near-cover by finitely many positive-natural-density classes. The earlier square case is attributed to the question of Gyarmati–Ruzsa, and to Chapman–Chow–Holdridge, Problem C, as discussed in Section 1.2. The finite-coloring-of-all-integers problem is different.
- Proposition 5.1 gives F_k(n) >>_k n r_k(ceil(sqrt(n)))/ceil(sqrt(n)), where r_k is the analogous average-free problem in ordinary integers. Corollary 5.2 obtains n exp(-(2 sqrt(log k)+o(1)) sqrt(log n)); Section 5 remarks that additional counting may improve it and gives no positive-density conclusion for fixed k >= 3.
- Theorem 1.1 studies distinct sums, not the diagonal-only mean problem. Theorem 1.5 permits only a fixed number of summands while k increases and does not settle the diagonal k-summand regime. Conjecture 7.1 is separate.
- Current check: the [live problem index](https://isitsolved.com/posed) lists Conjecture 1.2 as posed-6583; searches by title, exact equation, and alternative terminology did not show a checked resolution for k >= 3. Classical rational parametrizations are about existence of solutions, not avoidance in dense sets. The repository rotation index has no matching topic.

Targets for this occurrence: a stronger rigorously scoped restriction on roots near the diagonal, a genuinely comparable construction, or a full density result if possible. Finite tests, conditional bounds and density results will be labeled separately.