# Exact local v-numbers of binomial edge ideals

The local Vasconcelos number records the smallest degree of a homogeneous polynomial separating one minimal prime from all other minimal primes of a binomial edge ideal. For an arbitrary graph, known weighted-transversal methods supply useful bounds but need not give the true minimum.

The main result is an exact characterization over every field: from a graph, a specified cutset and an admissible support, construct a family of 0/1 matrices by identifying the indeterminates associated with components joined by individual restored cut vertices. The local v-number is the smallest total degree for which one of these matrices has nontrivial kernel.

This reformulates the local problem using only graph supports and linear algebra, without a Gröbner basis or enumeration of all competing minimal cutsets. No polynomial-time complexity bound is asserted.

## Results

- [Exact diagonal criterion](DIAGONAL_THEOREMS.md): ordinary binomial edge ideals, an exact compressed formula for the product upper bound, equality with that bound when at most four components are active, and graphs with arbitrarily large additive gaps (the first separation is five versus six).
- [Generalized binomial edge ideals](GENERALIZED.md): the same exact criterion in any column dimension; an unbounded multiplicative gap between unrestricted separators and products of variables and two-by-two minors, already with three rows.
- [Crown graphs](CROWN_CONJECTURE.md): an affirmative answer to Kumar–Pomeroy–Tran's Conjecture 5.6, completing the two outstanding shore cases for every n≥4 over every field. The generalized local values exhibit a dimension transition: three at full-shore cutsets for d≥3, four at all other cutsets.

All statements have graph-theoretic and polynomial proofs, not just finite experiments. The included checks compare the diagonal criterion against direct prime-membership coefficient matrices and replay the constructions.

## Reproduction

Run `bash verify.sh` (Node.js, no external packages). Rational row reduction uses exact integer arithmetic; additional finite-field ranks are also inspected. The field-independent conclusions follow from the proofs, not from sampled characteristic tests.

## Relationship to prior work

The standard radical prime decomposition is due to Herzog and collaborators and independently Ohtani; its generalized counterpart is Rauh's [Generalized Binomial Edge Ideals](https://arxiv.org/abs/1210.7960), Adv. Appl. Math. 50 (2013), 409–414.

Liwski's [arXiv:2507.02161](https://arxiv.org/abs/2507.02161) and [arXiv:2610.18213](https://arxiv.org/html/2610.18213v2) provide weighted-transversal bounds and conditional exact formulas. The exact general lower/upper profile optimization is also given independently by [Infinilux, CutsetBoundaryProfiles](https://github.com/Infinilux/xiaoti-kuangzuo/blob/18b86769b318f14141d62519b05f0dff054598bc/adjacent-math/binomial-edge-ideal-v-numbers/paper/CutsetBoundaryProfiles.md). We credit this prior work: the new criterion computes the true value via kernels, and the product objective is compressed to single-restoration hyperedges. We make no priority claims for earlier exact tree or cycle formulas or for the underlying theory of diagonal ideals or alternants.

Kumar, Pomeroy and Tran, [Binomial edge ideals of crown graphs](https://doi.org/10.1007/s10801-025-01464-w), J. Algebraic Combin. 62 (2025), article 51 ([arXiv](https://arxiv.org/abs/2507.03889)), give the cutset classification, upper bound four, and exact empty and mixed-shore cases. The present proof fills the remaining two lower bounds. The [reuF2F statement](https://github.com/cmu-l3/reuF2F/blob/230023d821dff5f58d18446ce6dab0b588205c9f/lean/reuF2F/kumar2025binomial.lean) is recorded with an admitted proof; we do not claim Lean verification.

Related generalized results include Shen–Zhu ([arXiv:2603.29516](https://arxiv.org/abs/2603.29516)) and Kumar–Liwski ([arXiv:2608.01199](https://arxiv.org/abs/2608.01199)); the present criterion treats arbitrary cutsets. Specific novelty remains subject to expert review; no peer review or formal kernel verification is claimed.
