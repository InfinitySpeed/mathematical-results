# Five-mark difference triangle sets: quantitative trimming and two-hole fivefold lift

No new simultaneous exact order or full solution is claimed. This pass proves a quantified refinement of [Ayers's all-order approximation](https://aixiv.online/pdf/2612.04734v1) and a one-step bounded-defect transfer, and certifies two obstructions in the relative-cover template.

* From a jointly optimal n-ruler seed, retain N=n−k shortest rulers. Then D≤10N+9k and, for k≤n/2, S−(9N²+3N/2)≤8Nk+k²+5k/2. For small k the prior average-only argument gives 9Nk and scope 10N+10k. A constructive continued-fraction argument supplies explicit mesh bounds and an effective logarithmic-power convergence rate for every N.
* From any perfect n-ruler set (not necessarily jointly optimal), a shifted cyclic split gives 5n rulers with scope 50n+2 and total length exactly 9(5n)²+3(5n)/2+5n. Examples n'=30, 40, 50, 60, 100 were replayed exactly. This is a fixed additive scope defect, not a claim of optimal scope.
* No [1,4p] relative cover for p=6 or p=11; complete enumerations in two traversal orders. Higher p=16,21 searches timed out at their bounds. Local endpoint repairs did not yield a verified exact amplification.

Four iterations, 17 examined and 33 deferred. [State of the art](STATE-OF-THE-ART.md) · [Proofs](proofs/transfer.md) · [Replay](verification/replay.js) · [Ledger](hypotheses.md).