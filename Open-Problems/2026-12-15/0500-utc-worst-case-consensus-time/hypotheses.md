# Hypothesis and baseline ledger

Five adaptive rounds. Rejected topic leads and scope checks are distinguished from proved new claims; unchecked ideas are not counted as experiments.

## Round 1

| ID | Idea | Status | Outcome |
|---|---|---|---|
| H1 | Wang–Tian tree-packing saturation is a genuinely open target | rejected before experiment | An existing public sparsity-matroid proof was found; not a new problem. |
| H2 | Brewster et al.'s exact star formula is a genuinely open target | rejected before experiment | Existing exact-star proof claim on aiXiv:2612.03681; not selected. |
| H3 | Switching to worst-case consensus leaves a precise pair of published exponent gaps | verified baseline | Primary PNAS Nexus discussion and supplement; general bounds separated from example families. |
| H4 | Push and pull count births/updates per vertex rather than elementary attempts | refuted by definition | The reference counts each attempted copy separately. The factor N is necessary when comparing to per-vertex clocks. |
| H5 | The 2014 study already proved the relevant universal exponents for all distinct initial labels | not supported | Its §VI calls the extremal cubic scaling an expectation after studying examples; the pull upper is separately immediate from Oliveira's conventional voter result. |
| H6 | An exact maximizer was resolved by the 2025 authors | not supported | Double star and barbell provide lower bounds; no exact-maximizer result used. |
| H7 | Directed worst-case consensus can use the same proof | not tested | Nonreversible chains and directed reachability outside scope. |
| H8 | Gaussian noise can preserve the same exponent | not tested | No random-rate perturbation model specified. |
| H9 | Synchronous consensus time follows without changes | not tested | Simultaneous moves can create periodic effects, not in this run. |
| H10 | A latest leading-constant result gives a stronger starting point | not tested | Targeted search for asymptotic exponents, not exhaustive leading-constant search. |

## Round 2

| ID | Idea | Status | Outcome |
|---|---|---|---|
| H11 | Backward ancestor counting matches the discrete forward label-count law | proved and checked | 1,680 exact distribution checks on 84 sampled graph records. |
| H12 | Poissonization at rate one preserves the expectation measured in attempts | proved | Condition on the independent number of exponential inter-event times used. |
| H13 | Push has stationary weight proportional to inverse degree | proved and checked | Detailed balance with q(x,y)=1/(N d(y)); exact rational network controls. |
| H14 | Pull has stationary weight proportional to degree | proved and checked | Detailed balance with q(x,y)=1/(N d(x)); exact rational network controls. |
| H15 | All two-lineage configurations have the same hitting dynamics as one walker | not tested as theorem | Used an independent killed two-walker system, not a single-walker replacement. |
| H16 | The exact-star coalescent recurrence provides a new theorem here | not tested | Already known and outside target. |
| H17 | Stationary weights can be ignored in resistance normalizations | refuted by normalization | Using unnormalized conductances requires the factor total weight; 1,568 exact identities. |
| H18 | Oliveira's coalescence bound applies to each of the two continuous generators | proved via hypotheses | Finite, connected, reversible generators; classical theorem, not a new general coalescence theorem. |
| H19 | The rate-one elapsed-time distribution equals that of the integer attempt count | refuted by clock difference | Means match. For quantiles use the discrete dual and escape proof, not equality of continuous and discrete laws. |
| H20 | Each color-frequency class on arbitrary graphs can be lumped exactly | not tested | No frequency-only Markov assumption used. |

## Round 3

