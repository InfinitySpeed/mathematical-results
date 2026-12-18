# Hypothesis and iteration ledger

Scheduled occurrence: 2026-12-18 18:00 UTC. Baseline snapshot: 22085cc6a09f08ec65556cfc0c79c706f4e80fd5. Tests are analytic except where the checker is indicated. Forty or fifty repeats of the same local predicate would not be separate hypotheses.

| ID | Round/dependency | Hypothesis assessed | Result/test |
|---:|---|---|---|
| 01 | 1 | Reciprocal top-t PM directly implies stability | Proved from rank gains, standard sufficient condition. |
| 02 | 1 | Its threshold is of order sqrt(N log N) with leading constant 1 | Proved by rank-score sandwich and the classical ER theorem. |
| 03 | 1 on 02 | Perfect reciprocal shortlist is necessary | False: 175 exact strictly ranked instances passed rescue at the same t where exhaustive H matching failed; H is the score-filter graph, not the full rank-t graph, so this only refutes necessity of the **score filter**. Necessity of literal rank-t shortlist also fails (see exact four-agent witness below). |
| 04 | 1 | Donor conflicts can be ignored | False: explicit four-agent rank check. |
| 05 | 2 on 04 | Keep ordinary low ranks; cover exceptions by directional rescue | Proved once donors are independent in the potential-block graph. |
| 06 | 2 | A path of length ≤3 to another marked vertex identifies unusable first steps | Two independent procedures agree on 10,499 path decisions. |
| 07 | 2 on 06 | After pruning, arbitrary donors are disjoint | Proved by length-two paths; 3,093 choices checked. |
| 08 | 2 on 06 | After pruning, arbitrary donors have no edges between them | Proved by length-three paths; checked on the same choices. |
| 09 | 2 on 07 | An original retained vertex has damage from just one distance-four component | Proved via ≤4-step walks, 17,943 checks. |
| 10 | 2 on 09 | At most one damage charge per U vertex | Proved under near-triangle exclusion; exact forest comparisons in checker. |
| 11 | 2 on 06 | Distinct rescue paths of length ≤3 to a single mark force short cycle nearby | Analytic path union, cycle length ≤6 at distance ≤3. |
| 12 | 3 on 10 | A low-mark degree event stays rare after prescribing bounded internal edges | Proved by counting only exterior edges. |
| 13 | 3 on 12 | Prescribing a growing tree certificate preserves the rarity independently at all marks | Proved for witness size O(sqrt(log N)); external unordered pairs disjoint. |
| 14 | 3 on 11,12 | A low vertex close to a short cycle is asymptotically absent | Proved by unicyclic witness counting. |
| 15 | 3 on 13 | Distance-four marked components stay below C log N/λ | Proved using connected witness trees. |
| 16 | 3 | Every vertex has enough directional candidates at pP=8 log N/N | Proved by binomial tail (near mean √log N candidates would not give this uniform guarantee). |
| 17 | 3 on 09,15 | Residual minimum degree remains a positive fraction of λ | Proved whenever C<aA². |
| 18 | 3 on 12,15 | Fraction removed tends to zero | Markov plus first moment on marks. |
| 19 | 4 on 17 | All small sets expand in residual despite data-dependent deletions | Proved via a hereditary small-set density prohibition on H. |
| 20 | 4 | No two disjoint linear-size sets fail to touch | Classical union-bound calculation; independent of donor choices. |
| 21 | 4 on 19,20 | Small expansion plus one large-set adjacency condition imply PM | Tutte argument, checked on 123 graphs and 2,015,232 deleted-set controls, plus direct matching recursion. |
| 22 | 4 on 05,21 | Lift graph procedure to actual ordinal profiles | Three uniform binomial quantile bounds plus direct rank check on 175 completed repairs. |
| 23 | 4 on 15,17 | λ=4√log N suffices | a=1/4 and C=3 satisfy both strict inequalities. |
| 24 | 4 on 13,17 | General constant criterion A² a(1−a+a log a)>1 | Combine strict inequalities for C; no optimality assertion. |

Literal shortlist negative control: take rankings 0:(1,2,3), 1:(2,0,3), 2:(1,0,3), 3:(0,1,2) at t=2. Agent 3 has no reciprocal top-2 edge. Matching 0–3, 1–2 is 2-stable: only 0 can gain two places, and 1 is already assigned first choice.

**25–50 not tested in this run.** Proposed directions, in order: (25) repair constants below the sufficient inequality; (26) tune the radius-four cluster threshold; (27) iterative size bins; (28) deletion via a random k-core; (29) separate donor and ordinary core expansions; (30) alternate preexisting stable partitions; (31) path-based absorbers; (32) random t fixed at 2; (33) random t fixed larger than 2; (34) logarithmic t; (35) near-square-root lower bound; (36) topology-conditioned lower bounds; (37) exact ordinal first moment; (38) second moment; (39) assignment via splitting markets; (40) lifted pair clusters; (41) spectral bounds on damaged graph; (42) resilience with bounded local vertex losses; (43) hazard-dependent ranks; (44) planted preference noise; (45) correlated symmetric tastes; (46) ties; (47) odd order and singles; (48) exact finite-size correction; (49) alternate algorithm time bounds; (50) use of publicly announced follow-up if released.
