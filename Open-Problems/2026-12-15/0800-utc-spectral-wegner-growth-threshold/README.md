# Spectral Wegner: six larger equality intervals and a sharp growth transition

* **Full fixed-power equality** now holds for k=3 through 8 at respective caps 2.135126…, 2.128495…, 2.125019…, 2.123209…, 2.122277…, and 2.121803… (exact algebraic thresholds in the proof). Each improves the earlier all-power cap 3/sqrt(2) ≈ 2.121320….
* **Sharp transition:** below or at 3/sqrt(2), the extremal clique and color counts grow subexponentially with the power. At every larger fixed radius they grow exponentially. Immediately above the threshold, both lower/upper exponential rates have the same sharp first-order equivalent: (log 2)^2 divided by 2 log(1/(r−3/sqrt(2))).
* **Cyclic boundary:** at 3/sqrt(2), order of a diameter-k graph, clique number, chromatic number and ball volume all have optimal cyclic leading coefficient 3 times k. For the cyclic diameter profile the error term has exact order sqrt(k).

This does **not** solve the full spectral Wegner conjecture. In particular k≥9 beyond the published radius remains open; a small rationally certified example shows why the new depth-one coloring argument does not automatically cover k=9.

* [Dated state of the art](STATE-OF-THE-ART.md)
* [Proofs, exact cutoffs and scope](RESULT.md)
* [Fifty-hypothesis ledger](hypotheses.md)
* [Exact arithmetic and graph-coloring controls](verification/replay.js)

Replay with Node, no dependencies:
```sh
node verification/replay.js
```
