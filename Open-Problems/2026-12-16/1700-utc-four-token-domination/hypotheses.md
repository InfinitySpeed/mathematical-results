# Hypothesis ledger

Four adaptive stages. Thirteen hypotheses were examined; H14–H50 were not tested. No seed change is counted as a new hypothesis.

| IDs | Exact test and outcome |
|---|---|
| H01–H03 | Stage 1: least-loss removal with recency-independent weighted fill; joint weighted swaps; least-loss removal with periodic full weight reset. All three ran 10,000 updates per cap at 45–38 unless a witness was found. Joint swaps found 45; no success at smaller caps. Caps are not refutations. |
| H04 | Stage 2: one hub copy suffices except for triples undominated by both even layers. True by exact case split on token layers. |
| H05 | Stage 2: improve with no selected ordinary quadruples. Impossible by deleting an edge from each residual triangle and applying Mantel; combined with Suvagiya gives exact no-A optimum. |
| H06 | Stage 2: improve with a minimum Turán triple family and no selected ordinary quadruple inducing a clique of H. Impossible by the two-transversal argument. |
| H07 | Stage 3: the elementary degree, completion, collision and triangle bounds alone rule out size 39. False: three profiles survive the aggregate arithmetic. |
| H08 | Stage 3: fixing one P edge and using the rounded pair-link demands excludes every remaining size-39 profile. True by two exact counts. |
| H09 | Stage 3: the same constraints exclude size 40. False: three profiles survive, with explicit mask counts. |
| H10 | Stage 4: exact triangle covering with A eliminates all size-40 necessary profiles. False: out of 11 canonical P-and-budget cases, three admit A in this necessary relaxation. |
| H11 | Stage 4: a cold binary linear set-cover solve at cap 44 returns a feasible set or exclusion within 30 seconds. No verdict. |
| H12 | Stage 4: a tighter cap 43 accelerates the binary linear pilot enough to give a verdict within 30 seconds. No verdict. |
| H13 | Stage 4: native tabu restarts and warm witnesses give a verified upper of 44 within the bounded replay. No verified witness; not a negative certificate. |

H14–H50 are untested. In particular no exact joint completion of the three size-40 survivors, and no search with certified exclusion at caps 41–44.
