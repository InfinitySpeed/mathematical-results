# Four adaptive passes — 17 assessed, 33 not assessed

| ID | Idea, dependency and actual check | Status |
|---|---|---|
| 01 | All cube copies are coordinate faces; propagate opposite edge directions. | Proved |
| 02 | Simultaneous projections, not just one; derive exact face distance and independently replay closed neighborhoods. | Proved |
| 03 | Two complementary rows suffice at m=2,3; radius/volume proof. | Proved |
| 04 | Four rows suffice at n=5,m=4; normalized row enumeration and explicit witness. | Confirmed |
| 05 | The four-row construction extends to n=6; exhaustive row search and cut-type proof. | Refuted |
| 06 | One more row suffices at n=6; direct five-row witness and replay. | Confirmed |
| 07 | Every column of an optimal four-row system is balanced; slice volume. | Proved |
| 08 | Every 4-column profile with at least two types works; two pairs fail. | Refuted |
| 09 | Classification by the three balanced cut types; all allowed profiles verified by case proof. | Proved |
| 10 | Five rows suffice at n=7; normalized multiset search and independent reverse oracle. | Refuted |
| 11 | Six rows suffice at n=8; two column enumerators produce witnesses. | Confirmed |
| 12 | Six rows extend to n=9; checked the full normalized prefix spaces in both orders. | Refuted |
| 13 | Uniform constant-size solutions may exist at fixed m≥4; complement-type repetition refutes. | Refuted |
| 14 | Logarithmic sufficiency for every fixed m; union bound over all targets. | Proved |
| 15 | Extended Hamming code achieves equality after adjoining one column; distance proof and t=2,3,4 literal puncturing. | Confirmed (known k=1 scope) |
| 16 | Hamming equality can extend to two extra columns; five-distance and packing contradiction with integer controls. | Refuted for m>3 |
| 17 | m=3 is not exceptional in that barrier; complementary rows and zero packing slack refute. | Refuted |

IDs 01–06 first pass, 07–09 and 13–14 second, 15–17 third, 10–12 with independent reverse replication fourth. IDs 18–50 not assessed: sharp log coefficient, rate bounds, general agreement classification, longer codimension-four thresholds, polynomial constructions and covering-array comparisons; no claim is made for those directions.

Row subsets (translation to include zero) checked: 455, 4,495, 39,711, 31,465, 595,665; 7,644 projection-vs-literal controls. Independent cut-column prefix enumerations visited 177/1,579/41,534 admissible nodes at sizes 4/5/6 in both orders; 932,416 and 1,119,334 attempted new quadruple constraints, respectively. Hamming punctures: 525,344 directly checked target counts.