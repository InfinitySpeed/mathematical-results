# Irredundance in direct products: the published exceptional list
Baseline checked 2026-12-20, before the experiments.

For finite balanced complete multipartite factors, Burcroff's conjecture asks if the maximum size of an irredundant set equals the independence number. A set S is irredundant if each v in S has a vertex whose closed neighborhood meets S precisely in v. Adjacent tuples differ in part label in every coordinate. Independence number is the product of the vertex counts divided by the smallest part count. A stronger objective is to show that every maximum irredundant set is independent.

* [Defant–Iyer, Discrete Math. 341 (2018), §4](https://doi.org/10.1016/j.disc.2018.06.031): upper domination version, not the stronger irredundance claim.
* [Burcroff, arXiv:1809.04769](https://arxiv.org/abs/1809.04769): irredundance formulation and the earlier upper estimates.
* [Alon–Defant, Discrete Math. 343 (2020), Theorems 1.2–1.3, Remark 3.1](https://www.math.tau.ac.il/~nogaa/PDFS/isostab.pdf): all but 37 explicit balanced products; factors with a two-part factor and products of at most three factors are covered. K3 to the seventh power is also covered. A structural bound on the number of nonisolated selected vertices is 2^d, where d is the number of factors. Their proof of the main result also characterizes equality outside their exceptional list when d≥4 and all part counts are at least three. They separately ask about unbalanced factors; that broader question is not targeted here.

Searches used 'upper irredundance', 'upper domination', 'direct/tensor products', 'Burcroff conjecture', '37 exceptional graphs', the DOI, and the product-of-triangles formulation; no later matching resolution of the targeted listed instances was identified. This is not an exhaustive priority claim. Target: certify at least one listed exception, with an explicit distinction between equality and characterization. No claim concerns the unbalanced extension.

## Outcome

[The proof](RESULT.md) settles the stronger Alon–Defant conjecture for arbitrary finite complete multipartite products, not just the 37 exceptions. It gives the common exact value of independence and upper irredundance. [Hypotheses and iteration notes](hypotheses.md) and [verification scripts](verification/) distinguish earlier finite experiments from the final analytical proof. This is a research log; priority and independent expert review remain open.
