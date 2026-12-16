# Weighted edge coloring of tree multigraphs

**Result.** For forest skeletons, weights >1/3 and no compatible heavy-light pair inside any parallel bundle, the sharp asymptotic coefficient is **4/3**, with an exact guarantee of at most ceil(4 bp(G)/3) colors. In particular this covers arbitrary homogeneous parallel bundles. The up-to-date public upper coefficient for unrestricted bipartite multigraphs is 1.62, and the 4/3 lower family of [Gajjala–Khan, Proposition 5.2](https://arxiv.org/html/2611.03190v1#S5.SS2) belongs to this subclass. The unrestricted multigraph-tree question is not resolved.

[Prior literature](STATE-OF-THE-ART.md) · [Proof and stability extension](proofs/four-thirds.md) · [Hypothesis ledger](hypotheses.md) · [Replay](verification/replay.js)

Four stages; 18 assessed, 32 not tested. Independent local and global enumeration compared 14,452 local bin problems and 3,527 tiny exact global optima. Construction validated on 5,856 trees; 287,496 exact residue/rounding profiles and 30 sharp examples.
