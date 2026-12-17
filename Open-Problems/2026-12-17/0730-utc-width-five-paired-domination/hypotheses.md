# Hypothesis ledger

16 tested, 34 not tested. Counts of lengths, edges or coefficients are verification counts, not extra hypotheses.

| Stage | Hypothesis | Result |
|---|---|---|
| 01 | Column mask transfer is bijective | proved and replayed |
| 01 | Independent vertex-first transfer produces identical arcs | 8,426 agreed |
| 01 | A width-three projection recovers the published formula | 28 matched lengths |
| 01 | A width-four projection recovers the published formula | 28 matched lengths |
| 02 | Even ceiling of 5n/4 is always attainable | refuted at n=16 by exact DP; not used for all lengths |
| 02 | Universal dual density 2/3 edges per column | integer potential certified |
| 02 | Width-five minima agree with even rounding of 4n/3 | proved for all n |
| 02 | Cost-three weight at n=4 can share the density pump's anchor | witness found |
| 02 | Cost-four weight at n=5 can share the density pump's anchor | witness found |
| 03 | Zero-slack components have branching | refuted; seven simple cycles |
| 03 | Every zero-slack solution has period three | refuted by two cyclic period-15 patterns |
| 03 | Endpoint certificates at zero slack are never duplicated | proved by comparing complete periods |
| 03 | Endpoint sets and matching witnesses always have the same count | refuted at n=4 |
| 04 | Slack-one matching counts are quadratic with period 15 coefficients | verified exact by rational-series certificate |
| 04 | Slack-two matching counts are quartic with period 15 coefficients, with finite exceptions | verified exact by rational-series certificate |
| 04 | A zero-edge characteristic denominator persists after truncating all slack above two | proved as the third power by block triangularity |

## Not tested in this pass

17. Human-only density proof (not tested; outside the completed proof).
18. Human-only critical-circuit classification (not tested; outside the completed proof).
19. Closed counts of distinct optimum sets n=1 mod 3 (not tested; outside the completed proof).
20. Closed counts of distinct optimum sets n=2 mod 3 (not tested; outside the completed proof).
21. Optimal matching count without the labelled origin (not tested; outside the completed proof).
22. Counting dihedral orbits (not tested; outside the completed proof).
23. Complement of optimal sets (not tested; outside the completed proof).
24. C5 bundles with row shift (not tested; outside the completed proof).
25. Bundles with reflection twist (not tested; outside the completed proof).
26. Cylinder width five path-column ends (not tested; outside the completed proof).
27. Cylinder width five path-row boundaries (not tested; outside the completed proof).
28. Transfer to torus width six (not tested; outside the completed proof).
29. Transfer to torus width seven (not tested; outside the completed proof).
30. Transfer to torus width eight (not tested; outside the completed proof).
31. Transfer to torus width nine (not tested; outside the completed proof).
32. Exact all-width lower envelope (not tested; outside the completed proof).
33. Stacking optimal rows across widths (not tested; outside the completed proof).
34. Effect of deleting a column edge (not tested; outside the completed proof).
35. Effect of deleting a row edge (not tested; outside the completed proof).
36. Minimal repair of one dropped matching edge (not tested; outside the completed proof).
37. Larger cycle rank of matching endpoints (not tested; outside the completed proof).
38. Frozen rows (not tested; outside the completed proof).
39. Minimizing number of selected horizontal edges (not tested; outside the completed proof).
40. Minimizing number of selected vertical edges (not tested; outside the completed proof).
41. One above optimum counts (not tested; outside the completed proof).
42. Two above optimum counts (not tested; outside the completed proof).
43. Unrestricted paired domination polynomial (not tested; outside the completed proof).
44. Generating function of optimum sets (not tested; outside the completed proof).
45. Locating-paired variant (not tested; outside the completed proof).
46. Induced paired variant (not tested; outside the completed proof).
47. Weighted paired domination (not tested; outside the completed proof).
48. Toroidal diagonal adjacency variant (not tested; outside the completed proof).
49. Layered higher-dimensional variant (not tested; outside the completed proof).
50. Perfect-matching robustness (not tested; outside the completed proof).
