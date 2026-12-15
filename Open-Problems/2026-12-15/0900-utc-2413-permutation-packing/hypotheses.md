# Hypothesis ledger

A structural proof, a complete finite decision, or an explicitly scoped replay is counted once. Raw state counts and starts are not hypotheses.

| # | Scope | Hypothesis or check | Outcome |
|---:|---|---|---|
| 1 | Structural | C4 rotation preserves 2413 itself; test pattern and all maximizing witnesses | proved and replayed |
| 2 | Structural | Every qualifying n-permutation has a deletion at ceil((n-4)L/n) | proved by exact double count |
| 3 | Structural | Replacing the recursively rounded thresholds by one final rounding is always equivalent | refuted: n=16, L=283, m=14, recursive 157 vs direct 156 |
| 4 | Structural | For simple 2413 no occurrence can use two adjacent duplicate copies | proved using intervals of a simple permutation |
| 5 | Structural | Finite maximality implies d(u)-d(v) <= d(u,v) | proved by exact delete/duplicate gain; related literature credited |
| 6 | Algorithm | Every inserted-point contribution has exactly one of four deleted-rank cases | proved and cross-checked |
| 7 | Algorithm | All new counts can be recovered by at most one rectangle update per triple | proved; scored against direct quadruple count |
| 8 | Algorithm | Quotienting by rotation at every step cannot make a qualifying extension disappear | proved by lifting each rotation to one insertion in the representative |
| 9 | Control | Rectangle score agrees with literal occurrence count on independent finite insertions | 16016 initial comparisons, 40150 terminal comparisons |
| 10 | Control | With fixed lower witness, all surviving partial counts can be determined from exact prefix recurrence | proved; C++ pair and JS overlapping replays |
| 11 | Finite | At n=15 the 16-target chain has all published optimal parents only | confirmed: 64 rotation classes at score 213 |
| 12 | Finite | M(16)=283 | two exact replays |
| 13 | Finite | M(17)=355 | two exact replays |
| 14 | Finite | M(18)=451 | two exact replays |
| 15 | Finite | M(19)=558 | two exact replays |
| 16 | Finite | M(20)=691 | two exact replays |
| 17 | Exploratory | The first simple bounded JS encoding reaches a complete verdict at n=19 without more than 250000 classes | refuted; cap reached |
| 18 | Exploratory | The first simple bounded JS encoding reaches a complete verdict at n=20 without more than 250000 classes | refuted; cap reached |
| 19 | Nesting | Some n=16 optimum cannot extend to any n=17 optimum | proved from complete frontiers |
| 20 | Nesting | Some n=17 optimum cannot extend to any n=18 optimum | proved from complete frontiers |
| 21 | Nesting | Every n=18 optimum can extend to an n=19 optimum | proved from complete frontiers |
| 22 | Nesting | Some n=19 optimum cannot extend to any n=20 optimum | proved from complete frontiers |
| 23 | Nesting | No n=20 optimum can extend to an n=21 optimum | proved: all extensions <=832, literal witness 835 |
| 24 | Nesting | Every n=17 optimum deletes to an n=16 optimum | refuted: only 8 of 40 orbits |
| 25 | Nesting | Every n=20 optimum has an n=19 optimal parent | proved: 6 of 6 |
| 26 | Bounds | The n=21 ceiling from one-deletion averaging is attainable | refuted: 853 forces a parent at 691, whose extension is <=832 |
| 27 | Exploratory | The first native cap concludes order 21 at candidate cutoff 835 | refuted: size-16 layer reached 3265019 classes, no verdict |
| 28 | Witness | There exists a permutation of length 22 with 1009 occurrences | literal explicit witness; no upper bound from this test |
| 29 | Witness | There exists a permutation of length 23 with 1204 occurrences | literal explicit witness; no upper bound from this test |
| 30 | Witness | There exists a permutation of length 24 with 1438 occurrences | literal explicit witness; no upper bound from this test |
| 31 | Finite | M(21)=835 | full rectangle frontier gives 835; literal-bitset replay compared independently before release |
| 32 | Nesting | Some length-21 optimizer extends to a length-22 witness with 1009 copies | refuted: exact maximum over one insertion is 1007 |
| 33 | Nesting | Some length-20 optimizer extends by two insertions to reach 1009 copies at length 22 | refuted: exact local maximum 1006 over 1574 rotated length-21 intermediate classes |
| 34 | Bounds | The n=22 one-deletion ceiling 1020 is attainable | refuted: would force a maximum parent at 835, whose best child is 1007 |
| 35 | Follow-on | Third recursion bubble produces strict improvement | Not tested in this occurrence |
| 36 | Follow-on | Exact all-length family for optimizers | Not tested in this occurrence |
| 37 | Follow-on | Sharp asymptotic lower bound via a non-four-segment template | Not tested in this occurrence |
| 38 | Follow-on | Sharp asymptotic upper certificate with order 8 stationarity | Not tested in this occurrence |
| 39 | Follow-on | Complete n=22 frontier | Not tested in this occurrence |
| 40 | Follow-on | Complete n=23 frontier | Not tested in this occurrence |
| 41 | Follow-on | Complete n=24 frontier | Not tested in this occurrence |
| 42 | Follow-on | Exact asymptotic stability around the two-bubble candidate | Not tested in this occurrence |
| 43 | Follow-on | All large optimizers admit an alternating central structure | Not tested in this occurrence |
| 44 | Follow-on | General multi-deletion frontier theorem | Not tested in this occurrence |
| 45 | Follow-on | Optimal split by lower-rank pair geometry | Not tested in this occurrence |
| 46 | Follow-on | Improved certificate via nonoverlapping blocks | Not tested in this occurrence |
| 47 | Follow-on | Geometric classification of every orbit at all n | Not tested in this occurrence |
| 48 | Follow-on | Analytic zero-variance score identity | Not tested in this occurrence |
| 49 | Follow-on | Parametric recurrence around extrema for all n | Not tested in this occurrence |
| 50 | Follow-on | An independent Lean kernel replay of the finite certificates | Not tested in this occurrence |
