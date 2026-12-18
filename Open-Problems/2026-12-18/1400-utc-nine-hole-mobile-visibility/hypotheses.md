# Adaptive ledger: 50 hypotheses, 40 assessed, 10 deferred

Each radial case changes the support orientations. Counts below are candidate configurations in bounded certificate searches, not free geometric order types or proof tests counted individually. A failed sufficient certificate is not a disproof of the underlying assertion.

| ID | Hypothesis | Outcome |
|---:|---|---|
| 1 | Mixed clean/inner matching of size five is always admissible | False: literal counterexample below. Two polygon crossings can coexist with a clean-endpoint incidence. |
| 2 | Hull 7, 9 holes with pure hull support and cover number ≥4 | No mobile tree found; 91 searched; 0 boundary masks skipped by diagonal cap. |
| 3 | Hull 8, 9 holes with pure hull support and cover number ≥4 | No mobile tree found; 15220 searched; 10 boundary masks skipped by diagonal cap. |
| 4 | Hull 9, 8 holes with pure hull support and cover number ≥4 | Certified 14 states; 125235 searched; 9 boundary masks skipped by diagonal cap. |
| 5 | Hull 10, 7 holes with pure hull support and cover number ≥4 | Certified 17 states; 230035 searched; 0 boundary masks skipped by diagonal cap. |
| 6 | Hull 11, 6 holes with pure hull support and cover number ≥4 | Certified 12 states; 62579 searched; 0 boundary masks skipped by diagonal cap. |
| 7 | Hull 9, 9 holes with pure hull support and cover number ≥4 | Certified 16 states; 170830 searched; 45 boundary masks skipped by diagonal cap. |
| 8 | Hull 10, 8 holes with pure hull support and cover number ≥4 | Certified 17 states; 767035 searched; 25 boundary masks skipped by diagonal cap. |
| 9 | Hull 11, 7 holes with pure hull support and cover number ≥4 | Certified 16 states; 964216 searched; 0 boundary masks skipped by diagonal cap. |
| 10 | Hull 8, type 2, nine holes with one anchor | Certified under cover ≥4; 16 states. |
| 11 | Hull 8, type 4, nine holes with one anchor | Certified under cover ≥4; 16 states. |
| 12 | Hull 8, type 8, nine holes with one anchor | Certified under cover ≥4; 16 states. |
| 13 | Hull 8, type 10, nine holes with one anchor | Certified under cover ≥4; 15 states. |
| 14 | Hull 8, type 12, nine holes with one anchor | Certified under cover ≥4; 25 states. |
| 15 | Hull 8, type 18, nine holes with one anchor | Certified under cover ≥4; 15 states. |
| 16 | Hull 8, type 20, nine holes with one anchor | Certified under cover ≥4; 24 states. |
| 17 | Hull 8, type 24, nine holes with one anchor | Cover ≥4 and weaker arc-only relaxation did not work; angular closure certified 19 states (1,241,380 candidates). |
| 18 | Hull 8, type 36, nine holes with one anchor | Certified under cover ≥4; 20 states. |
| 19 | Hull 8, type 42, nine holes with one anchor | Cover ≥4 and weaker arc-only relaxation did not work; angular closure certified 20 states (1,241,380 candidates). |
| 20 | Hull 8, type 44, nine holes with one anchor | Cover ≥4 and weaker arc-only relaxation did not work; angular closure certified 24 states (1,241,380 candidates). |
| 21 | Hull 7, type 2, nine holes with one anchor | Certified 18 states; 942382 searched. |
| 22 | Hull 7, type 4, nine holes with one anchor | No covering tree with present tests; 942382 searched. |
| 23 | Hull 7, type 8, nine holes with one anchor | No covering tree with present tests; 942382 searched. |
| 24 | Hull 7, type 10, nine holes with one anchor | No covering tree with present tests; 942382 searched. |
| 25 | Hull 7, type 12, nine holes with one anchor | No covering tree with present tests; 942382 searched. |
| 26 | Hull 7, type 18, nine holes with one anchor | No covering tree with present tests; 942382 searched. |
| 27 | Hull 7, type 20, nine holes with one anchor | No covering tree with present tests; 942382 searched. |
| 28 | Hull 7, type 42, nine holes with one anchor | No covering tree with present tests; 942382 searched. |
| 29 | Hull 8, type 2, eight holes with one anchor | Certified 15 states; 2790495 searched. |
| 30 | Hull 8, type 4, eight holes with one anchor | Certified 9 states; 2790495 searched. |
| 31 | Hull 8, type 8, eight holes with one anchor | Certified 18 states; 2790495 searched. |
| 32 | Hull 8, type 10, eight holes with one anchor | Certified 19 states; 2790495 searched. |
| 33 | Hull 8, type 12, eight holes with one anchor | No covering tree with present tests; 2790495 searched. |
| 34 | Hull 8, type 18, eight holes with one anchor | Certified 16 states; 2790495 searched. |
| 35 | Hull 8, type 20, eight holes with one anchor | No covering tree with present tests; 2790495 searched. |
| 36 | Hull 8, type 24, eight holes with one anchor | No covering tree with present tests; 2790495 searched. |
| 37 | Hull 8, type 36, eight holes with one anchor | No covering tree with present tests; 2790495 searched. |
| 38 | Hull 8, type 42, eight holes with one anchor | No covering tree with present tests; 2790495 searched. |
| 39 | Hull 8, type 44, eight holes with one anchor | Certified 10 states; 2790495 searched. |
| 40 | Convex 11-subset, not necessarily full hull, needs only six holes | Proved: one spare moves in the complement of each five-side matching. |
| 41 | Hull six with two interior anchors | Deferred, not tested. |
| 42 | Hull seven missing types with two anchors | Deferred, not tested. |
| 43 | Hull eight missing eight-hole types with two anchors | Deferred, not tested. |
| 44 | Smaller boundary covers with two arbitrary interior endpoints | Deferred, not tested. |
| 45 | Exact feasibility for rays with radial-distance constraints | Deferred, not tested. |
| 46 | Projection transfer retaining admissibility for exterior points | Deferred, not tested. |
| 47 | Replace the search certificates by explicit recurrent move patterns | Deferred, not tested. |
| 48 | Extend hull scaffold to convex layers with nonclean edges | Deferred, not tested. |
| 49 | Uniform order threshold across hulls three to seven | Deferred, not tested. |
| 50 | Exact order-10 census over every planar point order type | Deferred, not tested. |