| ID | Idea | Status | Outcome |
|---|---|---|---|
| H21 | An unweighted shortest path has at most three incident path vertices per exterior vertex | proved and checked | A separation of three or more along a geodesic would make a strict shortcut; 784 geodesic checks. |
| H22 | The induced path degree sum is linear in N | proved and checked | No chords and at most three neighbors per off-path vertex; avoids using maximum degree for every path edge. |
| H23 | The most unfavorable push edge resistance is N d(x)d(y) | proved | Use edge conductance mu(x) q(x,y); high-high edges dominate the construction. |
| H24 | The pull resistance is N per edge and every degree cap yields O(N^3 Delta) | proved | Use volume ≤ N Delta and path length ≤ N−1. |
| H25 | Replacing push resistance by the pull resistance preserves the bound graph by graph | refuted | The two reversible conductance networks differ unless degrees have a very special normalization. |
| H26 | Push has an unconditional O(N^3 Delta) upper bound | proved | Combine linear path-degree mass and total inverse-degree weight with Oliveira. |
| H27 | Worst-case exact constants follow from the path-resistance bound | not tested | The hitting-to-coalescence comparison uses a universal constant. |
| H28 | Degree interpolation can be normalized by a single idle mark without altering either endpoint | proved | Hölder bounds the sum of geometric interpolants of the two probability arrays. |
| H29 | The balanced midpoint rule suppresses all Delta dependence of the worst-case exponent | proved | Resistance ≤ N^2 and mass N; path/bottleneck gives matching cubic lower order. |
| H30 | Extend the same clocks to alpha outside [0,1] | not tested | Hölder no longer guarantees a rule without rescaling. |

## Round 4

| ID | Idea | Status | Outcome |
|---|---|---|---|
| H31 | A stationary-conditioned reservoir has probability of escape bounded by capacity flux | proved and checked | Count last successful departures; 1,080 exact time-step inequalities. |
| H32 | Two opposite reservoirs force a survival lower bound for full coalescence | proved and checked | 27 exact killed two-particle systems and separator proof. |
| H33 | A chain of high-degree hubs accumulates push resistance linear in N Delta | proved and checked | Direct series count after wiring the reservoir. |
| H34 | Dense reservoirs plus a long path yield the pull lower order at each degree cap | proved and checked | Exact degree and separator invariant checks. |
| H35 | Sparse and dense reservoirs may coexist without requiring different extremal graphs | proved and checked | Use distinct attachment vertices and put both serial bottlenecks in one graph; 12,038 parameter pairs. |
| H36 | Two simultaneously slow endpoint rules require opposing geometries and cannot share extremal order | refuted | The combined reservoir graph reaches the correct scale for both and uniformly for intermediates. |
| H37 | The construction works unchanged at degree cap 2 | refuted by degree requirement | Use the ordinary path and the same escape argument instead. |
| H38 | Rounding the construction preserves bounds for every sufficiently large N and every degree cap | proved and checked | Floor estimates in proof and literal graph generation. |
| H39 | The graph family is the unique maximizer modulo isomorphism | not tested | Only constant-factor extremality established. |
| H40 | Double stars are exact unrestricted push maximizers for every N | not tested | Asymptotic exponent does not establish a finite extremal value. |

## Round 5

| ID | Idea | Status | Outcome |
|---|---|---|---|
| H41 | Worst-case mean is order N^4 for both endpoint rules | proved | Degree cap N−1; matches prior example lower bounds, or follows from the joint family. |
| H42 | The full sharp degree-interpolation exponent is |2 alpha−1| | proved | Combine weight and resistance exponents and the joint family. |
| H43 | Every fixed quantile of the worst-case time has the same order | proved | Discrete escape lower tail and geometric upper tail from conditioning and Markov blocks. |
| H44 | Holding the degree cap fixed rules out a worst-case quartic time | proved | For fixed cap all rules have cubic worst case; paths suffice for the lower bound. |
| H45 | The lower curve determines the Pareto frontier of exact constants | not tested | Only the order is simultaneous. |
| H46 | The same method gives an exact constant for mixed dense and sparse reservoirs | not tested | No limiting coalescent proof here. |
| H47 | Worst-case time to k labels is sharp for growing k | not tested | Oliveira's partial-coalescence bound suggests a distinct project. |
| H48 | The minimum push consensus time over graphs is quadratic | not tested | Not a consequence of this worst-case result. |
| H49 | Weighted irregular graphs satisfy the same raw degree formula | not tested | The theorem uses simple graphs and their specific degree kernel. |
| H50 | The reproduction checks certify the continuous family without using the proof | refuted as validation method | Finite independent controls are secondary; analytic inequalities establish the uniform result. |

Total: 50 named entries, 6 literature or scope checks, 29 mathematical checks or proved/refuted claims, and 15 not tested. Replaying a parameter family is not a new hypothesis per parameter.
