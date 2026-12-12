# Hypothesis ledger

For computational rows, the replay prints the first counterexample when there is one. “Checks” is the count of eligible evaluations, which can count several vertices or pairs in one graph. Several first-round assertions are controls or deductions from the baseline, not original claims.

## 1. Recover local arc counts, separating variance from the saturated case

The deficit identity led to inspecting when every permitted local arc is present.

| ID | Assertion under test | Eligible checks | Falsifications | Status |
| --- | --- | ---: | ---: | --- |
| H01 | Nonempty P implies q>=1 | 257524 | 0 | No counterexample in screen |
| H02 | P size at most 2q-1 | 257524 | 0 | No counterexample in screen |
| H03 | P fits inside the trap | 257524 | 0 | No counterexample in screen |
| H04 | Source out-neighborhood fits in the trap | 257524 | 0 | No counterexample in screen |
| H05 | Local arc capacity dominates sum of source outdegrees | 257524 | 0 | No counterexample in screen |
| H06 | Arc count deficit includes source excess | 257524 | 0 | No counterexample in screen |
| H07 | Exact unsaturated capacity deficit identity | 257524 | 0 | No counterexample in screen |
| H08 | If capacity is saturated then source excess is zero | 22334 | 0 | No counterexample in screen |
| H09 | Saturated P induces a tournament | 22334 | 0 | No counterexample in screen |
| H10 | Saturated P sends every arc to the rest of the trap | 22334 | 0 | No counterexample in screen |
| H11 | Saturated P is regular internally | 22334 | 0 | No counterexample in screen |
| H12 | All q=0 traps are bare out-neighborhoods | 14688 | 0 | No counterexample in screen |
| H13 | All q=1 sources in P have minimum outdegree | 20033 | 0 | No counterexample in screen |

## 2. Saturation and overlap

Unsaturated target sets do occur. Saturation gives a regular tournament and a complete outgoing cut; when direct samples did not exercise overlap, the overlap questions were resolved analytically rather than counted as nonvacuous simulations.

| ID | Assertion under test | Eligible checks | Falsifications | Status |
| --- | --- | ---: | ---: | --- |
| H14 | All nonempty P are saturated | 257524 | 235190 | Refuted |
| H15 | Saturated q=1 implies a singleton | 20033 | 0 | No counterexample in screen |
| H16 | Saturated q=2 implies a directed triangle | 2301 | 0 | No counterexample in screen |
| H17 | Saturated q=2 external set is common to the triple | 2301 | 0 | No counterexample in screen |
| H18 | Two distinct targets cannot have the same trap | 847377 | 0 | No counterexample in screen |
| H19 | Two distinct saturated q=2 triples are disjoint | 0 | 0 | Proved, including q=2 |
| H20 | One saturated q=2 triple identifies its target | 2301 | 0 | No counterexample in screen |
| H21 | Saturated q=2 triangle arcs force overlap delta-1 | 2301 | 0 | No counterexample in screen |
| H22 | Different saturated traps through one vertex have nested successor sets | 0 | 0 | Proved by the crossed outgoing-arc argument |
| H23 | Distinct same-q saturated traps are disjoint | 2511 | 0 | No counterexample in screen |
| H24 | A saturated block reconstructed from its local successors | 2301 | 0 | No counterexample in screen |
| H25 | All saturated blocks of q>=2 are disjoint across sizes | 0 | 0 | Proved by trap containment and the tournament degree contradiction |
| H26 | Every vertex in a saturated q=2 block is Seymour | 2301 | 0 | No counterexample in screen |

## 3. Aggregate budgets and degree constraints

Disjoint saturated sets limit the extra target capacity; this yielded the indegree-deficit theorem. Some plausible rules about minimum-indegree witnesses fail on small actual graphs.

| ID | Assertion under test | Eligible checks | Falsifications | Status |
| --- | --- | ---: | ---: | --- |
| H27 | Double counting unreachable pairs agrees | 63092 | 0 | No counterexample in screen |
| H28 | Slack sum equals n(n-1-delta)-m | 63092 | 0 | No counterexample in screen |
| H29 | For every vertex \|U\| exactly equals n-1-degree-\|N2\| | 63092 | 0 | No counterexample in screen |
| H30 | Global budget I <= Q + saturated-q2 + higher slack | 63092 | 0 | No counterexample in screen |
| H31 | Saturated-q2 sum bounded by floor(number of min-outdegrees/3) | 63092 | 0 | No counterexample in screen |
| H32 | No graph at boundary with q<=2 lacks a Seymour vertex | 9254 | 0 | Proved in the stated restricted case |
| H33 | Every min-outdegree vertex is Seymour at boundary with q<=2 | 9254 | 0 | No counterexample in screen |
| H34 | Every min-indegree vertex is Seymour at boundary with q<=2 | 9254 | 5445 | Refuted |
| H35 | If q<=2 at boundary then at least one minimum-outdegree source is Seymour | 9254 | 0 | No counterexample in screen |
| H36 | At least two Seymour vertices in the min-indegree class at the boundary | 9254 | 3954 | Refuted |
| H37 | At boundary with q<=2 a Seymour vertex can be chosen at both min degrees | 9254 | 3768 | Refuted |
| H38 | Boundary q<=2 with regular in/out: all vertices are Seymour | 1092 | 0 | No counterexample in screen |
| H39 | Replacing exact N2 by all two-walk endpoints never changes its size | 63092 | 52691 | Refuted |

## 4. Challenge the apparent boundary structure

The restricted theorem survives, but out-regularity, maximum-outdegree witnesses, and module-only restrictions do not follow. Further work must address indegree deficit rather than rely on the special generators.

| ID | Assertion under test | Eligible checks | Falsifications | Status |
| --- | --- | ---: | ---: | --- |
| H40 | At every boundary graph some q=2 target is nonempty and unsaturated | 17447 | 4031 | Refuted |
| H41 | Every boundary graph with q<=2 has an edge with no two-walk return | 9254 | 1276 | Refuted |
| H42 | Boundary q<=2 has a Seymour vertex in every strongly closed class | 9265 | 0 | No counterexample in screen |
| H43 | At the boundary existence of a saturation triangle forces out-regularity | 2244 | 2124 | Refuted |
| H44 | A bad vertex at the boundary always has indegree below delta | 17447 | 12031 | Refuted |
| H45 | A good boundary vertex can always be chosen with maximum outdegree | 9254 | 3970 | Refuted |
| H46 | A good boundary vertex can always be chosen with maximum indegree | 9254 | 0 | No counterexample in screen |
| H47 | Boundary q<=2 forces missing edges to be a union of paths/cycles | 9254 | 0 | No counterexample in screen |
| H48 | Every boundary graph with q<=2 has adjacent non-Seymour vertices | 9254 | 7193 | Refuted |
| H49 | Near-boundary target P is always a module of the underlying graph | 25291 | 22668 | Refuted |
| H50 | Every boundary graph with q<=2 has exactly one Seymour vertex | 9254 | 9245 | Refuted |
