# Outer independent Roman domination of tori

**New exact cases, not a solution for general dimensions.** The baseline is recorded in [the public-source ledger](STATE-OF-THE-ART.md). Definitions below are for simple tori.

1. For all n≥3, γ_oiR(C₄ □ C_n) = (5n + s_n)/2 where s_n is 0, 3, 2, 5 for residues 0, 1, 2, 3 modulo 4. The width-three result, residues n=0 at width four, and the published upper constructions are not new. The missing lower bounds are certified for **all** lengths by a finite-state identity.
2. If n is odd, γ_oiR(C_m □ C_n) ≥ ceil((5mn+3m)/8). This and the explicit construction of Gao et al., Theorem 4, Case 1 give equality (5mn+3m)/8 for **every** m divisible by 4 and n≡1 (mod 4), n≥5; the upper construction is theirs.
3. For rectangular tori, attaining 5mn/8 is equivalent to efficient total domination; the divisibility criterion follows from Wehrmann–Koster, Proposition 6, and is not claimed new. The diagonal stripe description gives the exact number of labeled extremizers: 8(2^g−1) if both dimensions are divisible by 4, where g=gcd(m,n)/4, and zero otherwise. The proof also gives an exact criterion and count at this same lower bound for arbitrary skew simple 4-regular lattice quotients.

[Proof](proofs/exact.md) · [Node.js replay](verification/replay.js) · [Four rounds](iterations/rounds.md) · [Hypothesis ledger](hypotheses.csv). Replay: 175,616 literal local comparisons, 436 exact capped reachability identities, 48 literal cycle witnesses, and 452 exact-cover checks on skew quotients. The general non-extremal two-dimensional optimum remains open here.
