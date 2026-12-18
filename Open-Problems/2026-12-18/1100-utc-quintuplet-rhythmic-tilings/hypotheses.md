# Adaptive ledger — 18 December 2026 at 11:00 UTC

**Round 1: force the small spectra.**
- H01: the interval for admissible step sizes contains exactly n nonmultiples for prime length p (proved).
- H02: every residue contains the same number of multiple-step progressions (proved).
- H03: the spectrum is unique for n≤p(p−1), and the two modes listed in the proof exhaust quintuplets at n=21,22,23,24 (proved).
- H04: smallest nontrivial orders can be ruled out by fully enumerating the forced spectrum (native exact cover and independent mask traversal; Node BigInt controls for the first 21 sizes).
- H05: reflection can halve one fixed mandatory step's start domain, without losing existence (proved). It cannot make a budget exit a proof.

**Round 2: exact initial boundary.**
- H06: use mandatory labels for each selected multiple step and for its assigned residue instead of an unconstrained multiple count (implemented; closes difficult initial instances).
- H07: reverse column tie resolution to confirm no dependence on a fixed branch order (tested).
- H08: a second representation keeping available-row masks matches primary/secondary dancing links (tested on the exclusion prefix).
- H09: necessary Hall matchings between remaining residue classes reject search states after all multiple progressions have been chosen (proved and exact rerun n=21,23 in mode M).
- H10: exact parity of residual primary columns can prune an inconsistent branch and bound residual affine enumeration at small nullity (proved and exact rerun n=21,23 in mode M).
- H11: splitting the largest chosen divisible step into its possible starts addresses the monolithic cutoff at n=24 (ran both search representations; see exact scope and statuses in the conclusion).

**Round 3: attack the upper boundary.**
- H12: randomized row order with all n nonmultiple steps allowed produces a witness in the tested bounded range (no witness; 30–43, four capped orders per n).
- H13: randomized fixed multiple-step sets with one assigned multiple row per residue produce a witness (bounded trial, no proof of nonexistence).
- H14: mixed-integer formulation with exact position coverage, optional distinct steps and residue quotas yields a witness at n=37,40,43,48 at the specified short limit (not found).
- H15: stochastic min-conflicts with fixed nonmultiple steps finds any perfect tiling in the sampled range up to 80 (not found).
- H16: allowing the optimizer to exchange chosen step labels within their permitted bucket improves the best heuristic residual (observed; no tiling).
- H17: exact repair of a bounded neighborhood of an almost-cover can certify a witness (two bounded pilots ran; no witness found).

**Round 4: replace the numerical heuristic.**
- H18: condition the weighted candidate count on the exact multiple-step residue balance (proved factor and evaluated).
- H19: conditional independent occupancy surrogate across the residue classes predicts the same crossing as the original model (false: 31 instead of 37).
- H20: residue rounding permits an independent finite count of allowed spectra using a subset DP (verified for 900 prime-length pairs p=2,3,5,7,11,13 and 1≤n≤150; distinct seeds not counted).

H21–H50 not tested. Bounds, complete searches, budget exits and heuristic predictions remain separate.