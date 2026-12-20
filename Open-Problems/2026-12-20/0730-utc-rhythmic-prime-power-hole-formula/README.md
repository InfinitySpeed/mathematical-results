# A linear digit formula for prime-power rhythmic packing gaps

The [source theorem](https://arxiv.org/html/2612.27446v1#S1.SS5) gives the eventual exact shortest interval in terms of a finite residue optimization. This note solves the optimization explicitly in O(log_p k) arithmetic steps for every prime-power progression length k=p^a. It also solves the covering problem for any nested chain of moduli, with arbitrary quotas, and gives a sharp fixed-total bound. It does not change the source's sufficiently-large-n threshold or solve the non-chain composite case.

- [Dated literature and baseline](STATE-OF-THE-ART.md)
- [Theorem, proof and limits](proofs/interval-residue-digits.md)
- [Four-round experiment ledger](hypotheses.md)
- [Replays in plain Node.js](verification/check.js)

The benchmark contains 265 literal union cases (10,430 intermediate unions), 12,052 tree-DP feasibility checks independent of the greed, 500 large exact frontiers, and 6,484 coarsening checks.
