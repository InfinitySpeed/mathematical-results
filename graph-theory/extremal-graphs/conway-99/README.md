# Conway’s 99-graph: at most 111 rook grids
12 December 2026 · Research dossier · Unrefereed

## Outcome

**Repository upper bound: 111.** [The proof](BOUND-111.md) bounds the number of six-grid triangles by 21 and uses this to exclude 112. It also implies at least 2,160 percolating nonedges. The graph’s existence remains open. [Davis’s public PR #3](https://github.com/1337isnot1337/conway-99/pull/3) reports a stronger computer-assisted bound of 104; that proof has not been independently replayed here.

[First simultaneous 60-neighborhood search](shell-search/README.md): exact restricted-symmetry exclusions and bounded unrestricted trials; no Conway graph constructed or excluded.

[Fifty quick global tests](global-hypotheses/README.md): G is not an induced subgraph of srg(243,22,1,2); exact two-distance and equitable-partition reformulations; nothing else decided.

[The exterior of a red line](RED-LINE.md): exact reduction of one red line to a 5760-type design with a checked replay; undecided.

[How the bounds went from 120 to 112, and an exact shell reduction for the existence problem](FROM-120-TO-112.md).

**Previous global bound of 112.** [The direct spectral proof](BOUND-112.md) rules out anticomplete red triangles and then bounds their total matching count. Combining this with the earlier zero-red budget gives at most 112 grids, with no case split at 114. Existence and attainability remain open.

**Integer eigenvectors.** [Two shell identities](NORM-28.md) force at least 557 antipodal pairs of signed unit eigenvectors with 9, 12, 13 or 14 vertices of each sign. They also force at least 119 antipodal pairs of squared norm 28 with all pairings divisible by seven. The [coefficient check](norm28_check.py) uses two binary forms and integer arithmetic.

**Triangle completion.** [The two-fibre reduction](TRIANGLE-COMPLETION.md) reconstructs the remaining graph by exact subset sums and row intersections. The finite search excludes simultaneous cyclic label pairings even when the graph matching between the two fibres is unrestricted. General pairings remain open.

**Rooted independent sets.** [Counting opposite-sign conflicts](HEMISPHERE.md) gives at least 25 neighborhood transversals extending to 14 independent vertices at each root. At any root in at least 14 grids, one transversal extends to 15.

**Earlier global bound of 114.** [The witness loss proof](BOUND-114.md) counts the missing crossing witnesses on edges of line degree zero or one and shows that an all-red grid forces zero red axes at every exterior point. Together with the earlier transport results this excludes 115 or more grids. The existence question remains open. The 117-grid dossiers below are historical.

**Local profile exclusions at the 117-grid target.** The [version-2 certificates](solver-v2/README.md), [ten projected-core certificates](conditional-117-sweep/README.md), and [signature-moment obstruction](signature-moments/README.md) exclude 24, 10, and 15 disjoint classes in the 102-class necessary local catalogue. The 53 others are not excluded by these certificates. The [general pruning notes](generic-rules/README.md) state thirteen independent or complementary necessary checks.

**Global bound: 117.** [The mixed-grid obstruction and parametric certificate](bound-117/README.md) exclude the entire interval starting at 118, split only by parity. The existence problem remains open.

**117-grid refinement:** [The single-core argument](slice-117/README.md) shows that a core is the only mixed grid if it occurs. Exact conditional certificates reduce the outside-prism cap at 117 from 61 to 22; the global grid bound remains 117.

**Earlier global bound: 118.** [The proof and exact certificates](bound-118/README.md) exclude 119 grids by showing there is at most one fully saturated grid and adding constraints on the positions of nonstandard points. The existence problem remains open.

**Earlier global bound: 119.** [The proof and exact certificate](BOUND-119.md) rule out 120 grids in any hypothetical strongly regular `(99,14,1,2)` graph. This supersedes the older conditional 120-grid refinements below. Run `bash replay-119.sh` (217 cases, 545 exact rational leaf certificates). The existence problem remains open.

**Follow-up below the frontier:** [The transport and degree-count audit](frontier-110/README.md) reduces the maximum number of fully saturated grids from six to three and tightens the prism counts at 117, 118 and 119. That follow-up alone did not lower the global bound.

**Equality in the unconditional bound:** The [210,474-hexagon equality analysis](EQUALITY-1188.md) shows that every vertex must lie on a triangle in six grids, and at least three vertices must lie on two such triangles, so there are at least 34 in total. The unconditional bound is not increased.

**Earlier endpoint refinement:** [Saturated-grid transport and exact certificates](SATURATED-TRANSPORT.md) prove that at most nine grids can have all six of their lines in six grids apiece. At the 120-grid endpoint the new bounds are **at least 211,275 induced hexagons** and **at most three triangular prisms outside grids** (previously 10 in this dossier and 18 from the baseline inequalities). At that stage the global bounds were unchanged. Run `bash replay-transport.sh` to check the certificates.

Let G be a hypothetical strongly regular (99,14,1,2) graph, g its number of induced 3-by-3 rook grids, and n the number of unordered pairs of disjoint triangles with exactly two cross edges. **If g=120, then n≥1965**: at least **211251 induced hexagons**, and **at most 11 induced triangular prisms not contained in a grid**. The baseline inequalities give n≥1944 and at most 18 such prisms under the same hypothesis. That earlier certificate did not rule out 120 grids or improve the unconditional lower bound of 210474 induced hexagons.

[Cinna Davis's grid proof](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md) proves g≤120, at most 15 grids through a root, and also the **unconditional** n≥1188. This corresponds to 210474 induced hexagons by [Reimbayev's count identity](https://arxiv.org/abs/2409.10620), 209286+n. The exact local conventions and incidence-support reduction below are Davis's.

## 1. Axis graph and the budget

For each root p, the 7 axes are its triangles. The local simple graph D_p on these axes joins two exactly when both belong to a common grid. Let e_p count its edges and m_p its unordered disjoint edge pairs. Write s_p=m_p−4e_p+24. Davis's enumeration gives s_p≥0; his pair-of-grids witness argument yields
  sum(m_p) ≤ n ≤ 2(2079−9g).
Thus at g=120, sum(e_p)=1080 and 0≤S:=sum(s_p)≤54. His kernel reduction also shows that deleting any edge of the complement of D_p preserves the rank of its unoriented vertex–edge incidence matrix; the rank is 7 minus the number of bipartite components, including isolated vertices. We use these necessary conditions without assuming any automorphism of G.

An axis of degree j in D_p represents a triangle belonging to j grids. This degree is the same at each of the triangle's three vertices, so the global number of degree-j axes is a multiple of 3 for each j. Call degree-six axes red and the corresponding triangles red. A **standard root** has D_p equal to the union of two full stars; equivalently e=11 and histogram (0,0,5,0,0,0,2). At standard roots d:=11−e=s=0, whereas at every nonstandard root d+s≥2 (exact axis table). Hence there are at most floor((S+9)/2) nonstandard roots, since sum(d)=9. In particular at least 68 roots are standard even under the full allowed budget. The table also verifies 2r≥2e−18−s for the local red-axis count r. Thus an endpoint graph has at least (2·1080−18·99−54)/6=54 red triangles.

## 2. Certificate for S≤18

We enumerate all local axis graphs on 7 labeled axes, apply the above rank condition, and group only by data used in the test. the exact replay uses only the public bound e≤15 and the Davis incidence-rank test; the argument does not depend on the earlier K2,3 refinement. Every remaining axis signature has integral e,m,h[0..6]. The replay enumerates nonstandard-root signature multisets satisfying sum(d)=9, sum(s)≤18 and all axis-type divisibilities.

For each multiset, every triangle with grid count 0,1,3,4,5 must lie entirely on the nonstandard roots. Their required triangle degrees on those roots are h[0],h[1],h[3],h[4],h[5]. The verifier therefore solves a finite typed triangle-realization test: select triples, assigning each to its prescribed grid-count type. No pair can be used twice. The adjacency graph of the chosen triangles is a subgraph of G, so adjacent pairs can never accumulate two common neighbors and any pair can never accumulate three. These bounds are safe at every intermediate search node. Conversely an actual G induces a solution of these necessary constraints, although a solution need not complete to G.

The exact replay reaches 415 eligible multisets after elementary safe pruning, rejects 414 by typed triangle constraints, and leaves one at S=18. It consists of 93 standard roots and these nonstandard roots:
- three with e=9 and degrees (6,2,2,2,2,2,2);
- three with e=10 and degrees (6,4,2,2,2,2,2).

## 3. Analytic exclusion of the last multiset

An edge of a red triangle is in no nongrid square. Indeed each edge of a Conway graph belongs to 12 four-cycles: the 12 neighbors of one endpoint other than the other endpoint and their common neighbor pair bijectively with the analogous 12 on the opposite side by the common-neighbor rule. Six grids through the red line use two such squares each, all distinct.

For a grid Q and a second grid Q' through p whose local axis pair is disjoint from Q's pair, Davis's witness construction uses at least two of the four edges of the square in Q far from p. Both chosen edges lie in nongrid squares, hence must be nonred. Therefore if that far square has at least three red edges, a disjoint grid at p is impossible.

In the last profile every point has at least one red axis. Every red/nonred grid intersection has a disjoint grid: at a standard root use the other red axis with another nonred axis. At the e=9 root, removing the universal axis leaves a perfect matching; at the e=10 root it leaves four edges with maximum degree three. In either case at least one edge avoids the specified nonred axis and the universal axis. Every nonred/nonred grid intersection also has a disjoint grid, by pairing a red axis with an unused axis.

A grid with at least four red lines therefore has no red/nonred intersection (its far square at such an intersection has at least three red edges); it must be all red. A grid with at least three red lines cannot have a nonred/nonred intersection, by the same reasoning. Thus any grid with red/red intersections is all red or has exactly one red line in each parallel class. The latter grid has four nonred/nonred intersections. These intersections use nonstandard-root slots only, totalling 3·(9−6)+3·(10−6)=21 slots. Such grids consequently number at most five.

Every standard root belongs to exactly one red/red intersection and every nonstandard root has only one red line, so the global count of red/red intersections is 93. If a denotes the all-red grid count, 93=9a+q with 0≤q≤5. Hence a=10. All-red grids are pairwise disjoint: every vertex has at most two red lines, and those uniquely determine its all-red grid. They cover 90 vertices, all of standard type. The remaining nine form another induced rook grid: every outside vertex has exactly one neighbor in each given grid, so each remaining vertex has internal degree 4. Every given grid vertex has four neighbors in its own grid and one in each of the other nine, hence exactly one neighbor among the remainder. Thus pairs in the remainder have no external common neighbor; they inherit the strong regularity parameters (9,4,1,2), which uniquely give the rook grid. All red lines through the 90 covered vertices lie entirely within their own all-red grid. There are 12 red incidences on the remaining nine vertices (three standard and six nonstandard); its grid therefore has exactly four red lines. This contradicts the preceding exclusion of a grid with at least four but fewer than six red lines.

Consequently S≥19 and n≥1944+19>1962. Since 3 times the total number of prisms plus n equals 4158 (Reimbayev), n is a multiple of 3, so n≥1965. Every grid contains six distinct prisms, and a prism cannot belong to two grids. The nongrid prism count is (4158−n)/3−6g, at most 11 for g=120.

## Replay

Run the supplied shell script from this directory. The C++ code does not invoke a numerical optimizer. It enumerates finite necessary conditions, not full 99-vertex graphs. The output ends in one typed profile passing the finite search; §3 excludes it separately. The 120-grid endpoint is excluded by the proof linked above. The separate unconditional hexagon bound remains unchanged.
