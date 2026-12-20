# Four rounds: 25 assessed, 25 deferred

## 1. Literal residue geometry and greedy hypothesis
1. Translate the run to a fixed starting point: yes, by taking every chosen residue along with it.
2. Count a class using only its occupancy as a quotient interval: exact.
3. Full cyclic coverage iff total weighted capacity is at least K: proved (necessity by union bound; sufficiency by disjoint top-down placement).
4. Largest-current-occupancy choice is safe: proved by a subtree exchange, then tested against literal subset unions.
5. The same choice is safe for any noninterval target: false, modulus-12 obstruction in the proof.
6. Ties need special structure: false, translation exchanges equal-size quotient intervals.
7. Precise occupancy orientation within an interval is required: false, both literal and tree controls agree.

## 2. Compress the greedy pass
8. Every surviving class at a fixed level has one of two counts: proved.
9. Count high children by one mixed-radix digit plus the previous high bit: proved.
10. Store identities of surviving classes: unnecessary for deciding coverage.
11. Fold the count into a scalar reflected recurrence: proved.
12. Unfold it as suffix inequalities: proved.
13. Optimize the highest digit first without backtracking: proved by filling low digits with zero.
14. Restrict proof to equal prime radices: unnecessary; proof and mixed-radix controls apply.
15. Restrict each quota below its local radix: unnecessary for the main formula, DP replay includes larger allowances.

## 3. Arithmetic cross-checks and negative formulas
16. Formula agrees with the published prime case: exact.
17. Formula agrees with the published length-four cases: exact over the period.
18. Computing from the raw n rather than its digits changes the answers: false, all tested periods agree.
19. A fixed T alone determines R*: false, direct prime-power examples.
20. The possible R* values at fixed T always form an interval: false, binary depth six and T=3 gives {3,5,7}.
21. Formula is usable beyond explicit enumeration: exact frontier checks through 5,443-bit moduli, without residue enumeration.

## 4. Extremal schedules
22. Moving a token to a coarser level can reduce R*: false; 6,484 moves checked and proof given.
23. Fixed-budget maximum occurs with coarse-first allocation: proved, explicit formula and 72 budget controls.
24. Fixed-budget minimum occurs with fine-first allocation: proved and included in those 72 controls.
25. Largest gap over one period has a short exact formula: proved via attainability of every quota vector and the fully filled quota.

The literal subset method and the quota-vector tree DP are independent of the greedy digit extraction. Counts: 265 literal cases/10,430 intermediate unions, 300 independent tree instances/12,052 target intervals, 500 exact large cases, 295 arithmetic period examples, 1,612 fixed-budget quota vectors. No evaluations here demonstrate the paper's threshold for actual packings.

Deferred 26–50: general mixed-prime hole lattice; exact n0(3); exact n0(4); shortest Langford threshold at 3; shortest Langford threshold at 4; first quintuplet beyond prior search; first sextuplet; arbitrary non-chain residue packing; fast mixed-divisor residue dual; integrality of a non-chain LP; joint constraints for two p-adic trees; exact per-period gap histogram; closed fine-first extremum; goal-conditioned covering variants; noncontiguous targets beyond the counterexample; interval weights; multiple interval targets; signed coverage; exactly constrained multiplicity; constructive compressed witnesses for each t; coefficient bit complexity; online updates to quotas; product partial order; independent proof formalization; generalized upper bound for composite k from multi-prime packing.
