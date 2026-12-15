# Literature gate: translation-invariant positive semidefinite rank
Scheduled occurrence: 2026-12-15 21:00 UTC. Prepared before experiments.

## Exact public question
Deaett and Meyer, [The minimum rank problem for circulants](https://arxiv.org/html/1511.07920), Linear Algebra Appl. 491 (2016), DOI [10.1016/j.laa.2015.10.033](https://doi.org/10.1016/j.laa.2015.10.033), Question 7.1, asks exactly when the minimum complex positive semidefinite circulant rank equals the unrestricted minimum complex positive semidefinite rank. Real positive semidefinite rank is a separate variant. A translation-invariant PSD matrix on an abelian Cayley graph is the finite-group extension of the circulant side, not a claim that the original question was posed for all groups.

## Verified ledger and negative controls
- Theorems 4.7 / 6.17 translate invariant realizations into sparse nonnegative Fourier polynomials (with inversion symmetry for real matrices). This equivalence is prior art, not a goal here. Theorem 5.7 covers consecutive circulants over the complex numbers; the paper also computes the complex invariant parameter at prime order. Theorem 6.18 covers consecutive circulants of odd order over the reals.
- Examples 6.1 and 6.20: the four-cycle's real PSD rank is 2 but real invariant PSD rank 3; its complex ranks coincide. Example 6.21: the complement of the six-cycle has ordinary PSD rank 3 and complex invariant PSD rank 4. These examples preclude claiming either equality universally. We will not recount them as new.
- Checked the [published abstract](https://www.sciencedirect.com/science/article/pii/S002437951500662X), searches for “minimum semidefinite circulant rank”, the exact question, the real variant, and the finite abelian/group-invariant variant. [Al-Aqtash, Mitchell et al. (2025)](https://doi.org/10.1016/j.laa.2025.02.018) concerns signed graphs/partial 3-trees, not this equality. No full classification or exact formula for the proposed noncyclic family was located; this is a search report, not a priority guarantee.

## Scope of the experiments
Classify the unrestricted rank-two range, then test exact equality and gaps for Cayley graphs whose nonedge differences form a single coset of an index-two subgroup of its generated subgroup. For noncyclic ambient groups, ask how the quotient's generators affect invariant rank. Distinguish exact formulas for that family from resolving the unrestricted Question 7.1.
