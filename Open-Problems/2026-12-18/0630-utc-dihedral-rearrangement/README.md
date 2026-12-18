# Graham-type rearrangement: constructive dihedral refinements

Baseline checked 18 December 2026, 06:30 UTC. A valid ordering of distinct nonidentity elements has pairwise distinct nonempty partial products. The prime-order cyclic case is known for sufficiently large primes, via Pham–Sauermann and earlier results as summarized in [Kuang–Wang, arXiv:2612.02209v1, §1](https://arxiv.org/html/2612.02209v1). In finite abelian groups, [Kuang–Wang 2610.34424](https://arxiv.org/abs/2610.34424) prove the sufficiently large set regime and [Costa–Della Fiore–Fontana–Vena 2603.20961](https://arxiv.org/abs/2603.20961) prove the stronger sequenceability condition through 20 elements, 22 for zero sum, 23 for zero sum with no inverse pair. The December Kuang–Wang preprint proves validity for sufficiently large sets in every finite group. It does not establish all sizes in the generalization to arbitrary finite groups; the directed full rainbow-path problem in their Problem 1.3 is also distinct and still open.

This pass looks for constructive statements for mixed rotation/reflection subsets of semidirect products by inversion, with effective hypotheses and a stronger non-repetition property that includes the identity when available. A targeted search for reflection alternating sums, dihedral sequenceability, and mixed dihedral rearrangement did not surface a general all-size resolution. Do not claim priority for the elementary reflection-only sorted construction. No claim about universal size bounds.

## Outcome

Three all-size constructive sufficient criteria, with explicit hypotheses for mixing rotations and reflections and for repeated quotient projections. No resolution of the general conjecture. Tests count: 9 proved/refuted hypotheses and 41 deferred across four adaptive rounds. Verification uses 8,177 cyclic reflection subsets and 45,056 cuts, 10,025 mixed budget instances, 28,000 quotient lifts, and 2,580 eligible repeated-fiber constructions in 27,981 nonempty generated cases.

- [Proofs](proofs/cyclic-cut-and-fibers.md)
- [Hypotheses](hypotheses.md)
- [Reproducible checks](verification/replay.js)
