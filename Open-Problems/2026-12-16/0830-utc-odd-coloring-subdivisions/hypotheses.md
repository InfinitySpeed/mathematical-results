# Hypothesis register

Four adaptive stages; 14 examined (including two scope/literature checks), 36 not tested. No claim that every planned hypothesis was run.

1. **Odd subdivision reduction is new** (Round 1 literature). Rejected: Proposition 1.8(ii).
2. **Proper conflict-free χ4 full subdivision remains a distinct question** (Round 1 literature). Verified Question 3.2 found; not a proof of absent literature.
3. **Each subdivision vertex forces its base endpoints to differ** (Round 2 local). Proved and included in literal witness check.
4. **A one-edge completion has at most one forbidden color at degree ≤4** (Round 2 local). Proved; 364 local fixed states through degree six include controls.
5. **The same local argument extends without change to degree five** (Round 2 local). False: a,a,b,b plus list {a,b}.
6. **A low spanning tree can be finished from a total-degree-one root** (Round 2 construction). Proved; checked in literal sweep.
7. **Every cycle closure relation is row- and column-total at low degree** (Round 3 cycle). Proved; 468 tables.
8. **A cycle with unequal consecutive lists contains a non-permutation relation** (Round 3 cycle). Proved; 468 tables.
9. **A sequence of total binary relations with one non-permutation always closes** (Round 3 cycle). Proved; 137080 non-permutation-containing cycle sequences.
10. **Every proper base coloring on every Eulerian one-subdivision extends** (Round 3 falsification). False: alternating base S(K5), 15 vertices; exhaustive check.
11. **At most one colored incident edge can always be avoided at a high vertex with a low neighbor** (Round 4 high vertices). Proved; forest controls.
12. **With two earlier high neighbors, two colors on low neighbors suffice** (Round 4 high vertices). Proved; high cycle and stacked triangle controls.
13. **A 4-chromatic base of maximum degree four has χ_pcf(S(G))=4** (Round 4 consequence). Proved via odd-cycle criterion and endpoint lower bound.
14. **The high–low conditions force a uniform four-color certificate at arbitrarily large maximum degree** (Round 4 synthesis). Proved; independent literal validation on 256 generated 4-chromatic bases.

## Not tested

15. Remove all restrictions on the high-induced graph.
16. Allow three earlier neighbors with one repeated assigned color.
17. Choose the base coloring to satisfy all low-neighbor palette conditions.
18. Run exact search on all six-vertex 4-chromatic bases.
19. Use a reserve-slot matching between high vertices and low components.
20. Replace each mixed cycle with a theta with two uniform-color cycles.
21. Characterize all bicolored-block constraints at fixed proper coloring.
22. Solve every low component when its block graph is a path.
23. Solve the remaining low-tree root cases by exact messages from high vertices.
24. Search for minimum 4-chromatic base witness requiring five colors.
25. Test 4-critical maximum-degree-five bases.
26. Test one-high-vertex 4-critical bases with disconnected low part.
27. Test two adjacent high vertices when their singleton reservations conflict.
28. Test degree-five vertices with exactly one off-cycle singleton.
29. Generalize low one-edge property to degree five with limited repetitions.
30. Characterize cycle relations for high/off-cycle degree five.
31. Use serial Kempe swaps to inject a mixed cycle into each low component.
32. Test random 4-regular graphs beyond five vertices.
33. Test positive-density 2-degenerate high sets without color diversity.
34. Characterize compatible three-color assignments of bipartite bases.
35. Compare known list-coloring variants quantitatively.
36. Find mandatory constraints on a minimum 5-requiring base.
37. Test 3-connected high cores with minimum degree three within H.
38. Extend to multigraphs with repeated edges.
39. Transfer to partial rather than full subdivisions.
40. Transfer to twice-subdivided edges.
41. Classify fixed four-color extension via parity and unique-count SAT.
42. Test randomized global edge-reservation with certifiable guarantees.
43. Derive parameterized algorithm by high-treewidth.
44. Derive sufficient bound from high-core arboricity.
45. Find weighted matching certificate for external edge reservations.
46. Combine cycle parity conditions across cut vertices.
47. Check necessary low-degree incidence near 4-critical obstructions.
48. Investigate proper conflict-free list schedules with noncommon palettes.
49. Look for a 4-chromatic gadget that forces a prescribed edge color.
50. Replace low-cycle proof by general polynomial or entropy argument.
