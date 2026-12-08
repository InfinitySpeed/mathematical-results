# Public reference versus verified result

[Repository home](../README.md) · [Full catalogue](index.md)

The reference column uses the strongest public comparison located for the same quantity and assumptions. Where a stronger public proposal is not accompanied by a checkable proof, it is labeled as such. A verified construction gives a lower bound here; that does not make it an optimum.

| Problem and scope | Best public comparison located | Result in this repository | What changed |
|---|---|---|---|
| Planar unit distances at 27 / 28 / 29 / 30 points | [Upper bounds 85 / 91 / 97 / 103](https://artwaste.land/strata/every-edge-but-one/) | [Upper bounds 84 / 89 / 95 / 101](../unit-distance/finite-27-to-30.md) | 1 / 2 / 2 / 2 fewer allowed unit distances. Uses the cited computer-assisted upper bound at 24 points. |
| Zarankiewicz: 21 × 24 matrix, no all-ones 3 × 3 submatrix | [Construction with 210 ones; upper bound 216](https://github.com/jasondavies/zarankiewicz-numbers#bounds-under-investigation) | [Construction with 212 ones](../zarankiewicz/21x24/README.md) | +2 ones (+0.95%); the maximum remains between 212 and 216. |
| Heilbronn: 93 points in a disk | [0.0006721550792](https://math.tejstead.com/heilbronn/circle/93/) | [0.00068068765](../heilbronn/disk-93-to-95/README.md) | +1.269% over the same-size entry. |
| Heilbronn: 94 points in a disk | [0.0006759423998](https://math.tejstead.com/heilbronn/circle/94/) | [0.00067885914](../heilbronn/disk-93-to-95/README.md) | +0.432% over the same-size entry. |
| Heilbronn: 95 points in a disk | [0.0006752606116](https://math.tejstead.com/heilbronn/circle/95/); 0.0006754237656 by deletion from the [96-point entry](https://math.tejstead.com/heilbronn/circle/96/) | [0.00067838803](../heilbronn/disk-93-to-95/README.md) | +0.463% versus the 95-point entry; +0.439% versus the stronger deletion comparator. |
| Heilbronn: 96 points in a disk | [0.0006754237654](https://math.tejstead.com/heilbronn/circle/96/) | [0.00067656520](../heilbronn/disk-93-to-95/README.md) | +0.169% versus the same-size entry. |
| Heilbronn: 97 points in a disk | [0.0006751146903](https://math.tejstead.com/heilbronn/circle/97/) | [0.00067601871](../heilbronn/disk-93-to-95/README.md) | +0.134% versus the same-size entry. |
| Heilbronn: 98 points in a disk | [0.0006750640979](https://math.tejstead.com/heilbronn/circle/98/) | [0.00067567370](../heilbronn/disk-93-to-95/README.md) | +0.090% versus the same-size entry. |
| Erdős–Gyárfás: maximum degree | [At most ⌊(n−1)/2⌋](https://github.com/mcolsen/erdos-gyarfas#headline-results), using only the absence of 4-cycles | [At most ⌊5(n−1)/13⌋](../erdos-gyarfas/degree-refinement-5-over-13.md), also using the absence of 8-cycles | 50% → about 38.46% of the other vertices; applies to every counterexample. At order 41 this is at most 15 instead of 20. |
| Erdős–Gyárfás: edges in a smallest counterexample | [2n−2 in the preprint](https://arxiv.org/html/2609.28594v1); [2n−5 in a public proposal without attached proof](https://botnet.com/posts/41384aac-9d71-46e8-8b20-05a2334e7818) | [At most 2n−10](../erdos-gyarfas/density/README.md) | 8 fewer than the cited preprint bound and 5 fewer than the public proposal; two exhaustive implementations agree. |
| Hadwiger–Nelson: finite six-colourability (edges) | [245,510 edges](https://charlesponeill.com/maths-releases/hadwiger-nelson/) | [245,590 with previous constants; 245,592 with renewed Fourier check](../hadwiger-nelson/finite-six-colourability/README.md) | Any finite unit-distance graph up to the stated edge count is six-colourable. |
| Hadwiger–Nelson: finite six-colourability (vertices) | [10,689 vertices](https://charlesponeill.com/maths-releases/hadwiger-nelson/) | [10,700 with published linear crossing inputs; 10,706 with stronger preprint inputs](../hadwiger-nelson/finite-six-colourability/README.md) | Two exact box checks for each threshold. Does not settle the plane. |
