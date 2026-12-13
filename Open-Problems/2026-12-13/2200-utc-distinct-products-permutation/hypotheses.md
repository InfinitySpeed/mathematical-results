# Adaptive ledger: 22:00 UTC

Four stages, 14 distinct investigated questions. The remaining 36 of the notional 50 were not pursued. Multiple integer sizes or search nodes do not count as separate hypotheses.

| Round | Question | Disposition |
|---|---|---|
| 1 | Is the optimum exactly a minimum-label perfect matching? | Reproduced the known Hall equivalence. |
| 1 | Does covering every row suffice? | Refuted: at n=44 row-cover optimum is 10, permutation optimum 11. |
| 1 | Is a proposed solver incumbent a true permutation? | Directly reconstructed and checked every displayed witness. |
| 2 | Can an exact scaled row-dual weight certify lower bounds? | Yes; it closes 46, 48 and 54 by itself. |
| 2 | Must a feasible label contribute enough residual weighted mass? | Proved exact branch pruning inequality. |
| 2 | Can a Hall obstruction in all remaining labels close a branch? | Proved, and independently checked literal deficient sets. |
| 2 | Can a Hall cut also provide branch choices after all rows are covered? | Proved using edges escaping the present Hall neighborhood. |
| 3 | Can the public endpoint 44 be replayed independently? | Yes; exact search and literal matching. |
| 3 | Can finite exact values be extended consecutively? | Yes; all ten at 45–54. |
| 3 | Can the sequence decrease immediately after 45 or 53? | Yes: the two newly proved drops have size one. |
| 4 | Is the consecutive difference ever larger than one in modulus? | No; general append/delete argument. |
| 4 | Can an exact drop happen at a prime index? | No; a private product pays for removing its prime vertex. |
| 4 | Can all atomic vertices be paired or fixed without losing optimality? | Yes; exact peeling formula. |
| 4 | Can the finite safety checks be replayed with a different matching kernel? | Yes; recursive augmenting paths first, breadth-first plus explicit Hall verification in the final verifier. |

The asymptotic exponent was not improved. No asserted exact values beyond n=54.
