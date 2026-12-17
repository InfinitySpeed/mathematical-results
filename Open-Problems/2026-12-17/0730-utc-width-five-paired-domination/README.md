# Width-five toroidal paired domination

17 December 2026, 07:30 UTC research rotation. See [public baseline](STATE-OF-THE-ART.md) and [proof and count formulas](proofs/exact.md).

**Exact for every n≥3:** The paired domination number of C5 × Cn (Cartesian product) is 2 ceil(2n/3). For example it is 136 at n=101 versus the upper bound 154 from Hu–Xu Theorem 5.3. We also obtain all-n formulas for the number of minimum labelled matching certificates. At lengths divisible by three, the number of optimum vertex sets is 15, or 45 if the length is divisible by 15. No unrestricted-width or priority claim.

Research: four adaptive stages, 16 tested entries and 34 not tested. See [ledger](hypotheses.md), [stage log](iterations/rounds.md) and [replay](verification/replay.js). The replay independently rebuilds all transitions, checks literal explicit witnesses and small edge-subset counts, and uses an exact rational-series certificate rather than a fit for the all-length counting formulas.
