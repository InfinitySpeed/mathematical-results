# Lexicographic ranking for restricted permutation classes

## Baseline, 2026-12-19 00:30 UTC occurrence

[Hassler and Vajnovszki, (Un)ranking Permutation Classes, EPTCS 445 (2026), 114–120](https://arxiv.org/html/2606.13160v1) give procedures for single length-three patterns. Their final open-problems paragraph names efficient implementation, multiple length-three avoidance and longer patterns. We target exact polynomial lexicographic ranking/unranking for all sets of at least two forbidden length-three patterns, and extensions to larger classes; this does not assert an optimal time bound or solve all avoidance classes.

[Ranking and unranking restricted permutations](https://www.sciencedirect.com/science/article/pii/S0166218X24001914) give the general polynomial prefix-counting-to-unranking reduction; credit this step and do not claim independent priority. [Simion and Schmidt, Restricted permutations](https://doi.org/10.1016/0196-8858(85)90052-4) classified cardinality sequences by length-three forbidden sets. Cardinality alone does not give a lexicographic completion table.

[Albert and Atkinson, Simple permutations and pattern restricted permutations](https://doi.org/10.1016/j.disc.2005.06.016) give the canonical substitution decomposition and finite basis when the class has finitely many simple permutations; [Brignall, Huczynska, Vatter](https://doi.org/10.1016/j.jcta.2007.06.007) give query-complete properties and algebraic unweighted enumeration. [Albert, Atkinson, Vatter](https://arxiv.org/abs/1007.1014) give unweighted rational series for certain separable subclasses. Broad searches for lexicographic ranking, exact prefix completion and position-restricted counting on separable and bounded-simple classes did not find the same result; no exhaustive priority claim is implied. A stronger actual target is all positional restrictions and all exact single-position conditional counts together, not just the unweighted series.

This rotation is distinct from the earlier work on mesh-statistic distributions: it ranks actual permutations in lexicographic order and uses classical avoidance as the constraint.
