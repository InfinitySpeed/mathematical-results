# Faithful trace multiplicities of Cohen–Macaulay cylinders and isolated singularities

[Weaver, Question 5.2](https://arxiv.org/html/2612.39942v1) asks about the maximum multiplicity of trace quotients of faithful maximal Cohen–Macaulay modules. The one-dimensional dichotomy and particular higher-dimensional unbounded examples already appear in [Infinilux](https://github.com/Infinilux/xiaoti-kuangzuo/blob/71b497a858c67eb1442964df383c9d2920ccc407/adjacent-math/faithful-trace/paper/ConductorAndMultiplicity.md) and [blakestone-x](https://github.com/blakestone-x/math/blob/bff3bd99d8b0900e81869756dab014026151b0bc/Algebra/Weaver-Faithful-Trace-Conductor-Dimension-One-Normalization-Dichotomy-20261226/manuscript.md). No original closure of those questions is claimed here.

## Distinct extensions

1. [Arbitrary singular Cohen–Macaulay cylinders](cylinders.md): an exact trace ideal J+(z^N) and an exact linear multiplicity law for every nonregular Cohen–Macaulay local base, without assuming a reduced ring or complete intersection. The syzygy construction is known (Dugas–Leuschke); the new statement is the formula and its scope.
2. [Isolated D_n singularities](kleinian_D.md): the finite maximum equals floor(n/2), strictly below the faithful-trace quotient multiplicity floor(n/2)+1. The same discrepancy holds in every even-dimensional Knörrer suspension. This uses known ADE classifications and trace ideals, not a new classification.

[Matrix trace identity](matrix-trace-background.md) gives the standard proof ingredient. [Literature and independent verification](LITERATURE.md) compares the precise claims. Historical priority remains provisional; the results are mathematical proofs, not formal Lean certificates.
