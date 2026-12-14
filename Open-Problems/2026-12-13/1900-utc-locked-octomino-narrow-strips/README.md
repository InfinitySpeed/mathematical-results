# Locked octomino tilings require both sides to be at least six

**Theorem (computer-assisted).** No rectangular grid with shorter side at most 5 has a nondegenerate locked tiling by arbitrary connected 8-ominoes. This does not resolve existence on larger rectangles or for any other tile size above seven.

## Dated literature gate: 2026-12-13

Jamie Tucker-Foltz, [Locked Polyomino Tilings](https://arxiv.org/abs/2307.15996v5), latest v5 of October 2026, §7 question 2 asks whether locked t-omino tilings exist on any finite rectangle for any t>7. The paper proves no locked 7-omino tiling (Theorem 4.2), finds one 6-omino tiling on 48×48, and distinguishes finite rectangles from tori. At size five its Table 2 reports overlapping census counts of one unrestricted and 3,270 rotational cases (Section 7 describes 3,271 search outputs), asks for infinitely many in §7 question 1, and states those examples did not appear to extend. Its [source repository](https://github.com/jtuckerfoltz/LockedPolyominoTilings) provides the complete text grids of 38 tilings through side 35 in `All5OminoTilings.txt` (blob 3a7478c82b11366834c12db1d1ec27fb11bdd97f); that file is not the whole v5 census. Searches on locked 8-ominoes / octominoes and subsequent papers yielded no directly relevant width cutoff. No unchecked priority assertion.

## Reduction to finite prefixes

Take width w as the shorter side and height h. Shape means an arbitrary connected eight-cell subset, not a prescribed prototile. A tile meeting one of the first p rows is wholly in the first p+7 rows: from its prefix cell to any of its cells there is a path of at most seven edges in the tile. Thus any locked tiling of any grid of height ≥p+7 induces a disjoint packing of complete octominoes within the finite window w×(p+7), covering its first p rows. Every pair of adjacent selected tiles must be rigid under balanced two-way recombination. We search this relaxed requirement; an exhaustive failure excludes every greater height independently of any unsearched lower boundary.
   
For the short heights below the relaxation cutoff, only positive heights with w≤h and 8|wh are possible. Width one is a path, with a unique interval tiling and hence never nondegenerate. A one-tile 2×4 rectangle likewise is not nondegenerate.

| Width | Prefix window (searched rows) | Other height(s) searched |
| --- | --- | --- |
| 2 | height 12 (5 rows) | 8 |
| 3 | height 12 (5 rows) | 8 |
| 4 | height 12 (5 rows) | 4, 6, 8, 10 |
| 5 | height 11 (4 rows) | 8 |

Short searches cover the first min(5,h) rows; that remains a valid relaxation even though some rows may be left uncovered. All eleven rows of the actual search list return exhaustive failure, not timeout. No output claims a locked tiling cannot exist at width six or higher.

## Exact algorithms

**Primary.** Grow all fixed octominoes by adding one orthogonally adjacent cell, deduplicate after translation, and discard shapes wider than w. This enumerates every connected eight-set because a rooted spanning tree gives an order in which cells are successively attached. Translate these shapes into the finite search window and index by their first cell in row-major order. Select the least uncovered cell of the prescribed prefix. The next tile's least cell must be this cell, since a tile containing an earlier cell would overlap already selected tiles. Reject overlaps and every pair whose union has a nontrivial balanced connected bipartition. Rigorously test a union as follows: either it has only one edge between the two known tiles (then rigidity is immediate), or enumerate all 8-of-16 subsets up to complementation and flood-test connectivity of both parts. A preliminary one-cell swap probe is only a shortcut to finding a genuine alternative. The code memoizes by normalized union geometry; `rigid` means the union has just one balanced connected partition and so is independent of which starting partition was supplied. No untested candidate pruning is used.

**Independent check.** The second implementation generates all connected anchored octominoes by growing relative to each possible residue of the first cell, then directly instantiates each legal anchor. To test balanced splitting it independently grows connected subsets containing the first cell in the 16-cell union, verifies complementary connectivity, and rejects if it finds an alternative. It does not use translation-canonical fixed-shape generation, D4 rigidity cache, or exhaustive raw 8-of-16 masks of the first implementation. Both enumerate the same finite mathematical condition.

Run `node strip-replay.mjs` and `node independent-replay.mjs`.

## Separate pentomino negative controls (not a general impossibility)

The 38 complete public tilings (one order-20, ten order-30, twenty-seven order-35) can be independently decoded by the connected components of their literal letter grids. Across all eight orientations and all directed straight seams at matching height there are 53,120 seam hypotheses, and every seam exposes an adjacent tile pair that can be legally recombined. Identical orientations are counted separately here. This only rules out this particular direct block-gluing route for the 38 stored tilings, not all 3,271 or all pentomino tilings. An additional frontier scan finds no two distinct cuts in a single orientation with identical crossing-row incidence, and no matching richer frontier with different cut positions even across the stored orientations. The rich state records the group of crossing rows of each tile and its left fragment size. This only rules out the tested splice route.
   
`node known-seams.mjs /path/to/All5OminoTilings.txt` checks the stated counts and reads the author's file without modifying it. It is not needed for the octomino theorem.

Actual iteration sequence: primary-source/nearby novelty gate; whole-edge seam test; refined pump/splice screen; adaptive octomino prefix search; independent exact verification. No seam or seed count is inflated into a count of unrelated theorems.
