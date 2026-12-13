# Five point-root tests for Conway 99 existence

All conclusions below are necessary only. The point-root labeling follows the standard 84-vertex reduction and the grid cells of [Davis](https://itsdavis.com/solved-conjectures/results/conway-99-transport/proof/). The 189 fixed edges and spectrum of the 84-vertex induced graph are published in [Natal–Al-saadi v2](https://arxiv.org/abs/2610.16266v2). That version is a structural theorem, not a proof of nonexistence. We claim no priority for the standard rooted identities.

Choose a point o. Its fourteen neighbors form seven adjacent port pairs called axes. Every other vertex has precisely two near neighbors; they cannot be adjacent because their unique common neighbor would already be o. Conversely each pair of ports on distinct axes has one other common neighbor. Thus the 84 distant vertices correspond exactly to the edges of the complete seven-partite graph with two ports in each part. Let B be its binary near-port incidence matrix, M the matching of near ports, and K the distant adjacency matrix. The exact cross-block formula is BK=2J−(I+M)B.

## R1. Axis-factor test: only lengths divisible by four

The 24 distant vertices incident to a specified axis form an induced 2-factor. At each of these vertices it has exactly one neighbor of each port sign by the cross-block formula. The same-sign and opposite-sign edges are perfect matchings. A cycle alternates these two types, and closes with an even number of sign changes, so its length is a multiple of four. This prohibits, for example, a 6-cycle in any of the seven factors, without asking for a red root triangle. Six 4-cycles in this factor need not alone force six grids through the axis: only cycles using one four-cell qualify.

## R2. Body-diagonal test: its triangle tip avoids both axes

If two vertices in one cell are adjacent and choose opposite ports in both axes, each has filled its opposite-sign slot in both factors. Their unique third vertex cannot use either of the cell's axes. If it did, it would occupy a used opposite-sign slot at one of the endpoints. Thus only the 40 support labels on pairs of the other five axes can be that tip. The same reasoning prohibits a cell side incident with such a diagonal endpoint. Exhaustive signed-slot control: 19 of 64 cell edge patterns meet these local conditions and the partial common-neighbor cap. The rules by themselves still admit 3-side paths; more restrictive published grid axioms are separate.

## R3. Unconditioned three-word Schur screen: no exclusion

A distant triangle must select six distinct actual ports. Test all 35,560 unordered triples of such labels against both exact spectral projector Schur complements, using the point and its 14 near neighbors as the fixed base. All 35,560 pass the single-triangle PSD test. The subdivision by number of repeated axes is 6,720 / 20,160 / 8,400 / 280 for 0 / 1 / 2 / 3. There are ten exact pairs of residual profiles. The screening methods are rational, not floating-point. This negative result motivates pairing several triangles or adding the external-neighbor data below.

## R4. Distant triangle transport and unavoidable repeated axes

A distant triangle U has 30 distinct exterior distant neighbors: each of its three vertices has ten outside it and these sets are disjoint by lambda=1. If a has t_a of U's six selected ports, then the 30 outside neighbors use each sign x of that axis exactly 6−t_a−2·1_{x selected} times by summing the cross-block equation. Hence the counts for a whole axis are 12, 8 or 4 when its support multiplicity in U is 0, 1 or 2.

There are exactly 140 distant triangles: 231 overall, seven through o, and 14×6=84 through one near port and two distant vertices. A repeated axis of a distant triangle uses one of that axis's 12 opposite-sign matching edges. An opposite-sign edge is in a distant triangle exactly when its endpoints do not share another actual port; the exceptions are the cell sides. If p is the number of cell sides at o, the total repeated-axis count over those 140 triangles is exactly 84−p. Combining this with the published local rules of at most 15 full cells and at most two edges in any nongrid cell (see [grid-intersection proof](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md)) gives p≤72. Thus every root has at least 12 repeated-axis incidences among its distant triangles, and at least four of its 140 distant triangles repeat an axis. The transport identities have independent exact positive controls on the 9-vertex rook and 243-vertex ternary Golay quotient graph; the bound 12 uses the Conway-specific grid rules, not the Golay control.

## R5. Coupled point-root model: both bounded runs undecided

An exact model uses the 84 labels, every near-port supply equation and the distant common-neighbor equations with the known near overlaps. Any full candidate is rebuilt as a 99×99 matrix and independently verified. An alternative relaxation replaces the distant common-neighbor equations by the exact inventory of 140 distant triangles and prohibits a distant triangle on a pair sharing a near port. Both implementations have run: the exact model and the count-coupled relaxation returned UNKNOWN. Neither constitutes an exclusion.

## Replay

The standard-library exhaustive cell test is `python cell_check.py`. Use NumPy and SymPy for `python root_tests.py`, or OR-Tools to repeat the bounded model (`python rootmodel.py --time 42` and `python rootmodel.py --full --time 48`). Solver wall time and branch counts are diagnostic only.