## Four adaptive rounds

1. Mixed clean/polygon packing failed on the following literal coordinates after testing the proposed incidence cap. Restrict the point set to the ten endpoints used by the five holes; the two selected clean edges stay clean after deletion, and the other six endpoints are the same convex hexagon. Three matched sides and two clean edges still have a blocking pair.
2. Instead use a pure hull scaffold and demand a four-vertex cover for boundary holes. This works at m=9,10,11 but cannot move every hole in the bounded m=8 search. The pure 11-gon proof then removes the assumption that it is the outer hull.
3. Add one interior radial anchor and classify its complete angular patterns. Eight of eleven hull-eight types work under the stronger cover test. The missing three require allowing a three-vertex cover and excluding an off-support endpoint by angular intervals; all eleven then work.
4. Try the stronger eight-hole guarantee at m=8 and trade hull size against hole count at m=7. Six of eleven hull-eight types and one of eight hull-seven types certify. Remaining scopes are not disproved. Recheck all positive trees using the independent verifier.

Counterexample (original endpoint labels):
```json
{"pointIndices":[0,1,2,3,4,5,8,9,10,12],"points":[[10000,0],[-5000,8660],[-5000,-8660],[310,845],[-2451,938],[-2438,3850],[443,-2880],[3357,-3566],[-2136,-1561],[3649,-539]],"holes":[[0,12],[1,2],[8,10],[3,9],[4,5]],"blockingPair":[[0,4],[1,8]]}
```
