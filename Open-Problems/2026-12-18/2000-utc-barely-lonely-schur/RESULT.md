# Exact modular sieves; no new height cutoff

**Lemma.** Let D be a modulus and V an eight-speed set, with a nonempty core of speeds divisible by D, not more than seven. A good time at threshold 1/8 for this core exists by the ordinary lonely runner theorem through seven moving speeds (see sources in README). The D translates t+j/D preserve every core observation. A nonmultiple v has q=D/gcd(v,D) distinct positions on that orbit. Its open bad arc has length 1/4, so it kills at most (D/q) ceil(q/4) translates. If the sum of those bounds is <D, ML(V)≥1/8. In particular a prime p≥7 cannot divide five or more speeds of a primitive near-tight octuple, since 3 ceil(p/4)<p there. This elementary count is a control, not a methodological priority claim.

**Sharper exact four-exception sieve.** For an odd prime p dividing exactly four speeds, every bad set on the translates is contained in a set {j : vj+s mod p in [0,ceil(p/4)-1]} for some s in F_p. Reflections identify v and -v. A full cover by these four enlarged sets is necessary; independent shifts intentionally relax the physical phases. Choose the shift of the first set to be zero by translating all j. Verify the other three shifts exhaustively. In an independent oracle, construct the same sets with modular inverses, then use a two-pair union test. Both methods agree for every sorted residue profile in the following census:

| p | Coverable | Excluded |
|--:|--:|--:|
| 5 | 5 | 0 |
| 7 | 15 | 0 |
| 11 | 40 | 30 |
| 13 | 87 | 39 |
| 17 | 108 | 222 |
| 19 | 27 | 468 |
| 23 | 33 | 968 |
| 29 | 56 | 2324 |

For p=19 the only possible profiles up to multiplication by a nonzero residue and individual sign changes are (1,1,1,1), (1,1,1,3), (1,1,2,2). For p=23 these same three classes occur: (1,1,11,11) is equivalent to (1,1,2,2) since 2·11≡−1 (mod 23). Thus each of these two primes gives a sharp filter in the relaxed model for arbitrary speed magnitudes. This excludes profiles, not a percentage of all actual near-tight octuples. Surviving profiles are not asserted to allow actual bad times. No conjecture closure, new cutoff, or publication priority.

## Three rounds / 12 assessed, 38 not tested

1. Height extension: rational hitting sets (authors' existing reduction), distinct Schur-pair pruning, known-range controls at max 20 and 24, adaptive capped searches at max 257 with a mandatory 1, 2, or 3. The capped runs each reached 300,001 node entries, and certify no result at 257. Controls found no Schur-free survivors. No inference from partial runs.
2. Switched to arithmetic after the caps: count bad translates (also checked all phase breakpoints and cells on denominator 8D for D≤60), derive the five-multiples exclusion for p≥7, then test if four exceptions always cover by class at small primes. The hypothesis fails as early as p=11.
3. Validate the four-exception sieve independently by modular inverses and pair unions; quotient by independent signs/scaling; check whether the three-class collapse holds for 19 and 23 (yes), whether it already holds at 17 (no), whether it persists at 29 (no, class 1,1,2,6 survives). Other larger-prime classifications, arithmetic restrictions on actual phases, and exhaustive heights above 256: not tested.

Replay: `node modular-replay.js`; optional capped DFS: `node bounded-probe.js`. The distinctive new-to-this-log object is the residue-profile table; further literature review would be needed before a priority claim.
