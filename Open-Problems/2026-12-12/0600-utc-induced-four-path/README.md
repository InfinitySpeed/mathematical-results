# Inducibility of the four-vertex path

Baseline checked 2026-12-12 UTC before experiments. For a finite simple graph on n vertices let p(P4,G) be the number of four-vertex sets inducing a path of length 3, divided by binomial(n,4). The open question is the exact limit of the largest such density as n goes to infinity. Do not confuse this with the solved Erdős–Hajnal statement for P5-free graphs, or inducibility of tournaments.

- [Even-Zohar–Linial](https://arxiv.org/abs/1312.1205) give 1173/5824 using an iterated graph construction.
- [Kielak, thesis §6.3](https://ruj.uj.edu.pl/bitstreams/7b9e5258-9164-4e7b-bd7c-e5cfce31db9d/download#page=48) gives the later 32-vertex construction consisting of two squares of 4-cubes joined by a linear-map prescription. Its 8,800 P4s give 6600/32767 by balanced iteration. The thesis already describes ordinary edge-flip hill climbing.
- [Lidický–Volec, Theorem 6.1](https://borowiecki.dev/pdf/2610.33850#page=12) report upper bound 0.20332375, improving Vaughan's 0.204513. [Uyar, December 2026, inducibility section](https://aliuyar.dev/math/graph-conjectures-lean-partial-results/) independently replays the upper certificate outside Lean and kernel-checks Kielak's lower construction; the weaker Lean upper is 0.2065637.
- [Bodnár et al., Nov 2026](https://arxiv.org/abs/2606.00290) and the [recent association-scheme preprint](https://airr.science/papers/ARR-2026-27A64C46KD9C49M9/versions/v1/) provide related background on inducibility and flag-algebra stability. A result for P4 plus an isolated vertex is not a result for P4 itself.

No newer primary global improvement was found in the references consulted. Start by rechecking the construction and testing continuous blow-up masses, then use what happens to choose perturbations involving several vertices or edge types. A strict improvement must give exact rational witnesses and a valid iterated construction. If it only establishes stability within a chart, report that scope without claiming the conjecture solved.

## Outcome

The balanced lower witness of Kielak is **globally optimal within all affine joins of two 4-cube squares** with arbitrary binary cross offsets and arbitrary relative layer masses. Its exact iterated density is unchanged at 6600/32767. All maximizing joins are equivalent as specified in the proof. The result uses 6 relative alignments, 393,216 cross masks, and 4,501 distinct quartic coefficient patterns.

The same reference graphon is also a **strict local maximum** in the chart allowing individual masses for all 32 parts and independent edge probabilities for all 496 distinct-part pairs. When only masses change, the proved neighborhood allows a relative change of up to 1/64 in every part.

[Proof](proofs/affine-and-local-stability.md) · [50 hypotheses](hypotheses.md) · [Integer replay](verification/check.js). The replay independently matches all 1,966,080 partial counts by separate tuple/Möbius and translation-orbit/Walsh methods. These are counts, not hypotheses. Five adaptive stages, 50 explicitly scoped tests. **No improvement to the unrestricted lower or upper bound, and no claim that the conjecture is solved.**
