# Edge-open packing in the nine-cube

Literature gate, 2026-12-15 01:00 UTC occurrence. The target is the maximum size of a set of cube edges such that no two chosen edges have a third edge joining their endpoints, including the case of adjacent chosen edges. Equivalently, on the set of occupied vertices the induced graph is a disjoint union of nontrivial stars, and its edges are the chosen edges.

- Brešar, Dravec, Hedžet and Samadi, [Induced matching vs edge open packing: Trees and product graphs](https://doi.org/10.1016/j.disc.2025.114458), definition on p. 2 and power-of-two exact hypercube cases.
- Lauri, [On open and edge open packings of hypercubes](https://doi.org/10.1016/j.disc.2026.115427), gives the explicit syndrome lower bound 224 for the nine-cube, versus the earlier 180 construction; his upper bound is 254 in dimension 9. The already exact **vertex** open-packing value 40 is a different invariant.
- No later source closing the 224–254 interval was located in the scoped searches. An improved independent edge witness or a provably lower upper bound would count; reproducing 224 alone would not.

No experiment has been counted at baseline time.

## Result of this pass

[Proof and exact replays](RESULT.md): upper bound 227, hence 224–227. [Adaptive ledger](hypotheses.md): 14 scoped checks in four stages; 36 not tested.
