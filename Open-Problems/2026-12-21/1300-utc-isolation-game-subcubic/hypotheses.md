# Adaptive ledger

Four rounds, **15 tested, 35 not tested**. Controls, finite tests and proofs are distinguished.

| ID | Stage | Hypothesis or check | Outcome |
|---|---:|---|---|
| 01 | 1 | Canonical leaf growth gives the public tree counts. | Verified by counts, and exhaustiveness is proved in RESULT. |
| 02 | 1 | Vertex-state and edge-state minimax agree. | Exact exhaustive cross-check on orders 3–14. |
| 03 | 2 | Unrounded 3n/7 bound for Dominator on all subcubic census trees. | Finite census only. |
| 04 | 2 | Rounded 3n/7 bound for Staller on those same trees. | Finite census only. |
| 05 | 2 | Staller-start value is never smaller there. | Finite census only; not a theorem for all orders. |
| 06 | 2 | Starter gap at most one. | Known control, not a new result. |
| 07 | 3 | Equal-tooth combs give a strict violation. | None in stated grid. |
| 08 | 3 | Alternating tooth lengths produce a strict violation. | None in stated grid. |
| 09 | 3 | A single degree-three spider can violate a target. | None in stated grid. |
| 10 | 3 | A bridge between two branching vertices with unequal terminal lengths can violate a target. | None in stated grid. |
| 11 | 4 | Five new pendant vertices cost at most two turns. | 847 exact rooted controls for each starter, no proof. |
| 12 | 4 | Seven new pendant vertices cost at most three turns. | Refuted for both starters. |
| 13 | 4 | Two new pendant vertices cost at most one turn. | Refuted for both starters; degree-two Staller test alone passed finitely. |
| 14 | 4 | One pendant vertex can decrease either game value. | Refuted by the general bridge argument. |
| 15 | 4 | Monotonicity extends from paths to arbitrary gadgets attached by one bridge. | Derived from continuation and dominated moves. |

H16–H50: **untested**, reserved; no counts inferred from additional parameter settings.
