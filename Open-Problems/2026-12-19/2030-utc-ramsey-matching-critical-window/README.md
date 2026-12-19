# Matching Ramsey critical window (20:30 UTC, 19 Dec 2026)

[Public baseline](STATE-OF-THE-ART.md) | [Proof](proofs/window.md) | [Replay](verification/replay.js) | [Results](verification/results.json) | [Hypothesis ledger](hypotheses.md)

For every fixed allowable number of colors and residue class, the exact matching Ramsey transition has a derived Gumbel window. Ren–Yan already proved the constant-density threshold and a hitting-time characterization. Our contribution is the smaller-order center, limiting probability throughout the narrower window, transfer to fixed edge count and an exact-marginal calibration with the same limit. The calculation explicitly retains the clique condition on the root in the complement. This extends a known extreme-value method; it does not claim novelty for the method or resolve the hypergraph question.

The proof is analytic. Replay controls include 32768 literal six-vertex graphs, 12480 verified obstruction colorings, 30420 overlap rate comparisons (including 1492 where the bare untruncated rate is insufficient), 171 numerical marginal checks and 135 numerical intensity inversions. The finite computations are checks, not independent proofs of an asymptotic law. The ledger records four adaptive iterations.
