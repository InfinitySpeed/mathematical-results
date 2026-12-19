# Four adaptive rounds

23 assessed; 27 not tested. Computational trials, graph masks, or coefficient checks are not counted as separate hypotheses.

Round 1 — probe for improvements before attempting a classification.
1. Equal weights on cycles reproduce the staircase (checked against the formulas).
2. Integer perturbations of order-four templates enter the sum≥9/8 region (negative on the denominator-40 grid).
3. Order-five templates on this grid improve the known higher-degree corner (negative).
4. Order-six templates on this grid enter the strict target quadrant (negative).
5. Order-seven templates on this grid improve the existing orange envelope (negative).
6. Perturbing weights and edges together finds a stronger obstruction than the old staircase and orange envelope at scanned targets (negative on the defined search; not a certificate).
7. A failure to find improvements implies weighted examples are exhausted (rejected; grids and search alone cannot prove this).

Round 2 — reduce both parameters before searching exactly.
8. The sum of both minima forces a common lower bound on each individual weight (proved).
9. That bound alone permits a nine-vertex model (yes as a weight pattern, not a graph).
10. The complement minimum rules out degree four (proved).
11. The original minimum bounds the number of nonneighbors by four (proved).
12. Those degree bounds rule out order nine (proved).
13. An order-eight valid model must be cubic (proved).
14. An order-eight cubic model has first minimum at most one half (proved by summing closed masses).

Round 3 — exact arithmetic after order reduction.
15. A common margin variable detects the strict quadrant (proved and implemented).
16. Order-four eligible graphs all exclude margin above one (certified).
17. Order-five eligible graphs all exclude it (certified).
18. Order-six eligible graphs all exclude it (certified).
19. More than one eligible seven-vertex graph reaches the strict quadrant (refuted by certificates).
20. The thirty-seven eligible graphs of smaller orders and twenty other eligible seven-vertex graphs can be eliminated without trusting simplex arithmetic (certified by separate exact replay; 57 eliminations in total, one bound on the exception).

Round 4 — determine the actual frontier on the retained graph.
21. An exact linear inequality matching the known construction bounds the whole remaining quadrant (proved).
22. The symmetric weight pattern exhausts equality (proved via all tight neighborhoods).
23. All strict-dominance thresholds below the line are attained by rational weights (proved).

Deferred 24–50: extending exact classification to the strips a≤1/2 or b≤3/5; the diagonal and equality boundary outside this quadrant; other sums; higher order templates with no minimum-weight bound; finite sharp degree pairs; alternate invariant components; overlapping blocks; non-clique blocks; asymmetric edge exceptions; component counts; move diameter; multi-edge exchanges; critical buffers; neighborhood union stability; certificate sizes; exact rational step frontier outside the quadrant; randomized constructions beyond annealing; mixed sizes in interfaces; unequal graph orders; directed analogues; parallel edge variants; vertex-deletion connectivity; large lower degree subregions; exact graph pair classifications outside weighted model; and the full connectivity phase diagram.
