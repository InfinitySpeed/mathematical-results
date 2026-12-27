# Literature review: paired domination of the width-five torus

Checked 17 December 2026 UTC, before experiments. For each integer n ≥ 3, determine the minimum cardinality of a dominating set in the simple Cartesian product C5 □ Cn whose induced graph has a perfect matching. Equivalently, minimize twice the number of disjoint edges whose endpoints dominate the graph. This is not total domination without a matching, not ordinary domination, not locating-paired domination, and not a cylinder with a path factor.

- [Hu and Xu, arXiv:1109.3928](https://arxiv.org/abs/1109.3928), Theorems 3.1 and 4.1: exact paired numbers for widths 3 and 4. Section 5, Theorems 5.1–5.4 and Corollary 5.1: bounds for larger widths, including width five; for example bounds (3n+5)/2 when n=1 mod 4 and (3n−1)/2 when n=3 mod 4, for n≥5. Lemma 2.2 yields area lower bound at least 5n/4 for total domination, hence its even rounding for paired domination.
- [Hu, Sohn and Chen, JCO 2016](https://doi.org/10.1007/S10878-015-9885-7) extend exact width 3 and 4 to cycle bundles and give exact **total** domination at width five plus larger-width bounds; total domination is a lower comparator only.
- [Eakawinrujee, BMMS 2022](https://doi.org/10.1007/S40840-022-01382-1) studies cylinders; [Mertens, arXiv:2408.08053](https://arxiv.org/abs/2408.08053) gives transfer matrices for ordinary domination on the torus, not for paired domination. Recent exact total-domination research in this repository is a different invariant.
- Searches on paired domination, toroidal meshes, C5 Cartesian products, Hu–Sohn–Chen references and cylinder follow-ups did not turn up a width-five paired formula. This is a bounded literature check, not a proof of priority.

Success gate: a rigorously verified improved bound over the relevant published comparator or a uniform exact formula with proof; a finite transfer-table fit alone is not an all-n answer.
