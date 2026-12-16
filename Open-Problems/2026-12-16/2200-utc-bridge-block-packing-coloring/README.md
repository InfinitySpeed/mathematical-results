# Bridge-block transfer for packing colorings

**Theorem.** A subcubic graph is packing **(1,1,3,3)**-colorable if each component after bridge deletion has an odd-cycle transversal whose vertices have mutual distance at least four. The two ordinary colors are independent sets; each of the other two colors has separation at least four. In particular this proves the weaker Gastineau–Togni tuple (1,1,2,3) on this family. The hypotheses allow arbitrary subcubic cacti, arbitrary assembly of one-vertex-bipartizable blocks, and blocks for which every transversal has unbounded size.

[Public baseline](STATE-OF-THE-ART.md) · [Proof and sharpness](proofs/bridge-transfer.md) · [Research ledger](hypotheses.md) · [Integer replay](verification/replay.js).

The proof is constructive given the local transversals and proves a more general monochromatic port criterion. Four stages: 21 assessed, 29 not tested. Independent full-graph replay on 87,007 assembled graphs plus 72 large-transversal controls; 79,891 of the first batch also checked by literal all-pairs distance. Two explicit obstructions separate the guaranteed tuple from a single distance-three palette or two distance-five palettes. No general solution for unrestricted subcubic graphs.
