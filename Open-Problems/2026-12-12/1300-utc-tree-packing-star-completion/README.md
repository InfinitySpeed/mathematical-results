# Tree packing: prescribed-star completion, localized cut obstructions, and exact cactus counting

See [dated literature gate](STATE-OF-THE-ART.md). The Gyárfás–Lehel conjecture is about free choice of every tree embedding. We study a restricted certificate problem: once a collection of target trees has been placed, can the remaining edges be allocated to the remaining stars at prescribed centers? Those centers may be reused unless explicitly ruled out. No new unrestricted order or global packing result is claimed.

**Results.** A worst fixed-cardinality obstruction can always be found in a short band of center quotas near the matching rank, when the graph of already occupied edges has small maximum degree. Its cutoff is sharp for fixed-cardinality maxima. An independent residual class gives an exact algorithm and count: for a cactus, either no completion exists or the number of residual orientations is 2^c, with c explicitly computed by a block-tree recursion. We also give genuine placements for which checking only contiguous cuts (even augmented by all local degree conditions) fails, and genuine feasible placements where directed cycles are forced. These are obstructions to methods, not to the conjecture.

- [Proofs and exact witness examples](proofs.md)
- [Fifty-slot hypothesis ledger](hypotheses.md): five adaptive rounds; 17 distinct tests/claims, 33 not tested.
- [Executable finite replays](verification.mjs): 96,208 residual/score pairs on 3–6 vertices, independently checked by 14,408,712 directed-orientation trials; 24,755 pseudoforest cases and 27,215 cactus cases with exact cross-checks. Finite tests are not a general certificate outside the proved statements.
