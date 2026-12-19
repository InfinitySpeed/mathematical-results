# Hypothesis ledger

Four adaptive rounds, 25 assessed, 25 not tested. Input samples are not counted as hypotheses.

1. Round 1: **Matching necessity.** Proved using the predecessor of every nonroot independent vertex.
2. Round 1: **Matching alone.** False: complete bidirectional root/I split with a spare clique.
3. Round 1: **Equality obstruction requires a missing unused-clique interface.** Proved and tested by the literal rooted oracle.
4. Round 1: **Core-root slack avoids all extra cross assumptions.** Proved by an unused clique tail.
5. Round 1: **One outgoing independent root suffices to add a core tail.** Proved by one additional rooted segment.
6. Round 1: **Incoming edge from unused clique rescues equality.** Proved by forcing one match and inserting all surplus clique.
7. Round 1: **Outgoing edge from a nonroot independent vertex rescues equality.** Proved by appending to that terminal path.
8. Round 2: **Root factor at κ=α on arbitrary cross directions.** Proved from the exact rule and the independence boundary.
9. Round 2: **All k between α and κ have a factor.** Proved by two Hall matchings.
10. Round 2: **At most one independent vertex per branch.** Proved by removing first matching image before the second.
11. Round 2: **Independent-root matching chosen without disjoint reservations.** Not sufficient to ensure at most one I vertex, as one clique endpoint may be matched twice.
12. Round 2: **Degree condition suffices without computing global connectivity.** Proved with the exact boundary clause.
13. Round 2: **Literal archive oracle agrees with all rooted certificate outcomes.** Confirmed on 239682 root sets.
14. Round 3: **Cycle-to-free-clique predecessor reroute.** Proved by breaking the cycle into a path.
15. Round 3: **Dual successor reroute.** Proved.
16. Round 3: **Stuck cycle rows saturate each direction image.** Proved by counting available neighbors.
17. Round 3: **Two stuck cycles merge.** Proved by exchanging predecessors.
18. Round 3: **One leftover clique singleton prevents the naive clique cycle.** Confirmed; an incident arc repairs it under κ≥α.
19. Round 3: **Two-cycle bound when all surplus components are singletons.** Proved by concatenation and singleton repair.
20. Round 3: **Minimum semidegree |I| alone suffices for Hamiltonicity.** Refuted by the exact literal optimum two on the relaxed example.
21. Round 4: **Strict minimum semidegree gives one cycle.** Proved and construction replayed.
22. Round 4: **Outside independent vertices cannot use cycle-clique sites.** Proved by a predecessor or successor exchange.
23. Round 4: **Equality in the cluster-size bound can survive.** Refuted by the exterior complete-cross splice.
24. Round 4: **Clique excess zero and one are Hamiltonian under the threshold.** Proved by strict size bound and replayed.
25. Round 4: **Hamiltonicity for small tight instances without using switches.** Confirmed 34408 sample inputs by different exact subset oracle, not all sizes.

## Not tested

26. k<i complete criterion (not tested).
27. prescribed terminal sets (not tested).
28. prescribed root-terminal pairing (not tested).
29. rooted equal-length factors (not tested).
30. upper bounded path lengths (not tested).
31. weighted minimum-cost rooted factors (not tested).
32. simultaneous factors with disjoint arcs (not tested).
33. several independent sides (not tested).
34. semicomplete core (not tested).
35. transitive core (not tested).
36. arbitrary tournaments as core (not tested).
37. core with a forbidden digon matching (not tested).
38. core with bounded missing arcs (not tested).
39. ordered clique modules (not tested).
40. clique sum of split cores (not tested).
41. cross-degree average hypothesis (not tested).
42. minimum total degree instead of semidegree (not tested).
43. one-sided semidegree in rooted theorem (not tested).
44. Hamiltonicity at clique excess two (not tested).
45. Hamiltonicity at larger clique excess (not tested).
46. sharp necessary cut set for Hamiltonicity (not tested).
47. cycle factors with prescribed coverage (not tested).
48. Hamilton-connected version (not tested).
49. two prescribed arc-disjoint Hamilton cycles (not tested).
50. exact count of rooted factors (not tested).
