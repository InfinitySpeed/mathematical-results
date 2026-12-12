# Erdős–Gyárfás: 100 proof routes, exact restrictions and failed shortcuts

**Status:** the general conjecture remains open. This branch records research attempts, not 100 completed proofs or a priority claim.

- [Main proof and replay](structure/structural-proof.md): for a minimum-order, minimum-size counterexample let `ell` count degree-three vertices and `h` count vertices of degree at least four. The proved lower bound on `ell−2h` increases from 7 to 8, to 10 for `h≥16`, and to 11 for `h≥21`. Two independent enumerators agree that the last bounded auxiliary layer is empty at order 21.
- When `ell−2h=8`, the possible orders are 41, 44, 47, 50 and 53, every high-degree vertex has degree four, and the graph is biconnected. For this layer, the pathwidth bound drops from 35 (the earlier general estimate specialized to deficit 8) to at most 24. This does not exclude any whole order.
- [The 100 starting hypotheses](Pistes-01-100.md) and the [French overview](README-fr.md). Numbered outcomes: [1–10](Bilan-01-10.md), [11–30](Bilan-11-30.md), [31–50](Bilan-31-50.md), [51–70](Bilan-51-70.md), [71–90](Bilan-71-90.md), [91–100](Bilan-91-100.md). The [two-defect bipartite replay](Biparti-deux-défauts.md) is a conditional auxiliary result, not a new unconditional case of the conjecture.

[Download the complete reproducibility archive](Erdos-Gyarfas-100-pistes-et-preuves.zip), including the two raw auxiliary censuses and the exact original per-file checksums. Extract it before running the comparisons that use the raw census files. Archive SHA-256: `29da60f90ec4f19bf94df67303f7e696a8191848deffae9f4f422af3e65fcb73`.

Primary comparisons: [Ducoffe–Dumitru](https://arxiv.org/abs/2609.28594), [MathLab’s sparse-graph/pathwidth baseline](https://hexagonmath.org/pdf/2612.01080v1), and [the preceding pathwidth-five proof](../65-erdos-gyarfas-pathwidth-five/PROOF.md).
