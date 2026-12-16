# Hypothesis ledger

14:00 UTC, 16 December 2026. Twenty-eight distinct scoped verdicts across four adaptive rounds; twenty-two proposed tests were not run to a verdict. Graph types, label profiles, arithmetic controls and independent replay are not counted as new hypotheses.

## 1. Test sparse paired cores

`K`: K4, `C`: C4, `D`: K4 minus an edge, `P`: P4, `S`: K1,3. Matched owners are connected by internally disjoint three-edge paths. Recomputed all vertex degrees after each insertion. Each row asks whether this exact block is 6-saturated and has the endpoint property.

1. KK: refuted (56 failed insertions; 8 failed endpoint checks).
2. KP: refuted (forbidden initial path; 8 failed endpoint checks).
3. KS: refuted (forbidden initial path; 12 failed endpoint checks).
4. CK: refuted (34 failed insertions; 4 failed endpoint checks).
5. CC: refuted (12 failed insertions; 0 failed endpoint checks).
6. CD: refuted (41 failed insertions; 6 failed endpoint checks).
7. CP: refuted (forbidden initial path; 4 failed endpoint checks).
8. CS: refuted (forbidden initial path; 8 failed endpoint checks).
9. DK: refuted (63 failed insertions; 10 failed endpoint checks).
10. DD: refuted (86 failed insertions; 12 failed endpoint checks).
11. DP: refuted (51 failed insertions; 8 failed endpoint checks).
12. DS: refuted (77 failed insertions; 12 failed endpoint checks).
13. PP: refuted (32 failed insertions; 4 failed endpoint checks).
14. PS: refuted (58 failed insertions; 11 failed endpoint checks).
15. SS: refuted (102 failed insertions; 16 failed endpoint checks).
16. K4+K3: refuted (36 failed insertions; 9 failed endpoint checks).
17. K4+K4 one missing port: refuted (63 failed insertions; 12 failed endpoint checks).
18. K4+K4 two missing ports: refuted (44 failed insertions; 12 failed endpoint checks).

## 2. Refine the core model

19. Clean cubic pieces can avoid all higher degrees: refuted by the exact profiles with zero boundary.
20. Clean cubic pieces may exceed two vertices per higher-degree incidence: refuted by the profile replay.
21. Clean cubic trees may exceed four vertices per three incidences: refuted by the same table restricted to trees.
22. A maximum-degree-three graph on more than six vertices can be 6-saturated: refuted by the supplementary relaxed whole-core filter (15 label survivors, each total order at most six).

## 3. Lift the accounting to arbitrary graphs

23. Clean high-core trees of excess one are possible: refuted by endpoint reachability into the sole special vertex.
24. Clean high-core trees of excess two are possible: refuted by the two-special path argument.
25. The global charging inequality n≤37Q+104 holds: proved by component and tree charging.
26. The global public lower leading coefficient can be raised to 93/74: proved by combining two inequalities in Q.

## 4. Retry low-density witnesses

27. Greedy repair of aligned paired C4s achieves a qualifying block by 25 edges: refuted for that fixed repair rule (12 failed insertions at 25 edges).
28. Greedy repair of a non-dihedral matching of paired C4s achieves the same: refuted for that repair rule (20 failed insertions at 25 edges).
A full branching repair walk was started and cancelled; it has no verdict. A crossed omitted-port template was an isomorphic control, not a new hypothesis. The three off-threshold templates were exploratory controls, not included in the count.

## Untested or unfinished

29. Full branching search through 25 edges from paired C4s (cancelled).
30. SAT search for the smallest repeatable 6-saturated block.
31. MILP formulation of path witnesses for all nonedges.
32. Replace one set of four hub incidences by a hub pair.
33. Join unequal-size high cycles via irregular hubs.
34. Use one clique filler in a minimal connected block.
35. Upper construction with average degree below three.
36. Radius-two rewiring around nonadjacent degree-four hubs.
37. Classify exact minimum for n=7.
38. Classify exact minimum for n=8.
39. Classify exact minimum for n=9.
40. Classify exact minimum for n=10.
41. Extremal 6-saturated graphs with one leaf.
42. Exact excess-three clean tree classification beyond necessary profiles.
43. Tighten the exceptional-component charge 104.
44. Charge degree-four–degree-four edges separately.
45. Couple two neighboring cubic pieces before charge allocation.
46. Make the cubic-prefix bounds jointly realizable across components.
47. Prove a matching block at the new slope.
48. Move the finite lemma to threshold seven.
49. Give a noncomputational proof of the cubic-piece inequalities.
50. Determine long-run residue corrections after an improved slope.
